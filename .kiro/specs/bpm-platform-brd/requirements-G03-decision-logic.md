### Yêu Cầu G8: Rule-Declare-DecisionTable — Bảng Quyết Định

**Rule Type:** `Rule-Declare-DecisionTable`
**Nhóm:** Decision & Logic
**Mục đích:** Định nghĩa bảng quyết định với các hàng điều kiện và cột kết quả. Hỗ trợ 3 chiến lược đánh giá: FIRST_HIT (trả về kết quả đầu tiên khớp), ALL_HITS (trả về tất cả kết quả khớp), WEIGHTED (tính điểm trọng số).

> **Tham khảo Pega — Decision Table Instance List & Designer (tất cả tabs):**

![Dev Studio — Danh sách Decision Table instances](../../../screenshots/G-EXT-020-decision-table-instance-list.png)

*Hình: Decision Table Instance List — Danh sách các Decision Table rules*

![Decision Table Designer — Table tab](../../../screenshots/G-EXT-021-decision-table-designer-table-tab.png)

*Hình: Decision Table Designer — Tab Table hiển thị: Evaluation Strategy, Condition columns, Result column, Rows*

![Decision Table Designer — Results tab](../../../screenshots/G-EXT-022-decision-table-results-tab.png)

*Hình: Decision Table Designer — Tab Results hiển thị: Result columns configuration*

![Decision Table — Parameters tab](../../../screenshots/decision-table-parameters-tab.png)

*Hình: Decision Table — Tab Parameters hiển thị: Input/Output parameters*

![Decision Table — Pages & Classes tab](../../../screenshots/decision-table-pages-classes-tab.png)

*Hình: Decision Table — Tab Pages & Classes hiển thị: Data context*

![Decision Table — Test Cases tab](../../../screenshots/decision-table-test-cases-tab.png)

*Hình: Decision Table — Tab Test Cases hiển thị: Unit test configuration*

![Decision Table — History tab](../../../screenshots/decision-table-history-tab.png)

*Hình: Decision Table — Tab History hiển thị: Audit log*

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

### Yêu Cầu G9: Rule-Declare-DecisionTree — Cây Quyết Định

**Rule Type:** `Rule-Declare-DecisionTree`
**Nhóm:** Decision & Logic
**Mục đích:** Định nghĩa cây quyết định với các nhánh điều kiện lồng nhau. Phù hợp cho logic phân nhánh phức tạp hơn Decision Table — mỗi nhánh có thể dẫn đến nhánh con hoặc kết quả cuối.

> **Tham khảo Pega — Decision Tree Instance List & Designer (tất cả tabs):**

![Dev Studio — Danh sách Decision Tree instances](../../../screenshots/G-EXT-023-decision-tree-instance-list.png)

*Hình: Decision Tree Instance List — Danh sách các Decision Tree rules*

![Decision Tree Designer — Tree tab](../../../screenshots/G-EXT-024-decision-tree-designer-tree-tab.png)

*Hình: Decision Tree Designer — Tab Decision hiển thị cây quyết định với các nhánh điều kiện lồng nhau*

![Decision Tree — Configuration tab](../../../screenshots/decision-tree-configuration-tab.png)

*Hình: Decision Tree — Tab Configuration hiển thị: Return type, Otherwise result*

![Decision Tree — Parameters tab](../../../screenshots/decision-tree-parameters-tab.png)

*Hình: Decision Tree — Tab Parameters hiển thị: Input/Output parameters*

![Decision Tree — Pages & Classes tab](../../../screenshots/decision-tree-pages-classes-tab.png)

*Hình: Decision Tree — Tab Pages & Classes hiển thị: Data context*

![Decision Tree — Test Cases tab](../../../screenshots/decision-tree-test-cases-tab.png)

*Hình: Decision Tree — Tab Test Cases hiển thị: Unit test configuration*

![Decision Tree — History tab](../../../screenshots/decision-tree-history-tab.png)

*Hình: Decision Tree — Tab History hiển thị: Audit log*

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `rootNode` | TreeNode | Có | Node gốc của cây |
| `rootNode.id` | String | Có | ID node |
| `rootNode.property` | String | Có | Property đánh giá |
| `rootNode.branches` | Array\<Branch\> | Có | Danh sách nhánh |
| `branches[].id` | String | Có | ID nhánh |
| `branches[].operator` | ENUM(`EQUALS`, `NOT_EQUALS`, `GREATER_THAN`, `LESS_THAN`, `GREATER_EQUAL`, `LESS_EQUAL`, `BETWEEN`, `IN`, `IS_BLANK`, `IS_NOT_BLANK`, `IS_TRUE`, `IS_FALSE`, `OTHERWISE`) | Có | Toán tử |
| `branches[].value` | Object | Không | Giá trị so sánh |
| `branches[].resultType` | ENUM(`RETURN_VALUE`, `SUB_TREE`) | Có | Loại kết quả: trả về giá trị hoặc tiếp tục cây con |
| `branches[].returnValue` | Object | Không | Giá trị trả về (khi RETURN_VALUE) |
| `branches[].subTree` | TreeNode | Không | Cây con (khi SUB_TREE) |
| `resultProperty` | String | Có | Property nhận kết quả cuối cùng |
| `resultDataType` | String | Có | Kiểu dữ liệu kết quả |
| `allowMultipleResults` | Boolean | Có | Cho phép nhiều kết quả |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Tree** — TreeView designer (giao diện chính)
- Tab 2: **Results** — Cấu hình kết quả
- Tab 3: **Test** — Test cây quyết định

**Layout Chi Tiết:**

