# Decision Rules Engine Conventions

Các quy tắc bắt buộc áp dụng khi làm việc với module `pega-decision`, dựa trên mô hình Decision Engine của Pega Infinity '25. Kiro phải tuân thủ tuyệt đối khi sinh code.

## 1. Core Concepts

Pega Decision Engine cung cấp nhiều loại rule để đánh giá điều kiện và tính toán giá trị nghiệp vụ. Tất cả decision rules đều:
- Được lưu dưới dạng **definition** (blueprint) và **evaluate tại runtime**.
- Có thể được gọi từ Flow Engine (DecisionShape), Case Engine, hoặc API.
- Hỗ trợ **versioning** và **rule resolution** (chọn version phù hợp theo context).

## 2. Decision Rule Types

### 2.1. Decision Table
Bảng quyết định dạng ma trận: hàng = conditions, cột = kết quả.

```java
record DecisionTableDefinition(
    UUID id,
    String ruleName,
    String description,
    String rulesetName,
    int rulesetVersion,
    List<ConditionColumn> conditions,   // các cột điều kiện (input)
    List<ResultColumn> results,         // các cột kết quả (output)
    List<DecisionTableRow> rows,        // các hàng đánh giá
    EvaluationMode evaluationMode       // FIRST_MATCH hoặc ALL_MATCHES
) {}

record ConditionColumn(
    String propertyPath,    // VD: ".Customer.CreditScore"
    ComparisonOperator operator  // EQ, NEQ, GT, GTE, LT, LTE, BETWEEN, IN, IS_TRUE, IS_FALSE
) {}

record ResultColumn(
    String propertyPath,    // VD: ".Result.RiskLevel"
    ResultType resultType   // SET_VALUE, APPEND_TO_LIST
) {}

record DecisionTableRow(
    int priority,
    List<String> conditionValues,   // giá trị so sánh cho mỗi condition column
    List<String> resultValues,      // giá trị gán cho mỗi result column
    boolean otherwise               // true = default row (match khi không row nào khác match)
) {}

enum EvaluationMode { FIRST_MATCH, ALL_MATCHES }
enum ComparisonOperator { EQ, NEQ, GT, GTE, LT, LTE, BETWEEN, IN, IS_TRUE, IS_FALSE, CONTAINS, STARTS_WITH }
```

### 2.2. Decision Tree
Cây quyết định dạng nested if-else, trực quan hơn Decision Table cho logic phân nhánh sâu.

```java
record DecisionTreeDefinition(
    UUID id,
    String ruleName,
    String rulesetName,
    int rulesetVersion,
    DecisionTreeNode rootNode
) {}

sealed interface DecisionTreeNode permits BranchNode, ResultNode {
    record BranchNode(
        String propertyPath,
        ComparisonOperator operator,
        List<BranchCondition> branches
    ) implements DecisionTreeNode {}

    record ResultNode(
        Map<String, String> resultValues    // propertyPath → value
    ) implements DecisionTreeNode {}
}

record BranchCondition(
    String compareValue,
    boolean otherwise,          // true = else branch
    DecisionTreeNode childNode  // nested branch hoặc result
) {}
```

### 2.3. When Rule (Condition)
Biểu thức boolean đơn giản, trả về true/false. Dùng trong: Flow connectors, Visibility conditions, Validation rules.

```java
record WhenRuleDefinition(
    UUID id,
    String ruleName,
    String rulesetName,
    int rulesetVersion,
    WhenLogic logic
) {}

sealed interface WhenLogic permits SimpleCondition, CompoundCondition {
    record SimpleCondition(
        String propertyPath,
        ComparisonOperator operator,
        String compareValue
    ) implements WhenLogic {}

    record CompoundCondition(
        LogicalOperator logicalOp,  // AND, OR, NOT
        List<WhenLogic> children
    ) implements WhenLogic {}
}

enum LogicalOperator { AND, OR, NOT }
```

