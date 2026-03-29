### O15: Rule-Obj-Corr — Correspondence (Production-Ready)

**Rule Type:** `Rule-Obj-Corr`
**Nhóm:** Process
**Pega Equivalent:** `Rule-Obj-Corr` (Records > Process > Correspondence)
**React Component:** `<CorrespondenceDesigner />`
**Route:** `/studio/rule/Rule-Obj-Corr/{id}`

#### O15-A: JSONB Content Schema Đầy Đủ

```json
{
  "$schema": "Rule-Obj-Corr",
  "description": "",
  "correspondenceType": "EMAIL",
  "channel": "EMAIL",
  "subject": "Case <<.pyID>> - <<.pyLabel>>: Action Required",
  "bodyTemplate": "<html><body><p>Dear <<.CustomerName>>,</p><p>Your case <<.pyID>> requires attention.</p><p>Status: <<.pyStatusWork>></p><<pega:fragment name='StandardFooter' />></body></html>",
  "bodyFormat": "HTML",
  "fromAddress": {
    "type": "PROPERTY",
    "value": ".pyFromAddress",
    "literal": null
  },
  "toAddresses": [
    {
      "id": "to-1",
      "type": "PROPERTY",
      "value": ".pyToAddress",
      "literal": null,
      "recipientType": "TO"
    }
  ],
  "ccAddresses": [],
  "bccAddresses": [],
  "replyToAddress": null,
  "attachments": [
    {
      "id": "att-1",
      "attachmentType": "CASE_ATTACHMENT",
      "category": "Correspondence",
      "fileName": null,
      "fileProperty": null,
      "generatePDF": false,
      "pdfSectionName": null
    }
  ],
  "fragments": [
    {
      "id": "frag-1",
      "name": "StandardFooter",
      "fragmentRef": "StandardEmailFooter",
      "fragmentClass": ""
    }
  ],
  "mergeFields": [
    {
      "placeholder": "<<.CustomerName>>",
      "property": ".CustomerName",
      "defaultValue": "Valued Customer",
      "format": null
    },
    {
      "placeholder": "<<.pyID>>",
      "property": ".pyID",
      "defaultValue": "",
      "format": null
    }
  ],
  "emailSettings": {
    "priority": "NORMAL",
    "requestReadReceipt": false,
    "requestDeliveryReceipt": false,
    "emailAccountRef": "DefaultEmailAccount"
  },
  "pxObjClass": "Rule-Obj-Corr"
}
```


**Bảng Properties Chi Tiết:**

| # | Property | Kiểu | Bắt Buộc | Mặc Định | Pega Field | Mô Tả |
|---|----------|------|----------|----------|------------|-------|
| 1 | `correspondenceType` | ENUM(`EMAIL`, `LETTER`, `SMS`, `PUSH_NOTIFICATION`) | Có | `EMAIL` | `pyCorrespondenceType` | Loại correspondence |
| 2 | `channel` | ENUM(`EMAIL`, `LETTER`, `SMS`, `PUSH`) | Có | `EMAIL` | `pyChannel` | Kênh gửi |
| 3 | `subject` | String | Có* | — | `pySubject` | Tiêu đề (chỉ EMAIL) |
| 4 | `bodyTemplate` | String (HTML/Text) | Có | — | `pyBody` | Nội dung template |
| 5 | `bodyFormat` | ENUM(`HTML`, `PLAIN_TEXT`) | Có | `HTML` | `pyBodyFormat` | Định dạng nội dung |
| 6 | `fromAddress.type` | ENUM(`PROPERTY`, `LITERAL`, `DATA_PAGE`) | Có | `PROPERTY` | — | Cách lấy địa chỉ gửi |
| 7 | `fromAddress.value` | String | Có | `.pyFromAddress` | `pyFromAddress` | Giá trị địa chỉ gửi |
| 8 | `toAddresses` | Array\<RecipientAddress\> | Có | — | `pyToAddresses` | Danh sách người nhận |
| 9 | `toAddresses[].recipientType` | ENUM(`TO`, `CC`, `BCC`) | Có | `TO` | — | Loại người nhận |
| 10 | `ccAddresses` | Array\<RecipientAddress\> | Không | `[]` | `pyCCAddresses` | Danh sách CC |
| 11 | `bccAddresses` | Array\<RecipientAddress\> | Không | `[]` | `pyBCCAddresses` | Danh sách BCC |
| 12 | `attachments` | Array\<Attachment\> | Không | `[]` | — | File đính kèm |
| 13 | `attachments[].attachmentType` | ENUM(`CASE_ATTACHMENT`, `GENERATED_PDF`, `STATIC_FILE`, `PROPERTY`) | Có | — | — | Loại đính kèm |
| 14 | `fragments` | Array\<Fragment\> | Không | `[]` | — | Các fragment tái sử dụng |
| 15 | `mergeFields` | Array\<MergeField\> | Không | `[]` | — | Trường merge vào template |
| 16 | `emailSettings.priority` | ENUM(`HIGH`, `NORMAL`, `LOW`) | Có | `NORMAL` | `pyPriority` | Độ ưu tiên email |
| 17 | `emailSettings.requestReadReceipt` | Boolean | Có | `false` | — | Yêu cầu xác nhận đọc |
| 18 | `emailSettings.emailAccountRef` | String | Không | `"DefaultEmailAccount"` | `pyEmailAccount` | Tài khoản email gửi |

