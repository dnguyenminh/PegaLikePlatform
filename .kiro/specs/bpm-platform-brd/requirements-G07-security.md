**Nhóm:** Security — RBAC
**Mục đích:** Định nghĩa quyền truy cập mức đối tượng (object-level) cho một Access Role trên một Class cụ thể. Kiểm soát ai được đọc/ghi/xóa/chạy trên từng loại dữ liệu.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `accessRole` | String | Có | Tên Access Role (VD: `LoanOfficer`) |
| `appliesToClass` | String | Có | Class áp dụng (VD: `FeCredit-LoanApp-Work`) |
| `permissions.read` | Integer (0-5) | Có | Quyền đọc (0=No, 5=Full) |
| `permissions.write` | Integer (0-5) | Có | Quyền ghi |
| `permissions.delete` | Integer (0-5) | Có | Quyền xóa |
| `permissions.executeActivities` | Integer (0-5) | Không | Quyền chạy Activities |
| `permissions.executeReports` | Integer (0-5) | Không | Quyền chạy Reports |
| `permissions.discover` | Integer (0-5) | Không | Quyền tìm kiếm |
| `propertyFilters` | Array\<Object\> | Không | Giới hạn quyền theo property |
| `propertyFilters[].property` | String | Có | Property name |
| `propertyFilters[].readLevel` | Integer (0-5) | Không | Read level cho property |
| `propertyFilters[].writeLevel` | Integer (0-5) | Không | Write level cho property |
| `conditionWhen` | String | Không | When rule — quyền chỉ áp dụng khi condition true |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Role, class
-

---

### Yêu Cầu G2: Rule-Obj-Property — Trường Dữ Liệu (Property Definition)

**Rule Type:** `Rule-Obj-Property`
**Nhóm:** Core Data Model
**Mục đích:** Định nghĩa một trường dữ liệu (property/field) gắn với một Class. Tương đương một cột trong bảng DB hoặc một field trên form.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `propertyName` | String | Có | Tên property (VD: `LoanAmount`) |
| `appliesTo` | String | Có | Class chứa property |
| `dataType` | ENUM(`TEXT`, `INTEGER`, `DECIMAL`, `BOOLEAN`, `DATE`, `DATETIME`, `PICKLIST`, `PAGE`, `PAGE_LIST`, `PAGE_GROUP`) | Có | Kiểu dữ liệu |
| `uiControl` | String | Không | Control hiển thị (VD: `TextInput`, `CurrencyAmount`, `DatePicker`) |
| `tableType` | ENUM(`SINGLE_VALUE`, `VALUE_LIST`, `VALUE_GROUP`, `PAGE`, `PAGE_LIST`, `PAGE_GROUP`) | Có | Cấu trúc lưu trữ |
| `maxLength` | Integer | Không | Độ dài tối đa (cho TEXT) |
| `defaultValue` | String | Không | Giá trị mặc định |
| `required` | Boolean | Không | Bắt buộc nhập |
| `pageClass` | String | Không | Class tham chiếu (cho PAGE/PAGE_LIST) |
| `picklistValues` | Array\<String\> | Không | Danh sách giá trị (cho PICKLIST) |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Tên, kiểu dữ liệu, class
- Tab 2: **Display** — UI control, format
- Tab 3: **Validation** — Ràng buộc

**Layout Chi Tiết:**

**Tab Definition:**
- `propertyName` (Text)
- `appliesTo` (ClassPicker)
- `dataType` (Dropdown)
- `tableType` (Dropdown — thay đổi theo dataType)
- `pageClass` (ClassPicker — chỉ hiện khi dataType=PAGE/PAGE_LIST)
- `defaultValue` (Text)

**Tab Display:**
- `uiControl` (Dropdown — lọc theo dataType: TextInput, Dropdown, DatePicker, CurrencyAmount, Checkbox...)
- Format pattern (Text — cho Date/Number)
- Label override (Text)

**Tab Validation:**
- `required` (Checkbox)
- `maxLength` (Number — cho TEXT)
- Min/Max value (Number — cho INTEGER/DECIMAL)
- Regex pattern (Text)
- Custom When rule (WhenRulePicker)

**Validation Rules:**
- `propertyName` phải unique trong `appliesTo` class
- Nếu `dataType` = PAGE/PAGE_LIST thì `pageClass` bắt buộc
- `maxLength` chỉ áp dụng cho TEXT

---

### Yêu Cầu G3: Rule-Declare-Pages — Data Page (Data Virtualization)

**Rule Type:** `Rule-Declare-Pages`
**Nhóm:** Core Data Model
**Mục đích:** Định nghĩa Data Page — cơ chế cache và virtualization dữ liệu. Data Page tự động load dữ liệu từ nguồn (REST, SQL, Activity) và cache theo scope.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Data Page (VD: `D_CustomerList`) |
| `structure` | ENUM(`PAGE`, `PAGE_LIST`) | Có | Cấu trúc trả về |
| `objectClass` | String | Có | Class của dữ liệu |
| `scope` | ENUM(`THREAD`, `REQUESTOR`, `NODE`) | Có | Phạm vi cache |
| `refreshStrategy.type` | ENUM(`RELOAD_IF_OLDER_THAN`, `RELOAD_ONCE_PER_INTERACTION`, `DO_NOT_RELOAD`) | Có | Chiến lược refresh |
| `refreshStrategy.minutes` | Integer | Không | Thời gian cache (phút) |
| `dataSource.type` | ENUM(`REST_CONNECTOR`, `SQL_CONNECTOR`, `ACTIVITY`, `DATA_TRANSFORM`, `REPORT_DEFINITION`) | Có | Loại nguồn dữ liệu |
| `dataSource.connectorName` | String | Không | Tên connector/activity |
| `dataSource.requestDataTransform` | String | Không | DataTransform chuẩn bị request |
| `dataSource.responseDataTransform` | String | Không | DataTransform xử lý response |
| `parameters` | Array\<Object\> | Không | Tham số đầu vào |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Tên, structure, class, scope
- Tab 2: **Data Source** — Nguồn dữ liệu
- Tab 3: **Parameters** — Tham số
- Tab 4: **Load Management** — Refresh strategy

**Layout Chi Tiết:**

**Tab Definition:**
- `name` (Text — prefix `D_` tự động)
- `structure` (Radio: Page / Page List)
- `objectClass` (ClassPicker)
- `scope` (Dropdown: Thread, Requestor, Node)

**Tab Data Source:**
- `dataSource.type` (Radio buttons — mỗi loại hiện form khác nhau)
- REST: `connectorName` (ConnectorPicker), request/response DataTransform
- SQL: `connectorName` (SQLConnectorPicker)
- Activity: `activityName` (ActivityPicker)
- Report: `reportName` (ReportPicker)

**Tab Parameters:**
- Bảng editable: Name | Type | Required | Default Value
- Nút "+ Add Parameter"

**Tab Load Management:**
- `refreshStrategy.type` (Dropdown)
- `refreshStrategy.minutes` (Number — chỉ hiện khi type=RELOAD_IF_OLDER_THAN)

**Validation Rules:**
- `name` phải bắt đầu bằng `D_`
- `objectClass` phải tồn tại
- `dataSource` phải có ít nhất connector hoặc activity

---

### Yêu Cầu G4: Rule-Obj-CaseType — Định Nghĩa Vòng Đời Case

**Rule Type:** `Rule-Obj-CaseType`
**Nhóm:** Case Management
**Mục đích:** Định nghĩa blueprint vòng đời của một Case — bao gồm Stages, Processes, Steps, status mapping. Đây là rule quan trọng nhất trong BPM.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Case Type (VD: `Work-Loan`) |
| `stages` | Array\<Object\> | Có | Danh sách Stages |
| `stages[].id` | String | Có | ID stage |
| `stages[].name` | String | Có | Tên stage |
| `stages[].transitionType` | ENUM(`AUTO`, `MANUAL`, `CONDITIONAL`) | Có | Loại chuyển tiếp |
| `stages[].processes` | Array\<Object\> | Có | Processes trong stage |
| `stages[].processes[].name` | String | Có | Tên process |
| `stages[].processes[].flowRule` | String | Có | Flow rule thực thi |
| `stages[].processes[].executionMode` | ENUM(`SEQUENTIAL`, `PARALLEL`) | Không | Chế độ chạy |
| `caseStatusMap` | Array\<String\> | Có | Danh sách status hợp lệ |
| `caseIdPrefix` | String | Không | Prefix cho Case ID (VD: `C-`) |
| `defaultSLA` | String | Không | SLA mặc định |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Workflow** — Visual pipeline designer (Stages → Processes → Steps)
- Tab 2: **Data Model** — Properties gắn với Case
- Tab 3: **Views** — Form builder cho các Steps
- Tab 4: **Settings** — SLA, Audit, Routing mặc định

**Layout Chi Tiết:**

**Tab Workflow (Giao diện chính):**
- **Life cycle canvas:** Kanban ngang, cuộn ngang
- **Stages:** Cột lớn, tiêu đề + loại chuyển tiếp, menu context (⋮)
- **Processes:** Bên trong Stage, xếp dọc, header hiển thị tên
- **Steps:** Card nhỏ trong Process, icon theo loại (👤 Assignment, ⚙️ Automation, ✅ Approval)
- Nút "+ Add Stage" cuối cùng bên phải
- Nút "+ Add Step" dưới mỗi Process
- **Context Panel (Right Drawer):** Click Stage/Process/Step → panel trượt ra cấu hình chi tiết

**Tab Data Model:**
- Bảng: Field Name | Type | ID | Required | Options
- Nút "+ Add Field"

**Tab Views:**
- Form Builder kéo thả
- Chọn fields hiển thị, Read-only/Required/Optional

**Tab Settings:**
- Case ID prefix, Default SLA, Audit toggle, Locking mode

**Validation Rules:**
- Phải có ít nhất 1 Stage
- Mỗi Stage phải có ít nhất 1 Process
- `caseStatusMap` phải bao gồm `New` và ít nhất 1 `Resolved-*`
- Status phải theo convention: New, Open, Pending-*, Resolved-*

---

### Yêu Cầu G5: Rule-Obj-Flow — Sơ Đồ Luồng BPMN

