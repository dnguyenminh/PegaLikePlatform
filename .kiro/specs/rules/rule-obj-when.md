# Rule-Obj-When — When Rules (Boolean Conditions)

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

### Yêu Cầu C2: Flow Designer (BPMN Canvas)

**User Story:** Là một Business Analyst, tôi muốn có màn hình thiết kế Flow trực quan với canvas kéo thả BPMN, để vẽ sơ đồ luồng xử lý nghiệp vụ.

#### Tiêu Chí Chấp Nhận

> **Tham khảo Pega — Flow Designer Canvas:**
![Flow Designer — Chi tiết sơ đồ luồng với routing configuration và shape properties](../../../screenshots/75-flow-designer-detail.png)

1. THE Flow_Designer SHALL hiển thị BPMN canvas với khả năng kéo thả (drag-drop) các Shape từ palette bên trái. Palette phải tổ chức Shape theo 3 nhóm có thể collapse/expand.
2. THE Flow_Designer SHALL hỗ trợ đầy đủ 37 loại Shape theo Pega Infinity '25 (Ref: KB #5773 — Process shapes), tổ chức thành 3 nhóm:

   **General (11 shapes):**
   - Start ▶ — Điểm bắt đầu Process
   - End ⏹ — Điểm kết thúc Process
   - Assignment 👤 — Tạo task cho user (Worklist/Workbasket)
   - Decision ◆ — Rẽ nhánh theo When Rule
   - Sub-Process ☐ — Gọi Process khác
   - Utility ⚙ — Gọi Activity/Automation (Dev Studio only)
   - Split Join ⑃ — Tạo nhiều Subprocess song song (Dev Studio only)
   - Split for Each ⇉ — Tạo nhiều instance cùng Subprocess (Dev Studio only)
   - Integrator 🔌 — Kết nối hệ thống ngoài (Dev Studio only)
   - Swimlane ≡ — Nhóm shapes theo organizational unit (Dev Studio only)
   - Annotation 📝 — Ghi chú không ảnh hưởng flow

   **Automations (22 shapes):**
   - Approval ✅ — Route Case cho reviewer phê duyệt (single/cascading/authority matrix)
   - Send Email 📧 — Gửi email cho work parties
   - Send Notification 🔔 — Gửi notification qua nhiều channel
   - Create Case 📋 — Tạo child Case hoặc top-level Case
   - Run Data Transform 🔄 — Gọi Data Transform để mapping dữ liệu
   - Change to Stage ⏭ — Chuyển Case đến Stage cụ thể
   - Change Next Stage ⏩ — Chuyển Case đến Stage tiếp theo
   - Change Prev Stage ⏪ — Quay lại Stage trước
   - Wait ⏳ — Tạm dừng Process theo thời gian hoặc điều kiện
   - Post to Pulse 💬 — Đăng message lên Pulse social stream
   - Attach Content 📎 — Đính kèm file/URL vào Case
   - Create PDF 📄 — Tạo PDF từ Section và đính kèm vào Case
   - Generate Document 📃 — Sinh document từ template Word
   - Search Duplicates 🔍 — Tìm Case trùng lặp
   - Update a Case ✏️ — Cập nhật Case hoặc child Cases
   - Push Notification 📱 — Gửi push notification đến mobile
   - Load Data Page 📥 — Preload Data Page (Dev Studio only)
   - Save Data Page 📤 — Lưu Data Page (Dev Studio only)
   - Run in Background ⚡ — Chạy activity bất đồng bộ qua queue processor
   - Agent (GenAI) 🤖 — Chạy Pega GenAI Agent Rule
   - GenAI Connect 🧠 — Gọi Generative AI Rule
   - Questionnaire ❓ — Chạy questionnaire child Case

   **Conversation (4 shapes):**
   - Ask a Question ❔ — Hỏi user câu hỏi trong chatbot
   - Send a Message 💭 — Hiển thị text message cho user
   - Conversation Flow 🗨️ — Bắt đầu conversation Process khác
   - Custom Event ⚡ — Trigger custom client-side event