#### O15-B: Designer Screen — Tab-by-Tab Layout

**Tổng quan:** 6 tabs. Giao diện chính là Rich Text Editor với merge field support.

**Tab 1: Message (giao diện chính — Email Composer)**

*Toolbar:*
- `correspondenceType` (Dropdown: 📧 Email / 📄 Letter / 📱 SMS / 🔔 Push)
- `channel` (Auto-set theo correspondenceType)
- `bodyFormat` (Radio: HTML / Plain Text)

*Address Section (nền `#E3F2FD`):*
- **From:** Type (Dropdown: Property / Literal / Data Page) + Value (PropertyPicker hoặc Text input)
- **To:** Bảng recipients — Type, Value, "+ Add Recipient" button
- **CC:** Bảng recipients (collapsible)
- **BCC:** Bảng recipients (collapsible)
- **Reply-To:** Type + Value (optional)

*Subject Line:*
- Text input với "Insert Merge Field" button (dropdown danh sách properties)
- Preview: hiển thị subject đã resolve merge fields

*Body Editor:*
- **Rich Text Editor (TinyMCE/CKEditor):**
  - Standard formatting toolbar (Bold, Italic, Underline, Lists, Tables, Links, Images)
  - "Insert Merge Field" button → dropdown chọn property → chèn `<<.PropertyName>>`
  - "Insert Fragment" button → RuleReference picker → chèn `<<pega:fragment name='...' />`
  - Source code view toggle (HTML)
- **Preview panel (split view):** Hiển thị email đã render với sample data

**Tab 2: Attachments**
- Bảng: Attachment Type (Dropdown), Category, File Name/Property, Generate PDF (toggle), PDF Section
- "+ Add Attachment" button
- Preview: danh sách files sẽ đính kèm

**Tab 3: Merge Fields**
- Bảng: Placeholder, Property (PropertyPicker), Default Value, Format
- "Auto-detect from Body" button — scan body template và tự tạo entries
- "+ Add Merge Field" button

**Tab 4: Settings**
- Email Priority (Dropdown: High / Normal / Low)
- Request Read Receipt (Toggle)
- Request Delivery Receipt (Toggle)
- Email Account (RuleReference picker)

**Tab 5: History** — Shared component
**Tab 6: Usage** — Shared component

#### O15-C: Validation Rules

1. Phải có ít nhất 1 recipient trong toAddresses
2. subject bắt buộc khi correspondenceType = EMAIL
3. bodyTemplate không được rỗng
4. Tất cả merge field placeholders trong body phải có entry tương ứng trong mergeFields
5. Fragment references phải tồn tại
6. Email account reference phải tồn tại
7. Attachment: GENERATED_PDF phải có pdfSectionName
8. Attachment: PROPERTY phải có fileProperty
9. fromAddress.value bắt buộc
10. HTML body phải valid HTML (không có unclosed tags)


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


