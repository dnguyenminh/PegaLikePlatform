# Rule-Declare-DecisionTable — Decision Table

## Requirements

### Yêu Cầu A5: Nhóm 4 — Decision & Logic (3 Rule Types)

**User Story:** Là một Business Analyst, tôi muốn định nghĩa logic quyết định bằng bảng, cây, và biểu thức, để tách biệt business rules khỏi code.

> **Tham khảo Pega — Decision Table Instance List & Designer:**
![Decision Table Designer — Bảng quyết định hiển thị: Evaluation Strategy, Condition columns (property, operator), Result column, và Default Return value](../../../screenshots/30-decision-table-designer.png)

> **Tham khảo Pega — Decision Tree Instance List & Designer:**
![Decision Tree Designer — Cây quyết định hiển thị các nhánh điều kiện lồng nhau với property, operator, value, và result](../../../screenshots/32-decision-tree-designer.png)

> **Tham khảo Pega — When Rule Instance List & Designer:**
![When Rule Designer — Hiển thị Advanced tab với Logic String (A AND B OR C) và Conditions map (property, operator, value)](../../../screenshots/34-when-rule-designer.png)

> **Tham khảo Pega — Data Transform Instance List & Designer:**
![Data Transform Designer — Danh sách Actions (Set, Append, Remove, Apply-DataTransform), Target property, Source/Expression, và Conditions](../../../screenshots/28-data-transform-designer.png)

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Declare-DecisionTable` — Bảng quyết định với evaluationStrategy (FIRST_HIT, ALL_HITS, WEIGHTED), conditions (column, operator, type), resultsColumn, rows, và defaultReturn.
2. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-When` — Quy tắc Boolean với logicString (A AND B OR C) và conditions map, mỗi condition có property, operator, và value.
3. THE BPM_Platform SHALL hỗ trợ `Rule-Declare-Expressions` — Tính toán tự động với targetProperty, calculationContext (FORWARD_CHAINING, BACKWARD_CHAINING), và expression string.

---

### Yêu Cầu C3: Decision Table Designer

**User Story:** Là một Business Analyst, tôi muốn có màn hình thiết kế Decision Table dạng bảng tính, để định nghĩa logic quyết định bằng cách điền giá trị vào ô.

#### Tiêu Chí Chấp Nhận

> **Tham khảo Pega — Decision Table Designer:**
![Decision Table Designer — Tab Results hiển thị cấu hình kết quả trả về](../../../screenshots/64-decision-table-results-tab.png)

1. THE Decision_Table_Designer SHALL hiển thị bảng với các cột Condition (property, operator) và cột Result.
2. THE Decision_Table_Designer SHALL cho phép thêm/xóa hàng (row) và cột condition.
3. THE Decision_Table_Designer SHALL hỗ trợ chọn Evaluation Strategy: First Hit (dừng tại hàng đầu tiên match), All Hits (trả về tất cả hàng match), Weighted (tính điểm).
4. THE Decision_Table_Designer SHALL hỗ trợ cấu hình Default Return value khi không có hàng nào match.
5. THE Decision_Table_Designer SHALL validate rằng mỗi cột condition có property reference hợp lệ (tồn tại trong class hierarchy).
6. THE Decision_Table_Designer SHALL lưu thành JSON payload tương thích với `Rule-Declare-DecisionTable` schema.

---

### Yêu Cầu D7: Bước 7 — Định Nghĩa Business Rules

**User Story:** Là một Business Analyst, tôi muốn định nghĩa business rules (Decision Tables, When Rules, Expressions), để tách biệt logic nghiệp vụ khỏi luồng xử lý.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ tạo Decision Table cho các quyết định dạng bảng (ví dụ: xác định mức rủi ro dựa trên credit score và loan amount).
2. THE BPM_Platform SHALL hỗ trợ tạo When Rule cho các điều kiện Boolean (ví dụ: IsVipCustomer, IsHighValueLoan).
3. THE BPM_Platform SHALL hỗ trợ tạo Declare Expression cho các tính toán tự động (ví dụ: TotalPrice = Quantity × UnitPrice).
4. THE BPM_Platform SHALL hỗ trợ tạo Map Value cho ma trận quyết định 1D/2D (ví dụ: lãi suất theo mức rủi ro và kỳ hạn).
5. WHEN Decision Table/When Rule được tham chiếu trong Flow, THE BPM_Platform SHALL validate rằng Rule tồn tại và áp dụng cho đúng class.