**Rule Type:** `Rule-Obj-Flow`
**Nhóm:** Process & Logic
**Mục đích:** Định nghĩa sơ đồ luồng xử lý (BPMN-like) — gồm các shapes (Start, Assignment, Decision, Subprocess, End) và connectors. Mỗi Process trong CaseType tham chiếu đến một Flow.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Flow |
| `caseTypeId` | String | Có | Case Type sở hữu |
| `startShape` | String | Có | ID shape bắt đầu |
| `shapes` | Array\<Object\> | Có | Danh sách shapes |
| `shapes[].id` | String | Có | ID shape |
| `shapes[].type` | ENUM(`START`, `END`, `ASSIGNMENT`, `DECISION`, `SUBPROCESS`, `UTILITY`, `SPLIT_JOIN`, `SPLIT_FOR_EACH`, `NOTIFY`, `WAIT`) | Có | Loại shape |
| `shapes[].coordinates` | Object{x,y} | Có | Vị trí trên canvas |
| `shapes[].router` | Object | Không | Routing config (cho ASSIGNMENT) |
| `shapes[].flowAction` | String | Không | FlowAction gắn với shape |
| `shapes[].sla` | String | Không | SLA rule |
| `shapes[].whenRule` | String | Không | Condition (cho DECISION) |
| `connectors` | Array\<Object\> | Có | Kết nối giữa shapes |
| `connectors[].id` | String | Có | ID connector |
| `connectors[].from` | String | Có | Shape nguồn |
| `connectors[].to` | String | Có | Shape đích |
| `connectors[].whenRule` | String | Không | Condition trên connector |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Diagram** — Visual BPMN canvas (kéo thả)
- Tab 2: **Properties** — Chi tiết shape đang chọn
- Tab 3: **Connectors** — Danh sách kết nối

**Layout Chi Tiết:**

**Tab Diagram (Giao diện chính):**
- Canvas SVG/HTML5 Canvas — kéo thả shapes
- Toolbar bên trái: Start, End, Assignment, Decision, Subprocess, Utility, Split/Join, Notify, Wait
- Kéo connector giữa 2 shapes
- Zoom in/out, Pan, Grid snap
- Mini-map góc phải dưới

**Tab Properties (Context Panel):**
- Hiện khi click shape trên canvas
- ASSIGNMENT: FlowAction picker, Router config (Worklist/Workbasket/Skill-based), SLA picker
- DECISION: When rule picker, connector labels (True/False)
- SUBPROCESS: Flow picker (chọn sub-flow)
- UTILITY: Activity picker

**Validation Rules:**
- Phải có đúng 1 START shape
- Phải có ít nhất 1 END shape
- Mọi shape phải reachable từ START
- DECISION phải có ít nhất 2 connectors ra (True/False)
- Không được có orphan shapes (không kết nối)

---

### Yêu Cầu G6: Rule-Obj-FlowAction — Hành Động Trong Assignment

**Rule Type:** `Rule-Obj-FlowAction`
**Nhóm:** Process & Logic
**Mục đích:** Định nghĩa hành động mà user thực hiện tại một Assignment step — bao gồm form hiển thị (Section), pre/post processing, và action buttons.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên FlowAction |
| `sectionName` | String | Có | Section (form) hiển thị |
| `preProcessing.dataTransform` | String | Không | DataTransform chạy trước khi hiện form |
| `preProcessing.activity` | String | Không | Activity chạy trước |
| `postProcessing.dataTransform` | String | Không | DataTransform chạy sau submit |
| `postProcessing.activity` | String | Không | Activity chạy sau |
| `actionButtons` | Array\<Object\> | Có | Danh sách nút hành động |
| `actionButtons[].label` | String | Có | Nhãn nút |
| `actionButtons[].action` | ENUM(`SUBMIT`, `REJECT`, `SAVE`, `CANCEL`, `CUSTOM`) | Có | Loại action |
| `actionButtons[].customActivity` | String | Không | Activity cho CUSTOM action |
| `validateForm` | Boolean | Không | Validate form trước submit |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Section, pre/post processing
- Tab 2: **Action Buttons** — Cấu hình nút
- Tab 3: **Validation** — Form validation rules

**Layout Chi Tiết:**

**Tab Definition:**
- `name` (Text)
- `sectionName` (SectionPicker — dropdown + preview)
- Pre-Processing: `dataTransform` (DataTransformPicker), `activity` (ActivityPicker)
- Post-Processing: `dataTransform` (DataTransformPicker), `activity` (ActivityPicker)

**Tab Action Buttons:**
- Bảng editable: Label | Action Type | Custom Activity | Icon
- Nút "+ Add Button"
- Drag-and-drop để sắp xếp thứ tự

**Tab Validation:**
- `validateForm` (Checkbox)
- Custom validate rule (ValidateRulePicker)

**Validation Rules:**
- `sectionName` phải tồn tại
- Phải có ít nhất 1 action button
- Nếu action=CUSTOM thì `customActivity` bắt buộc

---

### Yêu Cầu G7: Rule-Obj-Activity — Mã Xử Lý Tuần Tự

**Rule Type:** `Rule-Obj-Activity`
**Nhóm:** Process & Logic
**Mục đích:** Định nghĩa chuỗi các bước xử lý tuần tự (steps) — tương đương một hàm/method. Mỗi step gọi một method (Property-Set, Obj-Save, Connect-REST, v.v.).

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Activity |
| `parameters` | Array\<Object\> | Không | Tham số đầu vào |
| `parameters[].name` | String | Có | Tên tham số |
| `parameters[].type` | ENUM(`STRING`, `INTEGER`, `DECIMAL`, `BOOLEAN`, `DATE`, `PAGE`) | Có | Kiểu |
| `parameters[].required` | Boolean | Không | Bắt buộc |
| `steps` | Array\<Object\> | Có | Danh sách steps |
| `steps[].stepId` | String | Có | ID step |
| `steps[].method` | String | Có | Method gọi (VD: `Property-Set`, `Obj-Save`, `Connect-REST`) |
| `steps[].params` | Object | Không | Tham số cho method |
| `steps[].whenRule` | String | Không | Condition — chỉ chạy khi true |
| `steps[].jumpCondition.onException` | ENUM(`STOP`, `JUMP_TO_LATER_STEP`, `CONTINUE`) | Không | Xử lý lỗi |
| `steps[].jumpCondition.step` | String | Không | Step nhảy đến khi lỗi |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Parameters** — Khai báo tham số
- Tab 2: **Steps** — Bảng steps (dạng spreadsheet)
- Tab 3: **Pages & Classes** — Clipboard pages sử dụng

**Layout Chi Tiết:**

**Tab Parameters:**
- Bảng editable: Name | Type | Required | Description
- Nút "+ Add Parameter"

**Tab Steps (Giao diện chính):**
- Bảng dạng spreadsheet:
  | Step | Method | When | Step Page | Params | Jump On Exception |
- Mỗi row là 1 step, click để mở chi tiết
- Method dropdown: Property-Set, Obj-Save, Obj-Open, Connect-REST, Call-Activity, Page-New, Page-Remove...
- Params: dynamic form theo method đã chọn
- Drag-and-drop để sắp xếp steps

**Tab Pages & Classes:**
- Bảng: Page Name | Class | Access Mode (Read/Write)
- Khai báo các Clipboard pages mà Activity sử dụng

**Validation Rules:**
- Phải có ít nhất 1 step
- `method` phải là method hợp lệ
- Jump target step phải tồn tại

---

### Yêu Cầu G8: Rule-Declare-DecisionTable — Bảng Quyết Định

**Rule Type:** `Rule-Declare-DecisionTable`
**Nhóm:** Decision & Logic
**Mục đích:** Bảng quyết định dạng ma trận — đánh giá nhiều conditions và trả về kết quả. Dùng cho business rules như xác định mức rủi ro, lãi suất, phân loại khách hàng.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Decision Table |
| `evaluationStrategy` | ENUM(`FIRST_HIT`, `ALL_HITS`, `WEIGHTED`) | Có | Chiến lược đánh giá |
| `conditions` | Array\<Object\> | Có | Cột điều kiện |
| `conditions[].column` | String | Có | Property tham chiếu |
| `conditions[].operator` | ENUM(`=`, `!=`, `<`, `>`, `<=`, `>=`, `IN`, `BETWEEN`, `IS_TRUE`, `IS_FALSE`) | Có | Toán tử |
| `conditions[].type` | ENUM(`STRING`, `INTEGER`, `DECIMAL`, `BOOLEAN`, `DATE`) | Có | Kiểu dữ liệu |
| `resultsColumn` | String | Có | Tên property kết quả |
| `rows` | Array\<Object\> | Có | Các hàng quyết định |
| `rows[].conditions` | Array | Có | Giá trị điều kiện cho mỗi cột |
| `rows[].return` | String | Có | Giá trị trả về |
| `defaultReturn` | String | Không | Giá trị mặc định nếu không match |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Tên, strategy
- Tab 2: **Table** — Ma trận quyết định (dạng spreadsheet)
- Tab 3: **Test** — Nhập giá trị test, xem kết quả

**Layout Chi Tiết:**

**Tab Definition:**
- `name` (Text)
- `evaluationStrategy` (Radio: First Hit / All Hits / Weighted)
- `resultsColumn` (PropertyPicker)

**Tab Table (Giao diện chính):**
- Spreadsheet-like grid:
  - Header row: Condition columns + Result column
  - Mỗi condition column: Property picker + Operator dropdown
  - Data rows: giá trị điều kiện + giá trị trả về
- Nút "+ Add Row", "+ Add Condition Column"
- Default row ở cuối (otherwise)
- Drag-and-drop để sắp xếp rows (ưu tiên)

**Tab Test:**
- Form nhập giá trị cho mỗi condition property
- Nút "Evaluate"
- Hiển thị: matched row(s) + result

**Validation Rules:**
- Phải có ít nhất 1 condition column
- Phải có ít nhất 1 row
- Condition values phải compatible với data type
- Nếu FIRST_HIT, rows không nên overlap (warning)

---

### Yêu Cầu G9: Rule-Declare-DecisionTree — Cây Quyết Định

**Rule Type:** `Rule-Declare-DecisionTree`
**Nhóm:** Decision & Logic
**Mục đích:** Cây quyết định dạng if-then-else lồng nhau — trực quan hơn Decision Table cho logic phân nhánh phức tạp.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Decision Tree |
| `rootNode` | Object | Có | Node gốc |
| `rootNode.property` | String | Có | Property đánh giá |
| `rootNode.operator` | ENUM(`=`, `!=`, `<`, `>`, `<=`, `>=`, `IN`, `BETWEEN`, `IS_TRUE`) | Có | Toán tử |
| `rootNode.value` | Any | Có | Giá trị so sánh |
| `rootNode.ifTrue` | Object | Có | Nhánh true (return hoặc node con) |
| `rootNode.ifFalse` | Object | Có | Nhánh false (return hoặc node con) |
| `description` | String | Không | Mô tả |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Tree** — Visual tree editor
- Tab 2: **Test** — Nhập giá trị, trace qua cây

