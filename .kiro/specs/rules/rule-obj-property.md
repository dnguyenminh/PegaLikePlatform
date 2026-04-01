# Rule-Obj-Property — Property Definition

## Requirements

### Yêu Cầu A4: Nhóm 3 — Core Data Model (3 Rule Types)

**User Story:** Là một Data Architect, tôi muốn định nghĩa mô hình dữ liệu bằng metadata, để quản lý class hierarchy và property definitions một cách linh hoạt.

> **Tham khảo Pega — Class Instance List & Definition:**
![Class Definition — Tab General hiển thị: Class Name, Description, Class Type, Directed Inheritance, Pattern Inheritance](../../../screenshots/22-class-definition-general.png)

> **Tham khảo Pega — Property Instance List & Editor:**
![Property Editor — Rule "ReportingDeadline" hiển thị: Property Name, Applies To, Data Type, UI Control, Max Length, Default Value](../../../screenshots/24-property-editor.png)

> **Tham khảo Pega — Data Page Instance List & Designer:**
![Data Page Designer — Rule "D_ReportingPeriodList" hiển thị: Structure (Page/Page List), Object Class, Scope (Thread/Requestor/Node), Refresh Strategy, và Data Source configuration](../../../screenshots/26-data-page-designer.png)

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-Class` — Khai báo thực thể với className, classType (ABSTRACT, CONCRETE, DATA, CASE, EMBED, CODE), inheritsFrom, directedInheritance, keys, và description.
2. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-Property` — Trường dữ liệu với propertyName, appliesTo, dataType (TEXT, INTEGER, DECIMAL, BOOLEAN, DATE, DATETIME, PAGE, PAGE_LIST, PAGE_GROUP, IDENTIFIER, PASSWORD, BINARY), uiControl, tableType, maxLength, và defaultValue.
3. THE BPM_Platform SHALL hỗ trợ `Rule-Declare-Pages` — Data Virtualization (Data Pages) với structure (PAGE, PAGE_LIST), objectClass, scope (THREAD, REQUESTOR, NODE), refreshStrategy, và dataSource (REST_CONNECTOR, ACTIVITY, REPORT_DEFINITION).

---

### Yêu Cầu D2: Bước 2 — Thiết Kế Class Hierarchy (Data Model)

**User Story:** Là một Data Architect, tôi muốn thiết kế class hierarchy trước khi tạo Case Type, để định nghĩa cấu trúc dữ liệu nền tảng.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hướng dẫn tạo class hierarchy theo pattern: `{Organization}-{Application}-Work` cho Case classes, `{Organization}-{Application}-Data` cho Data classes.
2. WHEN tạo class mới, THE BPM_Platform SHALL tự động suggest `inheritsFrom` dựa trên classType: Work classes → `Work-`, Data classes → `Data-`, Embed classes → `Embed-`.
3. THE BPM_Platform SHALL hỗ trợ tạo Properties cho mỗi class với 12 dataTypes: TEXT, INTEGER, DECIMAL, BOOLEAN, DATE, DATETIME, PAGE (embedded object), PAGE_LIST (list of objects), PAGE_GROUP (keyed list), IDENTIFIER, PASSWORD, BINARY.
4. THE BPM_Platform SHALL validate rằng PAGE/PAGE_LIST/PAGE_GROUP properties có `objectClass` reference hợp lệ.
5. THE BPM_Platform SHALL hiển thị class diagram trực quan trong Class Inventory.

---

### Yêu Cầu G2: Rule-Obj-Property — Định Nghĩa Property

**Rule Type:** `Rule-Obj-Property`
**Nhóm:** Core Data Model
**Mục đích:** Định nghĩa một property (trường dữ liệu) thuộc về một Class. Property là đơn vị dữ liệu nhỏ nhất trên Clipboard, tương đương field/column trong database truyền thống.

> **Tham khảo Pega — Property Instance List & Editor (tất cả tabs):**
![Property Editor — Tab General (Simple mode) hiển thị: Property Name, Type, Mode](../../../screenshots/G-EXT-004-property-editor-general-simple.png)
![Property Editor — Tab Advanced hiển thị: Table Type, Optimization, Expose Column settings](../../../screenshots/G-EXT-006-property-editor-advanced-tab.png)
![Property Editor — Tab History hiển thị audit log](../../../screenshots/G-EXT-008-property-editor-history-tab.png)