---

### Yêu Cầu G8: Rule-Declare-DecisionTable — Bảng Quyết Định

**Rule Type:** `Rule-Declare-DecisionTable`
**Nhóm:** Decision & Logic
**Mục đích:** Định nghĩa bảng quyết định với các hàng điều kiện và cột kết quả. Hỗ trợ 3 chiến lược đánh giá: FIRST_HIT (trả về kết quả đầu tiên khớp), ALL_HITS (trả về tất cả kết quả khớp), WEIGHTED (tính điểm trọng số).

> **Tham khảo Pega — Decision Table Instance List & Designer (tất cả tabs):**
![Decision Table Designer — Tab Table hiển thị: Evaluation Strategy, Condition columns, Result column, Rows](../../../screenshots/G-EXT-021-decision-table-designer-table-tab.png)
![Decision Table — Tab Parameters hiển thị: Input/Output parameters](../../../screenshots/decision-table-parameters-tab.png)
![Decision Table — Tab Test Cases hiển thị: Unit test configuration](../../../screenshots/decision-table-test-cases-tab.png)

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `evaluationStrategy` | ENUM(`FIRST_HIT`, `ALL_HITS`, `WEIGHTED`) | Có | Chiến lược đánh giá |
| `conditionColumns` | Array\<ConditionCol\> | Có | Danh sách cột điều kiện |
| `conditionColumns[].id` | String | Có | ID cột |
| `conditionColumns[].property` | String | Có | Property reference (VD: `.Age`, `.Income`) |
| `conditionColumns[].operator` | ENUM(`EQUALS`, `NOT_EQUALS`, `GREATER_THAN`, `LESS_THAN`, `GREATER_EQUAL`, `LESS_EQUAL`, `BETWEEN`, `IN`, `NOT_IN`, `CONTAINS`, `STARTS_WITH`, `ENDS_WITH`, `IS_BLANK`, `IS_NOT_BLANK`) | Có | Toán tử so sánh |
| `conditionColumns[].label` | String | Không | Nhãn hiển thị |
| `resultColumns` | Array\<ResultCol\> | Có | Danh sách cột kết quả |
| `resultColumns[].id` | String | Có | ID cột |
| `resultColumns[].property` | String | Có | Property nhận kết quả |
| `resultColumns[].dataType` | String | Có | Kiểu dữ liệu kết quả |
| `resultColumns[].label` | String | Không | Nhãn hiển thị |
| `rows` | Array\<Row\> | Có | Danh sách hàng |
| `rows[].id` | String | Có | ID hàng |
| `rows[].order` | Integer | Có | Thứ tự đánh giá |
| `rows[].conditions` | Map\<String, Object\> | Có | Giá trị điều kiện (key = conditionColumn.id) |
| `rows[].results` | Map\<String, Object\> | Có | Giá trị kết quả (key = resultColumn.id) |
| `rows[].weight` | Decimal | Không | Trọng số (cho WEIGHTED strategy) |
| `rows[].enabled` | Boolean | Có | Bật/tắt hàng |
| `otherwiseRow` | Object | Không | Hàng mặc định (otherwise/else) |
| `otherwiseRow.results` | Map\<String, Object\> | Có | Kết quả mặc định |
| `allowMultipleResults` | Boolean | Có | Cho phép nhiều kết quả (ALL_HITS) |
| `returnType` | ENUM(`SINGLE_VALUE`, `PAGE`, `PAGE_LIST`) | Có | Kiểu trả về |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Table** — Bảng quyết định (giao diện chính)
- Tab 2: **Results** — Cấu hình cột kết quả
- Tab 3: **Test** — Test bảng quyết định
- Tab 4: **Parameters** — Tham số đầu vào