---

### O16: Rule-Obj-Property — Property (Production-Ready)

**Rule Type:** `Rule-Obj-Property`
**Nhóm:** Data Model
**Pega Equivalent:** `Rule-Obj-Property` (Records > Data Model > Property)
**React Component:** `<PropertyDesigner />`
**Route:** `/studio/rule/Rule-Obj-Property/{id}`

**Screenshots tham chiếu từ Pega Infinity '25 Dev Studio:**

> **Property Designer — General Tab (Date type, Advanced mode):**

![Property Designer — General tab (Date type) hiển thị Property type, Data access (Manual/Automatic), Display and validation (UI Control: pxDateTime)](../../../screenshots/property-rule-general-tab-advanced-mode.png)

*Hình: Property Designer — General tab cho kiểu Date (ReportingDeadline). Hiển thị: Property type = Date, Data access (2 radio: Manual / Automatic), Display and validation (UI Control: pxDateTime, Parameters collapsible, Table type: None)*

> **Property Designer — Advanced Tab:**

![Property Designer — Advanced tab hiển thị Validation, Security checkboxes, Optimized for classes, Property qualifiers](../../../screenshots/property-rule-advanced-tab.png)

*Hình: Property Designer — Advanced tab. Hiển thị: Validation (Expected length, Override sort function, Access when, Edit input, Use validate, Column inclusion dropdown), Security (4 checkboxes: Cannot be declarative target, Cannot be included as input field, Allow use as reference property in activities, Cannot be localized in UI controls + Declarative network button), Optimized for classes, Property qualifiers table*

> **Property Designer — Specifications Tab:**

![Property Designer — Specifications tab hiển thị bảng Name, Case type, Short description](../../../screenshots/property-rule-specifications-tab.png)

*Hình: Property Designer — Specifications tab. Bảng với columns: Name, Case type, Short description. Tab này CHỈ có cho scalar types (Text, Integer, Date...), KHÔNG có cho Page types*

> **Property Designer — History Tab:**

![Property Designer — History tab hiển thị Documentation, Custom fields, History details](../../../screenshots/property-rule-history-tab.png)

*Hình: Property Designer — History tab. Hiển thị: Documentation (Description, Usage), Custom fields table (Name/Value/Type), History details (Last added by, Last updated by, Last moved by với Operator ID, Operator name, Date, System ID)*

> **Property Designer — Integer Type:**

![Property Designer — General tab (Integer type) hiển thị Property type = Integer, UI Control = pxInteger](../../../screenshots/property-integer-general-tab.png)

*Hình: Property Designer — General tab cho kiểu Integer (NumberOfEntitiesConsolidated). Property type = Integer, UI Control = pxInteger, Table type = None*

> **Property Designer — Text Type:**

![Property Designer — General tab (Text type) hiển thị Property type = Text, UI Control = pxTextInput](../../../screenshots/property-text-general-tab.png)

*Hình: Property Designer — General tab cho kiểu Text (PeriodDescription). Property type = Text, UI Control = pxTextInput, Table type = None*

> **Property Designer — TrueFalse/Boolean Type:**

![Property Designer — General tab (TrueFalse type) hiển thị Property type = TrueFalse, UI Control = pxCheckbox](../../../screenshots/property-boolean-general-tab.png)

*Hình: Property Designer — General tab cho kiểu TrueFalse (EliminationRequired). Property type = TrueFalse, UI Control = pxCheckbox, Parameters section*

> **Property Designer — Decimal/Currency Type:**

![Property Designer — General tab (Decimal/Currency type) hiển thị Property type = Decimal, UI Control = pxCurrency](../../../screenshots/property-decimal-currency-general-tab.png)

*Hình: Property Designer — General tab cho kiểu Decimal dùng làm Currency (ReconciledAmount). Property type = Decimal, UI Control = pxCurrency. Lưu ý: Simplified mode hiển thị "Currency" nhưng thực chất là Decimal + pxCurrency UI control*

