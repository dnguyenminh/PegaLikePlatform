## PHẦN O: ĐẶC TẢ CHI TIẾT SẢN XUẤT — RULE PROPERTIES & DESIGNER SCREENS (Production-Ready)

> **Mục đích:** Phần này cung cấp đặc tả mức sản xuất (production-ready) cho 20 Rule Types quan trọng nhất — bao gồm JSONB schema đầy đủ mọi field, mô tả từng tab trên Designer Screen với layout pixel-level, toolbar, action buttons, và validation rules chi tiết. Đây là tài liệu để Technical Architect và Developer xây dựng UI + Backend tương đương Pega Infinity '25.
>
> **Khác biệt với Phần G:** Phần G cung cấp schema cơ bản. Phần O bổ sung: (1) Tất cả system fields ẩn, (2) Toolbar & Action Buttons chi tiết, (3) Keyboard shortcuts, (4) Responsive behavior, (5) API endpoints cho mỗi screen, (6) Error states & empty states, (7) Pega-equivalent field mapping.

---

### Quy Ước Chung Phần O

1. Mỗi Rule lưu trong bảng `rules` với exposed columns: `id` (UUID), `rule_type`, `name`, `applies_to`, `ruleset_name`, `ruleset_version`, `version` (Integer), `status` (ENUM: `DRAFT`, `CHECKED_OUT`, `CHECKED_IN`, `AVAILABLE`, `BLOCKED`, `WITHDRAWN`, `FINAL`), `tenant_id`, `created_by`, `created_at`, `updated_by`, `updated_at`, `checkout_by`, `checkout_at`.
2. Cột `content` (JSONB) chứa payload riêng theo từng Rule Type — mô tả trong bảng Properties bên dưới.
3. Mọi Designer Screen đều có:
   - **Header Bar:** Rule Type icon + Rule Name + Applies To + Version badge + Status badge
   - **Action Toolbar:** Save (Ctrl+S), Save & Close, Check In, Check Out, Delete, Revert, Copy, Move/Rename
   - **Tab cuối 1:** History (audit log — immutable)
   - **Tab cuối 2:** Usage (where-used analysis — danh sách rules tham chiếu đến rule này)
   - **Tab cuối 3:** Versions (danh sách versions, diff viewer)
4. API pattern: `GET/POST/PUT/DELETE /api/rules/{ruleType}/{id}`, `GET /api/rules/{ruleType}?appliesTo=&name=&status=`
5. Tất cả RuleReference picker đều hỗ trợ: autocomplete, filter theo class context, "Open in new tab" link.


### O1: Rule-Obj-Class — Định Nghĩa Class (Production-Ready)

**Rule Type:** `Rule-Obj-Class`
**Nhóm:** Core Data Model
**Pega Equivalent:** `Rule-Obj-Class` (Records > SysAdmin > Class)
**API Endpoint:** `GET/POST/PUT/DELETE /api/rules/Rule-Obj-Class/{id}`
**React Component:** `<ClassDesigner />`
**Route:** `/studio/rule/Rule-Obj-Class/{id}`

**Screenshots tham chiếu từ Pega Infinity '25 Dev Studio:**

> **Class Designer — General Tab:**

![Class Designer — General tab hiển thị Class name, Description, Directed inheritance, Pattern inheritance, Class type settings](../../../screenshots/class-rule-general-tab.png)

*Hình: Class Designer — General tab. Hiển thị: Class name (read-only), Description, Directed inheritance (parent class), Pattern inheritance toggle, Class type (Abstract/Concrete), Category, Implements interfaces. Đây là tab chính để cấu hình identity và inheritance của class.*

> **Class Designer — External Mapping Tab:**

![Class Designer — External Mapping tab hiển thị Database table mapping, Exposed columns, Schema configuration](../../../screenshots/class-rule-external-mapping-tab.png)

*Hình: Class Designer — External Mapping tab. Hiển thị: Database table mapping configuration, Table name, Schema selection (Tenant/Shared), Exposed columns table (Property Path, Column Name, DB Type, Indexed), Custom indexes. Tab này cấu hình cách class map sang PostgreSQL table.*

> **Class Designer — Advanced Tab:**

![Class Designer — Advanced tab hiển thị Rule availability, Key properties, Circumstancing, Class group settings](../../../screenshots/class-rule-advanced-tab.png)

*Hình: Class Designer — Advanced tab. Hiển thị: Rule availability (Yes/Final/Blocked/Withdrawn), Key properties configuration, Circumstancing settings (enabled toggle, circumstance properties), Class group name. Tab này chứa các cấu hình nâng cao cho class.*

> **Class Designer — History Tab:**

![Class Designer — History tab hiển thị Documentation, Custom fields, History details với operator info](../../../screenshots/class-rule-history-tab.png)

*Hình: Class Designer — History tab. Hiển thị: Documentation (Description, Usage), Custom fields table (Name/Value/Type), History details (Last added by, Last updated by, Last moved by với Operator ID, Operator name, Date, System ID). Tab này ghi nhận lịch sử thay đổi của class rule.*

#### O1-A: JSONB Content Schema Đầy Đủ

```json
{
  "$schema": "Rule-Obj-Class",
  "classType": "CONCRETE",
  "category": "WORK",
  "parentClass": "Work-",
  "patternInheritanceEnabled": true,
  "directInheritance": null,
  "isAbstract": false,
  "description": "",
  "implementsInterfaces": [],
  "ruleAvailability": "YES",
  "properties": [
    {
      "name": ".pyID",
      "type": "TEXT",
      "mode": "VALUE",
      "pageClass": null,
      "maxLength": 32,
      "required": true,
      "readOnly": true,
      "private": false,
      "encrypted": false,
      "description": "Unique identifier",
      "displayAs": "TEXT_INPUT",
      "isKey": true,
      "isExposedColumn": true,
      "columnName": "py_id"
    }
  ],
  "keyProperties": [".pyID"],
  "tableMapping": {
    "enabled": false,
    "tableName": null,
    "schema": "tenant",
    "exposedColumns": [],
    "indexes": []
  },
  "accessControl": {
    "accessRoles": [],
    "readPrivilege": null,
    "writePrivilege": null,
    "deletePrivilege": null
  },
  "circumstancing": {
    "enabled": false,
    "circumstanceProperties": [],
    "circumstanceTemplate": null
  },
  "classGroupName": null,
  "pyPurpose": null,
  "pxObjClass": "Rule-Obj-Class"
}
```

**Bảng Properties Chi Tiết:**

