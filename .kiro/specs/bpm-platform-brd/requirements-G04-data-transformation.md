### Yêu Cầu G13: Rule-Obj-DataTransform — Data Transform

**Rule Type:** `Rule-Obj-DataTransform`
**Nhóm:** Data Transformation
**Mục đích:** Định nghĩa quy tắc biến đổi dữ liệu giữa các Page trên Clipboard. Data Transform là cách chính để set/copy/map dữ liệu — thay thế Activity cho các thao tác data đơn giản. Hỗ trợ set values, copy properties, iterate page lists, call other data transforms.

> **Tham khảo Pega — Data Transform Instance List & Designer (tất cả tabs):**

![Dev Studio — Danh sách Data Transform instances](../../../screenshots/G-EXT-015-data-transform-instance-list.png)

*Hình: Data Transform Instance List — Danh sách các Data Transform rules*

![Data Transform Designer — Definition tab](../../../screenshots/G-EXT-016-data-transform-definition-tab.png)

*Hình: Data Transform Designer — Tab Definition hiển thị: Actions table (Set, Append, Remove, Apply-DataTransform), Target property, Source/Expression*

![Data Transform — Parameters tab](../../../screenshots/G-EXT-017-data-transform-parameters-tab.png)

*Hình: Data Transform — Tab Parameters hiển thị: Input/Output parameters*

![Data Transform — Pages & Classes tab](../../../screenshots/G-EXT-018-data-transform-pages-classes-tab.png)

*Hình: Data Transform — Tab Pages & Classes hiển thị: Data context (Source/Target pages)*

![Data Transform — Specifications tab](../../../screenshots/data-transform-specifications-tab.png)

*Hình: Data Transform — Tab Specifications hiển thị: Requirements traceability*

![Data Transform — Test Cases tab](../../../screenshots/data-transform-test-cases-tab.png)

*Hình: Data Transform — Tab Test Cases hiển thị: Unit test configuration*

![Data Transform — History tab](../../../screenshots/data-transform-history-tab.png)

*Hình: Data Transform — Tab History hiển thị: Audit log*

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `targetPage` | String | Không | Page đích (mặc định = primary page) |
| `sourcePage` | String | Không | Page nguồn |
| `actions` | Array\<TransformAction\> | Có | Danh sách actions |
| `actions[].order` | Integer | Có | Thứ tự thực thi |
| `actions[].type` | ENUM(`SET`, `APPEND`, `REMOVE`, `UPDATE_PAGE`, `APPEND_AND_MAP`, `FOR_EACH`, `APPLY_DATA_TRANSFORM`, `WHEN`, `SET_DEFAULT`, `REMOVE_ALL`) | Có | Loại action |
| `actions[].target` | String | Có | Property đích |
| `actions[].sourceType` | ENUM(`LITERAL`, `PROPERTY`, `EXPRESSION`, `DATA_PAGE`, `PARAM`) | Không | Loại nguồn giá trị |
| `actions[].sourceValue` | String | Không | Giá trị nguồn |
| `actions[].whenCondition` | String | Không | Điều kiện thực thi (When rule reference) |
| `actions[].relation` | ENUM(`SET_TO`, `EQUAL_TO`, `COPY_FROM`, `DEFAULT_TO`) | Không | Quan hệ set |
| `actions[].nestedActions` | Array\<TransformAction\> | Không | Actions lồng (cho FOR_EACH, WHEN) |
| `actions[].iterateOver` | String | Không | PageList để iterate (cho FOR_EACH) |
| `actions[].dataTransformRef` | String | Không | Reference đến Data Transform khác (cho APPLY_DATA_TRANSFORM) |
| `parameters` | Array\<DTParam\> | Không | Tham số đầu vào |
| `parameters[].name` | String | Có | Tên tham số |
| `parameters[].dataType` | String | Có | Kiểu dữ liệu |
| `parameters[].required` | Boolean | Có | Bắt buộc |
| `pagesAndClasses` | Array\<PageClassDef\> | Không | Pages và Classes context |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Actions** — Bảng actions (giao diện chính)
- Tab 2: **Parameters** — Tham số
- Tab 3: **Pages & Classes** — Data context
- Tab 4: **Test** — Test data transform