### 2.4. Map Value
Ánh xạ đơn giản 1-1: input value → output value (lookup table).

```java
record MapValueDefinition(
    UUID id,
    String ruleName,
    String rulesetName,
    int rulesetVersion,
    String inputPropertyPath,
    String outputPropertyPath,
    Map<String, String> mappings,       // input → output
    String defaultValue                 // khi không match
) {}
```

### 2.5. Declare Expression
Tính toán tự động giá trị property dựa trên các property khác. Chạy **reactive** — tự cập nhật khi input thay đổi (tương tự computed property).

```java
record DeclareExpressionDefinition(
    UUID id,
    String targetPropertyPath,      // property được tính
    String expression,              // biểu thức tính (VD: ".Amount * .TaxRate")
    List<String> dependsOn,         // danh sách property input
    ChangeTracking changeTracking   // WHENEVER_USED hoặc WHEN_INPUTS_CHANGE
) {}

enum ChangeTracking { WHENEVER_USED, WHEN_INPUTS_CHANGE }
```

### 2.6. Declare Constraint (Validation)
Ràng buộc tự động fire khi property thay đổi. Nếu constraint vi phạm → đánh dấu property INVALID, hiển thị error message trên form. Tương đương Pega Declare Constraint rule.

```java
record DeclareConstraintDefinition(
    UUID id,
    String constraintName,
    String rulesetName,
    int rulesetVersion,
    String targetPropertyPath,      // property cần validate
    WhenLogic condition,            // điều kiện phải thỏa mãn (reuse từ WhenRule)
    String errorMessage,            // message hiển thị khi vi phạm
    ConstraintSeverity severity,    // ERROR, WARNING, INFO
    List<String> dependsOn          // properties trigger re-evaluation
) {}

enum ConstraintSeverity { ERROR, WARNING, INFO }
```

Quy tắc:
- `ERROR` severity → block form submission, property đánh dấu INVALID.
- `WARNING` severity → hiển thị cảnh báo nhưng cho phép submit.
- `INFO` severity → chỉ hiển thị thông tin, không block.
- Constraints evaluate **reactive** — tự chạy lại khi bất kỳ property trong `dependsOn` thay đổi.

### 2.7. Declare OnChange (Side Effect)
Thực thi activity khi property thay đổi giá trị. Tương đương Pega Declare OnChange rule.

```java
record DeclareOnChangeDefinition(
    UUID id,
    String ruleName,
    String rulesetName,
    int rulesetVersion,
    List<String> watchedProperties, // danh sách property paths cần theo dõi
    String activityName,            // activity thực thi khi thay đổi
    Map<String, String> activityParams, // parameters truyền vào activity
    boolean runOnCreate             // true = cũng chạy khi instance mới được tạo
) {}
```

Quy tắc:
- OnChange chỉ fire khi giá trị **thực sự thay đổi** (old value ≠ new value).
- Nếu nhiều watched properties thay đổi trong cùng 1 transaction → chỉ fire 1 lần.
- Activity chạy **synchronous** trong cùng transaction (không async).

## 3. Data Persistence

| Entity | Storage | Mô tả |
|--------|---------|-------|
| `DecisionTableDefinition` | Table + JSONB | Metadata columns + `conditions`, `results`, `rows` as JSONB |
| `DecisionTreeDefinition` | Table + JSONB | Metadata columns + `root_node` as JSONB |
| `WhenRuleDefinition` | Table + JSONB | Metadata columns + `logic` as JSONB |
| `MapValueDefinition` | Table + JSONB | Metadata columns + `mappings` as JSONB |
| `DeclareExpressionDefinition` | Table | Tất cả columns (đơn giản, ít nested) |
| `DeclareConstraintDefinition` | Table + JSONB | Metadata + `condition` as JSONB (reuse WhenLogic) |
| `DeclareOnChangeDefinition` | Table + JSONB | Metadata + `watchedProperties`, `activityParams` as JSONB |