| # | Property | Kiểu | Bắt Buộc | Mặc Định | Pega Field | Mô Tả |
|---|----------|------|----------|----------|------------|-------|
| 1 | `classType` | ENUM(`ABSTRACT`, `CONCRETE`) | Có | `CONCRETE` | `pyClassType` | Abstract = không tạo instance |
| 2 | `category` | ENUM(`WORK`, `DATA`, `EMBED`, `CODE`, `MIXIN`, `INT`) | Có | — | `pyCategory` | Nhóm class trong hierarchy |
| 3 | `parentClass` | String | Có | — | `pyInheritsFrom` | Class cha (Directed Inheritance) |
| 4 | `patternInheritanceEnabled` | Boolean | Có | `true` | `pyPatternInheritance` | Bật Pattern Inheritance |
| 5 | `directInheritance` | String | Không | `null` | `pyDirectInheritance` | Override pattern inheritance |
| 6 | `isAbstract` | Boolean | Có | `false` | `pyIsAbstract` | Không cho tạo instance |
| 7 | `description` | String | Không | `""` | `pyDescription` | Mô tả nghiệp vụ |
| 8 | `implementsInterfaces` | Array\<String\> | Không | `[]` | `pyImplements` | Danh sách interface classes |
| 9 | `ruleAvailability` | ENUM(`YES`, `FINAL`, `BLOCKED`, `WITHDRAWN`) | Có | `YES` | `pyAvailability` | Trạng thái khả dụng |
| 10 | `properties` | Array\<PropertyRef\> | Không | `[]` | — | Danh sách property definitions |
| 11 | `keyProperties` | Array\<String\> | Không | `[]` | `pyKeys` | Composite key properties |
| 12 | `tableMapping` | Object | Không | — | `pyTableMapping` | DB table mapping config |
| 13 | `tableMapping.enabled` | Boolean | Có | `false` | — | Bật/tắt table mapping |
| 14 | `tableMapping.tableName` | String | Không | `null` | `pyTableName` | Tên bảng PostgreSQL |
| 15 | `tableMapping.schema` | ENUM(`tenant`, `shared`) | Không | `tenant` | — | Schema chứa bảng |
| 16 | `tableMapping.exposedColumns` | Array\<ColumnDef\> | Không | `[]` | — | Cột exposed |
| 17 | `tableMapping.exposedColumns[].propertyPath` | String | Có | — | — | Property path (VD: `.Status`) |
| 18 | `tableMapping.exposedColumns[].columnName` | String | Có | — | — | Tên cột DB |
| 19 | `tableMapping.exposedColumns[].dbType` | ENUM(`VARCHAR`, `INTEGER`, `BIGINT`, `DECIMAL`, `BOOLEAN`, `TIMESTAMP`, `JSONB`, `TEXT`) | Có | — | — | Kiểu cột DB |
| 20 | `tableMapping.exposedColumns[].indexed` | Boolean | Có | `false` | — | Đánh index |
| 21 | `tableMapping.indexes` | Array\<IndexDef\> | Không | `[]` | — | Custom indexes |
| 22 | `tableMapping.indexes[].name` | String | Có | — | — | Tên index |
| 23 | `tableMapping.indexes[].columns` | Array\<String\> | Có | — | — | Danh sách cột |
| 24 | `tableMapping.indexes[].unique` | Boolean | Có | `false` | — | Unique index |
| 25 | `tableMapping.indexes[].type` | ENUM(`BTREE`, `GIN`, `GIST`, `HASH`) | Có | `BTREE` | — | Loại index |
| 26 | `accessControl` | Object | Không | — | — | Cấu hình bảo mật |
| 27 | `accessControl.accessRoles` | Array\<String\> | Không | `[]` | — | Roles được phép |
| 28 | `accessControl.readPrivilege` | String | Không | `null` | — | Privilege đọc |
| 29 | `accessControl.writePrivilege` | String | Không | `null` | — | Privilege ghi |
| 30 | `accessControl.deletePrivilege` | String | Không | `null` | — | Privilege xóa |
| 31 | `circumstancing` | Object | Không | — | — | Circumstance config |
| 32 | `circumstancing.enabled` | Boolean | Có | `false` | — | Bật circumstancing |
| 33 | `circumstancing.circumstanceProperties` | Array\<String\> | Không | `[]` | — | Properties dùng làm circumstance |
| 34 | `classGroupName` | String | Không | `null` | `pyClassGroup` | Nhóm class (cho tổ chức) |
| 35 | `pyPurpose` | String | Không | `null` | `pyPurpose` | Mục đích (Work, Data, Embed...) |

#### O1-B: Designer Screen — Tab-by-Tab Layout

**Tổng quan:** 7 tabs. Giao diện tham khảo screenshots 50-53.

**Tab 1: General**
- Section "Class Identity" (card):
  - `name` — Text input (read-only sau khi tạo), auto-prefix: `{Org}-{App}-{Category}-`
  - `category` — Radio group với icon: 💼 WORK, 📊 DATA, 📎 EMBED, ⚙️ CODE, 🔗 MIXIN, 🌐 INT
  - `classType` — Radio: Abstract / Concrete
  - `description` — TextArea (max 500 chars, char counter)
- Section "Inheritance" (card):
  - `parentClass` — ClassPicker (dropdown tree, filter theo category). Hiển thị inheritance chain preview bên dưới
  - `patternInheritanceEnabled` — Toggle switch. Tooltip: "Khi bật, hệ thống tìm rule bằng cách strip name segments"
  - `directInheritance` — ClassPicker (chỉ hiện khi patternInheritanceEnabled = false)
  - `isAbstract` — Checkbox. Warning icon nếu đã có instances
- Section "Interfaces" (card):
  - `implementsInterfaces` — Multi-select ClassPicker (filter: chỉ MIXIN/INT classes)
  - Chip display cho mỗi interface đã chọn, nút X để xóa

**Tab 2: Properties**
- Toolbar: Search bar, Filter dropdown (Type, Mode, Required), Nút "+ Add Property" (primary), Nút "Import from Class" (secondary)
- Bảng danh sách (DataGrid component):
  - Cột: ☐ (checkbox), Name (link → mở Property Designer), Type (badge color), Mode (icon), Page Class, Required (✓/✗), Indexed (✓/✗), Description (truncated)
  - Row actions: Edit (pencil icon), Delete (trash icon), Duplicate
  - Hỗ trợ multi-select → bulk delete, bulk change type
  - Pagination: 25/50/100 rows per page
  - Sort: click header để sort
- Empty state: "No properties defined. Click '+ Add Property' to create your first property."
- Inline add: Click "+ Add Property" → new row appears inline với editable fields

**Tab 3: Advanced**
- Section "Rule Availability":
  - `ruleAvailability` — Radio group: ✅ Yes (default), 🔒 Final, 🚫 Blocked, ⬇️ Withdrawn
  - Warning banner khi chọn Blocked/Withdrawn: "Rules in this class will not be resolved"
- Section "Key Properties":
  - `keyProperties` — Multi-select PropertyPicker (chỉ properties thuộc class này)
  - Preview: "Composite Key: .pyID + .CustomerID"
- Section "Circumstancing":
  - `circumstancing.enabled` — Toggle
  - `circumstancing.circumstanceProperties` — Multi-select PropertyPicker (chỉ hiện khi enabled)
  - Info box: "Circumstancing cho phép tạo nhiều phiên bản rule theo giá trị property"
- Section "Class Group":
  - `classGroupName` — Text input (optional)

**Tab 4: Security**
- Section "Access Roles":
  - `accessControl.accessRoles` — Multi-select dropdown (load từ Rule-Access-Role-Name)
  - Chip display, nút X xóa
- Section "Privileges":
  - Bảng 3 cột: Operation (Read/Write/Delete), Privilege (RuleReference picker), Status (✅/❌)
  - `readPrivilege`, `writePrivilege`, `deletePrivilege` — mỗi cái là RuleReference picker
- Info banner: "Access control áp dụng cho tất cả instances của class này"

**Tab 5: Database**
- Section "Table Mapping":
  - `tableMapping.enabled` — Toggle switch. Label: "Enable Database Table Mapping"
  - Khi enabled, hiển thị:
    - `tableMapping.tableName` — Text input (auto-suggest: `tbl_{class_name_snake_case}`)
    - `tableMapping.schema` — Radio: Tenant Schema / Shared Schema
- Section "Exposed Columns" (chỉ hiện khi tableMapping.enabled):
  - Bảng editable: Property Path (PropertyPicker), Column Name (Text), DB Type (Dropdown), Indexed (Toggle)
  - Nút "+ Add Column"
  - Auto-suggest: khi chọn property, tự động fill Column Name và DB Type
- Section "Indexes" (chỉ hiện khi tableMapping.enabled):
  - Bảng: Index Name (Text), Columns (Multi-select), Unique (Toggle), Type (Dropdown: BTREE/GIN/GIST/HASH)
  - Nút "+ Add Index"
  - Preview SQL: hiển thị `CREATE INDEX` statement

**Tab 6: History** (shared component)
- Bảng audit log: Timestamp, User, Action (Created/Updated/Checked In/Checked Out), Changes (diff viewer)

**Tab 7: Usage** (shared component)
- Bảng where-used: Rule Type, Rule Name, Applies To, Relationship (inherits/references/appliesTo)
- Filter: Rule Type dropdown

#### O1-C: Validation Rules