**Layout Chi Tiết:**

**Tab Actions (giao diện chính):**
- **Toolbar**: Target Page (PropertyPicker), Source Page (PropertyPicker)
- **Bảng actions** dạng tree-table (hỗ trợ nesting cho FOR_EACH, WHEN):
  - Cột 1: # (order, auto)
  - Cột 2: Action Type (Dropdown với icon: ✏️ Set, ➕ Append, ❌ Remove, 🔄 For Each, 📋 Apply DT, ❓ When)
  - Cột 3: Target (PropertyPicker — autocomplete từ target page class)
  - Cột 4: Relation (Dropdown: Set To / Equal To / Copy From / Default To)
  - Cột 5: Source (Dynamic: Text input cho LITERAL, PropertyPicker cho PROPERTY, CodeEditor cho EXPRESSION, RuleReference cho DATA_PAGE)
  - Cột 6: When (RuleReference picker — optional condition)
- Nested actions (FOR_EACH, WHEN) hiển thị indented dưới parent row
- Nút "+ Add Action" ở cuối
- Nút "Add For Each", "Add When Block" cho nested structures
- Drag-drop reorder (kể cả drag vào/ra nested blocks)
- Toolbar: Insert Above, Insert Below, Indent (nest), Outdent (un-nest)

**Tab Parameters:**
- Bảng: Name, Data Type, Required, Default Value

**Tab Pages & Classes:**
- Bảng: Page Name, Class (RuleReference), Mode

**Tab Test:**
- JSON editor cho input clipboard state
- Nút "Execute"
- JSON diff viewer: Before vs After clipboard state
- Highlight changed properties

**Validation Rules:**
- Phải có ít nhất 1 action
- `target` property phải tồn tại trong target page class
- FOR_EACH `iterateOver` phải reference PageList property
- APPLY_DATA_TRANSFORM `dataTransformRef` phải tồn tại
- Không cho phép circular references giữa Data Transforms

---

### Yêu Cầu G14: Rule-Declare-Trigger — Declare Trigger

**Rule Type:** `Rule-Declare-Trigger`
**Nhóm:** Data Transformation
**Mục đích:** Định nghĩa trigger tự động khi một sự kiện xảy ra trên Case/Data object. Trigger gọi Activity hoặc Data Transform khi case được tạo, lưu, hoặc thay đổi trạng thái.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `triggerEvent` | ENUM(`ON_CREATE`, `ON_SAVE`, `ON_STATUS_CHANGE`, `ON_PROPERTY_CHANGE`, `ON_DELETE`) | Có | Sự kiện kích hoạt |
| `targetClass` | String | Có | Class áp dụng trigger |
| `actionType` | ENUM(`ACTIVITY`, `DATA_TRANSFORM`) | Có | Loại action thực thi |
| `actionRule` | String | Có | Tên rule thực thi |
| `condition` | String | Không | When rule điều kiện (chỉ trigger khi true) |
| `monitoredProperties` | Array\<String\> | Không | Properties theo dõi (cho ON_PROPERTY_CHANGE) |
| `statusFilter` | Object | Không | Filter trạng thái (cho ON_STATUS_CHANGE) |
| `statusFilter.fromStatus` | String | Không | Trạng thái trước |
| `statusFilter.toStatus` | String | Không | Trạng thái sau |
| `executionOrder` | Integer | Không | Thứ tự thực thi khi nhiều triggers cùng event |
| `enabled` | Boolean | Có | Bật/tắt trigger |
| `async` | Boolean | Có | Thực thi bất đồng bộ (Virtual Thread) |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Trigger** — Cấu hình trigger (giao diện chính)
- Tab 2: **Test** — Test trigger

**Layout Chi Tiết:**

**Tab Trigger (giao diện chính):**
- Section "Event": `triggerEvent` (Dropdown với icon cho mỗi event), `targetClass` (RuleReference picker)
- Section "Condition" (conditional — hiện khi cần):
  - Cho ON_PROPERTY_CHANGE: `monitoredProperties` (Multi-select PropertyPicker)
  - Cho ON_STATUS_CHANGE: `statusFilter.fromStatus` (Dropdown), `statusFilter.toStatus` (Dropdown)
  - `condition` (RuleReference picker — When rule)