## 4. Evaluation Engine

### 4.1. Interface chung

```java
sealed interface EvaluationResult permits BooleanResult, ValueResult, MultiValueResult {
    record BooleanResult(boolean value) implements EvaluationResult {}
    record ValueResult(String propertyPath, Object value) implements EvaluationResult {}
    record MultiValueResult(Map<String, Object> values) implements EvaluationResult {}
}
```

### 4.2. Evaluation Context
Mọi evaluation đều nhận `EvaluationContext` chứa dữ liệu case hiện tại:

```java
record EvaluationContext(
    Map<String, Object> caseData,       // case_data JSONB flattened
    Map<String, Object> flowData,       // flow local variables
    String operatorId,                  // user hiện tại
    Map<String, Object> systemValues    // pxCreateDateTime, pxUrgencyWork, etc.
) {}
```

### 4.3. Property Path Resolution
Property paths dùng dot notation với prefix `.`:
- `.Customer.Name` → `caseData.Customer.Name`
- `.Result.RiskLevel` → ghi vào `caseData.Result.RiskLevel`
- `@flowData.localVar` → `flowData.localVar`
- `@system.currentDateTime` → `systemValues.currentDateTime`

## 5. Rule Resolution (Chọn version phù hợp)

Khi có nhiều version của cùng một rule, engine chọn theo thứ tự ưu tiên:
1. **Circumstance matching**: Rule có circumstance template match context hiện tại (VD: rule cho region="VN" ưu tiên hơn rule chung).
2. **Ruleset version**: Version cao nhất trong ruleset đang active.
3. **Availability**: Chỉ chọn rule có status `ACTIVE` (không phải `DRAFT` hay `DEPRECATED`).

```java
record RuleResolutionKey(
    String ruleName,
    String rulesetName,
    Map<String, String> circumstances   // context matching (nullable)
) {}
```

## 6. Events phát ra

| Event | Khi nào |
|-------|---------|
| `decision.table.evaluated` | Decision Table được evaluate |
| `decision.tree.evaluated` | Decision Tree được evaluate |
| `decision.when.evaluated` | When Rule được evaluate |
| `decision.expression.computed` | Declare Expression tính toán |
| `decision.constraint.violated` | Declare Constraint bị vi phạm |
| `decision.constraint.satisfied` | Declare Constraint thỏa mãn |
| `decision.onchange.fired` | Declare OnChange fire activity |

## 7. Decision Designer UI

### 7.1. Decision Table Editor
- Hiển thị dạng **spreadsheet/grid**: cột trái = conditions, cột phải = results, mỗi hàng = 1 rule.
- Hỗ trợ drag-drop sắp xếp hàng (priority).
- Nút "Test" cho phép nhập input values và xem kết quả evaluate.

### 7.2. Decision Tree Editor
- Hiển thị dạng **tree diagram** (collapsible nodes).
- Mỗi branch node hiển thị condition, mỗi leaf node hiển thị result.
- Drag-drop để restructure tree.

### 7.3. When Rule Editor
- Form đơn giản: chọn property, operator, value.
- Compound conditions hiển thị dạng nested group (AND/OR).
- Preview boolean result với test data.

## 8. Decision Strategy (Next-Best-Action)

Decision Strategy là rule type phức tạp nhất trong Decision Engine, dùng để tính toán **Next-Best-Action (NBA)** — chọn hành động tối ưu nhất cho một context cụ thể. Tương đương Pega Strategy rule trong Prediction Studio.

### 8.1. Entity `StrategyDefinition`