**Layout Chi Tiết:**

**Tab Tree (Giao diện chính):**
- Tree visualization dạng top-down hoặc left-right
- Mỗi node: Property picker + Operator + Value
- Nhánh True (xanh) / False (đỏ)
- Leaf nodes: Return value (text input)
- Click node để edit inline
- Right-click: Add child, Delete, Convert to leaf
- Nút "+ Add Branch" trên mỗi leaf

**Tab Test:**
- Form nhập giá trị cho các properties
- Nút "Evaluate"
- Highlight path đã đi qua trên cây
- Hiển thị kết quả cuối cùng

**Validation Rules:**
- Mọi nhánh phải kết thúc bằng return value (không có dead-end)
- Property phải tồn tại trong context class
- Value phải compatible với property data type

---

### Yêu Cầu G10: Rule-Obj-When — Quy Tắc Boolean (Condition Rule)

**Rule Type:** `Rule-Obj-When`
**Nhóm:** Decision & Logic
**Mục đích:** Định nghĩa một điều kiện boolean — kết hợp nhiều conditions bằng AND/OR/NOT. Dùng làm guard condition trong Flow, Decision Table, Access Control.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên When rule |
| `logicString` | String | Có | Biểu thức logic (VD: `A AND (B OR C)`) |
| `conditions` | Object | Có | Map condition ID → definition |
| `conditions.<ID>.property` | String | Có | Property tham chiếu |
| `conditions.<ID>.operator` | ENUM(`==`, `!=`, `<`, `>`, `<=`, `>=`, `IN`, `IS_NULL`, `IS_NOT_NULL`, `STARTS_WITH`, `CONTAINS`) | Có | Toán tử |
| `conditions.<ID>.value` | Any | Có | Giá trị so sánh |
| `description` | String | Không | Mô tả |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Logic builder
- Tab 2: **Test** — Nhập giá trị, đánh giá

**Layout Chi Tiết:**

**Tab Definition (Giao diện chính):**
- Logic string editor: `A AND (B OR C)` — editable text
- Bảng conditions:
  | ID | Property (PropertyPicker) | Operator (Dropdown) | Value (Text/Picker) |
- Nút "+ Add Condition"
- Visual preview: hiển thị logic tree dạng đồ họa
- Auto-validate logic string syntax

**Tab Test:**
- Form nhập giá trị cho mỗi property
- Nút "Evaluate"
- Hiển thị: từng condition (True/False) + kết quả tổng

**Validation Rules:**
- `logicString` phải hợp lệ (balanced parentheses, valid operators)
- Mọi condition ID trong `logicString` phải có definition
- Property phải tồn tại

---

### Yêu Cầu G11: Rule-Declare-Expressions — Tính Toán Tự Động (Declare Expression)

**Rule Type:** `Rule-Declare-Expressions`
**Nhóm:** Decision & Logic — Declarative
**Mục đích:** Định nghĩa biểu thức tính toán tự động — khi property nguồn thay đổi, property đích tự động cập nhật (forward chaining). Tương đương computed field.

> **Tham khảo Pega — Declare Expression Instance List & Designer:**

![Dev Studio — Danh sách Declare Expression instances](../../../screenshots/G-EXT-025-declare-expression-instance-list.png)

![Dev Studio — Declare Expression Designer Detail](../../../screenshots/G-EXT-026-declare-expression-designer-detail.png)

*Hình: Declare Expression — Instance List & Designer Detail*

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `targetProperty` | String | Có | Property đích được tính toán |
| `calculationContext` | ENUM(`FORWARD_CHAINING`, `BACKWARD_CHAINING`) | Có | Chiều tính toán |
| `expression` | String | Có | Biểu thức (VD: `.Quantity * .UnitPrice * (1 - .DiscountPercent)`) |
| `description` | String | Không | Mô tả |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Target property, expression

**Layout Chi Tiết:**

**Tab Definition:**
- `targetProperty` (PropertyPicker)
- `calculationContext` (Radio: Forward Chaining / Backward Chaining)
- `expression` (Code editor với autocomplete property names)
- Preview: hiển thị danh sách properties tham chiếu trong expression
- Nút "Validate Expression"

**Validation Rules:**
- `expression` phải hợp lệ (syntax check)
- Properties trong expression phải tồn tại
- Không được tạo circular dependency (A depends on B depends on A)

---

### Yêu Cầu G12: Rule-Obj-MapValue — Ma Trận Giá Trị (Map Value)

**Rule Type:** `Rule-Obj-MapValue`
**Nhóm:** Decision & Logic
**Mục đích:** Ma trận tra cứu 1D hoặc 2D — nhập row/column key, trả về giá trị tương ứng. Dùng cho bảng lãi suất, phí, mapping code.

> **Tham khảo Pega — Map Value Instance List & Designer:**

![Dev Studio — Danh sách Map Value instances](../../../screenshots/G-EXT-031-map-value-instance-list.png)

![Dev Studio — Map Value Designer Blank](../../../screenshots/G-EXT-032-map-value-designer-blank.png)

*Hình: Map Value — Instance List & Designer*

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Map Value |
| `rowInput` | String | Có | Property cho row key |
| `colInput` | String | Không | Property cho column key (2D) |
| `matrix` | Object | Có | Ma trận giá trị {rowKey: {colKey: value}} |
| `default` | Any | Không | Giá trị mặc định |
| `description` | String | Không | Mô tả |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Row/Column inputs
- Tab 2: **Matrix** — Bảng giá trị (spreadsheet)
- Tab 3: **Test** — Tra cứu thử

**Layout Chi Tiết:**

**Tab Definition:**
- `rowInput` (PropertyPicker)
- `colInput` (PropertyPicker — optional, bỏ trống = 1D)
- `default` (Text)

**Tab Matrix (Giao diện chính):**
- Spreadsheet grid:
  - 1D: 2 cột (Key | Value)
  - 2D: Row keys × Column keys → values
- Nút "+ Add Row", "+ Add Column" (2D)
- Import từ CSV/Excel

**Tab Test:**
- Nhập row key (+ column key nếu 2D)
- Nút "Lookup"
- Hiển thị kết quả

**Validation Rules:**
- Row keys phải unique
- Nếu 2D, column keys phải unique
- Matrix không được rỗng

---

### Yêu Cầu G13: Rule-Obj-DataTransform — Chuyển Đổi Dữ Liệu

**Rule Type:** `Rule-Obj-DataTransform`
**Nhóm:** Data Processing
**Mục đích:** Định nghĩa chuỗi các phép gán/chuyển đổi dữ liệu — set property values, copy pages, call other transforms. Dùng cho data mapping, initialization, response processing.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên DataTransform |
| `appliesTo` | String | Có | Class áp dụng |
| `actions` | Array\<Object\> | Có | Danh sách actions |
| `actions[].type` | ENUM(`SET`, `REMOVE`, `APPEND`, `UPDATE_PAGE`, `CALL_DATA_TRANSFORM`, `APPLY_DATA_TRANSFORM`, `FOR_EACH`) | Có | Loại action |
| `actions[].target` | String | Có | Property đích |
| `actions[].source` | String | Không | Giá trị nguồn (property ref hoặc literal) |
| `actions[].relation` | ENUM(`EQUAL_TO`, `ADD_TO`, `SUBTRACT_FROM`) | Không | Phép toán |
| `actions[].whenRule` | String | Không | Condition |
| `parameters` | Array\<Object\> | Không | Tham số đầu vào |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Tên, class
- Tab 2: **Actions** — Bảng actions (spreadsheet)
- Tab 3: **Parameters** — Tham số
- Tab 4: **Test** — Chạy thử với sample data

**Layout Chi Tiết:**

**Tab Actions (Giao diện chính):**
- Bảng dạng spreadsheet:
  | # | Action Type | Target | Relation | Source | When |
- Action Type dropdown: Set, Remove, Append, Update Page, Call DataTransform, For Each
- Target: PropertyPicker
- Source: PropertyPicker hoặc literal text
- Nút "+ Add Action"
- Drag-and-drop sắp xếp
- Indent cho nested actions (For Each, conditional blocks)

**Tab Parameters:**
- Bảng: Name | Type | Required | Default

**Tab Test:**
- JSON editor: nhập clipboard data mẫu
- Nút "Execute"
- Hiển thị clipboard sau transform (diff view)

**Validation Rules:**
- Phải có ít nhất 1 action
- Target properties phải tồn tại trong `appliesTo` class
- Nested DataTransform calls không được circular

---

### Yêu Cầu G14: Rule-Declare-Trigger — Trigger Khi Lưu DB

**Rule Type:** `Rule-Declare-Trigger`
**Nhóm:** Decision & Logic — Declarative
**Mục đích:** Kích hoạt hành động khi dữ liệu được lưu vào DB — tương đương database trigger nhưng ở application level. Dùng cho audit logging, notification, cascade updates.



#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Trigger |
| `appliesTo` | String | Có | Class áp dụng |
| `triggerWhen` | ENUM(`SAVED`, `DELETED`, `CREATED`) | Có | Thời điểm kích hoạt |
| `condition.property` | String | Không | Property theo dõi |
| `condition.hasChanged` | Boolean | Không | Chỉ trigger khi property thay đổi |
| `action.activity` | String | Có | Activity thực thi |
| `description` | String | Không | Mô tả |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Class, trigger event, condition, action

**Layout Chi Tiết:**

**Tab Definition:**
- `appliesTo` (ClassPicker)
- `triggerWhen` (Dropdown: Saved, Deleted, Created)
- Condition section:
  - `condition.property` (PropertyPicker — optional)
  - `condition.hasChanged` (Checkbox — "Only when property has changed")
- Action section:
  - `action.activity` (ActivityPicker)
- `description` (TextArea)

**Validation Rules:**
- `appliesTo` và `action.activity` bắt buộc
- Activity phải tồn tại
- Nếu `condition.hasChanged` = true thì `condition.property` bắt buộc

---

### Yêu Cầu G15: Rule-Declare-Onchange — Trigger Khi Property Thay Đổi (Clipboard)

**Rule Type:** `Rule-Declare-Onchange`
**Nhóm:** Decision & Logic — Declarative
**Mục đích:** Kích hoạt hành động khi property thay đổi trên Clipboard (in-memory) — khác với Trigger (chỉ khi save DB). Dùng cho real-time recalculation, UI refresh.

> **Tham khảo Pega — Declare OnChange Instance List & Designer:**