> **Tham khảo Pega — Property Editor theo Data Type:**
![Property Editor — Data Type Integer: Min/Max Value, Default Value](../../../screenshots/property-integer-general-tab.png)
![Property Editor — Data Type Decimal/Currency: Precision, Scale, Currency Symbol](../../../screenshots/property-decimal-currency-general-tab.png)
![Property Editor — Data Type PageList (Advanced mode): Page Class, Max Count](../../../screenshots/property-pagelist-general-tab-advanced-mode.png)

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

### O16: Rule-Connect-REST — Connect REST (Production-Ready)

**Rule Type:** `Rule-Connect-REST`
**Nhóm:** Integration
**Pega Equivalent:** `Rule-Connect-REST` (Records > Integration-Resources > Connect REST)
**React Component:** `<ConnectRESTDesigner />`
**Route:** `/studio/rule/Rule-Connect-REST/{id}`

#### O16-A: JSONB Content Schema Đầy Đủ

```json
{
  "$schema": "Rule-Connect-REST",
  "description": "",
  "serviceEndpoint": {
    "url": "https://api.example.com/v1/customers/{customerId}",
    "method": "GET",
    "resourcePath": "/v1/customers/{customerId}",
    "baseUrlSource": "DATA_PAGE",
    "baseUrlDataPage": "D_ServiceEndpoints",
    "baseUrlLiteral": null,
    "timeoutSeconds": 30,
    "followRedirects": true,
    "maxRetries": 3,
    "retryIntervalMs": 1000,
    "retryBackoffMultiplier": 2.0
  },
  "authentication": {
    "authType": "OAUTH2",
    "authProfileRef": "CustomerAPIAuth",
    "basicAuth": {
      "username": null,
      "passwordProperty": null
    },
    "oauth2": {
      "grantType": "CLIENT_CREDENTIALS",
      "tokenEndpoint": null,
      "clientIdProperty": ".pyClientId",
      "clientSecretProperty": ".pyClientSecret",
      "scope": "read write",
      "tokenCacheDuration": 3600
    },
    "apiKey": {
      "headerName": null,
      "keyProperty": null
    },
    "customHeaders": []
  },
  "requestConfig": {
    "contentType": "APPLICATION_JSON",
    "acceptType": "APPLICATION_JSON",
    "charset": "UTF-8",
    "headers": [
      {
        "id": "hdr-1",
        "name": "X-Correlation-ID",
        "valueType": "PROPERTY",
        "value": ".pyCorrelationId",
        "literal": null
      }
    ],
    "queryParameters": [
      {
        "id": "qp-1",
        "name": "page",
        "valueType": "LITERAL",
        "value": null,
        "literal": "1",
        "required": false
      }
    ],
    "pathParameters": [
      {
        "id": "pp-1",
        "name": "customerId",
        "valueType": "PROPERTY",
        "value": ".CustomerId",
        "literal": null,
        "required": true
      }
    ],
    "requestBody": {
      "mappingType": "DATA_TRANSFORM",
      "dataTransformRef": "MapCustomerRequest",
      "jsonTemplate": null,
      "clipboardPage": null
    }
  },
  "responseConfig": {
    "successStatusCodes": [200, 201, 204],
    "responseMapping": {
      "mappingType": "DATA_TRANSFORM",
      "dataTransformRef": "MapCustomerResponse",
      "targetPage": ".CustomerResponse",
      "jsonPath": null
    },
    "errorMapping": {
      "errorPage": ".ServiceError",
      "errorDataTransform": "MapServiceError",
      "defaultErrorMessage": "Service call failed"
    },
    "responseHeaders": [
      {
        "headerName": "X-Request-ID",
        "targetProperty": ".pyRequestId"
      }
    ]
  },
  "circuitBreaker": {
    "enabled": true,
    "failureThreshold": 5,
    "resetTimeoutSeconds": 60,
    "halfOpenRequests": 3,
    "fallbackActivity": null,
    "fallbackDataTransform": null
  },
  "sslConfig": {
    "trustStoreRef": null,
    "keyStoreRef": null,
    "verifyHostname": true,
    "allowSelfSigned": false
  },
  "loggingConfig": {
    "logRequest": true,
    "logResponse": true,
    "logHeaders": false,
    "maskSensitiveData": true,
    "tracerEnabled": true
  },
  "simulationConfig": {
    "simulationEnabled": false,
    "simulationDataPage": null,
    "simulationFile": null
  },
  "pxObjClass": "Rule-Connect-REST"
}
```

**Bảng Properties Chi Tiết:**

