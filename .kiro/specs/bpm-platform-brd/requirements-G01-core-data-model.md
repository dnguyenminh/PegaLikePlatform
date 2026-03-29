## PHẦN G: CHI TIẾT RULE PROPERTIES & DESIGNER SCREENS CHO TỪNG RULE TYPE
---

## PHẦN G: CHI TIẾT RULE PROPERTIES & DESIGNER SCREENS CHO TỪNG RULE TYPE

> **Mục đích:** Phần này cung cấp đặc tả chi tiết cho từng Rule Type — bao gồm bảng properties (JSONB content schema) và mô tả màn hình Designer (create/edit screen) — để Technical Architect và Developer có đủ thông tin xây dựng UI và backend tương đương Pega Infinity '25.

---

### Yêu Cầu G1: Rule-Obj-Class — Khai Báo Thực Thể (Class Definition)

**Rule Type:** `Rule-Obj-Class`
**Nhóm:** Core Data Model
**Mục đích:** Định nghĩa một Class (thực thể) trong hệ thống — tương đương một bảng hoặc đối tượng nghiệp vụ. Mọi Rule đều gắn với một Class.


> **Tham khảo Pega — Class Definition Designer (tất cả tabs):**


![Class Definition — General tab](../../../screenshots/50-class-definition-general-detail.png)


*Hình: Class Definition — Tab General hiển thị: Class Name, Description, Class Type, Inheritance settings*


![Class Definition — External Mapping](../../../screenshots/51-class-definition-external-mapping.png)


*Hình: Class Definition — Tab External Mapping hiển thị database table mapping*


![Class Definition — Advanced](../../../screenshots/52-class-definition-advanced.png)


*Hình: Class Definition — Tab Advanced hiển thị Pattern/Directed Inheritance, Availability*


![Class Definition — History](../../../screenshots/53-class-definition-history.png)


*Hình: Class Definition — Tab History hiển thị audit log*

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `className` | String | Có | Tên đầy đủ (VD: `FeCredit-LoanApp-Work-PersonalLoan`) |
| `classType` | ENUM(`ABSTRACT`, `CONCRETE`) | Có | Abstract = không tạo instance trực tiếp |
| `inheritsFrom` | String | Không | Class cha trực tiếp |
| `directedInheritance` | String | Không | Pattern inheritance (VD: `Work-`) |
| `keys` | Array\<String\> | Không | Primary key properties (VD: `[".pyID"]`) |
| `description` | String | Không | Mô tả nghiệp vụ |
| `isWork` | Boolean | Không | Có phải Work class (Case) không |
| `isData` | Boolean | Không | Có phải Data class không |
| `databaseTable` | String | Không | Bảng DB mapping |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Tên class, loại, kế thừa
- Tab 2: **Properties** — Danh sách properties thuộc class
- Tab 3: **History** — Lịch sử thay đổi

**Layout Chi Tiết:**

**Tab Definition:**
- `className` (Text — auto-generate từ Application prefix + tên nhập)
- `classType` (Radio: Abstract / Concrete)
- `inheritsFrom` (ClassPicker — dropdown tree)
- `directedInheritance` (Text — pattern class)
- `description` (TextArea)
- `isWork` / `isData` (Checkbox — tự động set dựa trên inheritance)

**Tab Properties:**
- Bảng read-only: Property Name | Type | Mode (Single/Page/PageList) | Description
- Link "Open" để mở Property designer
- Nút "+ Add Property"