- Section "Action": `actionType` (Radio: Activity / Data Transform), `actionRule` (RuleReference picker — filter theo type)
- Section "Options": `executionOrder` (Number), `enabled` (Toggle), `async` (Toggle với warning: "Async triggers không đảm bảo thứ tự thực thi")

**Tab Test:**
- Simulate event: chọn event type, nhập mock data
- Nút "Fire Trigger"
- Log panel hiển thị execution result

**Validation Rules:**
- `targetClass` phải tồn tại
- `actionRule` phải tồn tại và match `actionType`
- ON_PROPERTY_CHANGE phải có ít nhất 1 `monitoredProperties`
- `condition` (nếu có) phải reference When rule tồn tại

---

### Yêu Cầu G15: Rule-Declare-Onchange — Declare OnChange

**Rule Type:** `Rule-Declare-Onchange`
**Nhóm:** Data Transformation
**Mục đích:** Định nghĩa hành động tự động khi giá trị property thay đổi trên UI. Khác với Trigger (server-side), OnChange chạy client-side hoặc hybrid — dùng cho refresh section, recalculate, show/hide fields.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `monitoredProperty` | String | Có | Property theo dõi thay đổi |
| `actions` | Array\<OnChangeAction\> | Có | Danh sách actions khi thay đổi |
| `actions[].type` | ENUM(`REFRESH_SECTION`, `REFRESH_PAGE`, `RUN_DATA_TRANSFORM`, `RUN_ACTIVITY`, `SET_PROPERTY`, `SHOW_HIDE`, `ENABLE_DISABLE`, `RUN_WHEN`) | Có | Loại action |
| `actions[].target` | String | Không | Target (section ID, property name, rule name) |
| `actions[].value` | String | Không | Giá trị (cho SET_PROPERTY) |
| `actions[].condition` | String | Không | When rule điều kiện |
| `executionMode` | ENUM(`CLIENT`, `SERVER`, `HYBRID`) | Có | Chế độ thực thi |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **OnChange** — Cấu hình (giao diện chính)

**Layout Chi Tiết:**

**Tab OnChange (giao diện chính):**
- Section "Monitor": `monitoredProperty` (PropertyPicker), `executionMode` (Radio: Client / Server / Hybrid)
- Section "Actions": Bảng ordered actions:
  - Cột 1: # (order)
  - Cột 2: Action Type (Dropdown)
  - Cột 3: Target (Dynamic: SectionPicker cho REFRESH_SECTION, PropertyPicker cho SET_PROPERTY/SHOW_HIDE/ENABLE_DISABLE, RuleReference cho RUN_DATA_TRANSFORM/RUN_ACTIVITY)
  - Cột 4: Value (Text — cho SET_PROPERTY)
  - Cột 5: Condition (RuleReference — When rule)
- Nút "+ Add Action"

**Validation Rules:**
- `monitoredProperty` phải tồn tại
- Phải có ít nhất 1 action
- REFRESH_SECTION target phải reference section ID tồn tại
- CLIENT mode không hỗ trợ RUN_ACTIVITY (server-side only)

---

### Yêu Cầu G16: Rule-Declare-Index — Declare Index

**Rule Type:** `Rule-Declare-Index`
**Nhóm:** Data Transformation
**Mục đích:** Định nghĩa index trên properties của class để tối ưu tìm kiếm và reporting. Declare Index tạo exposed columns trong PostgreSQL và đánh index tương ứng.




#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `targetClass` | String | Có | Class áp dụng index |
| `indexedProperties` | Array\<IndexedProp\> | Có | Danh sách properties được index |
| `indexedProperties[].property` | String | Có | Property path |
| `indexedProperties[].columnName` | String | Có | Tên cột exposed trong DB |
| `indexedProperties[].dataType` | ENUM(`VARCHAR`, `INTEGER`, `BIGINT`, `DECIMAL`, `BOOLEAN`, `TIMESTAMP`, `DATE`) | Có | Kiểu dữ liệu cột |
| `indexedProperties[].maxLength` | Integer | Không | Độ dài tối đa (cho VARCHAR) |
| `indexType` | ENUM(`BTREE`, `GIN`, `GIST`, `HASH`) | Có | Loại index PostgreSQL |
| `unique` | Boolean | Có | Index unique |
| `partial` | String | Không | Partial index condition (SQL WHERE clause) |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Index** — Cấu hình index (giao diện chính)