![Dev Studio — Danh sách Declare OnChange instances](../../../screenshots/91-declare-onchange-instance-list.png)

![Dev Studio — Declare OnChange Designer Detail](../../../screenshots/92-declare-onchange-designer-detail.png)

*Hình: Declare OnChange — Instance List & Designer Detail*

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Onchange rule |
| `propertiesToWatch` | Array\<String\> | Có | Danh sách properties theo dõi |
| `action.activity` | String | Có | Activity thực thi khi thay đổi |
| `description` | String | Không | Mô tả |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Properties to watch, action

**Layout Chi Tiết:**

**Tab Definition:**
- `propertiesToWatch` (Multi-select PropertyPicker)
- `action.activity` (ActivityPicker)
- `description` (TextArea)
- Preview: "Khi bất kỳ property nào trong danh sách thay đổi → chạy Activity X"

**Validation Rules:**
- Phải có ít nhất 1 property trong `propertiesToWatch`
- Activity phải tồn tại

---

### Yêu Cầu G16: Rule-Declare-Index — Đánh Chỉ Mục Tự Động

**Rule Type:** `Rule-Declare-Index`
**Nhóm:** Decision & Logic — Declarative
**Mục đích:** Tự động đánh chỉ mục (index) từ embedded page/page list sang bảng index riêng — cho phép tìm kiếm nhanh dữ liệu lồng nhau.


![Dev Studio — Danh sách Distinct Value Index instances](../../../screenshots/150-distinct-value-index-instance-list.png)

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Index rule |
| `appliesTo` | String | Có | Class nguồn |
| `sourcePageOrList` | String | Có | Page/PageList chứa dữ liệu cần index |
| `indexClass` | String | Có | Class đích (bảng index) |
| `propertyMappings` | Array\<Object\> | Có | Mapping source → index |
| `propertyMappings[].source` | String | Có | Property nguồn |
| `propertyMappings[].target` | String | Có | Property đích trong index class |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Source class, index class
- Tab 2: **Mappings** — Property mappings

**Layout Chi Tiết:**

**Tab Definition:**
- `appliesTo` (ClassPicker)
- `sourcePageOrList` (PropertyPicker — chỉ hiện PAGE/PAGE_LIST)
- `indexClass` (ClassPicker)

**Tab Mappings:**
- Bảng: Source Property (PropertyPicker) | Target Property (PropertyPicker)
- Nút "+ Add Mapping"

**Validation Rules:**
- Source properties phải tồn tại trong `appliesTo`
- Target properties phải tồn tại trong `indexClass`

---

### Yêu Cầu G17: Rule-Declare-CaseMatch — Phát Hiện Case Trùng Lặp

**Rule Type:** `Rule-Declare-CaseMatch`
**Nhóm:** Case Management — Deduplication
**Mục đích:** Định nghĩa quy tắc phát hiện Case trùng lặp — kết hợp must-match (bắt buộc khớp) và weighted-match (khớp theo trọng số) với ngưỡng threshold.



#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên CaseMatch rule |
| `appliesTo` | String | Có | Case Type áp dụng |
| `mustMatch` | Array\<Object\> | Không | Conditions bắt buộc khớp |
| `mustMatch[].property` | String | Có | Property so sánh |
| `mustMatch[].operator` | ENUM(`==`, `STARTS_WITH`, `CONTAINS`, `SOUNDEX`) | Có | Toán tử |
| `weightedMatch` | Array\<Object\> | Không | Conditions khớp theo trọng số |
| `weightedMatch[].property` | String | Có | Property so sánh |
| `weightedMatch[].weight` | Integer (0-100) | Có | Trọng số |
| `weightedMatch[].operator` | ENUM(`==`, `STARTS_WITH`, `CONTAINS`, `SOUNDEX`) | Có | Toán tử |
| `threshold` | Integer (0-100) | Có | Ngưỡng tổng trọng số để coi là trùng |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Must Match** — Conditions bắt buộc
- Tab 2: **Weighted Match** — Conditions có trọng số
- Tab 3: **Settings** — Threshold

**Layout Chi Tiết:**

**Tab Must Match:**
- Bảng: Property (PropertyPicker) | Operator (Dropdown)
- Nút "+ Add Condition"
- Tooltip: "Tất cả conditions phải khớp"

**Tab Weighted Match:**
- Bảng: Property (PropertyPicker) | Operator (Dropdown) | Weight (Slider 0-100)
- Nút "+ Add Condition"
- Tổng weight hiển thị real-time
- Tooltip: "Tổng weight ≥ threshold → coi là trùng"

**Tab Settings:**
- `threshold` (Slider 0-100 với label)
- Preview: "Case được coi là trùng khi tổng weighted score ≥ {threshold}"

**Validation Rules:**
- Phải có ít nhất 1 condition (mustMatch hoặc weightedMatch)
- Tổng weight của weightedMatch nên = 100 (warning nếu khác)
- `threshold` phải > 0

---

### Yêu Cầu G18: Rule-HTML-Section — Form Layout (Section)

**Rule Type:** `Rule-HTML-Section`
**Nhóm:** User Interface — Constellation DX
**Mục đích:** Định nghĩa layout form — bao gồm các fields, controls, layout containers. Đây là building block chính cho UI trong Pega.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Section |
| `appliesTo` | String | Có | Class áp dụng |
| `rootLayout.type` | ENUM(`OneColumnLayout`, `TwoColumnLayout`, `ThreeColumnLayout`, `InlineGrid`, `RepeatingDynamicLayout`, `TabLayout`) | Có | Loại layout gốc |
| `rootLayout.children` | Array\<Object\> | Có | Danh sách children |
| `rootLayout.children[].type` | ENUM(`Field`, `Section`, `Button`, `Label`, `Divider`, `Layout`) | Có | Loại child |
| `rootLayout.children[].control` | String | Không | UI control (cho Field) |
| `rootLayout.children[].propertyReference` | String | Không | Property binding (cho Field) |
| `rootLayout.children[].label` | String | Không | Label hiển thị |
| `rootLayout.children[].required` | Boolean | Không | Bắt buộc |
| `rootLayout.children[].readOnly` | Boolean | Không | Chỉ đọc |
| `rootLayout.children[].validationRule` | String | Không | Validate rule |
| `rootLayout.children[].visibility` | Object | Không | Điều kiện hiển thị |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Design** — Visual form builder (kéo thả)
- Tab 2: **Preview** — Xem trước form

**Layout Chi Tiết:**

**Tab Design (Giao diện chính — Form Builder):**
- **Toolbar trái:** Palette các controls: TextInput, Dropdown, DatePicker, Checkbox, RadioGroup, TextArea, FileUpload, Currency, Phone, Email, URL, RichText
- **Canvas giữa:** Kéo thả controls vào layout
- **Properties panel phải:** Khi click control → hiện cấu hình:
  - Property binding (PropertyPicker)
  - Label, Placeholder
  - Required, ReadOnly, Disabled
  - Visibility condition (WhenRulePicker)
  - Validation rule
  - CSS class override
- Layout options: 1-column, 2-column, 3-column, Tab layout
- Nested sections: kéo Section vào Section
- Repeating layout: cho Page List properties

**Tab Preview:**
- Render form với sample data
- Toggle: Desktop / Tablet / Mobile view

**Validation Rules:**
- Mỗi Field phải có `propertyReference`
- Property phải tồn tại trong `appliesTo` class
- Layout phải có ít nhất 1 child

---

### Yêu Cầu G19: Rule-HTML-Harness — Khung Bao Bọc Màn Hình

**Rule Type:** `Rule-HTML-Harness`
**Nhóm:** User Interface — Constellation DX
**Mục đích:** Định nghĩa khung bao bọc (harness) cho màn hình — chứa header, footer, navigation, và vùng content chính (Section). Các loại: Perform (xử lý), Review (xem), Confirm (xác nhận), New (tạo mới).

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Harness |
| `type` | ENUM(`PERFORM`, `REVIEW`, `CONFIRM`, `NEW`, `RESOLVE`, `CUSTOM`) | Có | Loại harness |
| `scripts` | Array\<String\> | Không | JS files đính kèm |
| `stylesheets` | Array\<String\> | Không | CSS files đính kèm |
| `content.type` | String | Có | Loại content (thường là "Section") |
| `content.sectionName` | String | Có | Section chính hiển thị |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Loại harness, section chính
- Tab 2: **Resources** — Scripts, stylesheets

**Layout Chi Tiết:**

**Tab Definition:**
- `name` (Text)
- `type` (Dropdown: Perform, Review, Confirm, New, Resolve, Custom)
- `content.sectionName` (SectionPicker)
- Preview thumbnail

**Tab Resources:**
- Scripts: danh sách file JS, nút "+ Add Script"
- Stylesheets: danh sách file CSS, nút "+ Add Stylesheet"

**Validation Rules:**
- `content.sectionName` phải tồn tại
- `type` phải hợp lệ

---

### Yêu Cầu G20: Rule-UI-Theme — Design System / Theme

**Rule Type:** `Rule-UI-Theme`
**Nhóm:** User Interface — Theming
**Mục đích:** Định nghĩa theme (design system) — bao gồm design tokens (colors, fonts, spacing) và component overrides. Áp dụng cho toàn bộ portal.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Theme |
| `baseTheme` | String | Không | Theme kế thừa (VD: `CosmosDefault`) |
| `tokens` | Object | Có | Design tokens |
| `tokens.color.primary` | String | Có | Màu chính (hex) |
| `tokens.color.secondary` | String | Không | Màu phụ |
| `tokens.color.background` | String | Không | Màu nền |
| `tokens.color.text` | String | Không | Màu chữ |
| `tokens.font.family.base` | String | Không | Font chính |
| `tokens.font.size.base` | String | Không | Cỡ chữ gốc |
| `tokens.spacing.unit` | String | Không | Đơn vị spacing |
| `tokens.borderRadius` | String | Không | Bo góc |
| `componentOverrides` | Object | Không | Override cho từng component |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Tokens** — Design tokens editor
- Tab 2: **Components** — Component overrides
- Tab 3: **Preview** — Xem trước theme

**Layout Chi Tiết:**

**Tab Tokens:**
- Color section: Color pickers cho primary, secondary, background, text, error, success, warning
- Typography section: Font family dropdown, size inputs
- Spacing section: Unit input, scale
- Border section: Radius input

**Tab Components:**
- Accordion danh sách components: Button, Input, Card, Modal, Table, Badge...
- Mỗi component: override CSS properties (background, color, borderRadius, padding...)

**Tab Preview:**
- Sample UI với theme áp dụng
- Toggle: Light / Dark mode
- Component gallery