> **Property Designer — Single Page Type:**

![Property Designer — General tab (Single Page type) hiển thị Page definition = Work-, Data access 3 radio options](../../../screenshots/property-page-single-general-tab.png)

*Hình: Property Designer — General tab cho kiểu Single Page (pyWorkPage trên History-Work-). Property type = Single Page, Page definition = Work-, Data access có 3 radio: Manual / Refer to a data page / Copy data from a data page. KHÔNG có Display and validation section*

> **Property Designer — Page List Type (Advanced mode):**

![Property Designer — General tab (Page List type) hiển thị Page definition, Data access, Data Page reference, Parameters](../../../screenshots/property-pagelist-general-tab-advanced-mode.png)

*Hình: Property Designer — General tab cho kiểu Page List (pyAttachments trên Work-). Property type = Page List, Page definition = Link-Attachment, Data access = "Refer to a data page" (selected), checkbox "Load each page individually", Data Page = D_AttachmentList, Parameters (LinkRefFrom = .pzInsKey, IncludeDocAttachments), checkbox "Save parameters with this property for access on reopen"*

> **Property Designer — Page List Type (Simplified mode — hiển thị "Query"):**

![Property Designer — Simplified mode hiển thị Type = Query, Options = List of records, Data page = D_AttachmentList](../../../screenshots/property-query-general-tab-simple.png)

*Hình: Property Designer — Simplified mode cho Page List (pyAttachments). Hiển thị Type = "Query", Options = "List of records", Data page = D_AttachmentList, Parameters (LinkRefFrom = Field/Instance Handle Key, IncludeDocAttachments = Constant). Lưu ý: "Query" là cách simplified mode hiển thị Page List khi Data access = "Refer to a data page"*

> **Property Designer — Page Group Type (Simplified mode):**

![Property Designer — Simplified mode hiển thị Type = Page Group, Selected type = Case, Target type = Party Information](../../../screenshots/property-pagegroup-general-tab-simple.png)

*Hình: Property Designer — Simplified mode cho Page Group (pyWorkParty trên Work-). Hiển thị Type = Page Group, Selected type = Case → Target type = Party Information. Có link "Convert to advance configuration" và section "Advanced" collapsible*

> **Property Designer — Page Group Type (Advanced mode):**

![Property Designer — Advanced mode hiển thị Property type = Page Group, Page definition = Data-Party](../../../screenshots/property-pagegroup-general-tab-advanced-mode.png)

*Hình: Property Designer — Advanced mode cho Page Group (pyWorkParty trên Work-). Property type = Page Group, Page definition = Data-Party. Chỉ có 3 tabs: General, Advanced, History. KHÔNG có Data access section, KHÔNG có Display and validation section — General tab rất đơn giản*

#### O16-A: JSONB Content Schema Đầy Đủ

```json
{
  "$schema": "Rule-Obj-Property",
  "propertyName": "ReportingDeadline",
  "label": "Reporting Deadline",
  "description": "Deadline date for finalizing submissions in this reporting period.",
  "usage": "",
  "appliesTo": "MyOrg-Financial_2-Data-ReportingPeriod",
  "ruleSet": "Financial_2",
  "propertyType": "Date",
  "propertyMode": "SingleValue",

  "dataAccess": {
    "mode": "MANUAL",
    "linkedClassRef": null,
    "linkedPropertyRef": null,
    "description": "At run time, the user adds data to this property through the UI. Data transforms and other rules may be required to support this workflow."
  },

  "displayAndValidation": {
    "uiControl": "pxDateTime",
    "uiControlParameters": {},
    "tableType": "None",
    "tableTypeConfig": null
  },

  "advancedConfig": {
    "expectedLength": null,
    "overrideSortFunction": null,
    "accessWhen": null,
    "editInput": null,
    "useValidate": null,
    "columnInclusion": null
  },

  "security": {
    "cannotBeDeclarativeTarget": false,
    "cannotBeIncludedAsInputField": false,
    "allowUseAsReferencePropertyInActivities": false,
    "cannotBeLocalizedInUIControls": false,
    "declarativeNetwork": null
  },

  "optimizedForClasses": [
    "MyOrg-Financial_2-Data-ReportingPeriod"
  ],

  "propertyQualifiers": [
    {
      "qualifier": "none",
      "value": ""
    }
  ],

  "additionalInfo": null,

  "specifications": [],

  "history": {
    "lastAddedBy": {
      "operatorId": "duc.nguyen.10@fecredit.com.vn",
      "operatorName": "Duc Nguyen",
      "date": "2026-03-05T11:22:30-05:00",
      "systemId": "pega"
    },
    "lastUpdatedBy": {
      "operatorId": "duc.nguyen.10@fecredit.com.vn",
      "operatorName": "Duc Nguyen",
      "date": "2026-03-05T11:22:30-05:00",
      "systemId": "pega"
    },
    "lastMovedBy": null
  },

  "customFields": [],

  "pxObjClass": "Rule-Obj-Property"
}
```