1. `name` phải unique trong tenant, format: `{Prefix}-{Org}-{App}-{SubName}` (regex: `^[A-Z][a-zA-Z0-9]+-[A-Z][a-zA-Z0-9]+-[A-Z][a-zA-Z0-9]+(-[A-Z][a-zA-Z0-9]+)*$`)
2. `parentClass` phải tồn tại và không tạo circular inheritance
3. `category` = WORK → `parentClass` phải bắt đầu bằng `Work-`
4. `category` = DATA → `parentClass` phải bắt đầu bằng `Data-`
5. `tableMapping.tableName` phải unique trong schema
6. `tableMapping.exposedColumns[].columnName` phải unique trong bảng
7. Không cho phép xóa class nếu có rules appliesTo class này (Usage tab > 0)
8. `keyProperties` phải reference properties tồn tại trong class

#### O1-D: API Endpoints

| Method | Path | Mô Tả |
|--------|------|-------|
| `GET` | `/api/rules/Rule-Obj-Class` | Liệt kê classes (filter: category, parentClass, search) |
| `GET` | `/api/rules/Rule-Obj-Class/{id}` | Chi tiết class |
| `POST` | `/api/rules/Rule-Obj-Class` | Tạo class mới |
| `PUT` | `/api/rules/Rule-Obj-Class/{id}` | Cập nhật class |
| `DELETE` | `/api/rules/Rule-Obj-Class/{id}` | Xóa class (soft delete) |
| `GET` | `/api/rules/Rule-Obj-Class/{id}/properties` | Liệt kê properties (bao gồm inherited) |
| `GET` | `/api/rules/Rule-Obj-Class/{id}/hierarchy` | Cây kế thừa (ancestors + descendants) |
| `GET` | `/api/rules/Rule-Obj-Class/{id}/usage` | Where-used analysis |
| `POST` | `/api/rules/Rule-Obj-Class/{id}/generate-table` | Tạo bảng DB từ table mapping |

---

### O2: Rule-Obj-Property — Định Nghĩa Property (Production-Ready)

**Rule Type:** `Rule-Obj-Property`
**Nhóm:** Core Data Model
**Pega Equivalent:** `Rule-Obj-Property` (Records > SysAdmin > Property)
**API Endpoint:** `GET/POST/PUT/DELETE /api/rules/Rule-Obj-Property/{id}`
**React Component:** `<PropertyDesigner />`
**Route:** `/studio/rule/Rule-Obj-Property/{id}`

#### O2-A: JSONB Content Schema Đầy Đủ

```json
{
  "$schema": "Rule-Obj-Property",
  "propertyMode": "VALUE",
  "dataType": "TEXT",
  "pageClass": null,
  "maxLength": 256,
  "precision": null,
  "scale": null,
  "defaultValue": null,
  "required": false,
  "readOnly": false,
  "private": false,
  "encrypted": false,
  "description": "",
  "displayAs": "TEXT_INPUT",
  "helpText": null,
  "placeholder": null,
  "groupKey": null,
  "validationRules": [],
  "tableColumn": {
    "enabled": false,
    "columnName": null,
    "dbType": null,
    "indexed": false,
    "indexType": "BTREE"
  },
  "localizedLabels": {},
  "autocomplete": {
    "enabled": false,
    "dataPageName": null,
    "displayProperty": null,
    "valueProperty": null
  },
  "formatting": {
    "symbol": null,
    "position": null,
    "thousandsSeparator": ".",
    "decimalSeparator": ",",
    "dateFormat": "dd/MM/yyyy",
    "timeFormat": "HH:mm:ss"
  },
  "constraints": {
    "minValue": null,
    "maxValue": null,
    "allowedValues": [],
    "regex": null,
    "regexMessage": null
  },
  "pxObjClass": "Rule-Obj-Property"
}
```

**Bảng Properties Chi Tiết:**

| # | Property | Kiểu | Bắt Buộc | Mặc Định | Pega Field | Mô Tả |
|---|----------|------|----------|----------|------------|-------|
| 1 | `propertyMode` | ENUM(`VALUE`, `PAGE`, `PAGE_LIST`, `PAGE_GROUP`, `JAVA_OBJECT`) | Có | `VALUE` | `pyPropertyMode` | Mode: đơn trị, trang, danh sách, nhóm |
| 2 | `dataType` | ENUM(`TEXT`, `INTEGER`, `DECIMAL`, `BOOLEAN`, `DATETIME`, `DATE`, `TIME`, `IDENTIFIER`, `PASSWORD`, `TRUEFALSEVAL`, `PAGE`, `DOUBLE`, `BIGINTEGER`, `BIGDECIMAL`) | Có | `TEXT` | `pyPropertyType` | Kiểu dữ liệu |
| 3 | `pageClass` | String | Điều kiện | `null` | `pyPageClass` | Class (bắt buộc khi mode ≠ VALUE) |
| 4 | `maxLength` | Integer | Không | `256` | `pyMaxLength` | Độ dài tối đa (TEXT) |
| 5 | `precision` | Integer | Không | `null` | `pyPrecision` | Tổng số chữ số (DECIMAL) |
| 6 | `scale` | Integer | Không | `null` | `pyScale` | Số chữ số thập phân (DECIMAL) |
| 7 | `defaultValue` | String | Không | `null` | `pyDefaultValue` | Giá trị mặc định |
| 8 | `required` | Boolean | Có | `false` | `pyRequired` | Bắt buộc nhập |
| 9 | `readOnly` | Boolean | Có | `false` | `pyReadOnly` | Chỉ đọc |
| 10 | `private` | Boolean | Có | `false` | `pyPrivate` | Ẩn khỏi API response |
| 11 | `encrypted` | Boolean | Có | `false` | `pyEncrypted` | Mã hóa AES-256 khi lưu |
| 12 | `description` | String | Không | `""` | `pyDescription` | Mô tả |
| 13 | `displayAs` | ENUM(`TEXT_INPUT`, `TEXT_AREA`, `DROPDOWN`, `RADIO`, `CHECKBOX`, `DATE_PICKER`, `DATETIME_PICKER`, `TIME_PICKER`, `AUTOCOMPLETE`, `CURRENCY`, `EMAIL`, `PHONE`, `URL`, `RICH_TEXT`, `INTEGER_INPUT`, `DECIMAL_INPUT`, `PERCENTAGE`, `SLIDER`, `TOGGLE`, `FILE_UPLOAD`, `IMAGE`, `COLOR_PICKER`, `RATING`, `HIDDEN`) | Không | auto | `pyDisplayAs` | Control hiển thị |
| 14 | `helpText` | String | Không | `null` | `pyHelpText` | Tooltip |
| 15 | `placeholder` | String | Không | `null` | `pyPlaceholder` | Placeholder text |
| 16 | `groupKey` | String | Không | `null` | `pyGroupKey` | Key cho PAGE_GROUP |
| 17 | `validationRules` | Array | Không | `[]` | — | Danh sách validation |
| 18 | `validationRules[].type` | ENUM(`REQUIRED`, `MIN_LENGTH`, `MAX_LENGTH`, `MIN_VALUE`, `MAX_VALUE`, `REGEX`, `RANGE`, `CUSTOM_WHEN`, `EMAIL_FORMAT`, `PHONE_FORMAT`, `URL_FORMAT`, `FUTURE_DATE`, `PAST_DATE`) | Có | — | — | Loại validation |
| 19 | `validationRules[].value` | String | Có | — | — | Giá trị validation |
| 20 | `validationRules[].message` | String | Có | — | — | Thông báo lỗi |
| 21 | `validationRules[].messageKey` | String | Không | — | — | Key i18n cho message |
| 22 | `tableColumn.enabled` | Boolean | Có | `false` | — | Expose ra DB column |
| 23 | `tableColumn.columnName` | String | Không | `null` | — | Tên cột |
| 24 | `tableColumn.dbType` | ENUM(`VARCHAR`, `INTEGER`, `BIGINT`, `DECIMAL`, `BOOLEAN`, `TIMESTAMP`, `DATE`, `TEXT`, `JSONB`) | Không | auto | — | Kiểu cột DB |
| 25 | `tableColumn.indexed` | Boolean | Có | `false` | — | Đánh index |
| 26 | `tableColumn.indexType` | ENUM(`BTREE`, `GIN`, `HASH`) | Không | `BTREE` | — | Loại index |
| 27 | `localizedLabels` | Map\<String, LabelSet\> | Không | `{}` | — | Labels đa ngôn ngữ |
| 28 | `localizedLabels.{locale}.label` | String | Có | — | — | Label hiển thị |
| 29 | `localizedLabels.{locale}.placeholder` | String | Không | — | — | Placeholder |
| 30 | `localizedLabels.{locale}.helpText` | String | Không | — | — | Help text |
| 31 | `autocomplete` | Object | Không | — | — | Cấu hình autocomplete |
| 32 | `autocomplete.enabled` | Boolean | Có | `false` | — | Bật autocomplete |
| 33 | `autocomplete.dataPageName` | String | Không | — | — | Data Page nguồn |
| 34 | `autocomplete.displayProperty` | String | Không | — | — | Property hiển thị |
| 35 | `autocomplete.valueProperty` | String | Không | — | — | Property giá trị |
| 36 | `formatting` | Object | Không | — | — | Cấu hình format |
| 37 | `formatting.symbol` | String | Không | `null` | — | Ký hiệu (VD: `₫`, `$`, `%`) |
| 38 | `formatting.position` | ENUM(`PREFIX`, `SUFFIX`) | Không | `PREFIX` | — | Vị trí ký hiệu |
| 39 | `formatting.thousandsSeparator` | String | Không | `.` | — | Phân cách hàng nghìn |
| 40 | `formatting.decimalSeparator` | String | Không | `,` | — | Phân cách thập phân |
| 41 | `formatting.dateFormat` | String | Không | `dd/MM/yyyy` | — | Format ngày |
| 42 | `formatting.timeFormat` | String | Không | `HH:mm:ss` | — | Format giờ |
| 43 | `constraints.minValue` | Number | Không | `null` | — | Giá trị tối thiểu |
| 44 | `constraints.maxValue` | Number | Không | `null` | — | Giá trị tối đa |
| 45 | `constraints.allowedValues` | Array\<String\> | Không | `[]` | — | Danh sách giá trị cho phép |
| 46 | `constraints.regex` | String | Không | `null` | — | Regular expression |
| 47 | `constraints.regexMessage` | String | Không | `null` | — | Thông báo khi regex fail |