**Validation Rules:**
- Color values phải là hex hợp lệ
- Font family phải available (hoặc web font URL)
- `tokens.color.primary` bắt buộc

---

### Yêu Cầu G21: Rule-HTML-Property — Control Definition (UI Control)

**Rule Type:** `Rule-HTML-Property`
**Nhóm:** User Interface — Controls
**Mục đích:** Định nghĩa cách hiển thị và format cho một UI control — VD: CurrencyAmount hiển thị số tiền với ký hiệu VND, PhoneNumber format theo quốc gia.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Control |
| `formatting.symbol` | String | Không | Ký hiệu (VD: `VND`, `$`) |
| `formatting.position` | ENUM(`LEFT`, `RIGHT`) | Không | Vị trí ký hiệu |
| `formatting.thousandsSeparator` | String | Không | Dấu phân cách hàng nghìn |
| `formatting.decimalSeparator` | String | Không | Dấu phân cách thập phân |
| `formatting.dateFormat` | String | Không | Date format pattern |
| `behavior` | ENUM(`TextInput`, `NumberInput`, `DatePicker`, `Dropdown`, `Checkbox`, `RadioGroup`, `FileUpload`, `RichText`) | Có | Loại behavior |
| `mask` | String | Không | Input mask pattern |
| `placeholder` | String | Không | Placeholder text |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Behavior, formatting
- Tab 2: **Preview** — Xem trước control

**Layout Chi Tiết:**

**Tab Definition:**
- `name` (Text)
- `behavior` (Dropdown)
- Formatting section (dynamic theo behavior):
  - Number: symbol, position, separators, decimal places
  - Date: format pattern, min/max date
  - Text: mask, maxLength, regex
- `placeholder` (Text)

**Tab Preview:**
- Render control với sample data
- Interactive: có thể nhập thử

**Validation Rules:**
- `behavior` bắt buộc
- Format pattern phải hợp lệ

---

### Yêu Cầu G22: Rule-Navigation — Menu Hệ Thống

**Rule Type:** `Rule-Navigation`
**Nhóm:** User Interface — Navigation
**Mục đích:** Định nghĩa cấu trúc menu navigation — bao gồm menu items, icons, actions (mở URL, tạo Case, chạy Activity). Dùng cho sidebar, top nav, context menu.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Navigation |
| `items` | Array\<Object\> | Có | Menu items |
| `items[].label` | String | Có | Nhãn hiển thị |
| `items[].icon` | String | Không | Icon (emoji hoặc icon class) |
| `items[].action.type` | ENUM(`OPEN_URL`, `CREATE_CASE`, `RUN_ACTIVITY`, `OPEN_REPORT`, `SUBMENU`) | Có | Loại action |
| `items[].action.url` | String | Không | URL (cho OPEN_URL) |
| `items[].action.caseType` | String | Không | Case Type (cho CREATE_CASE) |
| `items[].action.activity` | String | Không | Activity (cho RUN_ACTIVITY) |
| `items[].children` | Array\<Object\> | Không | Sub-menu items |
| `items[].visibleWhen` | String | Không | When rule — hiển thị có điều kiện |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Menu Items** — Tree editor
- Tab 2: **Preview** — Xem trước menu

**Layout Chi Tiết:**

**Tab Menu Items:**
- Tree view editable: drag-and-drop để sắp xếp, indent cho sub-menu
- Mỗi item: Label (Text) | Icon (IconPicker) | Action Type (Dropdown) | Action Config
- Nút "+ Add Item", "+ Add Submenu"
- Right-click: Delete, Move Up/Down, Add Child

**Tab Preview:**
- Render menu dạng sidebar hoặc horizontal nav
- Click items để test actions

**Validation Rules:**
- Phải có ít nhất 1 item
- Action config phải đầy đủ theo type
- Nếu SUBMENU thì phải có children

---

### Yêu Cầu G23: Rule-Connect-REST — REST Connector (Gọi API Ngoài)

**Rule Type:** `Rule-Connect-REST`
**Nhóm:** Integration — Connectors
**Mục đích:** Gọi REST API bên ngoài — cấu hình URL, method, headers, body, authentication, error handling. Đây là connector phổ biến nhất.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Connector |
| `serviceURL` | String | Có | URL endpoint |
| `method` | ENUM(`GET`, `POST`, `PUT`, `PATCH`, `DELETE`) | Có | HTTP method |
| `authenticationProfile` | String | Không | Auth profile (OAuth, Basic, API Key) |
| `request.headers` | Array\<Object\> | Không | Request headers |
| `request.headers[].key` | String | Có | Header name |
| `request.headers[].mapFrom` | String | Có | Giá trị (literal hoặc property ref) |
| `request.bodyType` | ENUM(`JSON`, `XML`, `FORM`, `NONE`) | Không | Loại body |
| `request.mapFrom` | String | Không | DataTransform hoặc "Clipboard" |
| `request.dataTransform` | String | Không | DataTransform chuẩn bị request |
| `response.mapTo` | String | Không | DataTransform xử lý response |
| `response.errorHandling.timeoutMs` | Integer | Không | Timeout (ms) |
| `response.errorHandling.retryCount` | Integer | Không | Số lần retry |
| `response.errorHandling.fallbackDataTransform` | String | Không | DataTransform xử lý lỗi |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Service** — URL, method, auth
- Tab 2: **Request** — Headers, body mapping
- Tab 3: **Response** — Response mapping, error handling
- Tab 4: **Test** — Gọi thử API

**Layout Chi Tiết:**

**Tab Service:**
- `serviceURL` (Text — hỗ trợ parameter substitution `{Param.X}`)
- `method` (Dropdown: GET, POST, PUT, PATCH, DELETE)
- `authenticationProfile` (AuthProfilePicker)

**Tab Request:**
- Headers: bảng editable Key | Value/MapFrom
- Body Type (Radio: JSON, XML, Form, None)
- Body mapping: DataTransform picker hoặc JSON template editor
- Query parameters: bảng Key | Value

**Tab Response:**
- Response mapping: DataTransform picker
- Status code handling: bảng Status Code Range | Action (Success/Retry/Error)
- Error handling: timeout, retry count, fallback DataTransform

**Tab Test:**
- Pre-fill từ config
- Nút "Send Request"
- Response viewer: Status, Headers, Body (formatted JSON/XML)
- Timing info

**Validation Rules:**
- `serviceURL` phải là URL hợp lệ
- `method` bắt buộc
- Nếu POST/PUT/PATCH thì body config nên có
- Timeout phải > 0

---

### Yêu Cầu G24: Rule-Service-REST — REST Service (Expose API)

**Rule Type:** `Rule-Service-REST`
**Nhóm:** Integration — Services
**Mục đích:** Expose một REST API endpoint — nhận request từ bên ngoài, xử lý bằng Activity, trả response. Ngược lại với Connect-REST.



#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `servicePackage` | String | Có | Service package name |
| `serviceVersion` | String | Có | Version (VD: `v1`) |
| `serviceName` | String | Có | Tên service |
| `method` | ENUM(`GET`, `POST`, `PUT`, `PATCH`, `DELETE`) | Có | HTTP method |
| `primaryPageClass` | String | Có | Class cho primary page |
| `executionActivity` | String | Có | Activity xử lý request |
| `requestHeaders` | Array\<Object\> | Không | Header mappings |
| `requestHeaders[].name` | String | Có | Header name |
| `requestHeaders[].mapTo` | String | Có | Property đích |
| `requestBody.mapDataTransform` | String | Không | DataTransform parse request body |
| `responseBody.mapDataTransform` | String | Không | DataTransform build response |
| `authentication` | ENUM(`NONE`, `BASIC`, `OAUTH2`, `API_KEY`) | Không | Yêu cầu auth |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Service** — Package, version, method
- Tab 2: **Request** — Header/body mapping
- Tab 3: **Response** — Response mapping
- Tab 4: **Security** — Authentication
- Tab 5: **Test** — Gọi thử

**Layout Chi Tiết:**

**Tab Service:**
- `servicePackage` (Dropdown — chọn từ danh sách packages)
- `serviceVersion` (Text)
- `serviceName` (Text)
- `method` (Dropdown)
- `primaryPageClass` (ClassPicker)
- `executionActivity` (ActivityPicker)
- Generated URL preview: `/api/v1/{serviceName}`

**Tab Request:**
- Headers: bảng Header Name | Map To (PropertyPicker)
- Body mapping: DataTransform picker
- Path parameters: bảng Param Name | Map To

**Tab Response:**
- Response DataTransform picker
- Status code mapping: Success (200), Created (201), Error (4xx/5xx)

**Tab Security:**
- Authentication type (Dropdown)
- Required roles/privileges

**Tab Test:**
- cURL command generator
- Request builder: headers, body
- Nút "Send"
- Response viewer

**Validation Rules:**
- `executionActivity` phải tồn tại
- `primaryPageClass` phải tồn tại
- Service URL phải unique (package + version + name + method)

---

### Yêu Cầu G25: Rule-Connect-SQL — SQL Connector

**Rule Type:** `Rule-Connect-SQL`
**Nhóm:** Integration — Database
**Mục đích:** Thực thi SQL queries trên database ngoài — browse (SELECT), save (INSERT/UPDATE), delete. Dùng cho tích hợp legacy database.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Connector |
| `database` | String | Có | Database name (từ Admin-DB-Name) |
| `className` | String | Có | Class mapping |
| `sqlStatements.browse` | String | Không | SELECT query |
| `sqlStatements.save` | String | Không | INSERT/UPDATE query |
| `sqlStatements.delete` | String | Không | DELETE query |
| `sqlStatements.list` | String | Không | SELECT nhiều rows |
| `parameterMapping` | Array\<Object\> | Không | Parameter bindings |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Database, class
- Tab 2: **SQL** — Query editor cho mỗi operation
- Tab 3: **Mapping** — Parameter/result mapping
- Tab 4: **Test** — Chạy thử query

**Layout Chi Tiết:**

**Tab Definition:**
- `database` (Dropdown — từ danh sách DB đã cấu hình)
- `className` (ClassPicker)

**Tab SQL:**
- Sub-tabs: Browse | Save | Delete | List
- Mỗi sub-tab: SQL code editor với syntax highlighting
- Parameter placeholders: `{Param.X}` hoặc `{.PropertyName}`
- Nút "Validate SQL"

**Tab Mapping:**
- Parameter mapping: bảng SQL Param | Property/Literal
- Result mapping: bảng Column Name | Property

**Tab Test:**
- Nhập parameter values
- Nút "Execute"
- Result table