| # | Property | Kiểu | Bắt Buộc | Mặc Định | Pega Field | Mô Tả |
|---|----------|------|----------|----------|------------|-------|
| 1 | `serviceEndpoint.url` | String (URL) | Có | — | `pyURL` | URL đầy đủ (có thể chứa path params) |
| 2 | `serviceEndpoint.method` | ENUM(`GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `HEAD`, `OPTIONS`) | Có | `GET` | `pyHTTPMethod` | HTTP method |
| 3 | `serviceEndpoint.resourcePath` | String | Có | — | `pyResourcePath` | Đường dẫn resource (sau base URL) |
| 4 | `serviceEndpoint.baseUrlSource` | ENUM(`LITERAL`, `DATA_PAGE`, `PROPERTY`, `DYNAMIC_SYSTEM_SETTING`) | Có | `DATA_PAGE` | — | Nguồn base URL |
| 5 | `serviceEndpoint.timeoutSeconds` | Integer | Có | `30` | `pyTimeout` | Timeout (giây) |
| 6 | `serviceEndpoint.maxRetries` | Integer | Có | `3` | `pyMaxRetries` | Số lần retry tối đa |
| 7 | `serviceEndpoint.retryIntervalMs` | Integer | Có | `1000` | — | Khoảng cách giữa các retry (ms) |
| 8 | `serviceEndpoint.retryBackoffMultiplier` | Decimal | Không | `2.0` | — | Hệ số backoff exponential |
| 9 | `authentication.authType` | ENUM(`NONE`, `BASIC`, `OAUTH2`, `API_KEY`, `CUSTOM_HEADER`, `CERTIFICATE`) | Có | `NONE` | `pyAuthType` | Loại xác thực |
| 10 | `authentication.authProfileRef` | String | Không | — | `pyAuthProfile` | Reference tới Authentication Profile |
| 11 | `authentication.oauth2.grantType` | ENUM(`CLIENT_CREDENTIALS`, `AUTHORIZATION_CODE`, `PASSWORD`, `JWT_BEARER`) | Có* | — | — | OAuth2 grant type |
| 12 | `authentication.oauth2.scope` | String | Không | — | — | OAuth2 scopes (space-separated) |
| 13 | `requestConfig.contentType` | ENUM(`APPLICATION_JSON`, `APPLICATION_XML`, `FORM_URLENCODED`, `MULTIPART_FORM`, `TEXT_PLAIN`) | Có | `APPLICATION_JSON` | `pyContentType` | Content-Type header |
| 14 | `requestConfig.headers` | Array\<Header\> | Không | `[]` | — | Custom HTTP headers |
| 15 | `requestConfig.queryParameters` | Array\<QueryParam\> | Không | `[]` | — | Query parameters |
| 16 | `requestConfig.pathParameters` | Array\<PathParam\> | Không | `[]` | — | Path parameters (URL template) |
| 17 | `requestConfig.requestBody.mappingType` | ENUM(`DATA_TRANSFORM`, `JSON_TEMPLATE`, `CLIPBOARD_PAGE`, `RAW`) | Có* | `DATA_TRANSFORM` | — | Cách tạo request body |
| 18 | `requestConfig.requestBody.dataTransformRef` | String | Có* | — | `pyRequestDataTransform` | Data Transform tạo request |
| 19 | `responseConfig.successStatusCodes` | Array\<Integer\> | Có | `[200, 201, 204]` | — | HTTP status codes coi là thành công |
| 20 | `responseConfig.responseMapping.dataTransformRef` | String | Có | — | `pyResponseDataTransform` | Data Transform map response |
| 21 | `responseConfig.responseMapping.targetPage` | String | Có | — | `pyTargetPage` | Clipboard page chứa response |
| 22 | `responseConfig.errorMapping.errorPage` | String | Không | `.ServiceError` | — | Page chứa error info |
| 23 | `circuitBreaker.enabled` | Boolean | Có | `true` | — | Bật circuit breaker |
| 24 | `circuitBreaker.failureThreshold` | Integer | Có | `5` | — | Số lỗi trước khi mở circuit |
| 25 | `circuitBreaker.resetTimeoutSeconds` | Integer | Có | `60` | — | Thời gian chờ trước khi thử lại |
| 26 | `loggingConfig.logRequest` | Boolean | Có | `true` | — | Log request payload |
| 27 | `loggingConfig.maskSensitiveData` | Boolean | Có | `true` | — | Mask dữ liệu nhạy cảm |
| 28 | `simulationConfig.simulationEnabled` | Boolean | Có | `false` | — | Bật chế độ simulation |

#### O16-B: Designer Screen — Tab-by-Tab Layout

**Tổng quan:** 8 tabs. Giao diện chính là Service Endpoint configuration.

**Tab 1: Service (giao diện chính — Endpoint Configuration)**

*Endpoint Section (nền `#E8F5E9` xanh nhạt):*
- **Method** (Dropdown với màu: 🟢 GET / 🟡 POST / 🔵 PUT / 🟠 PATCH / 🔴 DELETE / ⚪ HEAD / ⚪ OPTIONS)
- **URL** (Text input lớn, full-width, hiển thị path params highlight màu cam `{customerId}`)
- **Base URL Source** (Radio: Literal / Data Page / Property / Dynamic System Setting)
  - Nếu DATA_PAGE: DataPage picker
  - Nếu LITERAL: Text input
  - Nếu PROPERTY: PropertyPicker
- **Resource Path** (Text input, auto-extract từ URL)

*Connection Settings (collapsible):*
- Timeout (Number input + "seconds" label)
- Follow Redirects (Toggle)
- Max Retries (Number input)
- Retry Interval (Number input + "ms" label)
- Retry Backoff Multiplier (Number input)

**Tab 2: Authentication**
- `authType` (Radio cards với icon):
  - 🚫 None
  - 🔑 Basic Auth → Username (Text), Password Property (PropertyPicker)
  - 🔐 OAuth 2.0 → Grant Type (Dropdown), Token Endpoint, Client ID Property, Client Secret Property, Scope, Token Cache Duration
  - 🗝️ API Key → Header Name (Text), Key Property (PropertyPicker)
  - 📜 Certificate → Trust Store Ref, Key Store Ref
  - ⚙️ Custom Header → Bảng custom auth headers
- Authentication Profile (RuleReference picker) — override toàn bộ config trên

**Tab 3: Request**
- **Headers** (Bảng: Name, Value Type (Property/Literal), Value, "+ Add Header")
- **Query Parameters** (Bảng: Name, Value Type, Value, Required toggle, "+ Add Parameter")
- **Path Parameters** (Auto-detected từ URL template, Bảng: Name, Value Type, Value, Required)
- **Request Body** (hiển thị khi method ≠ GET/HEAD/DELETE):
  - Content Type (Dropdown)
  - Mapping Type (Radio: Data Transform / JSON Template / Clipboard Page / Raw)
  - Nếu DATA_TRANSFORM: RuleReference picker
  - Nếu JSON_TEMPLATE: JSON editor với syntax highlighting
  - Nếu CLIPBOARD_PAGE: Page name picker
  - "Test Request Body" button → preview JSON output

**Tab 4: Response**
- **Success Status Codes** (Multi-select chips: 200, 201, 202, 204, custom)
- **Response Mapping:**
  - Mapping Type (Radio: Data Transform / JSON Path / Direct)
  - Data Transform (RuleReference picker)
  - Target Page (PropertyPicker — page type)
  - JSON Path (Text input, khi dùng JSON Path mode)
- **Error Mapping:**
  - Error Page (PropertyPicker)
  - Error Data Transform (RuleReference picker)
  - Default Error Message (Text input)
- **Response Headers Capture** (Bảng: Header Name, Target Property)

**Tab 5: Resilience**
- **Circuit Breaker (nền `#FFF3E0`):**
  - Enabled (Toggle)
  - Failure Threshold (Number)
  - Reset Timeout (Number + "seconds")
  - Half-Open Requests (Number)
  - Fallback Activity (RuleReference picker)
  - Fallback Data Transform (RuleReference picker)
  - Visual circuit breaker state diagram: CLOSED → OPEN → HALF_OPEN → CLOSED

**Tab 6: Security & SSL**
- Verify Hostname (Toggle)
- Allow Self-Signed Certificates (Toggle, warning icon khi bật)
- Trust Store Reference (RuleReference picker)
- Key Store Reference (RuleReference picker)

**Tab 7: Logging & Simulation**
- **Logging:**
  - Log Request (Toggle)
  - Log Response (Toggle)
  - Log Headers (Toggle)
  - Mask Sensitive Data (Toggle)
  - Tracer Enabled (Toggle)
- **Simulation:**
  - Simulation Enabled (Toggle)
  - Simulation Data Page (DataPage picker)
  - Simulation File (File picker)
  - "Test with Simulation" button

**Tab 8: History** — Shared component

#### O16-C: Validation Rules

1. serviceEndpoint.url bắt buộc và phải là valid URL pattern
2. serviceEndpoint.method bắt buộc
3. Path parameters trong URL phải có mapping tương ứng trong pathParameters
4. authentication: nếu authType ≠ NONE, phải có config tương ứng
5. OAuth2: tokenEndpoint bắt buộc khi grantType = CLIENT_CREDENTIALS
6. Request body mapping bắt buộc khi method = POST/PUT/PATCH
7. Response mapping data transform reference phải tồn tại
8. Response target page phải tồn tại
9. Circuit breaker: failureThreshold phải > 0
10. Circuit breaker: resetTimeoutSeconds phải > 0
11. Timeout phải > 0 và ≤ 300 seconds
12. Max retries phải ≥ 0 và ≤ 10
13. Success status codes phải trong khoảng 100-599

---

## Design

# Rule-Obj-Property — Property Definition & Data Types

> Extracted from design.md §24, conventions. Module: `pega-data`

## Rule Types
- `Rule-Obj-Property` — Property definition
- `Rule-Obj-DataType` — Data Type definition (class structure)

## Data Type Definition

```java
public record DataTypeDefinition(
    UUID id, String typeName, String namespace,
    DataTypeCategory category, UUID parentTypeId,
    List<PropertyDefinition> properties,
    DataStorageMode storageMode, String description, int version, String status
) {}

public enum DataTypeCategory { CASE, DATA, WORK, SYSTEM }
public enum DataStorageMode { EMBEDDED, SAVABLE, EXTERNAL }
```

## Property Definition

```java
public record PropertyDefinition(
    String propertyName, String displayLabel, PropertyType type,
    PropertyMode mode, boolean required, String defaultValue,
    String referenceTypeId, ValidationRule validation, String description
) {}

public enum PropertyType {
    TEXT, INTEGER, DECIMAL, BOOLEAN, DATE, DATETIME, TIME,
    PICKLIST, IDENTIFIER, PHONE, EMAIL, URL,
    TEXT_AREA, RICH_TEXT, ATTACHMENT, EMBEDDED_DATA, DATA_REFERENCE
}

public enum PropertyMode { SINGLE, LIST, GROUP, PAGE, PAGE_LIST }
```

## Validation Rules

```java
public sealed interface ValidationRule permits
    RequiredRule, RangeRule, PatternRule, LengthRule, CustomRule {
    record RequiredRule(String message) implements ValidationRule {}
    record RangeRule(String min, String max, String message) implements ValidationRule {}
    record PatternRule(String regex, String message) implements ValidationRule {}
    record LengthRule(int minLength, int maxLength, String message) implements ValidationRule {}
    record CustomRule(String whenRuleId, String message) implements ValidationRule {}
}
```

## Naming Conventions
- Property name pattern: `^\\.[a-z][a-zA-Z0-9]*$`
- Property path dot notation: `.Customer.Name`

## Storage Modes

| Mode | Description |
|------|-------------|
| EMBEDDED | Inline in case_data JSONB |
| SAVABLE | Separate table, referenced by ID |
| EXTERNAL | External system, cached only |

## Designer Screen
- Data Type explorer (tree view)
- Property list editor
- Type/mode selectors
- Validation rule builder
- Storage mode config


---

## Cross-Rule Interactions

### Outbound
| Target | Mechanism |
|--------|-----------|
| **Declare Expression** | Auto-compute when this property is target |
| **Declare Constraint** | Auto-validate when this property changes |
| **Declare OnChange** | Fire action when this property changes |

### Inbound
| Caller | When |
|--------|------|
| **Section** | Field binding via propertyRef |
| **DataTransform** | Target/source in SET/APPEND actions |
| **DecisionTable** | Condition column property reference |
| **Report** | Query column reference |
| **When Rule** | Condition property reference |

### Property Types
- Scalar: TEXT, INTEGER, DECIMAL, BOOLEAN, DATE, DATETIME
- Complex: PAGE (embedded object), PAGE_LIST (list of objects)
- Special: PICKLIST, EMAIL, PHONE, URL, ATTACHMENT

### E2E Coverage
- `features/rules/03-core-data-model/rule-obj-property.feature`

### E2E Test Coverage
- Per-spec tests: `features/cross-rule-per-spec/rule-obj-property-cross-rule.feature`