#### O2-B: Designer Screen — Tab-by-Tab Layout

**Tổng quan:** 7 tabs.

**Tab 1: General**
- Section "Property Identity":
  - `name` — Text input, auto-prefix `.` (VD: `.CustomerName`). camelCase validation
  - `description` — TextArea (max 500 chars)
- Section "Data Type":
  - `propertyMode` — Radio group với icon lớn: 📝 VALUE, 📄 PAGE, 📋 PAGE_LIST, 📂 PAGE_GROUP, ☕ JAVA_OBJECT
  - `dataType` — Dropdown (options thay đổi theo mode: VALUE → full list, PAGE/PAGE_LIST/PAGE_GROUP → chỉ PAGE)
  - `pageClass` — ClassPicker (chỉ hiện khi mode ≠ VALUE, filter: Data-/Embed- classes)
  - `groupKey` — PropertyPicker (chỉ hiện khi mode = PAGE_GROUP)
- Section "Constraints":
  - `maxLength` — Number input (chỉ hiện khi TEXT)
  - `precision` / `scale` — Number inputs (chỉ hiện khi DECIMAL)
  - `defaultValue` — Dynamic input (thay đổi control theo dataType: text/number/date picker/toggle)
  - `required` — Toggle, `readOnly` — Toggle

**Tab 2: Display**
- Section "Default Control":
  - `displayAs` — Dropdown với icon preview cho mỗi control type
  - Live preview panel bên phải: hiển thị mock-up control đã chọn với sample data
- Section "Formatting" (hiện theo dataType):
  - Cho DECIMAL/INTEGER: `symbol`, `position`, `thousandsSeparator`, `decimalSeparator`
  - Cho DATE/DATETIME: `dateFormat` (Dropdown: dd/MM/yyyy, MM/dd/yyyy, yyyy-MM-dd), `timeFormat`
  - Preview: "1.234.567,89 ₫" hoặc "25/12/2025"
- Section "Help":
  - `helpText` — TextArea
  - `placeholder` — Text input
  - Preview: hiển thị control với placeholder và help icon

**Tab 3: Validation**
- Bảng validation rules (DataGrid):
  - Cột: # (order), Type (Dropdown), Value (Dynamic input), Message (Text), Message Key (Text)
  - Nút "+ Add Validation Rule"
  - Drag-drop reorder
  - Delete button mỗi row
- Quick-add buttons: "Required", "Email", "Phone", "URL" (thêm rule preset)
- Preview panel bên phải: hiển thị validation messages dạng form error

**Tab 4: Advanced**
- Section "Security":
  - `private` — Toggle. Info: "Private properties không xuất hiện trong API response"
  - `encrypted` — Toggle. Warning: "Encrypted properties sử dụng AES-256. Không thể search/sort"
- Section "Database Mapping":
  - `tableColumn.enabled` — Toggle: "Expose as Database Column"
  - Khi enabled: `columnName` (Text, auto-suggest), `dbType` (Dropdown, auto-detect), `indexed` (Toggle), `indexType` (Dropdown)
  - Preview SQL: `ALTER TABLE ... ADD COLUMN ...`
- Section "Autocomplete":
  - `autocomplete.enabled` — Toggle
  - Khi enabled: `dataPageName` (RuleReference picker → Data Pages), `displayProperty` (PropertyPicker), `valueProperty` (PropertyPicker)

**Tab 5: Localization**
- Locale selector: Dropdown (vi, en, ja, ko, zh...)
- Side-by-side editor: Original (read-only) | Translation (editable)
- Fields per locale: Label, Placeholder, Help Text
- Nút "+ Add Language"
- Progress indicator: "3/5 languages completed"

**Tab 6: History** — Shared component
**Tab 7: Usage** — Shared component

#### O2-C: Validation Rules

1. `name` phải camelCase, bắt đầu bằng `.`, không chứa ký tự đặc biệt (regex: `^\.[a-z][a-zA-Z0-9]*$`)
2. `pageClass` bắt buộc khi `propertyMode` ∈ {PAGE, PAGE_LIST, PAGE_GROUP}
3. `groupKey` bắt buộc khi `propertyMode` = PAGE_GROUP
4. `maxLength` chỉ áp dụng cho TEXT, phải > 0 và ≤ 10000
5. `precision` > `scale` (cho DECIMAL)
6. `constraints.minValue` < `constraints.maxValue`
7. `constraints.regex` phải là regex hợp lệ
8. `autocomplete.dataPageName` phải reference Data Page tồn tại
9. `tableColumn.columnName` phải unique trong bảng cha

---

### O3: Rule-Obj-CaseType — Định Nghĩa Case Type (Production-Ready)

**Rule Type:** `Rule-Obj-CaseType`
**Nhóm:** Case Management
**Pega Equivalent:** `Rule-Obj-CaseType` (App Studio > Case Types)
**API Endpoint:** `GET/POST/PUT/DELETE /api/rules/Rule-Obj-CaseType/{id}`
**React Component:** `<CaseTypeDesigner />`
**Route:** `/studio/rule/Rule-Obj-CaseType/{id}`

#### O3-A: JSONB Content Schema Đầy Đủ