```java
record StrategyDefinition(
    UUID id,
    String strategyName,
    String rulesetName,
    int rulesetVersion,
    String description,
    List<StrategyComponent> components, // pipeline các bước xử lý
    String inputDataTypeName,           // FK → DataTypeDefinition (input context)
    String outputDataTypeName,          // FK → DataTypeDefinition (output actions)
    int version,
    String status                       // DRAFT, ACTIVE, DEPRECATED
) {}

sealed interface StrategyComponent permits
    DataImportComponent, FilterComponent, PrioritizeComponent,
    ScoreComponent, ArbitrateComponent, OutputComponent {

    // Import danh sách candidate actions
    record DataImportComponent(
        String componentId,
        String dataPageName,            // VD: "D_AvailableOffers"
        String label
    ) implements StrategyComponent {}

    // Lọc actions không phù hợp
    record FilterComponent(
        String componentId,
        String whenRuleId,              // FK → WhenRuleDefinition
        String label
    ) implements StrategyComponent {}

    // Tính điểm cho mỗi action (propensity scoring)
    record ScoreComponent(
        String componentId,
        ScoreType scoreType,            // ADAPTIVE_MODEL, DECISION_TABLE, EXPRESSION
        String scoreRuleId,             // FK → AdaptiveModel / DecisionTable / Expression
        String outputPropertyPath,      // property lưu score
        String label
    ) implements StrategyComponent {}

    // Sắp xếp ưu tiên actions
    record PrioritizeComponent(
        String componentId,
        String sortPropertyPath,        // property dùng để sort
        SortDirection direction,        // ASC, DESC
        int topN,                       // chỉ giữ top N actions (0 = all)
        String label
    ) implements StrategyComponent {}

    // Chọn action cuối cùng (arbitration)
    record ArbitrateComponent(
        String componentId,
        ArbitrationType arbitrationType, // HIGHEST_SCORE, WEIGHTED_RANDOM, ROUND_ROBIN
        String label
    ) implements StrategyComponent {}

    // Output kết quả
    record OutputComponent(
        String componentId,
        String outputPropertyPath,
        String label
    ) implements StrategyComponent {}
}

enum ScoreType { ADAPTIVE_MODEL, DECISION_TABLE, EXPRESSION }
enum ArbitrationType { HIGHEST_SCORE, WEIGHTED_RANDOM, ROUND_ROBIN }
```

### 8.2. Adaptive Model (Prediction Studio)

```java
record AdaptiveModelDefinition(
    UUID id,
    String modelName,
    String rulesetName,
    int rulesetVersion,
    String targetOutcome,           // property path cho outcome (VD: ".Accepted")
    List<String> predictorProperties, // danh sách property paths làm predictors
    ModelType modelType,            // NAIVE_BAYES, GRADIENT_BOOST, LOGISTIC_REGRESSION
    double learningRate,            // tốc độ học (0.0 → 1.0)
    int minResponses,               // số responses tối thiểu trước khi model active
    String description,
    int version,
    String status                   // DRAFT, ACTIVE, DEPRECATED
) {}

enum ModelType { NAIVE_BAYES, GRADIENT_BOOST, LOGISTIC_REGRESSION }
```

### 8.3. Quy tắc
- Strategy chạy dạng **pipeline**: Data Import → Filter → Score → Prioritize → Arbitrate → Output.
- Adaptive Models tự học từ outcomes (accept/reject) — không cần retrain thủ công.
- Strategy có thể được gọi từ Flow (DecisionShape), API, hoặc real-time (web banner).
- Kết quả Strategy trả về danh sách actions đã ranked, kèm propensity scores.

### 8.4. Events

| Event | Khi nào |
|-------|---------|
| `strategy.evaluated` | Strategy được evaluate |
| `strategy.action.selected` | Action được chọn từ strategy |
| `adaptive.model.updated` | Adaptive model cập nhật từ outcome |

### 8.5. Data Persistence bổ sung

| Entity | Storage | Mô tả |
|--------|---------|-------|
| `StrategyDefinition` | Table + JSONB | Metadata + `components` as JSONB |
| `AdaptiveModelDefinition` | Table + JSONB | Metadata + `predictorProperties` as JSONB |