**Validation Rules:**
- `className` phải unique trong hệ thống
- `className` phải theo pattern: `<Org>-<App>-<Type>-<Name>`
- Nếu `inheritsFrom` được chọn, class phải tồn tại
> **Quy ước chung:**
> - Mỗi Rule Type lưu trong bảng `rules` với cột `content` (JSONB) chứa payload theo schema bên dưới.
> - Các trường `id`, `rule_type`, `name`, `applies_to`, `version`, `status`, `tenant_id`, `created_by`, `created_at`, `updated_at` thuộc bảng `rules` (exposed columns) — KHÔNG lặp lại trong bảng properties.
> - Designer Screen mô tả layout cho React component trong Dev Studio (`/studio/rule/{ruleType}/{id}`).
> - Tất cả Designer Screen đều có 2 tab chung ở cuối: **History** (audit log) và **Usage** (where-used analysis) — không lặp lại trong từng mục.

---

### Nhóm 1: Core Data Model

---

### Yêu Cầu G1: Rule-Obj-Class — Định Nghĩa Class

**Rule Type:** `Rule-Obj-Class`
**Nhóm:** Core Data Model
**Mục đích:** Định nghĩa một Class trong Class Hierarchy. Class là đơn vị tổ chức cơ bản nhất — mọi Rule đều `appliesTo` một Class. Tương đương khái niệm Class trong Pega (Work-, Data-, Embed-, Code-, @baseclass).

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `classType` | ENUM(`ABSTRACT`, `CONCRETE`, `WORK`, `DATA`, `EMBED`, `CODE`) | Có | Loại class trong hierarchy |
| `parentClass` | String | Có | Class cha (Directed Inheritance), VD: `Work-` |
| `description` | String | Không | Mô tả mục đích của class |
| `patternInheritance` | Boolean | Có | Bật/tắt Pattern Inheritance (strip name segments) |
| `directInheritance` | String | Không | Class kế thừa trực tiếp (override pattern) |
| `isAbstract` | Boolean | Có | Class trừu tượng (không tạo instance) |
| `properties` | Array\<PropertyRef\> | Không | Danh sách property references thuộc class |
| `properties[].name` | String | Có | Tên property |
| `properties[].type` | String | Có | Kiểu dữ liệu (Text, Integer, DateTime, Page, PageList...) |
| `properties[].mode` | ENUM(`VALUE`, `PAGE`, `PAGE_LIST`, `PAGE_GROUP`, `JAVA_OBJECT`) | Có | Mode của property |
| `properties[].pageClass` | String | Không | Class của Page/PageList/PageGroup property |
| `implementsInterfaces` | Array\<String\> | Không | Danh sách interface classes |
| `ruleAvailability` | ENUM(`YES`, `FINAL`, `BLOCKED`, `WITHDRAWN`) | Có | Trạng thái khả dụng |
| `accessRoles` | Array\<String\> | Không | Roles được phép truy cập class |
| `keyProperties` | Array\<String\> | Không | Properties dùng làm composite key |
| `tableMapping` | Object | Không | Mapping sang DB table (nếu exposed) |
| `tableMapping.tableName` | String | Không | Tên bảng PostgreSQL |
| `tableMapping.exposedColumns` | Array\<ColumnMapping\> | Không | Danh sách cột exposed |
| `indexes` | Array\<IndexDef\> | Không | Định nghĩa index cho class |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **General** — Thông tin cơ bản và cấu hình class
- Tab 2: **Properties** — Quản lý danh sách properties
- Tab 3: **Advanced** — Pattern Inheritance, Directed Inheritance, Availability
- Tab 4: **Security** — Access roles, privileges
- Tab 5: **Database** — Table mapping, exposed columns, indexes

**Layout Chi Tiết:**

**Tab General:**
- Section "Class Identity": `classType` (Dropdown), `parentClass` (RuleReference picker — chỉ hiển thị classes), `description` (TextArea)
- Section "Inheritance": `patternInheritance` (Toggle), `directInheritance` (RuleReference picker), `isAbstract` (Checkbox)
- Section "Interfaces": `implementsInterfaces` (Multi-select RuleReference)

**Tab Properties:**
- Bảng danh sách properties với columns: Name, Type, Mode, Page Class, Required, Description
- Nút "+ Add Property" mở inline form hoặc modal
- Mỗi row có nút Edit (mở Property Designer) và Delete
- Hỗ trợ drag-drop reorder
- Filter/Search bar phía trên bảng