**Tab Tree (giao diện chính):**
- **TreeView component** chiếm toàn bộ chiều rộng:
  - Root node hiển thị property đánh giá đầu tiên
  - Mỗi node hiển thị: Property name, icon expand/collapse
  - Mỗi branch hiển thị: Operator + Value → Result hoặc Sub-tree
  - Branches dạng indented list dưới mỗi node
  - Kết quả cuối (leaf) hiển thị với icon ✅ và giá trị trả về
  - OTHERWISE branch hiển thị cuối cùng với nền xám
- **Context menu** khi right-click node/branch:
  - Add Branch, Add Sub-tree, Edit, Delete, Move Up, Move Down
- **Properties Panel (Right Drawer)** khi select node:
  - Property (PropertyPicker)
  - Danh sách branches: Operator (Dropdown), Value (Dynamic input), Result Type (Radio)
  - Nếu RETURN_VALUE: Value input
  - Nếu SUB_TREE: Nested property picker
- Nút "+ Add Branch" ở cuối mỗi node
- Visual connector lines giữa nodes

**Tab Results:**
- `resultProperty` (PropertyPicker)
- `resultDataType` (Dropdown)
- `allowMultipleResults` (Toggle)

**Tab Test:**
- Form nhập giá trị cho properties xuất hiện trong cây
- Nút "Evaluate"
- Highlight path đã đi qua trong tree (nền xanh)
- Hiển thị kết quả cuối cùng

**Validation Rules:**
- Root node phải có ít nhất 1 branch
- Mỗi node phải có ít nhất 1 branch (không có dead-end)
- Nên có OTHERWISE branch ở mỗi level (warning nếu thiếu)
- `resultProperty` phải tồn tại
- Không cho phép cây sâu quá 10 levels (performance warning)

---

### Yêu Cầu G10: Rule-Obj-When — When Rule

**Rule Type:** `Rule-Obj-When`
**Nhóm:** Decision & Logic
**Mục đích:** Định nghĩa quy tắc Boolean — trả về true/false dựa trên biểu thức logic. When Rule được dùng rộng rãi trong Flow (Decision shapes), Visibility conditions, Validation, và Declare Expressions.

> **Tham khảo Pega — When Rule Instance List & Designer (tất cả tabs):**

![Dev Studio — Danh sách When Rule instances](../../../screenshots/G-EXT-027-when-rule-instance-list.png)

*Hình: When Rule Instance List — Danh sách các When rules*

![When Rule Designer — Advanced tab](../../../screenshots/G-EXT-028-when-rule-designer-advanced-tab.png)

*Hình: When Rule Designer — Tab Advanced hiển thị Logic String (A AND B OR C) và Conditions map*

![When Rule Designer — Conditions tab](../../../screenshots/G-EXT-029-when-rule-designer-conditions-tab.png)

*Hình: When Rule Designer — Tab Conditions hiển thị: property, operator, value cho mỗi condition*

![When Rule — Parameters tab](../../../screenshots/G-EXT-030-when-rule-designer-parameters-tab.png)

*Hình: When Rule — Tab Parameters hiển thị: Input parameters*

![When Rule — Pages & Classes tab](../../../screenshots/when-rule-pages-classes-tab.png)

*Hình: When Rule — Tab Pages & Classes hiển thị: Data context*

![When Rule — Test Cases tab](../../../screenshots/when-rule-test-cases-tab.png)

*Hình: When Rule — Tab Test Cases hiển thị: Unit test configuration*

![When Rule — History tab](../../../screenshots/when-rule-history-tab.png)

*Hình: When Rule — Tab History hiển thị: Audit log*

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

### Yêu Cầu G12: Rule-Obj-MapValue — Map Value

**Rule Type:** `Rule-Obj-MapValue`
**Nhóm:** Decision & Logic
**Mục đích:** Định nghĩa bảng ánh xạ giá trị đơn giản (lookup table). Dùng cho mapping 1-1 giữa giá trị đầu vào và đầu ra — đơn giản hơn Decision Table, phù hợp cho code tables, status mapping, category mapping.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `keyProperty` | String | Có | Property đầu vào (key) |
| `valueProperty` | String | Có | Property đầu ra (value) |
| `keyDataType` | String | Có | Kiểu dữ liệu key |
| `valueDataType` | String | Có | Kiểu dữ liệu value |
| `entries` | Array\<MapEntry\> | Có | Danh sách entries |
| `entries[].key` | String | Có | Giá trị key |
| `entries[].value` | String | Có | Giá trị value |
| `entries[].label` | String | Không | Nhãn hiển thị |
| `defaultValue` | String | Không | Giá trị mặc định khi không tìm thấy key |
| `caseSensitive` | Boolean | Có | So sánh key có phân biệt hoa/thường |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Mapping** — Bảng ánh xạ (giao diện chính)
- Tab 2: **Test** — Test mapping

**Layout Chi Tiết:**

**Tab Mapping (giao diện chính):**
- Section "Configuration": `keyProperty` (PropertyPicker), `valueProperty` (PropertyPicker), `caseSensitive` (Toggle), `defaultValue` (Text input)
- **Bảng mapping** spreadsheet-style:
  - Header: Key | Value | Label
  - Inline editable cells
  - Nút "+ Add Entry"
  - Nút "Import from CSV" — upload CSV file
  - Nút "Export to CSV"
  - Drag-drop reorder
  - Bulk delete (checkbox + Delete selected)
- Search/filter bar phía trên bảng

**Tab Test:**
- Input: Key value (Text input)
- Nút "Lookup"
- Output: Matched value, hoặc default value (với indicator)

**Validation Rules:**
- Phải có ít nhất 1 entry
- Key values phải unique (không trùng lặp)
- Key/Value data types phải consistent

---

### Nhóm 4: Data Transformation

---