**Layout Chi Tiết:**

**Tab Table (giao diện chính):**
- **Toolbar** phía trên:
  - `evaluationStrategy` (Dropdown: First Hit / All Hits / Weighted)
  - Nút "+ Add Condition Column", "+ Add Result Column", "+ Add Row"
  - Nút "Add Otherwise Row"
  - Toggle "Show disabled rows"
- **Bảng spreadsheet-style** chiếm toàn bộ:
  - Header row: Condition columns (nền xanh nhạt) | Result columns (nền vàng nhạt) | Weight (nếu WEIGHTED) | Enabled
  - Mỗi condition column header: Property (PropertyPicker), Operator (Dropdown)
  - Mỗi result column header: Property (PropertyPicker), Data Type
  - Data rows: Inline editable cells — giá trị điều kiện và kết quả
  - Otherwise row: Nền xám, chỉ có result cells
  - Row context menu: Insert Above, Insert Below, Duplicate, Delete, Enable/Disable
- Hỗ trợ copy-paste từ Excel/Google Sheets
- Drag-drop reorder rows
- Column resize

**Tab Results:**
- Bảng cấu hình result columns chi tiết: Property, Data Type, Default Value, Label
- `returnType` (Radio: Single Value / Page / Page List)
- `allowMultipleResults` (Toggle)

**Tab Test:**
- Form nhập giá trị cho mỗi condition column
- Nút "Evaluate" — chạy decision table
- Panel kết quả: hiển thị row(s) matched, result values
- Highlight hàng matched trong bảng

**Tab Parameters:**
- Bảng tham số đầu vào: Name, Data Type, Required, Default Value

**Validation Rules:**
- Phải có ít nhất 1 condition column và 1 result column
- Phải có ít nhất 1 row
- Condition values phải compatible với operator (VD: BETWEEN cần 2 giá trị)
- WEIGHTED strategy yêu cầu mỗi row có `weight` > 0
- Property references phải tồn tại trong class context

---

### O6: Rule-Declare-DecisionTable — Bảng Quyết Định (Production-Ready)

**Rule Type:** `Rule-Declare-DecisionTable`
**Nhóm:** Decision & Logic
**Pega Equivalent:** `Rule-Declare-DecisionTable` (Records > Decision > Decision Table)
**React Component:** `<DecisionTableDesigner />`
**Route:** `/studio/rule/Rule-Declare-DecisionTable/{id}`

#### O6-A: JSONB Content Schema Đầy Đủ

```json
{
  "$schema": "Rule-Declare-DecisionTable",
  "description": "",
  "evaluationStrategy": "FIRST_HIT",
  "conditionColumns": [
    {
      "id": "cond-1",
      "property": ".CustomerAge",
      "operator": "BETWEEN",
      "label": "Tuổi KH",
      "dataType": "INTEGER",
      "allowedOperators": ["EQUALS", "GREATER_THAN", "LESS_THAN", "BETWEEN"]
    }
  ],
  "resultColumns": [
    {
      "id": "result-1",
      "property": ".RiskLevel",
      "dataType": "TEXT",
      "label": "Mức Rủi Ro",
      "defaultValue": "MEDIUM",
      "allowedValues": ["LOW", "MEDIUM", "HIGH", "VERY_HIGH"]
    }
  ],
  "rows": [
    {
      "id": "row-1",
      "order": 1,
      "conditions": { "cond-1": { "value1": "18", "value2": "30" } },
      "results": { "result-1": "LOW" },
      "weight": null,
      "enabled": true,
      "comment": "Khách hàng trẻ"
    }
  ],
  "otherwiseRow": {
    "results": { "result-1": "MEDIUM" },
    "comment": "Mặc định"
  },
  "allowMultipleResults": false,
  "returnType": "SINGLE_VALUE",
  "parameters": [],
  "pxObjClass": "Rule-Declare-DecisionTable"
}
```

#### O6-B: Designer Screen — Tab-by-Tab Layout