**Tab Advanced:**
- Section "Rule Availability": `ruleAvailability` (Radio group: Yes/Final/Blocked/Withdrawn)
- Section "Key Properties": `keyProperties` (PropertyPicker multi-select)
- Section "Circumstancing": Bảng circumstance definitions (nếu có)

**Tab Security:**
- Section "Access Roles": Multi-select danh sách Access Roles
- Section "Privileges": Bảng privilege assignments (Read, Write, Delete)

**Tab Database:**
- Section "Table Mapping": `tableName` (Text input), toggle "Enable Table Mapping"
- Section "Exposed Columns": Bảng editable — Column Name, Property Path, DB Type, Indexed
- Section "Indexes": Bảng index definitions — Index Name, Columns, Unique, Type (BTREE/GIN)

**Validation Rules:**
- `parentClass` phải tồn tại trong hệ thống
- `classType` = WORK bắt buộc `parentClass` bắt đầu bằng `Work-`
- `name` phải theo format: `{Prefix}-{Org}-{AppName}-{SubName}` (VD: `Work-FE-Loan-Application`)
- Không cho phép circular inheritance

---

### Yêu Cầu G2: Rule-Obj-Property — Định Nghĩa Property

**Rule Type:** `Rule-Obj-Property`
**Nhóm:** Core Data Model
**Mục đích:** Định nghĩa một property (trường dữ liệu) thuộc về một Class. Property là đơn vị dữ liệu nhỏ nhất trên Clipboard, tương đương field/column trong database truyền thống.

> **Tham khảo Pega — Property Instance List & Editor (tất cả tabs):**

![Dev Studio — Danh sách Property instances](../../../screenshots/G-EXT-003-property-instance-list.png)

*Hình: Property Instance List — Danh sách các Property definitions với cột Applies To, Property Name, Data Type*

![Property Editor — General tab (Simple mode)](../../../screenshots/G-EXT-004-property-editor-general-simple.png)

*Hình: Property Editor — Tab General (Simple mode) hiển thị: Property Name, Type, Mode*

![Property Editor — General tab (Advanced mode)](../../../screenshots/G-EXT-005-property-editor-general-advanced-mode.png)

*Hình: Property Editor — Tab General (Advanced mode) hiển thị đầy đủ: Data Type, UI Control, Max Length, Default Value*

![Property Editor — Advanced tab](../../../screenshots/G-EXT-006-property-editor-advanced-tab.png)

*Hình: Property Editor — Tab Advanced hiển thị: Table Type, Optimization, Expose Column settings*

![Property Editor — Specifications tab](../../../screenshots/G-EXT-007-property-editor-specifications-tab.png)

*Hình: Property Editor — Tab Specifications hiển thị requirements traceability*

![Property Editor — History tab](../../../screenshots/G-EXT-008-property-editor-history-tab.png)

*Hình: Property Editor — Tab History hiển thị audit log*

> **Tham khảo Pega — Property Editor theo Data Type:**

![Property Editor — Text type](../../../screenshots/property-text-general-tab.png)

*Hình: Property Editor — Data Type Text: Max Length, Default Value, UI Control*

![Property Editor — Integer type](../../../screenshots/property-integer-general-tab.png)

*Hình: Property Editor — Data Type Integer: Min/Max Value, Default Value*

![Property Editor — Boolean type](../../../screenshots/property-boolean-general-tab.png)

*Hình: Property Editor — Data Type Boolean: Default Value (True/False)*

![Property Editor — Decimal/Currency type](../../../screenshots/property-decimal-currency-general-tab.png)

*Hình: Property Editor — Data Type Decimal/Currency: Precision, Scale, Currency Symbol*

![Property Editor — Page (Single) type](../../../screenshots/property-page-single-general-tab.png)

