# Rule-Declare-Expression — Computed Properties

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

### Yêu Cầu D7: Bước 7 — Định Nghĩa Business Rules

**User Story:** Là một Business Analyst, tôi muốn định nghĩa business rules (Decision Tables, When Rules, Expressions), để tách biệt logic nghiệp vụ khỏi luồng xử lý.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ tạo Decision Table cho các quyết định dạng bảng (ví dụ: xác định mức rủi ro dựa trên credit score và loan amount).
2. THE BPM_Platform SHALL hỗ trợ tạo When Rule cho các điều kiện Boolean (ví dụ: IsVipCustomer, IsHighValueLoan).
3. THE BPM_Platform SHALL hỗ trợ tạo Declare Expression cho các tính toán tự động (ví dụ: TotalPrice = Quantity × UnitPrice).
4. THE BPM_Platform SHALL hỗ trợ tạo Map Value cho ma trận quyết định 1D/2D (ví dụ: lãi suất theo mức rủi ro và kỳ hạn).
5. WHEN Decision Table/When Rule được tham chiếu trong Flow, THE BPM_Platform SHALL validate rằng Rule tồn tại và áp dụng cho đúng class.

---

### Yêu Cầu G11: Rule-Declare-Expressions — Declare Expression

**Rule Type:** `Rule-Declare-Expressions`
**Nhóm:** Decision & Logic
**Mục đích:** Định nghĩa biểu thức tính toán tự động — khi property nguồn thay đổi, property đích được tính lại tự động (reactive/forward-chaining). Tương đương computed property hoặc formula field.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `targetProperty` | String | Có | Property nhận kết quả tính toán |
| `expressionType` | ENUM(`SIMPLE`, `CUSTOM`) | Có | Loại biểu thức |
| `simpleExpression` | Object | Không | Biểu thức đơn giản |
| `simpleExpression.function` | ENUM(`SUM`, `AVERAGE`, `COUNT`, `MAX`, `MIN`, `CONCAT`, `SUBTRACT`, `MULTIPLY`, `DIVIDE`) | Có | Hàm tính toán |
| `simpleExpression.sourceProperties` | Array\<String\> | Có | Danh sách properties nguồn |
| `customExpression` | String | Không | Biểu thức tùy chỉnh (SpEL) |
| `changeTracking` | ENUM(`WHENEVER_USED`, `WHENEVER_CHANGED`) | Có | Thời điểm tính lại |
| `precedence` | Integer | Không | Thứ tự ưu tiên khi nhiều expressions cùng target |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Expression** — Cấu hình biểu thức (giao diện chính)
- Tab 2: **Test** — Test expression

**Layout Chi Tiết:**

**Tab Expression (giao diện chính):**
- Section "Target": `targetProperty` (PropertyPicker)
- Section "Expression Type": Toggle Simple | Custom
- **Simple Mode:**
  - `simpleExpression.function` (Dropdown với icon: Σ SUM, x̄ AVERAGE, # COUNT, ↑ MAX, ↓ MIN, ⊕ CONCAT...)
  - `simpleExpression.sourceProperties` (Multi-select PropertyPicker)
  - Preview: Hiển thị formula dạng readable (VD: "TotalIncome = SUM(Salary, Bonus, Allowance)")
- **Custom Mode:**
  - CodeEditor (Monaco) cho SpEL expression
  - Autocomplete cho property names
- Section "Change Tracking": `changeTracking` (Radio: Whenever Used / Whenever Changed)
- Section "Precedence": `precedence` (Number input)

**Tab Test:**
- Form nhập giá trị cho source properties
- Nút "Calculate"
- Hiển thị kết quả target property

**Validation Rules:**
- `targetProperty` phải tồn tại và không phải read-only
- SIMPLE mode: `sourceProperties` phải có ít nhất 1 property
- SIMPLE mode: function phải compatible với data types (VD: SUM chỉ cho numeric)
- CUSTOM mode: SpEL expression phải hợp lệ
- Không cho phép circular dependency (A depends on B depends on A)

---

## Design

# Rule-Declare-Expression — Declare Expression (Computed Properties)

> Extracted from design.md §23 (G11). Module: `pega-decision`

## Rule Type
- `rule_type`: `Rule-Declare-Expression`
- `applies_to`: any class

## JSONB Content Schema

```java
public record DeclareExpressionContent(
    String targetProperty,
    String expressionType,        // SIMPLE, CUSTOM
    SimpleExpression simpleExpression,
    String customExpression,      // SpEL
    String changeTracking         // WHENEVER_USED, WHENEVER_CHANGED
) {}

public record SimpleExpression(String function, List<String> sourceProperties) {}
// function: SUM, AVERAGE, COUNT, MAX, MIN, CONCAT, SUBTRACT, MULTIPLY, DIVIDE
```

## Behavior
- Reactive: auto-recalculates when input properties change
- `WHENEVER_USED`: recalculate every time property is accessed
- `WHENEVER_CHANGED`: recalculate only when source properties change

## Designer Screen
- Target property picker
- Expression type toggle (Simple/Custom)
- Simple: function dropdown + source property list
- Custom: SpEL editor with autocomplete


---

## Cross-Rule Interactions

### Outbound
| Target | Mechanism |
|--------|-----------|
| **DecisionTable** | Expression can reference DT result as computed value source |

### Inbound
| Caller | When |
|--------|------|
| **Property change** | Auto-recalculates when any dependsOn property changes |

### Change Tracking
- WHENEVER_USED: recalculate every time target property is read
- WHEN_INPUTS_CHANGE: recalculate only when dependsOn properties change (more efficient)

### Expression Types
- SIMPLE: function(sourceProperties) — SUM, AVG, COUNT, MAX, MIN, CONCAT
- CUSTOM: SpEL expression for complex calculations

### Error Handling
- Source property null → expression result null
- Division by zero → error logged, result null
- Circular dependency → detected at save time, rejected

### Performance
- Forward chaining: change propagates through dependency graph
- Cached until inputs change

### E2E Coverage
- `features/cross-rule/declarative-triggers.feature`

### E2E Test Coverage
- Per-spec tests: `features/cross-rule-per-spec/rule-declare-expression-cross-rule.feature`