**Validation Rules:**
- `database` phải tồn tại trong Admin-DB-Name
- SQL syntax phải hợp lệ
- Parameters trong SQL phải có mapping

---

### Yêu Cầu G26: Rule-Connect-Kafka — Kafka Connector

**Rule Type:** `Rule-Connect-Kafka`
**Nhóm:** Integration — Messaging
**Mục đích:** Publish message lên Kafka topic — dùng cho event-driven architecture, async processing, audit streaming.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Connector |
| `topicName` | String | Có | Kafka topic |
| `cluster` | String | Có | Kafka cluster name |
| `keyProperty` | String | Không | Property dùng làm message key |
| `messageDataTransform` | String | Có | DataTransform serialize message |
| `retryPolicy.maxRetries` | Integer | Không | Số lần retry |
| `retryPolicy.backoffMs` | Integer | Không | Delay giữa retries (ms) |
| `headers` | Array\<Object\> | Không | Kafka headers |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Topic, cluster
- Tab 2: **Message** — Key, body mapping
- Tab 3: **Retry** — Retry policy
- Tab 4: **Test** — Publish thử

**Layout Chi Tiết:**

**Tab Definition:**
- `topicName` (Text)
- `cluster` (Dropdown — từ danh sách Kafka clusters đã cấu hình)

**Tab Message:**
- `keyProperty` (PropertyPicker)
- `messageDataTransform` (DataTransformPicker)
- Headers: bảng Key | Value
- Message preview (JSON)

**Tab Retry:**
- `maxRetries` (Number)
- `backoffMs` (Number)
- Strategy (Dropdown: Fixed, Exponential, Linear)

**Tab Test:**
- Pre-fill từ config
- Nút "Publish"
- Confirmation: partition, offset

**Validation Rules:**
- `topicName` và `cluster` bắt buộc
- `messageDataTransform` phải tồn tại

---

### Yêu Cầu G27–G38: Nhóm Connectors Mở Rộng (SAP, File, HTTP, CMIS, EJB, Java, HBase, Cassandra, OData, JMS, MQ, dotNet)







> **Ghi chú:** Các connector dưới đây có cấu trúc Designer tương tự Rule-Connect-REST — gồm tabs Definition, Request/Config, Response/Mapping, Test. Chỉ khác ở protocol-specific properties.

#### G27: Rule-Connect-SAP

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `endpointId` | String | SAP system endpoint |
| `bapiName` | String | BAPI/RFC function name |
| `timeout` | Integer | Timeout (ms) |
| `importParams` | Array | Input parameters |
| `exportParams` | Array | Output parameters |
| `tableParams` | Array | Table parameters |

**Designer:** Tab Definition (endpoint, BAPI), Tab Parameters (import/export/table mapping), Tab Test.

#### G28: Rule-Connect-File

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `destinationPath` | String | Đường dẫn file |
| `fileNameTemplate` | String | Template tên file |
| `operation` | ENUM(`READ`, `WRITE`, `APPEND`, `DELETE`) | Thao tác |
| `encoding` | String | Encoding |
| `dataTransform` | String | DataTransform cho content |

**Designer:** Tab Definition (path, operation), Tab Content (DataTransform, encoding), Tab Test.

#### G29: Rule-Connect-HTTP

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `url` | String | URL endpoint |
| `method` | ENUM(`GET`, `POST`, `PUT`, `DELETE`) | HTTP method |
| `headers` | Array | Headers |
| `bodyTemplate` | String | Body template |
| `responseType` | ENUM(`JSON`, `XML`, `TEXT`, `BINARY`) | Response type |

**Designer:** Tương tự Connect-REST nhưng đơn giản hơn (không có auth profile phức tạp).

#### G30: Rule-Connect-CMIS

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `repositoryId` | String | CMIS repository ID |
| `folderPath` | String | Folder path |
| `operation` | ENUM(`GET_DOCUMENT`, `CREATE_DOCUMENT`, `UPDATE_DOCUMENT`, `DELETE_DOCUMENT`, `QUERY`) | Thao tác |
| `cmisQuery` | String | CMIS SQL query (cho QUERY) |

**Designer:** Tab Definition (repository, folder), Tab Operation (CRUD config), Tab Test.

#### G31: Rule-Connect-EJB

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `jndiName` | String | JNDI lookup name |
| `methodName` | String | Method to invoke |
| `parameterTypes` | Array\<String\> | Parameter Java types |
| `jndiServer` | String | JNDI server reference |

**Designer:** Tab Definition (JNDI, method), Tab Parameters (type mapping), Tab Test.

#### G32: Rule-Connect-Java

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `className` | String | Fully qualified Java class |
| `methodName` | String | Method name |
| `parameterTypes` | Array\<String\> | Parameter types |
| `isStatic` | Boolean | Static method |

**Designer:** Tab Definition (class, method), Tab Parameters, Tab Test.

#### G33: Rule-Connect-HBase

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `tableName` | String | HBase table |
| `rowKeyPattern` | String | Row key pattern |
| `columnFamily` | String | Column family |
| `operation` | ENUM(`GET`, `PUT`, `SCAN`, `DELETE`) | Thao tác |

**Designer:** Tab Definition (table, column family), Tab Operation, Tab Test.

#### G34: Rule-Connect-Cassandra

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `keyspace` | String | Cassandra keyspace |
| `table` | String | Table name |
| `cqlStatement` | String | CQL query |
| `consistencyLevel` | ENUM(`ONE`, `QUORUM`, `ALL`) | Consistency |

**Designer:** Tab Definition (keyspace, table), Tab CQL (query editor), Tab Test.

#### G35: Rule-Connect-OData

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `serviceUrl` | String | OData service URL |
| `entitySet` | String | Entity set name |
| `operation` | ENUM(`READ`, `CREATE`, `UPDATE`, `DELETE`, `QUERY`) | Thao tác |
| `filter` | String | OData $filter expression |
| `select` | Array\<String\> | $select fields |

**Designer:** Tab Definition (URL, entity set), Tab Query ($filter, $select, $expand), Tab Test.

#### G36: Rule-Connect-JMS

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `destination` | String | Queue/Topic name |
| `destinationType` | ENUM(`QUEUE`, `TOPIC`) | Loại destination |
| `messageType` | ENUM(`TEXT`, `MAP`, `BYTES`, `OBJECT`) | Message type |
| `jmsTransport` | String | JMS transport reference |
| `correlationId` | String | Correlation ID property |

**Designer:** Tab Definition (destination, type), Tab Message (body mapping), Tab Test.

#### G37: Rule-Connect-MQ

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `queueManager` | String | IBM MQ Queue Manager |
| `queueName` | String | Queue name |
| `mqServer` | String | MQ server reference |
| `messageFormat` | String | Message format |
| `replyToQueue` | String | Reply queue (cho request-reply) |

**Designer:** Tab Definition (QM, queue), Tab Message (format, headers), Tab Test.

#### G38: Rule-Connect-dotNet

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `assemblyName` | String | .NET assembly |
| `className` | String | Class name |
| `methodName` | String | Method name |
| `parameterTypes` | Array\<String\> | Parameter types |

**Designer:** Tab Definition (assembly, class, method), Tab Parameters, Tab Test.

---

### Yêu Cầu G39–G46: Nhóm Service Listeners (SOAP, File, JMS, MQ, Email, HTTP, Java, EJB)



> **Ghi chú:** Service listeners expose endpoints để nhận request từ bên ngoài. Cấu trúc Designer tương tự Rule-Service-REST — gồm tabs Service, Request Mapping, Response Mapping, Security, Test.

#### G39: Rule-Service-SOAP

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `servicePackage` | String | Service package |
| `wsdlName` | String | WSDL definition |
| `operationName` | String | SOAP operation |
| `primaryPageClass` | String | Primary page class |
| `executionActivity` | String | Processing activity |
| `soapAction` | String | SOAPAction header |

**Designer:** Tab Service (package, WSDL, operation), Tab Request (SOAP body mapping), Tab Response, Tab Security.

#### G40: Rule-Service-File

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `listenerName` | String | File listener name |
| `watchDirectory` | String | Directory to watch |
| `filePattern` | String | File name pattern (glob) |
| `processingActivity` | String | Activity xử lý file |
| `postProcessing` | ENUM(`DELETE`, `MOVE`, `ARCHIVE`) | Xử lý file sau khi process |

**Designer:** Tab Listener (directory, pattern), Tab Processing (activity, post-processing), Tab Test.

#### G41: Rule-Service-JMS

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `listenerName` | String | JMS listener name |
| `destination` | String | Queue/Topic |
| `ackMode` | ENUM(`AUTO_ACKNOWLEDGE`, `CLIENT_ACKNOWLEDGE`, `DUPS_OK`) | Acknowledgment mode |
| `processingActivity` | String | Activity xử lý message |
| `messageSelector` | String | JMS message selector |

**Designer:** Tab Listener (destination, ack mode), Tab Processing (activity, selector), Tab Test.

#### G42: Rule-Service-MQ

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `queueName` | String | IBM MQ queue |
| `mqServer` | String | MQ server reference |
| `processingActivity` | String | Activity xử lý |
| `messageFormat` | String | Expected message format |

**Designer:** Tab Listener (queue, server), Tab Processing (activity, format), Tab Test.

#### G43: Rule-Service-Email

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `emailAccount` | String | Email account (IMAP/POP3) |
| `processingActivity` | String | Activity xử lý email |
| `subjectFilter` | String | Filter theo subject |
| `senderFilter` | String | Filter theo sender |
| `createCaseType` | String | Tự động tạo Case từ email |

**Designer:** Tab Account (email config), Tab Filters (subject, sender), Tab Processing (activity, case creation), Tab Test.

#### G44: Rule-Service-HTTP

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `servicePackage` | String | Service package |
| `method` | ENUM(`GET`, `POST`, `PUT`, `DELETE`) | HTTP method |
| `processingActivity` | String | Activity xử lý |
| `contentType` | ENUM(`JSON`, `XML`, `FORM`, `TEXT`) | Expected content type |

**Designer:** Tương tự Service-REST nhưng đơn giản hơn.

#### G45: Rule-Service-Java

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `className` | String | Java class implementing interface |
| `methodName` | String | Method name |
| `processingActivity` | String | Activity xử lý |

**Designer:** Tab Definition (class, method), Tab Processing (activity), Tab Test.

#### G46: Rule-Service-EJB

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `jndiName` | String | JNDI name |
| `processingActivity` | String | Activity xử lý |
| `transactionType` | ENUM(`REQUIRED`, `REQUIRES_NEW`, `NOT_SUPPORTED`) | Transaction |