#### O16-B: Property Types & UI Control Mapping

Pega hỗ trợ nhiều kiểu Property, mỗi kiểu có UI Control mặc định khác nhau:

| Property Type | Pega Type Label | Default UI Control | Java Mapping | JSONB Value Type | Ghi chú |
|---|---|---|---|---|---|
| Text | Text | `pxTextInput` | `String` | `string` | |
| Text (multi-line) | Text | `pxTextArea` | `String` | `string` | UI Control thay đổi |
| Integer | Integer | `pxInteger` | `Integer` / `Long` | `number` | |
| Decimal | Decimal | `pxNumber` | `BigDecimal` | `number` | |
| Decimal (Currency) | Decimal | `pxCurrency` | `BigDecimal` | `number` | Simplified mode hiển thị "Currency", thực chất là Decimal + pxCurrency UI control |
| Date | Date only | `pxDateTime` | `LocalDate` | `string (ISO)` | |
| DateTime | Date & Time | `pxDateTime` | `LocalDateTime` | `string (ISO)` | |
| Time | Time only | `pxDateTime` | `LocalTime` | `string (ISO)` | |
| TrueFalse | Boolean | `pxCheckbox` | `Boolean` | `boolean` | |
| Identifier | Identifier | `pxTextInput` | `String` | `string` | |
| Password | Password | `pxPassword` | `String` | `string` | |
| Single Page | Embedded page | N/A | `Map<String,Object>` | `object` | Có Page definition + Data access (3 options) |
| Page List | Page List | N/A | `List<Map<String,Object>>` | `array` | Có Page definition + Data access (3 options) + Load individually checkbox |
| Page Group | Page Group | N/A | `Map<String,Map<String,Object>>` | `object` | Chỉ có Page definition, KHÔNG có Data access section |
| Value List | Value List | N/A | `List<String>` | `array` | |
| Value Group | Value Group | N/A | `Map<String,String>` | `object` | |

**Lưu ý quan trọng từ Pega Dev Studio:**
- **Currency** không phải kiểu riêng — nó là `Decimal` với UI Control = `pxCurrency`. Simplified mode hiển thị label "Currency" nhưng advanced mode cho thấy Property type = Decimal.
- **Query** trong simplified mode là cách hiển thị Page List/Page Group khi Data access = "Refer to a data page". Advanced mode cho thấy kiểu thực sự (Page List hoặc Page Group).
- **Page types** (Single Page, Page List, Page Group) có `Page definition*` field bắt buộc — chỉ định class reference cho embedded object.
- **Page Group** KHÔNG có section "Data access" trong General tab (khác với Single Page và Page List).
- **Page List** có thêm checkbox "Load each page in this page list individually" và "Save parameters with this property for access on reopen".

#### O16-C: Property Modes

| Mode | Pega Label | Description |
|---|---|---|
| `SingleValue` | Single Value | Một giá trị duy nhất |
| `ValueList` | Value List | Danh sách giá trị đơn giản (ordered) |
| `ValueGroup` | Value Group | Map key-value đơn giản |
| `Page` | Page | Embedded object (single) |
| `PageList` | Page List | Danh sách embedded objects |
| `PageGroup` | Page Group | Map key → embedded object |