**Layout Chi Tiết:**

**Tab Index (giao diện chính):**
- Section "Target": `targetClass` (RuleReference picker)
- Section "Index Configuration": `indexType` (Dropdown), `unique` (Toggle)
- Section "Indexed Properties": Bảng:
  - Property (PropertyPicker), Column Name (Text — auto-suggest từ property name), Data Type (Dropdown), Max Length (Number — chỉ hiện cho VARCHAR)
  - Nút "+ Add Property"
- Section "Partial Index": `partial` (CodeEditor — SQL WHERE clause, VD: `status = 'OPEN'`)
- Preview panel: Hiển thị SQL CREATE INDEX statement sẽ được generate

**Validation Rules:**
- Phải có ít nhất 1 indexed property
- `columnName` phải unique trong bảng
- `targetClass` phải tồn tại
- GIN index chỉ hỗ trợ cho JSONB columns
- Partial index SQL phải hợp lệ

---

### Yêu Cầu G17: Rule-Declare-CaseMatch — Case Match

**Rule Type:** `Rule-Declare-CaseMatch`
**Nhóm:** Data Transformation
**Mục đích:** Định nghĩa quy tắc tìm kiếm và ghép nối (matching) giữa các Case instances. Dùng để phát hiện duplicate cases, liên kết cases liên quan, hoặc merge data từ nhiều cases.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `sourceCaseType` | String | Có | Case type nguồn |
| `targetCaseType` | String | Có | Case type đích (có thể cùng source) |
| `matchCriteria` | Array\<MatchCriterion\> | Có | Tiêu chí matching |
| `matchCriteria[].sourceProperty` | String | Có | Property nguồn |
| `matchCriteria[].targetProperty` | String | Có | Property đích |
| `matchCriteria[].matchType` | ENUM(`EXACT`, `FUZZY`, `PHONETIC`, `RANGE`, `CONTAINS`) | Có | Loại matching |
| `matchCriteria[].weight` | Decimal | Không | Trọng số (cho weighted matching) |
| `matchCriteria[].threshold` | Decimal | Không | Ngưỡng similarity (cho FUZZY, 0.0-1.0) |
| `overallThreshold` | Decimal | Có | Ngưỡng tổng để coi là match (0.0-1.0) |
| `matchAction` | ENUM(`FLAG_DUPLICATE`, `LINK_CASES`, `MERGE_DATA`, `NOTIFY`) | Có | Hành động khi match |
| `autoExecute` | Boolean | Có | Tự động chạy khi case được tạo |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Match Rules** — Cấu hình matching (giao diện chính)
- Tab 2: **Test** — Test matching

**Layout Chi Tiết:**

**Tab Match Rules (giao diện chính):**
- Section "Case Types": `sourceCaseType` (RuleReference), `targetCaseType` (RuleReference)
- Section "Match Criteria": Bảng:
  - Source Property (PropertyPicker), Target Property (PropertyPicker), Match Type (Dropdown), Weight (Number), Threshold (Slider 0-1)
  - Nút "+ Add Criterion"
- Section "Match Settings": `overallThreshold` (Slider 0-1 với label), `matchAction` (Dropdown), `autoExecute` (Toggle)

**Tab Test:**
- Form nhập source case data
- Nút "Find Matches"
- Bảng kết quả: Target Case ID, Match Score, Matched Criteria

**Validation Rules:**
- Phải có ít nhất 1 match criterion
- `overallThreshold` phải trong khoảng 0.0-1.0
- FUZZY `threshold` phải trong khoảng 0.0-1.0
- `sourceCaseType` và `targetCaseType` phải tồn tại

---

### Nhóm 5: User Interface