*Hình: Property Editor — Data Type Page (Single): Page Class reference*

![Property Editor — PageList type (Advanced mode)](../../../screenshots/property-pagelist-general-tab-advanced-mode.png)

*Hình: Property Editor — Data Type PageList (Advanced mode): Page Class, Max Count*

![Property Editor — PageGroup type](../../../screenshots/property-pagegroup-general-tab-advanced-mode.png)

*Hình: Property Editor — Data Type PageGroup (Advanced mode): Page Class, Key Property*

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `propertyMode` | ENUM(`VALUE`, `PAGE`, `PAGE_LIST`, `PAGE_GROUP`) | Có | Mode: đơn trị, trang, danh sách trang, nhóm trang |
| `dataType` | ENUM(`TEXT`, `INTEGER`, `DECIMAL`, `BOOLEAN`, `DATETIME`, `DATE`, `TIME`, `IDENTIFIER`, `PASSWORD`, `TRUEFALSEVAL`, `PAGE`) | Có | Kiểu dữ liệu cơ bản |
| `pageClass` | String | Không | Class của Page (bắt buộc khi mode = PAGE/PAGE_LIST/PAGE_GROUP) |
| `maxLength` | Integer | Không | Độ dài tối đa (cho TEXT) |
| `precision` | Integer | Không | Số chữ số thập phân (cho DECIMAL) |
| `defaultValue` | String | Không | Giá trị mặc định |
| `required` | Boolean | Có | Bắt buộc nhập |
| `readOnly` | Boolean | Có | Chỉ đọc |
| `private` | Boolean | Có | Ẩn khỏi API response |
| `encrypted` | Boolean | Có | Mã hóa khi lưu |
| `description` | String | Không | Mô tả property |
| `displayAs` | ENUM(`TEXT_INPUT`, `TEXT_AREA`, `DROPDOWN`, `RADIO`, `CHECKBOX`, `DATE_PICKER`, `DATETIME_PICKER`, `AUTOCOMPLETE`, `CURRENCY`, `EMAIL`, `PHONE`, `URL`, `RICH_TEXT`) | Không | Control hiển thị mặc định |
| `validationRules` | Array\<ValidationRule\> | Không | Danh sách validation |
| `validationRules[].type` | ENUM(`REQUIRED`, `MIN_LENGTH`, `MAX_LENGTH`, `REGEX`, `RANGE`, `CUSTOM_WHEN`) | Có | Loại validation |
| `validationRules[].value` | String | Có | Giá trị validation |
| `validationRules[].message` | String | Có | Thông báo lỗi |
| `tableColumn` | Object | Không | Mapping sang exposed column |
| `tableColumn.columnName` | String | Không | Tên cột DB |
| `tableColumn.indexed` | Boolean | Không | Có đánh index |
| `localizedLabels` | Map\<String, String\> | Không | Label theo locale (VD: `{"vi": "Họ tên", "en": "Full Name"}`) |
| `helpText` | String | Không | Tooltip help text |
| `groupKey` | String | Không | Key property cho PAGE_GROUP mode |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **General** — Thông tin cơ bản, kiểu dữ liệu, mode
- Tab 2: **Display** — Cấu hình hiển thị UI
- Tab 3: **Validation** — Quy tắc validation
- Tab 4: **Advanced** — Encryption, privacy, table mapping
- Tab 5: **Localization** — Labels đa ngôn ngữ

**Layout Chi Tiết:**

**Tab General:**
- Section "Property Identity": `name` (Text, auto-prefix với `.` notation), `description` (TextArea)
- Section "Data Type": `propertyMode` (Radio group với icon: Single Value / Page / Page List / Page Group), `dataType` (Dropdown — thay đổi options theo mode), `pageClass` (RuleReference picker — chỉ hiện khi mode ≠ VALUE)
- Section "Constraints": `maxLength` (Number input), `precision` (Number input — chỉ hiện khi DECIMAL), `defaultValue` (Dynamic input theo dataType), `required` (Toggle), `readOnly` (Toggle)