3. THE Flow_Designer SHALL hỗ trợ vẽ Connector giữa các Shape bằng cách kéo từ output port của Shape nguồn đến input port của Shape đích.
4. WHEN người dùng click vào một Shape, THE Flow_Designer SHALL mở Properties Panel bên phải để cấu hình thuộc tính riêng cho từng loại Shape:
   - **Assignment**: Assign To (Operator/Work Queue)
   - **Decision**: When Rule reference
   - **SubProcess**: Sub-Flow Name
   - **Wait**: Wait Duration (minutes)
   - **Approval**: Approver, Approval Type (Single/Cascading/Authority Matrix)
   - **Send Email**: To (Participants), Correspondence rule
   - **Send Notification**: Notification Rule
   - **Create Case**: Case Type, Relationship (Child/Top-level/Spin-off)
   - **Run Data Transform**: Data Transform name
   - **Change to Stage**: Target Stage name
   - **Post to Pulse**: Message text
   - **Attach Content**: Attachment Category
   - **Create PDF**: Section Name
   - **Generate Document**: Document Template
   - **Search Duplicates**: Match Criteria
   - **Update Case**: Target Case, Property to Update
   - **Load/Save Data Page**: Data Page name
   - **Run in Background**: Activity name
   - **Agent (GenAI)**: Agent Rule name
   - **GenAI Connect**: GenAI Connect Rule name
   - **Questionnaire**: Questionnaire name
   - **Integrator**: Connector Activity
   - **Conversation shapes**: Question Text / Message Text / Conversation Process