```json
{
  "$schema": "Rule-Obj-CaseType",
  "caseClass": "Work-FE-Loan-Application",
  "description": "",
  "idPrefix": "C-",
  "idSequenceName": "seq_case_loan",
  "idFormat": "{prefix}{sequence}",
  "stages": [
    {
      "id": "stage-1",
      "name": "Tiếp Nhận",
      "order": 1,
      "transitionType": "AUTO",
      "transitionCondition": null,
      "transitionWhenRule": null,
      "entryAction": null,
      "exitAction": null,
      "processes": [
        {
          "id": "proc-1",
          "name": "Thu Thập Thông Tin",
          "flowRule": "CollectInfoFlow",
          "executionMode": "SEQUENTIAL",
          "steps": [
            {
              "id": "step-1",
              "name": "Nhập Thông Tin Khách Hàng",
              "type": "COLLECT_INFO",
              "flowActionRule": "EnterCustomerInfo",
              "assignTo": {
                "type": "WORKLIST",
                "target": "CurrentUser",
                "fallbackTarget": null,
                "skillRequired": null,
                "minimumSkillRating": null
              },
              "sla": {
                "goalMinutes": 60,
                "deadlineMinutes": 240,
                "passedDeadlineMinutes": 480,
                "goalAction": null,
                "deadlineAction": "EscalateToManager",
                "passedDeadlineAction": "AutoReject",
                "urgencyIncrementGoal": 5,
                "urgencyIncrementDeadline": 10,
                "urgencyIncrementPassed": 20
              },
              "viewHarness": "PerformHarness",
              "viewSection": "CustomerInfoSection",
              "preDataTransform": "PreLoadCustomerData",
              "postDataTransform": null,
              "validateRule": "ValidateCustomerInfo",
              "optional": false,
              "canSkip": false
            }
          ]
        }
      ]
    }
  ],
  "startingProcess": "proc-1",
  "alternateStages": [
    {
      "id": "alt-resolved",
      "name": "Resolved",
      "type": "RESOLUTION",
      "statuses": ["Resolved-Completed", "Resolved-Rejected", "Resolved-Withdrawn"]
    }
  ],
  "defaultSLA": {
    "goalDays": 3,
    "goalHours": 0,
    "deadlineDays": 5,
    "deadlineHours": 0,
    "passedDeadlineDays": 7,
    "passedDeadlineHours": 0,
    "goalAction": null,
    "deadlineAction": "NotifyManager",
    "passedDeadlineAction": "AutoEscalate"
  },
  "urgencyInitial": 10,
  "urgencyIncrement": {
    "onGoal": 5,
    "onDeadline": 10,
    "onPassedDeadline": 20
  },
  "allowCoverCase": false,
  "allowSubCase": true,
  "subCaseTypes": [],
  "dataModel": [],
  "views": [],
  "correspondences": [],
  "caseStatusMap": {
    "New": { "label": "Mới", "category": "NEW", "color": "#2196F3" },
    "Open": { "label": "Đang xử lý", "category": "OPEN", "color": "#4CAF50" },
    "Pending-Approval": { "label": "Chờ duyệt", "category": "PENDING", "color": "#FF9800" },
    "Resolved-Completed": { "label": "Hoàn thành", "category": "RESOLVED", "color": "#9E9E9E" },
    "Resolved-Rejected": { "label": "Từ chối", "category": "RESOLVED", "color": "#F44336" }
  },
  "locking": {
    "enabled": true,
    "lockTimeout": 1800,
    "allowTakeover": true,
    "takeoverRoles": ["Manager"]
  },
  "audit": {
    "enabled": true,
    "trackPropertyChanges": true,
    "trackStatusChanges": true,
    "trackAssignmentChanges": true
  },
  "notifications": {
    "onCreated": null,
    "onResolved": null,
    "onSLAGoal": null,
    "onSLADeadline": null,
    "onAssigned": null
  },
  "pxObjClass": "Rule-Obj-CaseType"
}
```

#### O3-B: Designer Screen — Tab-by-Tab Layout

**Tổng quan:** 7 tabs. Giao diện chính là Workflow tab — Life Cycle Designer dạng Kanban ngang (tham khảo Pega App Studio Case Type Designer).

**Tab 1: Workflow (Giao diện chính — Life Cycle Designer)**

*Header Section:*
- Tiêu đề Case Type (VD: "Personal Loan Application"), icon, version badge
- Action buttons: "Save" (primary), "Run" (secondary — tạo test case), "Actions ▾" (dropdown: Check In, Copy, Delete)
- Navigation tabs: **Workflow** | Data Model | Views | Settings