**Designer:** Tab Definition (JNDI), Tab Processing (activity, transaction), Tab Test.

---

### Yêu Cầu G47–G53: Nhóm Data Mapping & Parsing





> **Ghi chú:** Mapping rules chuyển đổi dữ liệu từ Clipboard sang format ngoài (và ngược lại). Parsing rules parse dữ liệu đầu vào thành Clipboard properties.

#### G47: Rule-Map-Structured (Fixed-Length Export)

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `recordLength` | Integer | Độ dài record (bytes) |
| `fields` | Array | Field definitions |
| `fields[].name` | String | Field name |
| `fields[].offset` | Integer | Vị trí bắt đầu |
| `fields[].length` | Integer | Độ dài field |
| `fields[].mapFrom` | String | Property nguồn |
| `fields[].padding` | ENUM(`LEFT_SPACE`, `RIGHT_SPACE`, `LEFT_ZERO`) | Padding |

**Designer:** Tab Definition (record length), Tab Fields (bảng offset/length/mapping), Tab Test (preview output).

#### G48: Rule-Map-XML (XML Generation)

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `rootElementName` | String | Root XML element |
| `namespace` | String | XML namespace |
| `schema` | String | XSD schema |
| `mappings` | Array | Property → XPath mappings |

**Designer:** Tab Definition (root, namespace), Tab Mappings (property → XPath), Tab Test (preview XML).

#### G49: Rule-Map-JSON (JSON Serialization)

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `rootClass` | String | Source class |
| `mappingDirection` | ENUM(`CLIPBOARD_TO_JSON`, `JSON_TO_CLIPBOARD`) | Hướng mapping |
| `fieldMappings` | Array | Property → JSON path mappings |
| `excludeNulls` | Boolean | Bỏ qua null values |
| `dateFormat` | String | Date format pattern |

**Designer:** Tab Definition (class, direction), Tab Mappings (property ↔ JSON path), Tab Test (preview JSON).

#### G50: Rule-Parse-Structured (Fixed-Length Parse)

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `recordLength` | Integer | Độ dài record |
| `fields` | Array | Field definitions (offset, length, mapTo) |
| `encoding` | String | File encoding |
| `skipHeader` | Boolean | Bỏ qua header record |

**Designer:** Tab Definition (record length, encoding), Tab Fields (bảng offset/length/mapTo), Tab Test (upload file, preview).

#### G51: Rule-Parse-JSON (JSON Parser)

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `rootClass` | String | Target class |
| `mappingDirection` | String | JSON_TO_CLIPBOARD |
| `fieldMappings` | Array | JSON path → Property mappings |
| `arrayHandling` | ENUM(`PAGE_LIST`, `FIRST_ONLY`, `CONCATENATE`) | Xử lý arrays |

**Designer:** Tab Definition (class), Tab Mappings (JSON path → property), Tab Test (paste JSON, preview).

#### G52: Rule-Parse-Excel (Excel Parser)

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `templateFile` | String | Template Excel file |
| `sheetName` | String | Sheet name |
| `headerRow` | Integer | Header row number |
| `mappingRow` | Integer | Data start row |
| `columnMappings` | Array | Column → Property mappings |
| `maxRows` | Integer | Max rows to parse |

**Designer:** Tab Definition (template, sheet), Tab Column Mapping (column ↔ property), Tab Options (maxRows), Tab Test (upload Excel, preview).

#### G53: Rule-Parse-XML (XML Parser)

| Property | Kiểu | Mô Tả |
|----------|------|-------|
| `rootElementName` | String | Root element |
| `namespace` | String | XML namespace |
| `mappings` | Array | XPath → Property mappings |
| `namespaceBindings` | Array | Namespace prefix bindings |
| `validationSchema` | String | XSD schema |
| `stripNamespaces` | Boolean | Bỏ namespace khi parse |

**Designer:** Tab Definition (root, namespace), Tab Mapping (XPath → property), Tab Namespaces, Tab Test (paste XML, preview).

---

### Yêu Cầu G54: Rule-Parse-Delimited — Delimited File Parser (CSV)

**Rule Type:** `Rule-Parse-Delimited`
**Nhóm:** Integration — Data Parsing
**Mục đích:** Parse file CSV/TSV hoặc bất kỳ delimited file nào thành Clipboard properties.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `delimiter` | String | Có | Ký tự phân cách (`,`, `\t`, `|`, `;`) |
| `escapeCharacter` | String | Không | Ký tự escape |
| `encoding` | String | Không | File encoding |
| `hasHeader` | Boolean | Không | File có header row |
| `fields` | Array\<Object\> | Có | Field mappings |
| `fields[].index` | Integer | Có | Column index (1-based) |
| `fields[].headerName` | String | Không | Header name |
| `fields[].mapTo` | String | Có | Property đích |
| `fields[].dataType` | ENUM(`STRING`, `INTEGER`, `DECIMAL`, `DATE`, `BOOLEAN`) | Không | Kiểu dữ liệu |
| `skipLines` | Integer | Không | Số dòng bỏ qua |
| `maxRecords` | Integer | Không | Max records |

**Designer:** Tab Definition (delimiter, encoding, header), Tab Field Mapping (column → property), Tab Options (skip, max), Tab Test (upload CSV, preview).

---

### Yêu Cầu G55: Rule-Access-Role-Obj — Role-Based Access Control (RBAC)

**Rule Type:** `Rule-Access-Role-Obj`
**Nhóm:** Security — RBAC
**Mục đích:** Định nghĩa quyền truy cập mức đối tượng (object-level) cho một Access Role trên một Class cụ thể. Kiểm soát ai được đọc/ghi/xóa/chạy trên từng loại dữ liệu.

> **Tham khảo Pega — Access Role to Object Instance List & Designer:**

![Dev Studio — Danh sách Access Role to Object instances](../../../screenshots/85-access-role-to-object-instance-list.png)

![Dev Studio — Access Role to Object Designer — Security Tab](../../../screenshots/86-access-role-to-object-designer-security-tab.png)

*Hình: Access Role to Object — Instance List & Security Tab*

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `accessRole` | String | Có | Tên Access Role (VD: `LoanOfficer`) |
| `appliesToClass` | String | Có | Class áp dụng |
| `permissions.read` | Integer (0-5) | Có | Quyền đọc (0=No, 5=Full) |
| `permissions.write` | Integer (0-5) | Có | Quyền ghi |
| `permissions.delete` | Integer (0-5) | Có | Quyền xóa |
| `permissions.executeActivities` | Integer (0-5) | Không | Quyền chạy Activities |
| `permissions.executeReports` | Integer (0-5) | Không | Quyền chạy Reports |
| `permissions.discover` | Integer (0-5) | Không | Quyền tìm kiếm |
| `propertyFilters` | Array\<Object\> | Không | Giới hạn quyền theo property |
| `conditionWhen` | String | Không | When rule — conditional access |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Role, class
- Tab 2: **Permissions** — Ma trận quyền CRUD (slider 0-5)
- Tab 3: **Property Filters** — Giới hạn quyền theo property
- Tab 4: **Conditions** — When rule

**Layout Chi Tiết:**

**Tab Permissions:** Ma trận: Read/Write/Delete/Execute/Discover — mỗi cái slider 0-5.
**Tab Property Filters:** Bảng: Property | Read Level | Write Level.
**Tab Conditions:** WhenRulePicker — quyền chỉ áp dụng khi condition true.

---

### Yêu Cầu G56: Rule-Access-Deny-Obj — Từ Chối Quyền Tuyệt Đối

**Rule Type:** `Rule-Access-Deny-Obj`
**Nhóm:** Security — RBAC
**Mục đích:** Từ chối quyền tuyệt đối cho một Access Role trên một Class — override mọi grant. Dùng để block hoàn toàn một role khỏi một loại dữ liệu.

> **Tham khảo Pega — Access Deny Instance List:**

![Dev Studio — Danh sách Access Deny instances](../../../screenshots/264-access-deny-instance-list.png)

*Hình: Access Deny — Instance List*

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `accessRole` | String | Có | Access Role bị deny |
| `appliesToClass` | String | Có | Class áp dụng |
| `permissions.delete` | Integer (0) | Không | Deny delete |
| `permissions.executeReports` | Integer (0) | Không | Deny reports |
| `permissions.write` | Integer (0) | Không | Deny write |

#### Mô Tả Màn Hình Designer

**Layout:** Tương tự G55 nhưng chỉ cho phép set permission = 0 (deny). Checkbox cho mỗi permission cần deny.

---

### Yêu Cầu G57: Rule-Access-Policy — Attribute-Based Access Control (ABAC)

**Rule Type:** `Rule-Access-Policy`
**Nhóm:** Security — ABAC
**Mục đích:** Kiểm soát truy cập dựa trên thuộc tính (attribute) — VD: ẩn trường Salary nếu user không phải Manager. Hỗ trợ property-level masking.

> **Tham khảo Pega — Access Control Policy Instance List:**

![Dev Studio — Danh sách Access Control Policy instances](../../../screenshots/262-access-control-policy-instance-list.png)

![Dev Studio — Danh sách Access Control Policy Condition instances](../../../screenshots/263-access-control-policy-condition-instance-list.png)

*Hình: Access Control Policy & Policy Condition — Instance Lists*

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Policy |
| `appliesToClass` | String | Có | Class áp dụng |
| `action` | ENUM(`Read`, `Write`, `Delete`, `Execute`) | Có | Action kiểm soát |
| `condition.type` | ENUM(`PropertyLevel`, `RowLevel`, `ClassLevel`) | Có | Mức kiểm soát |
| `condition.targetProperty` | String | Không | Property bị kiểm soát (cho PropertyLevel) |
| `condition.when` | String | Có | When rule — condition |
| `condition.maskingStrategy` | ENUM(`ALL_ASTERISKS`, `PARTIAL_MASK`, `HIDE`, `REDACT`) | Không | Cách ẩn dữ liệu |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Class, action, condition type
- Tab 2: **Condition** — When rule, target property
- Tab 3: **Masking** — Masking strategy

**Layout Chi Tiết:**

**Tab Definition:**
- `appliesToClass` (ClassPicker), `action` (Dropdown), `condition.type` (Radio)

**Tab Condition:**
- `condition.targetProperty` (PropertyPicker — cho PropertyLevel)
- `condition.when` (WhenRulePicker)
- Preview: "Nếu {when} = false → áp dụng masking cho {targetProperty}"

**Tab Masking:**
- `maskingStrategy` (Dropdown: All Asterisks, Partial Mask, Hide, Redact)
- Preview: hiển thị sample data với masking áp dụng