#### O16-D: Table Type Options (Display and Validation)

Dropdown "Table type" trong phần Display and validation cho phép cấu hình nguồn dữ liệu cho dropdown/picklist:

| Table Type | Description | Config Fields |
|---|---|---|
| `None` | Không có danh sách giá trị | — |
| `Local List` | Danh sách giá trị cố định trong rule | `localListValues: [{value, label}]` |
| `Field Value` | Lấy từ Field Value rules | `fieldValueClass`, `fieldValueProperty` |
| `Class Key Value` | Lấy từ class key | `classKeyValueClass` |
| `Remote List` | Lấy từ data source bên ngoài | `remoteListConfig` |
| `Prompt List` | Hiển thị prompt cho user chọn | `promptListConfig` |
| `Data page` | Lấy từ Data Page | `dataPageName`, `dataPageValueProperty`, `dataPageDisplayProperty` |

#### O16-E: Data Access Modes

Data access configuration phụ thuộc vào Property Type:

**Scalar types (Text, Integer, Decimal, Date, DateTime, Time, TrueFalse, Identifier, Password):**

| Mode | Label | Description |
|---|---|---|
| `MANUAL` | Manual | User nhập dữ liệu qua UI. Data transforms và rules hỗ trợ workflow. |
| `AUTO_LINKED` | Automatic reference to class instance (linked) | Tự động tham chiếu đến class instance. Property được link tới data source. |

**Page types (Single Page, Page List) — 3 radio options:**

| Mode | Label | Description |
|---|---|---|
| `MANUAL` | Manual | User nhập dữ liệu qua UI. Data transforms và rules hỗ trợ workflow. |
| `REFER_DATA_PAGE` | Refer to a data page | Khi data page parameters thay đổi và reference tới non-parameter value, system load data page mới. Reads/writes xảy ra trên data page mới. |
| `COPY_DATA_PAGE` | Copy data from a data page | Copy dữ liệu từ data page vào property. Sau khi copy, property độc lập với data page. |

**Page List specific options (khi Data access = REFER_DATA_PAGE hoặc COPY_DATA_PAGE):**
- `loadIndividually` (Boolean) — "Load each page in this page list individually"
- `dataPageRef` (String, Required) — Reference tới Data Page
- `parameters` (Array) — Danh sách parameters truyền vào Data Page, mỗi parameter có:
  - `name` (String) — Tên parameter
  - `sourceType` (ENUM: `CONSTANT`, `FIELD`) — Nguồn giá trị
  - `value` (String) — Giá trị constant hoặc property reference
- `saveParametersOnReopen` (Boolean) — "Save parameters with this property for access on reopen"

**Page Group — KHÔNG có Data access section:**
- Page Group chỉ có `Page definition*` field
- Không hiển thị radio buttons Manual/Refer/Copy
- Dữ liệu được quản lý hoàn toàn qua code (Data Transform, Activity)


#### O16-F: Designer Screen — Tab-by-Tab Layout

**Tổng quan:** Property rule có 3 hoặc 4 tabs tùy thuộc vào Property Type:
- Scalar types (Text, Integer, Decimal, Date, TrueFalse, etc.): **4 tabs** — General, Advanced, Specifications, History
- Page types (Single Page, Page List, Page Group): **3 tabs** — General, Advanced, History (KHÔNG có Specifications tab)

**Simplified vs Advanced Mode:**
- Pega mặc định hiển thị Property ở **Simplified mode** (giao diện đơn giản hóa)
- Link "Convert to advance configuration" ở đầu General tab cho phép chuyển sang **Advanced mode**
- Advanced mode hiển thị đầy đủ tất cả fields và options
- Simplified mode ẩn nhiều chi tiết, hiển thị dạng tóm tắt (VD: Currency thay vì Decimal + pxCurrency, Query thay vì Page List + Data Page reference)

---

**Tab 1: General — Scalar Types (Text, Integer, Decimal, Date, DateTime, Time, TrueFalse, Identifier, Password)**

*Section 1: Property type*
- **Property type label** (Read-only text, VD: "Text", "Integer", "Date", "TrueFalse", "Decimal")