*Canvas Area (chiếm 75% chiều rộng khi Context Panel đóng, 50% khi mở):*
- Cuộn ngang, nền grid nhẹ (#F5F5F5)
- **Stages** — cột Kanban ngang, min-width 280px, max-width 400px:
  - Header: Tên stage (editable inline), icon transition type (⚡ Auto, 👤 Manual, ❓ Conditional), menu ⋮ (Rename, Delete, Move Left, Move Right, Configure Transition)
  - Body: Danh sách Processes xếp dọc
  - Footer: Nút "+ Add process" (ghost button)
  - Drag handle ở header để reorder stages
  - Border-left color theo stage status: 🔵 Active, ⬜ Future, ✅ Completed
- **Processes** trong mỗi stage:
  - Header: Tên process (editable), badge mode (🔀 Sequential / ⫿ Parallel), menu ⋮
  - Body: Danh sách Steps xếp dọc
  - Footer: Nút "+ Add step" (ghost button)
- **Steps** trong mỗi process:
  - Card 48px height: Icon loại (📝 COLLECT_INFO, ✅ APPROVAL, ⚙️ AUTOMATION, 📧 SEND_NOTIFICATION, 🔄 SUB_PROCESS, 🛠️ CUSTOM), Tên step, SLA badge (⏱ 1h/4h nếu có)
  - Click → mở Context Panel bên phải
  - Drag-drop reorder steps
  - Hover: hiển thị nút Delete (X) và Edit (✏️)
- **Alternate Stages** (Resolution) — hiển thị ở cuối cùng bên phải, nền xám:
  - "Resolved" stage với danh sách resolution statuses
- Nút "+ Add stage" ở cuối cùng bên phải (sau alternate stages)

*Context Panel (Right Drawer — 350px width, slide-in animation):*
- Khi click Stage:
  - `name` (Text input), `transitionType` (Radio: Auto/Manual/Conditional)
  - Nếu CONDITIONAL: `transitionWhenRule` (RuleReference picker → When Rules)
  - `entryAction` (RuleReference picker → Activities/Data Transforms)
  - `exitAction` (RuleReference picker → Activities/Data Transforms)
- Khi click Process:
  - `name` (Text input), `flowRule` (RuleReference picker → Flows)
  - `executionMode` (Radio: Sequential / Parallel)
- Khi click Step:
  - `name` (Text input), `type` (Dropdown: COLLECT_INFO, APPROVAL, AUTOMATION, SEND_NOTIFICATION, SUB_PROCESS, CUSTOM)
  - Section "Form": `flowActionRule` (RuleReference → FlowActions), `viewHarness` (RuleReference → Harnesses), `viewSection` (RuleReference → Sections)
  - Section "Routing": `assignTo.type` (Dropdown), `assignTo.target` (dynamic picker)
  - Section "SLA": `sla.goalMinutes` (Number), `sla.deadlineMinutes` (Number), `sla.passedDeadlineMinutes` (Number), escalation actions (RuleReference pickers)
  - Section "Data": `preDataTransform` (RuleReference), `postDataTransform` (RuleReference), `validateRule` (RuleReference)
  - Section "Options": `optional` (Toggle), `canSkip` (Toggle)

**Tab 2: Data Model**
- Toolbar: Search, Filter (Type, Required), "+ Add Field" (primary), "Import from Class" (secondary)
- Bảng DataGrid:
  - Cột: Field Name (link), Type (badge), Mode, Required (✓/✗), Description
  - Row actions: Edit, Delete, Duplicate
  - Inline add mode
- Empty state: "No fields defined. Add fields to capture case data."
- Khi click "+ Add Field" → modal:
  - `name` (Text), `dataType` (Dropdown), `propertyMode` (Radio), `required` (Toggle), `description` (TextArea)
  - "Create" button → tạo Rule-Obj-Property mới appliesTo caseClass

**Tab 3: Views**
- Card grid layout (3 columns):
  - Mỗi card: Tên view, loại (badge: Create/Perform/Review/Confirm/Summary), thumbnail preview
  - Click card → mở Section Designer trong tab mới
- Nút "+ Create View" → modal chọn loại view → tạo Rule-HTML-Section mới
- Section "Harness Mapping":
  - Bảng: Purpose (Create/Perform/Review/Confirm), Harness (RuleReference), Section (RuleReference)

**Tab 4: Settings**
- Section "General":
  - `idPrefix` (Text, VD: "C-", "LOAN-"), `description` (TextArea)
  - `urgencyInitial` (Slider 1-100, hiển thị giá trị)
- Section "SLA (Case-Level)":
  - Layout 3 cột: Goal | Deadline | Passed Deadline
  - Mỗi cột: Days (Number), Hours (Number), Action (RuleReference picker)
  - Visual timeline bar bên dưới: ──●──────●──────●── (Goal, Deadline, Passed)
  - `urgencyIncrement`: onGoal (Number), onDeadline (Number), onPassedDeadline (Number)
- Section "Sub-Cases":
  - `allowCoverCase` (Toggle), `allowSubCase` (Toggle)
  - `subCaseTypes` (Multi-select RuleReference → CaseTypes)
- Section "Status Map":
  - Bảng editable: Status Key, Label, Category (Dropdown: NEW/OPEN/PENDING/RESOLVED), Color (Color picker)
  - Nút "+ Add Status"
  - Preset buttons: "Standard Statuses" (auto-fill New, Open, Pending-Approval, Resolved-Completed, Resolved-Rejected)
- Section "Locking":
  - `locking.enabled` (Toggle), `lockTimeout` (Number, seconds), `allowTakeover` (Toggle), `takeoverRoles` (Multi-select)
- Section "Audit":
  - `audit.enabled` (Toggle), `trackPropertyChanges` (Toggle), `trackStatusChanges` (Toggle), `trackAssignmentChanges` (Toggle)
- Section "Notifications":
  - Bảng: Event (Created/Resolved/SLA Goal/SLA Deadline/Assigned), Correspondence (RuleReference → Corr rules)

**Tab 5: History** — Shared component
**Tab 6: Usage** — Shared component
**Tab 7: Versions** — Shared component

#### O3-C: Validation Rules

1. Phải có ít nhất 1 stage với ít nhất 1 process và 1 step
2. `startingProcess` phải reference process ID tồn tại
3. `idPrefix` phải unique trong tenant
4. `caseClass` phải thuộc nhóm Work- và tồn tại
5. SLA: `deadlineMinutes` > `goalMinutes`, `passedDeadlineMinutes` > `deadlineMinutes`
6. Status map phải chứa ít nhất: 1 status category NEW, 1 OPEN, 1 RESOLVED
7. `stages[].id` phải unique trong case type
8. `stages[].processes[].steps[].flowActionRule` phải reference FlowAction tồn tại
9. Không cho phép circular sub-case references

---

### O4: Rule-Obj-Flow — Flow / BPMN Designer (Production-Ready)

**Rule Type:** `Rule-Obj-Flow`
**Nhóm:** Process & Workflow
**Pega Equivalent:** `Rule-Obj-Flow` (Records > Process > Flow)
**API Endpoint:** `GET/POST/PUT/DELETE /api/rules/Rule-Obj-Flow/{id}`
**React Component:** `<FlowDesigner />`
**Route:** `/studio/rule/Rule-Obj-Flow/{id}`

#### O4-A: JSONB Content Schema Đầy Đủ

```json
{
  "$schema": "Rule-Obj-Flow",
  "flowType": "CASE_FLOW",
  "description": "",
  "shapes": [
    {
      "id": "shape-start",
      "type": "START",
      "name": "Start",
      "x": 100, "y": 200,
      "width": 40, "height": 40,
      "config": {}
    },
    {
      "id": "shape-assign-1",
      "type": "ASSIGNMENT",
      "name": "Enter Customer Info",
      "x": 300, "y": 180,
      "width": 160, "height": 80,
      "config": {
        "flowActionRule": "EnterCustomerInfo",
        "routerType": "WORKLIST",
        "routerTarget": "CurrentUser",
        "slaRule": null,
        "instructionText": "",
        "preActivity": null,
        "postActivity": null,
        "allowLocalActions": true,
        "localActions": ["SaveForLater", "Withdraw"],
        "connectorButtons": [
          { "label": "Submit", "connectorName": "Submit", "style": "PRIMARY" },
          { "label": "Reject", "connectorName": "Reject", "style": "DANGER" }
        ]
      }
    },
    {
      "id": "shape-decision-1",
      "type": "DECISION",
      "name": "Approved?",
      "x": 550, "y": 200,
      "width": 80, "height": 80,
      "config": {
        "whenRule": "IsApproved",
        "decisionType": "WHEN_RULE",
        "branches": [
          { "label": "Yes", "connectorName": "Yes", "isDefault": false },
          { "label": "No", "connectorName": "No", "isDefault": true }
        ]
      }
    },
    {
      "id": "shape-utility-1",
      "type": "UTILITY",
      "name": "Send Notification",
      "x": 750, "y": 100,
      "width": 160, "height": 60,
      "config": {
        "activityRule": "SendApprovalNotification",
        "runInBackground": false,
        "continueOnError": false
      }
    },
    {
      "id": "shape-subprocess-1",
      "type": "SUB_PROCESS",
      "name": "Document Verification",
      "x": 750, "y": 300,
      "width": 160, "height": 60,
      "config": {
        "subFlowRule": "DocumentVerificationFlow",
        "parameterMapping": [],
        "waitForCompletion": true
      }
    },
    {
      "id": "shape-fork-1",
      "type": "FORK",
      "name": "Parallel Check",
      "x": 400, "y": 400,
      "width": 40, "height": 40,
      "config": { "forkType": "ALL" }
    },
    {
      "id": "shape-join-1",
      "type": "JOIN",
      "name": "Wait All",
      "x": 700, "y": 400,
      "width": 40, "height": 40,
      "config": { "joinType": "ALL", "matchingForkId": "shape-fork-1" }
    },
    {
      "id": "shape-notify-1",
      "type": "NOTIFY",
      "name": "Email Customer",
      "x": 900, "y": 200,
      "width": 160, "height": 60,
      "config": {
        "correspondenceRule": "CustomerApprovalEmail",
        "recipientType": "PROPERTY",
        "recipientProperty": ".CustomerEmail"
      }
    },
    {
      "id": "shape-wait-1",
      "type": "WAIT",
      "name": "Wait for Document",
      "x": 500, "y": 500,
      "width": 160, "height": 60,
      "config": {
        "waitType": "TIMER",
        "timerDuration": 86400,
        "timerUnit": "SECONDS",
        "ticketName": null,
        "waitCondition": null
      }
    },
    {
      "id": "shape-integrator-1",
      "type": "INTEGRATOR",
      "name": "Call Credit Bureau",
      "x": 500, "y": 600,
      "width": 160, "height": 60,
      "config": {
        "connectorRule": "CreditBureauConnector",
        "requestDataTransform": "MapCreditRequest",
        "responseDataTransform": "MapCreditResponse",
        "timeoutSeconds": 30,
        "retryOnFailure": true,
        "maxRetries": 3
      }
    },
    {
      "id": "shape-end",
      "type": "END",
      "name": "End",
      "x": 1100, "y": 200,
      "width": 40, "height": 40,
      "config": { "endStatus": "Resolved-Completed" }
    }
  ],
  "connectors": [
    {
      "id": "conn-1",
      "fromShapeId": "shape-start",
      "toShapeId": "shape-assign-1",
      "label": "",
      "condition": null,
      "isDefault": true,
      "waypoints": []
    },
    {
      "id": "conn-2",
      "fromShapeId": "shape-assign-1",
      "toShapeId": "shape-decision-1",
      "label": "Submit",
      "condition": null,
      "isDefault": true,
      "waypoints": []
    }
  ],
  "swimlanes": [],
  "parameters": [],
  "pagesAndClasses": [],
  "notes": [],
  "canvasSettings": {
    "gridSize": 20,
    "snapToGrid": true,
    "showGrid": true,
    "zoom": 1.0,
    "panX": 0,
    "panY": 0
  },
  "pxObjClass": "Rule-Obj-Flow"
}
```

#### O4-B: Designer Screen — Tab-by-Tab Layout

**Tổng quan:** 6 tabs. Tab chính là Diagram — BPMN Canvas với drag-drop shapes.

**Tab 1: Diagram (BPMN Canvas — giao diện chính)**

*Toolbar (top bar, 48px height):*
- **Shape Palette** (drag-drop source): Start (⬤ green), End (◉ red), Assignment (📋 blue rect), Decision (◇ yellow diamond), Fork (⫿ black bar), Join (⫿ black bar), SubProcess (▣ dashed rect), Utility (⚙️ gray rect), Notify (📧 purple rect), Wait (⏳ orange rect), Integrator (🔌 teal rect), Router (🔀 pink rect)
- **Separator** |
- Undo (Ctrl+Z), Redo (Ctrl+Y)
- **Separator** |
- Zoom In (+), Zoom Out (-), Fit to Screen (⊞), Zoom % dropdown
- **Separator** |
- Auto Layout (magic wand icon), Toggle Grid, Toggle Swimlanes
- **Separator** |
- Validate Flow (✓ checkmark — chạy validation rules)

*Canvas Area (chiếm phần lớn, nền grid dots):*
- Drag shapes từ palette vào canvas
- Click shape → select (blue border), hiển thị resize handles
- Double-click shape → mở config trong Properties Panel
- Drag từ output port (●) của shape → kéo connector line → drop vào input port của shape khác
- Connector line: Bezier curve, có arrow head, click để select → hiển thị label editor
- Multi-select: Ctrl+Click hoặc drag selection box
- Context menu (right-click): Cut, Copy, Paste, Delete, Bring to Front, Send to Back, Properties
- Keyboard: Delete key xóa selected, Ctrl+A select all, Ctrl+C/V copy-paste
- Mini-map (góc dưới phải, 150x100px): overview toàn bộ flow, click để navigate
- Swimlanes (nếu bật): horizontal bands, drag shapes vào swimlane, header hiển thị role name

*Properties Panel (Right Drawer — 380px, slide-in):*
- **Cho START shape:** Chỉ hiển thị Name (read-only "Start")
- **Cho END shape:** `endStatus` (Dropdown: Resolved-Completed, Resolved-Rejected, Resolved-Withdrawn, custom)
- **Cho ASSIGNMENT shape:**
  - Section "General": `name` (Text), `instructionText` (TextArea)
  - Section "Form": `flowActionRule` (RuleReference → FlowActions). Link "Open FlowAction" (new tab)
  - Section "Routing": `routerType` (Dropdown: WORKLIST/WORKBASKET/SKILL_BASED/ROUND_ROBIN/LEAST_BUSY), `routerTarget` (dynamic picker)
  - Section "SLA": `slaRule` (RuleReference → SLA Definitions)
  - Section "Actions": `preActivity` (RuleReference), `postActivity` (RuleReference)
  - Section "Local Actions": `allowLocalActions` (Toggle), `localActions` (Multi-select: SaveForLater, Withdraw, Transfer, AddNote)
  - Section "Connector Buttons": Bảng inline — Label, Connector Name, Style (PRIMARY/SECONDARY/DANGER)
- **Cho DECISION shape:**
  - `decisionType` (Radio: When Rule / Property Comparison / Expression)
  - `whenRule` (RuleReference → When Rules) — cho When Rule type
  - Branches table: Label, Connector Name, Is Default (radio — chỉ 1 default)
  - Nút "+ Add Branch"
- **Cho UTILITY shape:**
  - `activityRule` (RuleReference → Activities)
  - `runInBackground` (Toggle), `continueOnError` (Toggle)
- **Cho SUB_PROCESS shape:**
  - `subFlowRule` (RuleReference → Flows)
  - `waitForCompletion` (Toggle)
  - Parameter mapping table: Flow Param, Value (PropertyPicker)
- **Cho FORK shape:** `forkType` (Radio: ALL — tất cả branches / ANY — bất kỳ branch nào)
- **Cho JOIN shape:** `joinType` (Radio: ALL / ANY), `matchingForkId` (auto-detect)
- **Cho NOTIFY shape:**
  - `correspondenceRule` (RuleReference → Correspondence)
  - `recipientType` (Dropdown: PROPERTY/STATIC/OPERATOR/WORK_GROUP)
  - `recipientProperty` (PropertyPicker — khi PROPERTY)
- **Cho WAIT shape:**
  - `waitType` (Radio: TIMER / TICKET / CONDITION)
  - TIMER: `timerDuration` (Number), `timerUnit` (Dropdown: SECONDS/MINUTES/HOURS/DAYS)
  - TICKET: `ticketName` (RuleReference → Tickets)
  - CONDITION: `waitCondition` (Expression editor)
- **Cho INTEGRATOR shape:**
  - `connectorRule` (RuleReference → Connectors)
  - `requestDataTransform` (RuleReference), `responseDataTransform` (RuleReference)
  - `timeoutSeconds` (Number), `retryOnFailure` (Toggle), `maxRetries` (Number)

**Tab 2: Parameters**
- Bảng: Name, Direction (IN/OUT/IN_OUT), Data Type, Required, Default Value
- Nút "+ Add Parameter"

**Tab 3: Pages & Classes**
- Bảng: Page Name, Class (RuleReference), Mode (Read Only / Read Write)
- Nút "+ Add Page"

**Tab 4: Test**
- Form nhập parameter values
- Nút "Run Flow" (simulate) — chạy flow với mock data
- Execution trace: highlight shapes đã đi qua (green border animation)
- Log panel (bottom): Step #, Shape Name, Duration, Status (✅/❌), Output

**Tab 5: History** — Shared component
**Tab 6: Usage** — Shared component

#### O4-C: Validation Rules

1. Phải có đúng 1 START shape và ít nhất 1 END shape
2. Mọi shape phải reachable từ START (BFS/DFS check)
3. Mọi path phải dẫn đến END (không dead-end)
4. DECISION phải có ≥ 2 outgoing connectors (branches)
5. DECISION phải có đúng 1 default branch
6. FORK phải có matching JOIN (cùng forkType)
7. Không cho phép cycle vô hạn (trừ khi có WAIT/TIMER trong cycle)
8. ASSIGNMENT phải có ít nhất 1 connector button
9. Connector `fromShapeId` và `toShapeId` phải reference shapes tồn tại
10. Shape IDs phải unique trong flow

---

### O5: Rule-Declare-Pages — Data Page (Production-Ready)

**Rule Type:** `Rule-Declare-Pages`
**Nhóm:** Data Virtualization
**Pega Equivalent:** `Rule-Declare-Pages` (Records > Data Model > Data Page)
**API Endpoint:** `GET/POST/PUT/DELETE /api/rules/Rule-Declare-Pages/{id}`
**React Component:** `<DataPageDesigner />`
**Route:** `/studio/rule/Rule-Declare-Pages/{id}`

#### O5-A: JSONB Content Schema Đầy Đủ

```json
{
  "$schema": "Rule-Declare-Pages",
  "pageStructure": "PAGE_LIST",
  "objectType": "Data-Customer",
  "description": "",
  "dataSource": {
    "type": "CONNECTOR",
    "ruleName": "GetCustomerListREST",
    "ruleClass": "Data-Customer",
    "parameters": [
      { "name": "Status", "value": ".pyStatusWork", "required": true, "dataType": "TEXT" }
    ],
    "postProcessDataTransform": null,
    "preProcessActivity": null
  },
  "cachePolicy": {
    "scope": "NODE",
    "ttlSeconds": 3600,
    "maxEntries": 10000,
    "reloadOnAccess": true,
    "reloadOnSave": false,
    "evictionPolicy": "LRU"
  },
  "accessMode": "READ_ONLY",
  "refreshStrategy": "RELOAD_IF_OLDER",
  "parameters": [
    { "name": "CustomerType", "dataType": "TEXT", "required": false, "defaultValue": "ALL" }
  ],
  "editDataTransform": null,
  "saveActivity": null,
  "security": {
    "accessWhenRule": null,
    "requireAuthentication": true
  },
  "monitoring": {
    "trackLoadTime": true,
    "alertOnSlowLoad": true,
    "slowLoadThresholdMs": 5000
  },
  "pxObjClass": "Rule-Declare-Pages"
}
```

**Bảng Properties Chi Tiết:**

| # | Property | Kiểu | Bắt Buộc | Mặc Định | Pega Field | Mô Tả |
|---|----------|------|----------|----------|------------|-------|
| 1 | `pageStructure` | ENUM(`PAGE`, `PAGE_LIST`) | Có | — | `pyPageStructure` | Single page hoặc list |
| 2 | `objectType` | String | Có | — | `pyObjectType` | Class (Data-/Code-) |
| 3 | `description` | String | Không | `""` | `pyDescription` | Mô tả |
| 4 | `dataSource.type` | ENUM(`CONNECTOR`, `DATA_TRANSFORM`, `ACTIVITY`, `REPORT_DEFINITION`, `LOOKUP`) | Có | — | `pySourceType` | Loại nguồn |
| 5 | `dataSource.ruleName` | String | Có | — | `pySourceName` | Tên rule nguồn |
| 6 | `dataSource.ruleClass` | String | Không | — | `pySourceClass` | Class của rule nguồn |
| 7 | `dataSource.parameters` | Array | Không | `[]` | — | Tham số truyền vào nguồn |
| 8 | `dataSource.postProcessDataTransform` | String | Không | `null` | — | Data Transform sau khi load |
| 9 | `dataSource.preProcessActivity` | String | Không | `null` | — | Activity trước khi load |
| 10 | `cachePolicy.scope` | ENUM(`THREAD`, `REQUESTOR`, `NODE`, `CLUSTER`) | Có | `NODE` | `pyCacheScope` | Phạm vi cache |
| 11 | `cachePolicy.ttlSeconds` | Integer | Không | `3600` | `pyTTL` | TTL (0 = no cache) |
| 12 | `cachePolicy.maxEntries` | Integer | Không | `10000` | — | Max entries trong cache |
| 13 | `cachePolicy.reloadOnAccess` | Boolean | Có | `true` | — | Reload khi truy cập sau TTL |
| 14 | `cachePolicy.reloadOnSave` | Boolean | Có | `false` | — | Reload khi case save |
| 15 | `cachePolicy.evictionPolicy` | ENUM(`LRU`, `LFU`, `FIFO`) | Không | `LRU` | — | Chính sách eviction |
| 16 | `accessMode` | ENUM(`READ_ONLY`, `EDITABLE`) | Có | `READ_ONLY` | `pyAccessMode` | Chế độ truy cập |
| 17 | `refreshStrategy` | ENUM(`RELOAD_IF_OLDER`, `RELOAD_ONCE`, `NO_CACHE`) | Có | `RELOAD_IF_OLDER` | — | Chiến lược refresh |
| 18 | `parameters` | Array | Không | `[]` | — | Tham số đầu vào Data Page |
| 19 | `editDataTransform` | String | Không | `null` | — | DT khi save (EDITABLE) |
| 20 | `saveActivity` | String | Không | `null` | — | Activity khi save |
| 21 | `security.accessWhenRule` | String | Không | `null` | — | When rule kiểm tra quyền |
| 22 | `security.requireAuthentication` | Boolean | Có | `true` | — | Yêu cầu đăng nhập |
| 23 | `monitoring.trackLoadTime` | Boolean | Có | `true` | — | Theo dõi thời gian load |
| 24 | `monitoring.alertOnSlowLoad` | Boolean | Có | `true` | — | Cảnh báo load chậm |
| 25 | `monitoring.slowLoadThresholdMs` | Integer | Không | `5000` | — | Ngưỡng cảnh báo (ms) |

#### O5-B: Designer Screen — Tab-by-Tab Layout

**Tổng quan:** 6 tabs.

**Tab 1: Definition**
- Section "Page Structure":
  - `pageStructure` (Radio với icon: 📄 Page / 📋 Page List)
  - `objectType` (ClassPicker — filter: Data-, Code- classes)
  - `description` (TextArea)
- Section "Data Source":
  - `dataSource.type` (Dropdown với icon: 🔌 Connector, 🔄 Data Transform, ⚙️ Activity, 📊 Report, 🔍 Lookup)
  - `dataSource.ruleName` (RuleReference picker — filter theo type đã chọn)
  - `dataSource.ruleClass` (ClassPicker — auto-fill từ rule)
  - Link "Open Source Rule" (new tab)
- Section "Source Parameters":
  - Bảng inline editable: Name, Value (PropertyPicker hoặc Text), Required (Toggle), Data Type
  - Nút "+ Add Parameter"
- Section "Processing":
  - `dataSource.preProcessActivity` (RuleReference → Activities)
  - `dataSource.postProcessDataTransform` (RuleReference → Data Transforms)
- Section "Edit Mode":
  - `accessMode` (Radio: 🔒 Read Only / ✏️ Editable)
  - Khi Editable: `editDataTransform` (RuleReference), `saveActivity` (RuleReference)

**Tab 2: Parameters**
- Bảng: Name, Data Type (Dropdown), Required (Toggle), Default Value (Text)
- Nút "+ Add Parameter"
- Info box: "Parameters cho phép truyền giá trị khi load Data Page. VD: D_CustomerList.pxResults sẽ filter theo CustomerType parameter"

**Tab 3: Load Management**
- Section "Cache Scope":
  - `cachePolicy.scope` (Dropdown với tooltip mỗi option):
    - THREAD: "Cache trong thread hiện tại — mất khi thread kết thúc"
    - REQUESTOR: "Cache trong session user — mất khi logout"
    - NODE: "Cache trên JVM node — chia sẻ giữa users trên cùng node"
    - CLUSTER: "Cache phân tán — chia sẻ giữa tất cả nodes"
- Section "TTL & Refresh":
  - `cachePolicy.ttlSeconds` (Number input + slider, label: "Time to Live")
  - Quick buttons: "1 min", "5 min", "1 hour", "1 day", "No cache"
  - `refreshStrategy` (Radio: Reload If Older / Reload Once / No Cache)
  - `cachePolicy.reloadOnAccess` (Toggle), `cachePolicy.reloadOnSave` (Toggle)
- Section "Capacity":
  - `cachePolicy.maxEntries` (Number), `cachePolicy.evictionPolicy` (Dropdown: LRU/LFU/FIFO)
- Section "Monitoring":
  - `monitoring.trackLoadTime` (Toggle), `monitoring.alertOnSlowLoad` (Toggle)
  - `monitoring.slowLoadThresholdMs` (Number, label: "Slow Load Threshold (ms)")
- Visual diagram bên phải: Cache lifecycle flow (Load → Cache → TTL Expire → Reload)

**Tab 4: Security**
- `security.requireAuthentication` (Toggle)
- `security.accessWhenRule` (RuleReference → When Rules)
- Info: "Nếu When Rule trả về false, Data Page trả về empty result"

**Tab 5: Test**
- Form nhập parameter values (dynamic theo parameters đã định nghĩa)
- Nút "Load Data" (primary)
- Result panel:
  - JSON viewer (collapsible tree) hiển thị response
  - Metadata bar: Load Time (ms), Cache Status (HIT/MISS), Record Count, Source Type
  - Nút "Refresh" (force reload), "Clear Cache"
- Error panel (nếu lỗi): Error message, Stack trace (collapsible)

**Tab 6: History** — Shared component

#### O5-C: Validation Rules

1. `objectType` phải là class tồn tại, thuộc nhóm Data- hoặc Code-
2. `dataSource.ruleName` phải tồn tại và match với `dataSource.type`
3. `cachePolicy.ttlSeconds` ≥ 0
4. `editDataTransform` bắt buộc khi `accessMode` = EDITABLE
5. `cachePolicy.maxEntries` > 0 khi scope ≠ THREAD
6. Parameters name phải unique

---