**Tab Display:**
- Section "Default Control": `displayAs` (Dropdown với preview icon cho mỗi control type)
- Section "Help": `helpText` (TextArea)
- Preview panel bên phải hiển thị mock-up control đã chọn

**Tab Validation:**
- Bảng validation rules: Type (Dropdown), Value (Dynamic input), Message (Text)
- Nút "+ Add Validation Rule"
- Hỗ trợ drag-drop reorder priority
- Preview validation message bên phải

**Tab Advanced:**
- Section "Security": `private` (Toggle), `encrypted` (Toggle)
- Section "Database Mapping": `tableColumn.columnName` (Text), `tableColumn.indexed` (Toggle)
- Section "Page Group": `groupKey` (PropertyPicker — chỉ hiện khi mode = PAGE_GROUP)

**Tab Localization:**
- Bảng locale entries: Locale Code, Label, Placeholder, Help Text
- Nút "+ Add Locale"
- Default locale = `vi`

**Validation Rules:**
- `pageClass` bắt buộc khi `propertyMode` ∈ {PAGE, PAGE_LIST, PAGE_GROUP}
- `maxLength` chỉ áp dụng cho `dataType` = TEXT
- `precision` chỉ áp dụng cho `dataType` = DECIMAL
- `groupKey` bắt buộc khi `propertyMode` = PAGE_GROUP
- `name` phải là camelCase, không chứa ký tự đặc biệt

---

### Yêu Cầu G3: Rule-Declare-Pages — Data Page

**Rule Type:** `Rule-Declare-Pages`
**Nhóm:** Core Data Model
**Mục đích:** Định nghĩa Data Page — lớp truy cập dữ liệu có cache (Data Virtualization). Data Page tự động load dữ liệu từ nguồn (REST, SQL, Activity, Report) và cache theo chính sách cấu hình.

> **Tham khảo Pega — Data Page Instance List & Designer (tất cả tabs):**

![Dev Studio — Danh sách Data Page instances](../../../screenshots/G-EXT-009-data-page-instance-list.png)

*Hình: Data Page Instance List — Danh sách các Data Page rules với cột Applies To, Data Page Name, Structure, Scope*

![Data Page Designer — Definition tab](../../../screenshots/G-EXT-010-data-page-definition-tab.png)

*Hình: Data Page Designer — Tab Definition hiển thị: Structure (Page/Page List), Object Class, Scope, Data Source configuration*

![Data Page Designer — Load Management tab](../../../screenshots/G-EXT-011-data-page-load-management-tab.png)

*Hình: Data Page Designer — Tab Load Management hiển thị: Refresh Strategy, Cache settings, Reload conditions*

![Data Page Designer — Security tab](../../../screenshots/G-EXT-012-data-page-security-tab.png)

*Hình: Data Page Designer — Tab Security hiển thị: Access control settings*

![Data Page Designer — Parameters tab](../../../screenshots/G-EXT-013-data-page-parameters-tab.png)

*Hình: Data Page Designer — Tab Parameters hiển thị: Input parameters cho Data Source*

![Data Page Designer — Pages & Classes tab](../../../screenshots/G-EXT-014-data-page-pages-classes-tab.png)