5. WHEN người dùng click vào một Connector, THE Flow_Designer SHALL cho phép cấu hình When Rule (điều kiện rẽ nhánh) cho Connector đó.
6. THE Flow_Designer SHALL hỗ trợ zoom in/out, pan, auto-layout, và snap-to-grid.
7. THE Flow_Designer SHALL lưu toàn bộ sơ đồ thành JSON payload tương thích với `Rule-Obj-Flow` schema, bao gồm shapes (id, type, coordinates) và connectors (from, to, whenRule).
8. THE Flow_Designer SHALL hiển thị validation errors trực tiếp trên canvas (ví dụ: Shape không có Connector đầu ra, Decision không có nhánh).
8a. THE Flow_Designer SHALL hỗ trợ thêm Step vào Process thông qua nút "+ Step" hoặc "Step" button trên canvas, hiển thị dropdown menu với 6 loại Step type theo Pega Infinity '25: **Collect information**, **Approve/Reject**, **Multi-step Form**, **More > Processes** (subprocess), **More > User action**, **More > Automations** (send email, create child case, attach content, create PDF, run agent, post message, populate data transform, move to stage, pause/resume process, find duplicates...). **(Ref: KB #5642 — Adding Steps to Processes, KB #5848 — Step types)**
8b. WHEN người dùng thêm Approve/Reject Step, THE Flow_Designer SHALL tự động tạo Alternate Stage trong Case Lifecycle. **(Ref: KB #5642)**
8c. THE Flow_Designer SHALL có thể được mở trực tiếp từ Case Type Designer (C1) bằng cách click vào tên Process trên Workflow canvas.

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

### Yêu Cầu G10: Rule-Obj-When — When Rule

**Rule Type:** `Rule-Obj-When`
**Nhóm:** Decision & Logic
**Mục đích:** Định nghĩa quy tắc Boolean — trả về true/false dựa trên biểu thức logic. When Rule được dùng rộng rãi trong Flow (Decision shapes), Visibility conditions, Validation, và Declare Expressions.

> **Tham khảo Pega — When Rule Instance List & Designer (tất cả tabs):**
![When Rule Designer — Tab Advanced hiển thị Logic String (A AND B OR C) và Conditions map](../../../screenshots/G-EXT-028-when-rule-designer-advanced-tab.png)
![When Rule — Tab Parameters hiển thị: Input parameters](../../../screenshots/G-EXT-030-when-rule-designer-parameters-tab.png)
![When Rule — Tab Test Cases hiển thị: Unit test configuration](../../../screenshots/when-rule-test-cases-tab.png)

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `expressionType` | ENUM(`SIMPLE`, `ADVANCED`) | Có | Loại biểu thức |
| `simpleConditions` | Array\<SimpleCondition\> | Không | Điều kiện đơn giản (cho SIMPLE mode) |
| `simpleConditions[].property` | String | Có | Property reference |
| `simpleConditions[].operator` | ENUM(`EQUALS`, `NOT_EQUALS`, `GREATER_THAN`, `LESS_THAN`, `GREATER_EQUAL`, `LESS_EQUAL`, `IS_BLANK`, `IS_NOT_BLANK`, `IS_TRUE`, `IS_FALSE`, `CONTAINS`, `STARTS_WITH`, `ENDS_WITH`, `IN`) | Có | Toán tử |
| `simpleConditions[].value` | String | Không | Giá trị so sánh (literal hoặc property ref) |
| `simpleConditions[].valueType` | ENUM(`LITERAL`, `PROPERTY`, `PARAM`) | Có | Loại giá trị |
| `logicString` | String | Không | Logic kết hợp (VD: `(A AND B) OR C`) |
| `advancedExpression` | String | Không | Biểu thức nâng cao (cho ADVANCED mode) — Spring Expression Language (SpEL) |
| `parameters` | Array\<WhenParam\> | Không | Tham số đầu vào |
| `parameters[].name` | String | Có | Tên tham số |
| `parameters[].dataType` | String | Có | Kiểu dữ liệu |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Condition** — Builder điều kiện (giao diện chính)
- Tab 2: **Parameters** — Tham số
- Tab 3: **Test** — Test when rule

**Layout Chi Tiết:**

**Tab Condition (giao diện chính):**
- **Mode toggle** phía trên: Simple | Advanced
- **Simple Mode:**
  - Bảng conditions: mỗi row là một condition (A, B, C...)
    - Cột 1: Label (auto: A, B, C...)
    - Cột 2: Property (PropertyPicker)
    - Cột 3: Operator (Dropdown)
    - Cột 4: Value (Dynamic input — Text/Number/PropertyPicker/Dropdown tùy operator)
    - Cột 5: Value Type (Radio: Literal / Property / Parameter)
  - Nút "+ Add Condition"
  - **Logic String builder** bên dưới: Text input với autocomplete cho A, B, C, AND, OR, NOT, (, )
  - Preview: Hiển thị logic string dạng human-readable (VD: "Age > 18 AND Income >= 10000000")
- **Advanced Mode:**
  - **CodeEditor** (Monaco Editor) cho SpEL expression
  - Syntax highlighting cho SpEL
  - Autocomplete cho property names và built-in functions
  - Validation real-time (highlight lỗi cú pháp)

**Tab Parameters:**
- Bảng: Name, Data Type, Default Value

**Tab Test:**
- Form nhập giá trị cho properties và parameters
- Nút "Evaluate"
- Kết quả: TRUE ✅ hoặc FALSE ❌ (lớn, rõ ràng)
- Hiển thị chi tiết: mỗi condition A, B, C... đánh giá true/false

**Validation Rules:**
- SIMPLE mode: phải có ít nhất 1 condition
- SIMPLE mode: `logicString` phải reference đúng labels (A, B, C...) đã định nghĩa
- ADVANCED mode: `advancedExpression` phải là SpEL hợp lệ
- Property references phải tồn tại trong class context

---

### O10: Rule-Declare-When — When Rule (Production-Ready)

**Rule Type:** `Rule-Declare-When`
**Nhóm:** Decision
**Pega Equivalent:** `Rule-Declare-When` (Records > Decision > When)
**React Component:** `<WhenRuleDesigner />`
**Route:** `/studio/rule/Rule-Declare-When/{id}`

#### O10-A: JSONB Content Schema Đầy Đủ

```json
{
  "$schema": "Rule-Declare-When",
  "description": "",
  "logicType": "SIMPLE",
  "simpleConditions": [
    {
      "id": "cond-1",
      "order": 1,
      "property": ".Status",
      "operator": "EQUALS",
      "value": "Open",
      "valueType": "LITERAL",
      "comparisonProperty": null,
      "logicalOperator": "AND"
    },
    {
      "id": "cond-2",
      "order": 2,
      "property": ".Priority",
      "operator": "IN",
      "value": "HIGH,URGENT",
      "valueType": "LITERAL",
      "comparisonProperty": null,
      "logicalOperator": "AND"
    }
  ],
  "advancedExpression": null,
  "referencedWhens": [],
  "parameters": [],
  "invertResult": false,
  "cacheable": true,
  "cacheScope": "REQUESTOR",
  "pxObjClass": "Rule-Declare-When"
}
```

**Bảng Properties Chi Tiết:**

| # | Property | Kiểu | Bắt Buộc | Mặc Định | Pega Field | Mô Tả |
|---|----------|------|----------|----------|------------|-------|
| 1 | `logicType` | ENUM(`SIMPLE`, `ADVANCED`, `COMPOSITE`) | Có | `SIMPLE` | `pyLogicType` | Chế độ logic |
| 2 | `simpleConditions` | Array\<Condition\> | Có* | `[]` | — | Danh sách điều kiện (SIMPLE mode) |
| 3 | `simpleConditions[].property` | String | Có | — | `pyProperty` | Property cần đánh giá |
| 4 | `simpleConditions[].operator` | ENUM(`EQUALS`, `NOT_EQUALS`, `GREATER_THAN`, `LESS_THAN`, `GREATER_EQUAL`, `LESS_EQUAL`, `BETWEEN`, `IN`, `NOT_IN`, `IS_TRUE`, `IS_FALSE`, `IS_BLANK`, `IS_NOT_BLANK`, `STARTS_WITH`, `ENDS_WITH`, `CONTAINS`, `NOT_CONTAINS`) | Có | — | `pyOperator` | Toán tử |
| 5 | `simpleConditions[].value` | String | Có* | — | `pyValue` | Giá trị so sánh |
| 6 | `simpleConditions[].valueType` | ENUM(`LITERAL`, `PROPERTY`, `PARAM`, `EXPRESSION`) | Có | `LITERAL` | — | Loại giá trị |
| 7 | `simpleConditions[].comparisonProperty` | String | Không | `null` | — | Property so sánh (khi valueType=PROPERTY) |
| 8 | `simpleConditions[].logicalOperator` | ENUM(`AND`, `OR`) | Có | `AND` | — | Toán tử logic nối với condition tiếp theo |
| 9 | `advancedExpression` | String | Có* | `null` | `pyExpression` | Biểu thức logic tự do (ADVANCED mode) |
| 10 | `referencedWhens` | Array\<WhenRef\> | Không | `[]` | — | Tham chiếu When rules khác (COMPOSITE mode) |
| 11 | `invertResult` | Boolean | Có | `false` | `pyInvertResult` | Đảo ngược kết quả (NOT) |
| 12 | `cacheable` | Boolean | Có | `true` | `pyCacheable` | Cho phép cache kết quả |
| 13 | `cacheScope` | ENUM(`REQUESTOR`, `NODE`, `THREAD`) | Không | `REQUESTOR` | `pyCacheScope` | Phạm vi cache |
| 14 | `parameters` | Array\<Param\> | Không | `[]` | — | Tham số đầu vào |

#### O10-B: Designer Screen — Tab-by-Tab Layout

**Tổng quan:** 5 tabs. Giao diện chính có 3 chế độ: Simple, Advanced, Composite.

**Tab 1: Condition (giao diện chính)**

*Toolbar:*
- `logicType` (Radio group: 📋 Simple / ✏️ Advanced / 🔗 Composite)
- Separator |
- `invertResult` (Toggle: "NOT — Invert result")
- Separator |
- `cacheable` (Toggle: "Cache result"), `cacheScope` (Dropdown, chỉ hiện khi cacheable=true)

*Simple Mode (mặc định):*
- **Condition Builder (visual):**
  - Mỗi condition = 1 row:
    - Logical operator badge (AND/OR — click để toggle, nền `#E3F2FD`)
    - Property (PropertyPicker — autocomplete)
    - Operator (Dropdown — danh sách 18 operators)
    - Value input (dynamic theo operator):
      - EQUALS/NOT_EQUALS: Text/Number/Date input
      - BETWEEN: 2 inputs (from, to)
      - IN/NOT_IN: Multi-value chips input
      - IS_TRUE/IS_FALSE/IS_BLANK/IS_NOT_BLANK: không có value input
      - STARTS_WITH/ENDS_WITH/CONTAINS: Text input
    - Value Type toggle (📝 Literal / 🔗 Property / ⚙️ Param / 📐 Expression)
    - Delete button (🗑️)
  - "+ Add Condition" button ở cuối
  - Drag-drop reorder conditions
  - Grouping: chọn nhiều conditions → "Group" → tạo nested group với AND/OR
- **Preview panel (bên phải, 30%):**
  - Hiển thị logic string: `.Status == "Open" AND .Priority IN ("HIGH", "URGENT")`
  - Auto-update khi thay đổi conditions

*Advanced Mode:*
- **Expression Editor (full-width):**
  - Code editor (Monaco) với syntax highlighting
  - Autocomplete cho property paths, operators, functions
  - Syntax: `.Property == "value" AND (.Amount > 1000 OR .Type == "VIP")`
  - Validation real-time (red underline cho lỗi)
- **Property palette (bên phải):** Danh sách properties có thể kéo vào editor

*Composite Mode:*
- **When Rule References:**
  - Bảng: When Rule (RuleReference picker), Logical Operator (AND/OR/NOT)
  - "+ Add When Reference" button
  - Preview: `WhenIsVIP AND NOT WhenIsBlocked`

**Tab 2: Parameters**
- Bảng: Name, Data Type, Required, Default Value
- "+ Add Parameter" button

**Tab 3: Test**
- Form nhập giá trị cho mỗi property trong conditions (dynamic controls)
- Nút "Evaluate" (primary)
- Result: ✅ TRUE hoặc ❌ FALSE (lớn, rõ ràng)
- Evaluation trace: từng condition đã đánh giá, kết quả từng condition
- Nếu invertResult=true: hiển thị "Original: TRUE → Inverted: FALSE"

**Tab 4: History** — Shared component
**Tab 5: Usage** — Shared component

#### O10-C: Validation Rules

1. SIMPLE mode: phải có ≥ 1 condition
2. Mỗi condition phải có property và operator
3. Operator yêu cầu value: phải có value (trừ IS_TRUE, IS_FALSE, IS_BLANK, IS_NOT_BLANK)
4. BETWEEN: phải có 2 values
5. IN/NOT_IN: phải có ≥ 1 value
6. ADVANCED mode: expression phải hợp lệ (parseable)
7. COMPOSITE mode: phải có ≥ 1 When reference
8. Referenced When rules phải tồn tại
9. Property references phải tồn tại trong class context

---

## Design

# Rule-Obj-When — When Rules (Boolean Conditions)

> Extracted from design.md §23 (G10). Module: `pega-decision`

## Rule Type
- `rule_type`: `Rule-Obj-When`
- `applies_to`: any class

## JSONB Content Schema

```java
public record WhenRuleContent(
    String expressionType,        // SIMPLE, ADVANCED
    List<SimpleCondition> simpleConditions,
    String logicString,           // "(A AND B) OR C"
    String advancedExpression     // SpEL
) {}

public record SimpleCondition(String label, String property, String operator,
    String value, String valueType) {}
// valueType: LITERAL, PROPERTY, PARAM
```

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/v1/decisions/when/{name}/evaluate` | Evaluate when rule → boolean |

## Service Interface

```java
boolean evaluateWhenRule(String ruleName, String className, Map<String, Object> context);
```

## Usage Contexts
- Flow connector conditions
- Visibility conditions (UI sections/fields)
- Validation rules
- Stage entrance/skip criteria
- ABAC policy conditions

## Designer Screen
- Condition builder: property picker, operator dropdown, value input
- Logic string editor: "(A AND B) OR C"
- Advanced mode: SpEL expression editor
- Test panel: input context → evaluate → true/false

## Related Properties
- Property 6: When Rule Boolean Evaluation


---

## Cross-Rule Interactions

### Outbound (This Rule Calls)
- _(none — When Rule is a leaf evaluation rule, it only reads clipboard properties)_

### Inbound (Called By)

| Caller | When | Context |
|--------|------|---------|
| **Flow** (DecisionShape) | Connector whenExpression | Evaluates to choose which branch to follow. |
| **Activity** (Branch step) | Step whenCondition | Evaluates to decide whether to execute step or jump. |
| **Section** (field visibility) | visibilityCondition | Evaluates to show/hide field dynamically. |
| **Validation Rule** | Condition reference | Evaluates to determine if validation passes. |
| **Declare Constraint** | Constraint condition | Evaluates to check if property value is valid. |
| **FlowAction** (connector) | Connector condition | Evaluates to determine which flow path after action. |
| **DataTransform** (conditional) | Action whenCondition | Evaluates to decide if DT action executes. |
| **Navigation** | Navigation condition | Evaluates to determine if navigation link is visible. |
| **DecisionTable** | Condition column | When Rule logic reused in DT condition evaluation. |

### Expression Types
- SIMPLE: property-operator-value conditions with AND/OR logic string
- ADVANCED: SpEL expression for complex logic

### Error Handling
- When Rule not found → caller handles (usually treats as false)
- Invalid expression → evaluates to false, warning logged
- Missing property → condition evaluates to false

### Performance
- When Rules are lightweight (no DB calls, pure expression evaluation)
- Cached by Rule Resolution (Caffeine L1 cache)
- Circumstance-based: different When Rule per context

### E2E Test Coverage
- `features/cross-rule/decision-composition.feature` — When Rule in DT/Flow
- `features/cross-rule/ui-data-binding.feature` — When Rule for field visibility
- `features/cross-rule/declarative-triggers.feature` — When Rule in Constraint
- Per-spec tests: `features/cross-rule-per-spec/rule-obj-when-cross-rule.feature`