---

### Yêu Cầu G58: Rule-Access-Setting — Cài Đặt Bảo Mật

**Rule Type:** `Rule-Access-Setting`
**Nhóm:** Security — Settings
**Mục đích:** Cấu hình bảo mật hệ thống — session timeout, password policy, IP whitelist.



#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên setting |
| `value` | String | Có | Giá trị |
| `description` | String | Không | Mô tả |

**Designer:** Form đơn giản: Name (Text), Value (Text), Description (TextArea).

---

### Yêu Cầu G59: Rule-Access-When — Condition Bảo Mật

**Rule Type:** `Rule-Access-When`
**Nhóm:** Security — Conditions
**Mục đích:** When rule chuyên dùng cho access control — đánh giá dựa trên Operator attributes (role, division, skill level).

> **Tham khảo Pega — Access When Instance List:**

![Dev Studio — Danh sách Access When instances](../../../screenshots/266-access-when-instance-list.png)

*Hình: Access When — Instance List*

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên When rule |
| `conditions.logic` | String | Có | Logic string (VD: `A`) |
| `conditions.<ID>.property` | String | Có | Operator property (VD: `Operator.Role`) |
| `conditions.<ID>.operator` | ENUM(`==`, `!=`, `IN`, `NOT_IN`) | Có | Toán tử |
| `conditions.<ID>.value` | Any | Có | Giá trị so sánh |

**Designer:** Tương tự G10 (Rule-Obj-When) nhưng property picker giới hạn trong Operator context.

---

### Yêu Cầu G60: Rule-Access-Attribute — Thuộc Tính ABAC

**Rule Type:** `Rule-Access-Attribute`
**Nhóm:** Security — ABAC
**Mục đích:** Định nghĩa thuộc tính dùng trong ABAC policies — VD: ClearanceLevel, Department, Region.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên attribute |
| `attributeSource` | String | Có | Nguồn (VD: `Operator.ClearanceLevel`) |
| `dataType` | ENUM(`STRING`, `INTEGER`, `BOOLEAN`) | Có | Kiểu dữ liệu |

**Designer:** Form đơn giản: Name, Source (PropertyPicker trong Operator context), Data Type (Dropdown).

---

### Yêu Cầu G61: Rule-Access-Role-Name — Định Nghĩa Access Role

**Rule Type:** `Rule-Access-Role-Name`
**Nhóm:** Security — RBAC
**Mục đích:** Định nghĩa một Access Role — tên, mô tả, role cha (inheritance). Role được gán cho Operator thông qua Access Group.

> **Tham khảo Pega — Access Role Name Instance List:**

![Dev Studio — Danh sách Access Role Name instances](../../../screenshots/265-access-role-name-instance-list.png)

*Hình: Access Role Name — Instance List*

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Role (VD: `LoanManager`) |
| `description` | String | Không | Mô tả |
| `parentRole` | String | Không | Role cha (kế thừa quyền) |

#### Mô Tả Màn Hình Designer

**Tab Definition:** Name (Text), Description (TextArea), Parent Role (RolePicker — dropdown tree).
**Tab Permissions Summary:** Read-only view tổng hợp tất cả Rule-Access-Role-Obj gắn với role này.

---

### Yêu Cầu G62: Rule-Access-Privilege — Đặc Quyền

**Rule Type:** `Rule-Access-Privilege`
**Nhóm:** Security — RBAC
**Mục đích:** Định nghĩa một đặc quyền (privilege) — quyền hạn cụ thể có thể gán cho Role. VD: `ApproveHighValueLoan`, `ViewSalaryData`.

> **Tham khảo Pega — Privilege Instance List & Designer:**

![Dev Studio — Danh sách Privilege instances](../../../screenshots/87-privilege-instance-list.png)

![Dev Studio — Privilege Designer — Roles Tab](../../../screenshots/88-privilege-designer-roles-tab.png)

*Hình: Privilege — Instance List & Roles Tab*

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Privilege |
| `description` | String | Không | Mô tả |

**Designer:** Form đơn giản: Name (Text), Description (TextArea).

---

### Yêu Cầu G63: Rule-Security-KEK — Key Encryption Key

**Rule Type:** `Rule-Security-KEK`
**Nhóm:** Security — SSO & Encryption
**Mục đích:** Quản lý master encryption key — dùng để mã hóa/giải mã các secrets (passwords, API keys) trong hệ thống.

> **Tham khảo Pega — Keystore Instance List:**

![Dev Studio — Danh sách Keystore instances](../../../screenshots/273-keystore-instance-list.png)

*Hình: Keystore — Instance List*

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên KEK |
| `keyStoreName` | String | Có | Keystore name |
| `alias` | String | Có | Key alias trong keystore |
| `algorithm` | ENUM(`AES-256`, `RSA-2048`, `RSA-4096`) | Không | Algorithm |

**Designer:** Tab Definition (keystore, alias, algorithm). Nút "Rotate Key" để tạo key mới.

---

### Yêu Cầu G64: Rule-Security-OIDCProfile — OpenID Connect Profile

**Rule Type:** `Rule-Security-OIDCProfile`
**Nhóm:** Security — SSO
**Mục đích:** Cấu hình SSO qua OpenID Connect — tích hợp với Azure AD, Okta, Keycloak, Google.

> **Tham khảo Pega — Authentication Profile Instance List:**

![Dev Studio — Danh sách Authentication Profile instances](../../../screenshots/268-authentication-profile-instance-list.png)

*Hình: Authentication Profile — Instance List*

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Profile |
| `discoveryUrl` | String | Có | OIDC Discovery URL |
| `clientId` | String | Có | Client ID |
| `clientSecret` | String | Có | Client Secret (encrypted) |
| `scopes` | Array\<String\> | Không | Scopes (VD: `openid`, `email`, `profile`) |
| `claimMappings` | Object | Không | Claim → Operator property mappings |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Provider** — Discovery URL, client credentials
- Tab 2: **Scopes** — Scopes selection
- Tab 3: **Claim Mappings** — Map OIDC claims to Operator properties
- Tab 4: **Test** — Test SSO flow

**Layout Chi Tiết:**

**Tab Provider:**
- `discoveryUrl` (Text — auto-fetch metadata khi blur)
- `clientId` (Text), `clientSecret` (Password field)
- Auto-detected: Authorization endpoint, Token endpoint, UserInfo endpoint

**Tab Scopes:**
- Checkbox list: openid, email, profile, address, phone + custom scopes

**Tab Claim Mappings:**
- Bảng: OIDC Claim | Operator Property
- VD: `email` → `Operator.Email`, `name` → `Operator.FullName`

**Tab Test:**
- Nút "Test Connection" — redirect to IdP login
- Show decoded ID token

---

### Yêu Cầu G65: Rule-Security-OAuthProvider — OAuth2 Provider

**Rule Type:** `Rule-Security-OAuthProvider`
**Nhóm:** Security — SSO
**Mục đích:** Cấu hình OAuth2 provider — cho social login (Google, Facebook) hoặc custom OAuth2 server.

> **Tham khảo Pega — OAuth 2.0 Instance Lists:**

![Dev Studio — Danh sách OAuth 2.0 Client Registration instances](../../../screenshots/274-oauth-20-client-registration-instance-list.png)

![Dev Studio — Danh sách OAuth 2.0 Provider instances](../../../screenshots/275-oauth-20-provider-instance-list.png)

*Hình: OAuth 2.0 — Client Registration & Provider Instance Lists*

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Provider |
| `clientId` | String | Có | Client ID |
| `clientSecret` | String | Có | Client Secret (encrypted) |
| `authorizationUrl` | String | Có | Authorization endpoint |
| `tokenUrl` | String | Có | Token endpoint |
| `scopes` | Array\<String\> | Không | Scopes |
| `userInfoUrl` | String | Không | UserInfo endpoint |

**Designer:** Tương tự G64 nhưng manual endpoint config thay vì discovery URL.

---

### Yêu Cầu G66: Rule-Security-SAMLAuthProfile — SAML Authentication

**Rule Type:** `Rule-Security-SAMLAuthProfile`
**Nhóm:** Security — SSO
**Mục đích:** Cấu hình SSO qua SAML 2.0 — tích hợp với enterprise IdP (ADFS, Okta, PingFederate).

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Profile |
| `idpMetadataUrl` | String | Có | IdP metadata URL |
| `nameIdFormat` | String | Không | NameID format |
| `assertionConsumerServiceUrl` | String | Không | ACS URL |
| `signRequests` | Boolean | Không | Ký SAML requests |
| `certificate` | String | Không | SP certificate |

**Designer:** Tab Provider (metadata URL, NameID format), Tab Certificates (SP cert, IdP cert), Tab Attribute Mappings, Tab Test.

---

### Yêu Cầu G67: Rule-Application — Định Nghĩa Ứng Dụng

**Rule Type:** `Rule-Application`
**Nhóm:** Organization — Application
**Mục đích:** Định nghĩa một Application — đơn vị tổ chức cao nhất chứa rulesets, classes, và cấu hình. Tương đương một project/module.

> **Tham khảo Pega — Application Instance List:**

![Dev Studio — Danh sách Application instances](../../../screenshots/176-application-instance-list.png)

*Hình: Application — Instance List*

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Application |
| `version` | String | Có | Version (VD: `01.01.01`) |
| `builtOn` | Array\<Object\> | Không | Applications kế thừa |
| `builtOn[].application` | String | Có | Tên app cha |
| `builtOn[].version` | String | Có | Version app cha |
| `applicationRulesets` | Array\<Object\> | Có | Rulesets thuộc app |
| `applicationRulesets[].name` | String | Có | Ruleset name |
| `applicationRulesets[].version` | String | Có | Ruleset version |
| `associatedClasses` | Array\<String\> | Không | Classes thuộc app |
| `description` | String | Không | Mô tả |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Tên, version, description
- Tab 2: **Built On** — Application stack (inheritance)
- Tab 3: **Rulesets** — Danh sách rulesets
- Tab 4: **Classes** — Associated classes

**Layout Chi Tiết:**

**Tab Definition:** Name (Text), Version (Text — format XX.XX.XX), Description (TextArea).
**Tab Built On:** Bảng: Application | Version. Nút "+ Add". Hiển thị dạng stack (app cha ở dưới).
**Tab Rulesets:** Bảng: Ruleset Name | Version. Nút "+ Add Ruleset". Drag-and-drop sắp xếp thứ tự ưu tiên.
**Tab Classes:** Multi-select ClassPicker.

---