> **Decision Table Designer — Tab Table (Bảng quyết định chính):**

> **Decision Table Designer — Tab Results (Cấu hình kết quả trả về):**

> **Decision Table Designer — Tab Parameters (Tham số đầu vào):**

> **Decision Table Designer — Tab Pages & Classes (Ánh xạ trang và lớp dữ liệu):**

> **Decision Table Designer — Tab Test cases (Kiểm thử bảng quyết định):**

> **Decision Table Designer — Tab Specifications (Đặc tả nghiệp vụ):**

> **Decision Table Designer — Tab History (Lịch sử thay đổi):**

**Tab 1: Table (giao diện chính — Spreadsheet Editor)**

*Toolbar:*
- `evaluationStrategy` (Dropdown: 🎯 First Hit / 📋 All Hits / ⚖️ Weighted)
- Separator |
- "+ Add Condition Column", "+ Add Result Column", "+ Add Row", "Add Otherwise Row"
- Separator |
- "Import from Excel" (upload .xlsx), "Export to Excel"
- Separator |
- Toggle "Show disabled rows", Toggle "Show comments"

*Spreadsheet Area:*
- **Header row (sticky):**
  - Condition columns (nền `#E3F2FD` xanh nhạt): Property (PropertyPicker), Operator (Dropdown)
  - Result columns (nền `#FFF9C4` vàng nhạt): Property (PropertyPicker), Data Type
  - Weight column (chỉ hiện khi WEIGHTED, nền `#F3E5F5` tím nhạt)
  - Enabled column (checkbox)
  - Comment column (text, collapsible)
- **Data rows:**
  - Inline editable cells — click để edit
  - Condition cells: Dynamic input theo operator (Text/Number/Date/Dropdown)
  - BETWEEN operator: 2 inputs (from, to) trong 1 cell
  - IN operator: Multi-value input (comma-separated hoặc chips)
  - Result cells: Dynamic input theo dataType
  - Weight cells: Decimal input (0.0 - 1.0)
  - Enabled: Checkbox (disabled rows hiển thị strikethrough + nền xám)
  - Row number column (auto)
  - Row context menu (right-click): Insert Above, Insert Below, Duplicate, Delete, Enable/Disable, Move Up, Move Down
- **Otherwise row (nền `#EEEEEE` xám):**
  - Chỉ có result cells (condition cells hiển thị "Otherwise" merged)
- Hỗ trợ: Copy-paste từ Excel, Ctrl+C/V, multi-cell select, drag-fill
- Column resize (drag header border)
- Sort: click header → sort rows theo column
- Drag-drop reorder rows

**Tab 2: Results**
- `returnType` (Radio: Single Value / Page / Page List)
- `allowMultipleResults` (Toggle — chỉ cho ALL_HITS)
- Bảng result columns chi tiết: Property, Data Type, Default Value, Allowed Values (comma-separated), Label

**Tab 3: Test**
- Form nhập giá trị cho mỗi condition column (dynamic controls)
- Nút "Evaluate" (primary)
- Result panel:
  - Matched row(s) highlighted trong bảng (green border)
  - Result values hiển thị lớn, rõ ràng
  - Evaluation trace: "Row 3 matched: Age BETWEEN 18-30 → RiskLevel = LOW"
- Nút "Test All Rows" — chạy test cho mỗi row, hiển thị coverage

**Tab 4: Parameters**
- Bảng: Name, Data Type, Required, Default Value

**Tab 5: History** — Shared component
**Tab 6: Usage** — Shared component

#### O6-C: Validation Rules

1. Phải có ≥ 1 condition column và ≥ 1 result column
2. Phải có ≥ 1 row (hoặc otherwise row)
3. BETWEEN operator: value1 < value2
4. WEIGHTED: mỗi row phải có weight > 0
5. Property references phải tồn tại trong class context
6. Result values phải compatible với result column dataType
7. Allowed values (nếu set): result values phải nằm trong allowed values

---

## Design

# Rule-Declare-DecisionTable — Decision Table Evaluation