*Hình: Data Page Designer — Tab Pages & Classes hiển thị: Data context configuration*

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `pageStructure` | ENUM(`PAGE`, `PAGE_LIST`) | Có | Cấu trúc: single page hoặc list |
| `objectType` | String | Có | Class của data page (VD: `Data-Customer`) |
| `dataSource` | Object | Có | Nguồn dữ liệu |
| `dataSource.type` | ENUM(`CONNECTOR`, `DATA_TRANSFORM`, `ACTIVITY`, `REPORT_DEFINITION`, `LOOKUP`) | Có | Loại nguồn |
| `dataSource.ruleName` | String | Có | Tên rule nguồn (VD: connector name, activity name) |
| `dataSource.parameters` | Array\<Param\> | Không | Tham số truyền vào nguồn |
| `dataSource.parameters[].name` | String | Có | Tên tham số |
| `dataSource.parameters[].value` | String | Có | Giá trị hoặc property reference |
| `dataSource.parameters[].required` | Boolean | Có | Bắt buộc |
| `cachePolicy` | Object | Có | Chính sách cache |
| `cachePolicy.scope` | ENUM(`THREAD`, `REQUESTOR`, `NODE`, `CLUSTER`) | Có | Phạm vi cache |
| `cachePolicy.ttlSeconds` | Integer | Không | Thời gian sống (giây) |
| `cachePolicy.reloadOnAccess` | Boolean | Có | Tự động reload khi truy cập sau TTL |
| `cachePolicy.reloadOnSave` | Boolean | Có | Reload khi case save |
| `accessMode` | ENUM(`READ_ONLY`, `EDITABLE`) | Có | Chế độ truy cập |
| `refreshStrategy` | ENUM(`RELOAD_IF_OLDER`, `RELOAD_ONCE`, `NO_CACHE`) | Có | Chiến lược refresh |
| `parameters` | Array\<PageParam\> | Không | Tham số đầu vào của Data Page |
| `parameters[].name` | String | Có | Tên tham số |
| `parameters[].dataType` | String | Có | Kiểu dữ liệu |
| `parameters[].required` | Boolean | Có | Bắt buộc |
| `parameters[].defaultValue` | String | Không | Giá trị mặc định |
| `editDataTransform` | String | Không | Data Transform dùng khi save (cho EDITABLE mode) |
| `description` | String | Không | Mô tả |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Cấu trúc, object type, data source
- Tab 2: **Parameters** — Tham số đầu vào
- Tab 3: **Load Management** — Cache policy, refresh strategy
- Tab 4: **Test** — Test data page với tham số mẫu

**Layout Chi Tiết:**

**Tab Definition:**
- Section "Page Structure": `pageStructure` (Radio: Page / Page List), `objectType` (RuleReference picker — chỉ Data- classes)
- Section "Data Source": `dataSource.type` (Dropdown), `dataSource.ruleName` (RuleReference picker — filter theo type đã chọn)
- Section "Source Parameters": Bảng inline editable — Name, Value (PropertyPicker hoặc Text), Required
- Section "Edit Mode": `accessMode` (Radio: Read Only / Editable), `editDataTransform` (RuleReference picker — chỉ hiện khi Editable)

**Tab Parameters:**
- Bảng parameters: Name, Data Type (Dropdown), Required (Toggle), Default Value (Text)
- Nút "+ Add Parameter"
- Mỗi parameter có nút Delete

**Tab Load Management:**
- Section "Cache Scope": `cachePolicy.scope` (Dropdown với tooltip giải thích mỗi scope)
- Section "TTL": `cachePolicy.ttlSeconds` (Number input với slider), `cachePolicy.reloadOnAccess` (Toggle), `cachePolicy.reloadOnSave` (Toggle)
- Section "Refresh Strategy": `refreshStrategy` (Radio group)
- Diagram minh họa cache lifecycle bên phải

**Tab Test:**
- Form nhập tham số test
- Nút "Load Data" — gọi API test data page
- Panel kết quả hiển thị JSON response (JSON viewer collapsible)
- Hiển thị thời gian load, cache status

**Validation Rules:**
- `objectType` phải là class tồn tại và thuộc nhóm Data- hoặc Code-
- `dataSource.ruleName` phải tồn tại và match với `dataSource.type`
- `cachePolicy.ttlSeconds` ≥ 0 (0 = no cache)
- `editDataTransform` bắt buộc khi `accessMode` = EDITABLE

---

### Nhóm 2: Process & Workflow

---