*Section 2: Data access*
- **Radio group** (2 options):
  - ○ Manual — "At run time, the user adds data to this property through the UI. Data transforms and other rules may be required to support this workflow."
  - ○ Automatic reference to class instance (linked)
- Khi chọn "Automatic": hiển thị thêm Class reference picker và Property reference picker

*Section 3: Display and validation*
- **UI Control** (Dropdown/Text, VD: `pxDateTime`, `pxInteger`, `pxTextInput`, `pxCheckbox`, `pxCurrency`, `pxNumber`)
- **Parameters** (Collapsible section — click "Advanced" để bung ra):
  - Danh sách key-value parameters cho UI control
  - VD: Date format, min/max values, placeholder text
- **Table type** (Dropdown: None / Local List / Field Value / Class Key Value / Remote List / Prompt List / Data page)
  - Khi chọn khác "None": hiển thị thêm config fields tương ứng (xem O16-D)

---

**Tab 1: General — Single Page Type**

*Section 1: Property type*
- **Property type label**: "Single Page"
- **Page definition*** (Text input + class picker button) — Class reference cho embedded object (VD: "Work-", "Data-Party")

*Section 2: Data access*
- **Radio group** (3 options — khác với scalar types):
  - ○ Manual — "At run time, the user adds data to this property through the UI. Data transforms and other rules may be required to support this workflow."
  - ○ Refer to a data page — "When data page parameters change and a reference to a non-parameter value is made, the system loads a new data page. Reads from and writes to the property occur on the new data page."
  - ○ Copy data from a data page
- Khi chọn "Refer to a data page" hoặc "Copy data from a data page":
  - **Data Page** (Text input + picker, Required) — Reference tới Data Page rule
  - **Parameters** section — Bảng parameters truyền vào Data Page

**Lưu ý:** Single Page KHÔNG có section "Display and validation" (không có UI Control, Table type)

---

**Tab 1: General — Page List Type**

*Section 1: Property type*
- **Property type label**: "Page List"
- **Page definition*** (Text input + class picker button) — Class reference (VD: "Link-Attachment", "Data-Party")

*Section 2: Data access*
- **Radio group** (3 options — giống Single Page):
  - ○ Manual
  - ○ Refer to a data page (checked trong ví dụ pyAttachments)
  - ○ Copy data from a data page
- Khi chọn "Refer to a data page":
  - Description text: "When data page parameters change and a reference to a non-parameter value is made, the system loads a new data page. Reads from and writes to the property occur on the new data page."
  - ☐ **Load each page in this page list individually** (Checkbox)
  - **Data Page:** (Text input + picker, Required) — VD: "D_AttachmentList"
  - Class reference label hiển thị bên cạnh Data Page input (VD: "Link-Attachment")
  - **Parameters** section (heading level 2):
    - Bảng parameters, mỗi row gồm:
      - Parameter name (Text, VD: "LinkRefFrom") + tooltip icon với mô tả
      - Value input (Text input + picker) — VD: ".pzInsKey"
    - Mỗi parameter có thể là Constant hoặc Field (dropdown trong simplified mode)
  - ☐ **Save parameters with this property for access on reopen** (Checkbox)

**Lưu ý:** Page List KHÔNG có section "Display and validation"

---

**Tab 1: General — Page Group Type**

*Section 1: Property type*
- **Property type label**: "Page Group"
- **Page definition*** (Text input + class picker button) — Class reference (VD: "Data-Party")

**KHÔNG có Section 2 (Data access)** — Page Group không hiển thị Data access options

**KHÔNG có Section 3 (Display and validation)** — Page Group không có UI Control hay Table type

**Lưu ý:** Page Group General tab rất đơn giản — chỉ có Property type label và Page definition field.

---

**Tab 2: Advanced (Chung cho tất cả Property types)**