> Extracted from design.md §4, §23 (G8). Module: `pega-decision`

## Rule Type
- `rule_type`: `Rule-Declare-DecisionTable`
- `applies_to`: any class

## JSONB Content Schema

```java
public record DecisionTableContent(
    String evaluationStrategy,    // FIRST_HIT, ALL_HITS, WEIGHTED
    List<ConditionColumn> conditionColumns,
    List<ResultColumn> resultColumns,
    List<DecisionRow> rows,
    DecisionRow otherwiseRow,
    String returnType             // SINGLE_VALUE, PAGE, PAGE_LIST
) {}

public record ConditionColumn(String id, String property, String operator, String label) {}
public record ResultColumn(String id, String property, String dataType, String label) {}
public record DecisionRow(String id, int order, Map<String,Object> conditions,
    Map<String,Object> results, BigDecimal weight, boolean enabled) {}
```

```json
{
  "evaluationStrategy": "FIRST_HIT",
  "conditions": [
    { "column": "creditScore", "operator": ">=", "type": "INTEGER" },
    { "column": "loanAmount", "operator": "<=", "type": "DECIMAL" }
  ],
  "resultsColumn": "riskLevel",
  "rows": [
    { "conditions": [750, 500000], "result": "LOW" },
    { "conditions": [650, 200000], "result": "MEDIUM" },
    { "conditions": [0, 999999999], "result": "HIGH" }
  ],
  "defaultReturn": "HIGH"
}
```

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/v1/decisions/table/{name}/evaluate` | Evaluate decision table |

## Service Interface

```java
public interface DecisionService {
    Object evaluateDecisionTable(String ruleName, String className, Map<String, Object> inputs);
}
```

## Evaluation Strategies
- `FIRST_HIT`: Return first matching row (top-down)
- `ALL_HITS`: Return all matching rows
- `WEIGHTED`: Score-based, return highest weighted match

## Designer Screen
- Spreadsheet/grid: condition columns (left), result columns (right)
- Drag-drop row reordering (priority)
- Test panel: input values → evaluate → show result

## Related Properties
- Property 5: Decision Table Evaluation — FIRST_HIT Strategy


---

## Cross-Rule Interactions

### Outbound (This Rule Calls)

| Target Rule | Mechanism | Data Flow |
|-------------|-----------|-----------|
| **When Rule** | Condition column evaluation | Each condition column compares input property against row value using operator. |

### Inbound (Called By)

| Caller | When | Context |
|--------|------|---------|
| **Flow** (DecisionShape) | Flow reaches DecisionShape | Clipboard properties as inputs. Result determines which connector to follow. |
| **Strategy** (Score component) | NBA evaluation | Candidate properties as inputs. Score result used for ranking. |
| **Activity** | Evaluate step | Explicit evaluation with parameter mapping. Result stored in clipboard. |
| **Declare Expression** | Computed value | Expression references DT result. Auto-recalculates when inputs change. |

### Evaluation Strategies

| Strategy | Behavior | Use Case |
|----------|----------|----------|
| FIRST_HIT | Return first matching row. Stop evaluation. | Most common. Risk assessment, routing rules. |
| ALL_HITS | Return all matching rows as list. | Multi-result: applicable discounts, all matching policies. |
| WEIGHTED | Return weighted result based on row weights. | Scoring: credit risk with weighted factors. |

### Error Handling
- No rows match → return `defaultReturn` value (never null)
- Missing input property → condition evaluates to false (row skipped)
- Invalid operator → evaluation error logged, row skipped
- Empty table (0 rows) → return `defaultReturn`

### Performance
- Row order matters for FIRST_HIT (put most common cases first → fewer evaluations)
- Caffeine cache for frequently evaluated tables (key: inputs hash)
- Circumstance-based specialization: different table per context (region, product type)
- Otherwise row (last row, no conditions) = guaranteed fallback

### E2E Test Coverage
- `features/cross-rule/decision-composition.feature` — 6 scenarios
- Per-spec tests: `features/cross-rule-per-spec/rule-declare-decisiontable-cross-rule.feature`