*Section 1: Validation*
- **Expected length** (Number input) — Độ dài dự kiến
- **Override sort function** (Text input) — Override hàm sort
- **Access when** (Text input + When rule picker) — Điều kiện truy cập
- **Edit input** (Text input + Edit Input rule picker) — Rule xử lý input
- **Use validate** (Text input + Edit Validate rule picker) — Rule validate
- **Column inclusion** (Dropdown: Required / Recommended / Optional / No) — Mức độ bao gồm trong reporting columns

*Section 2: Security (4 checkboxes)*
- ☐ Cannot be declarative target
- ☐ Cannot be included as input field
- ☐ Allow use as reference property in activities
- ☐ Cannot be localized in UI controls
- **Declarative network** (Button) — Mở diagram declarative network

*Section 3: Optimized for classes*
- Danh sách classes mà property được tối ưu hóa cho (VD: "MyOrg-Financial_2-Data-ReportingPeriod")

*Section 4: Property qualifiers*
- Bảng: Qualifier (Text) | Value (Text)
- Cho phép thêm metadata qualifiers cho property

*Section 5: Additional info*
- Text area cho thông tin bổ sung

---

**Tab 3: Specifications (CHỈ có cho Scalar types — KHÔNG có cho Page types)**

- Bảng với columns:
  - **Name** (Text)
  - **Case type** (Text)
  - **Short description** (Text)
- Cho phép liên kết property với các specifications/requirements
- Bảng có thể rỗng

---

**Tab 3/4: History (Chung cho tất cả Property types — tab cuối cùng)**

*Section 1: Documentation*
- **Description** (Text area) — Mô tả property
- **Usage** (Text area) — Hướng dẫn sử dụng

*Section 2: Custom fields*
- Bảng: Name | Value | Type
- Cho phép thêm custom metadata fields

*Section 3: History details*
- **Last added by:**
  - Operator ID (Text, VD: "duc.nguyen.10@fecredit.com.vn")
  - Operator name (Text, VD: "Duc Nguyen")
  - Date (DateTime, VD: "03/05/2026 11:22:30 AM EST")
  - System ID (Text, VD: "pega")
- **Last updated by:** (same fields as above)
- **Last moved by:** (same fields, có thể null)
- **View full history** (Button) — Mở full history log


#### O16-G: Validation Rules

1. `propertyName` bắt buộc, phải là valid Java identifier (bắt đầu bằng chữ cái, không có ký tự đặc biệt ngoài underscore)
2. `propertyType` bắt buộc, phải thuộc ENUM: Text, Integer, Decimal, Date, DateTime, Time, TrueFalse, Identifier, Password, SinglePage, PageList, PageGroup, ValueList, ValueGroup
3. `appliesTo` bắt buộc — phải là class reference hợp lệ (tồn tại trong hệ thống)
4. `propertyMode` phải tương thích với `propertyType`:
   - SingleValue: tất cả scalar types
   - ValueList/ValueGroup: chỉ scalar types
   - Page/PageList/PageGroup: chỉ Page types
5. Page types (SinglePage, PageList, PageGroup): `pageDefinition` bắt buộc — phải là class reference hợp lệ
6. Scalar types: `uiControl` bắt buộc — phải là UI control hợp lệ cho kiểu dữ liệu
7. Data access mode `REFER_DATA_PAGE` hoặc `COPY_DATA_PAGE`: `dataPageRef` bắt buộc — Data Page phải tồn tại
8. Data Page parameters: tất cả required parameters của Data Page phải có giá trị
9. `tableType` khác "None": phải có config tương ứng (localListValues cho Local List, fieldValueClass cho Field Value, etc.)
10. `columnInclusion` phải thuộc ENUM: Required, Recommended, Optional, No (hoặc null)
11. `accessWhen` nếu có: phải là When rule reference hợp lệ
12. `editInput` nếu có: phải là Edit Input rule reference hợp lệ
13. `useValidate` nếu có: phải là Edit Validate rule reference hợp lệ
14. `expectedLength` nếu có: phải > 0
15. `optimizedForClasses`: mỗi entry phải là class reference hợp lệ
16. Page Group: KHÔNG được có `dataAccess` configuration (Page Group không hỗ trợ Data access)
17. Property name không được trùng với property khác trong cùng class (unique constraint trên appliesTo + propertyName)
