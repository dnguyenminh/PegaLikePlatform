# Rule-Connect-REST — REST Connector

## Requirements

### Yêu Cầu A6: Nhóm 5 — Integration Connectors (2 Rule Types cốt lõi + 12 mở rộng)

**User Story:** Là một Integration Architect, tôi muốn định nghĩa kết nối tới hệ thống bên ngoài bằng metadata, để cấu hình tích hợp mà không cần viết code Java cho mỗi endpoint.

> **Tham khảo Pega — Connect REST Designer:**

> **Tham khảo Pega — Integration Connectors mở rộng:**
![Connect SAP Instance List — Danh sách các Connect SAP rules (BAPI call)](../../../screenshots/213-connect-sap-instance-list.png)
![Connect MQ Instance List — Danh sách các Connect MQ rules (IBM MQ)](../../../screenshots/211-connect-mq-instance-list.png)

> **Tham khảo Pega — Records Panel Integration Categories:**
![Dev Studio Records — Nhóm Integration Mapping và Resources mở rộng](../../../screenshots/117-records-integration-all-expanded-top.png)

> **Tham khảo Pega — Service REST Instance List & Designer:**
![Service REST Designer — Hiển thị: Service Package, Version, Method, Primary Page Class, Execution Activity](../../../screenshots/98-service-rest-designer-detail.png)

> **Tham khảo Pega — Map Value Instance List & Designer:**
![Map Value Designer — Ma trận quyết định 1D/2D với mapping values](../../../screenshots/96-map-value-designer-detail.png)

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Connect-REST` — Kết nối REST API với serviceURL, method (GET/POST/PUT/DELETE), authenticationProfile, request mapping (headers, bodyType, mapFrom), response mapping (mapTo, errorHandling với timeout và fallback).
2. THE BPM_Platform SHALL hỗ trợ `Rule-Service-REST` — Expose REST API ra bên ngoài với servicePackage, serviceVersion, serviceName, method, primaryPageClass, executionActivity, và requestHeaders mapping.
3. THE BPM_Platform SHALL hỗ trợ 12 loại Connector mở rộng: `Rule-Connect-SQL` (truy vấn DB ngoài), `Rule-Connect-SAP` (BAPI call), `Rule-Connect-File` (đọc/ghi file), `Rule-Connect-HTTP` (HTTP generic), `Rule-Connect-CMIS` (Content Management), `Rule-Connect-EJB` (Enterprise JavaBeans), `Rule-Connect-Java` (gọi Java class trực tiếp), `Rule-Connect-HBase`, `Rule-Connect-Cassandra`, `Rule-Connect-OData`, `Rule-Connect-JMS` (Java Message Service), `Rule-Connect-MQ` (IBM MQ), `Rule-Connect-dotNet` (gọi .NET assembly), `Rule-Connect-Kafka` (Kafka producer).
4. WHEN một Connector được thực thi, THE BPM_Platform SHALL áp dụng Resilience4j patterns: Circuit Breaker (failureRateThreshold 50%), Retry (maxAttempts 3), và TimeLimiter (timeout 10s) theo cấu hình của từng Connector.

---

### Yêu Cầu C8: Integration Hub (Connector Configuration)

**User Story:** Là một Integration Developer, tôi muốn có màn hình tập trung để cấu hình tất cả loại Connector và Service, để quản lý tích hợp hệ thống từ một nơi.

#### Tiêu Chí Chấp Nhận

![Connect REST Designer — Tab Service hiển thị: Service URL, HTTP Method, Authentication Profile, Request/Response mapping, Error handling](../../../screenshots/69-connect-rest-service-tab-v2.png)

1. THE Integration_Hub SHALL hiển thị danh sách tất cả Connectors và Services đã cấu hình, phân nhóm theo loại (REST, SOAP, SQL, Kafka, File, Email, SAP, JMS, MQ...).
2. WHEN người dùng tạo Connector mới, THE Integration_Hub SHALL hiển thị wizard với các bước: Chọn loại → Cấu hình endpoint → Cấu hình authentication → Cấu hình request/response mapping → Test connection.
3. THE Integration_Hub SHALL cung cấp nút "Test Connection" để kiểm tra kết nối trước khi lưu.
4. THE Integration_Hub SHALL hiển thị trạng thái health check của mỗi Connector (Connected, Error, Timeout).
5. THE Integration_Hub SHALL hỗ trợ cấu hình Resilience4j cho mỗi Connector: Circuit Breaker threshold, Retry count, Timeout duration.
6. THE Integration_Hub SHALL lưu thành JSON payload tương thích với schema tương ứng (Rule-Connect-REST, Rule-Connect-SQL, Rule-Connect-Kafka...).

---

### Yêu Cầu D9: Bước 9 — Thiết Lập Integration Connectors

**User Story:** Là một Integration Developer, tôi muốn cấu hình kết nối tới hệ thống bên ngoài, để tích hợp dữ liệu và dịch vụ vào quy trình.

#### Tiêu Chí Chấp Nhận

1. THE Integration_Hub SHALL hỗ trợ tạo REST Connector với: URL, method, authentication profile, request/response mapping.
2. THE Integration_Hub SHALL hỗ trợ tạo SQL Connector với: database reference, SQL statements (browse, save, list, delete).
3. THE Integration_Hub SHALL hỗ trợ tạo Kafka Connector với: topic, cluster, key property, message data transform.
4. WHEN Connector được tạo, THE Integration_Hub SHALL yêu cầu test connection trước khi cho phép sử dụng trong Flow.
5. THE BPM_Platform SHALL hỗ trợ tạo Data Page (Rule-Declare-Pages) để cache dữ liệu từ Connector với refresh strategy (RELOAD_IF_OLDER_THAN, RELOAD_ONCE, MANUAL).

---

### Yêu Cầu G23: Rule-Connect-REST — REST Connector

**Rule Type:** `Rule-Connect-REST`
**Nhóm:** Integration
**Mục đích:** Định nghĩa kết nối đến REST API bên ngoài. Connector cấu hình endpoint URL, HTTP method, headers, authentication, request/response mapping, error handling, và circuit breaker.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `endpointUrl` | String | Có | URL endpoint (hỗ trợ placeholders: `{param}`) |
| `httpMethod` | ENUM(`GET`, `POST`, `PUT`, `PATCH`, `DELETE`) | Có | HTTP method |
| `headers` | Array\<Header\> | Không | HTTP headers |
| `headers[].name` | String | Có | Tên header |
| `headers[].value` | String | Có | Giá trị (hỗ trợ property reference) |
| `authentication` | Object | Không | Cấu hình authentication |
| `authentication.type` | ENUM(`NONE`, `BASIC`, `BEARER_TOKEN`, `OAUTH2`, `API_KEY`, `CUSTOM_HEADER`) | Có | Loại auth |
| `authentication.username` | String | Không | Username (BASIC) |
| `authentication.password` | String | Không | Password (BASIC, encrypted) |
| `authentication.tokenProperty` | String | Không | Property chứa token (BEARER_TOKEN) |
| `authentication.oauthProfileRef` | String | Không | OAuth profile reference (OAUTH2) |
| `authentication.apiKeyHeader` | String | Không | Header name (API_KEY) |
| `authentication.apiKeyValue` | String | Không | API key value (encrypted) || `requestMapping` | Object | Không | Mapping request body |
| `requestMapping.contentType` | ENUM(`APPLICATION_JSON`, `APPLICATION_XML`, `FORM_URLENCODED`, `MULTIPART`) | Có | Content-Type |
| `requestMapping.bodyTemplate` | String | Không | Template body (JSON/XML) |
| `requestMapping.dataTransformRef` | String | Không | Data Transform cho request mapping |
| `responseMapping` | Object | Không | Mapping response |
| `responseMapping.dataTransformRef` | String | Không | Data Transform cho response mapping |
| `responseMapping.targetPage` | String | Không | Page đích nhận response |
| `responseMapping.errorMapping` | Object | Không | Mapping error response |
| `queryParameters` | Array\<QueryParam\> | Không | Query parameters |
| `queryParameters[].name` | String | Có | Tên parameter |
| `queryParameters[].value` | String | Có | Giá trị |
| `pathParameters` | Array\<PathParam\> | Không | Path parameters |
| `pathParameters[].name` | String | Có | Tên (match placeholder trong URL) |
| `pathParameters[].value` | String | Có | Giá trị |
| `timeout` | Integer | Có | Timeout (milliseconds) |
| `retryConfig` | Object | Không | Cấu hình retry (Resilience4j) |
| `retryConfig.maxAttempts` | Integer | Không | Số lần retry tối đa |
| `retryConfig.waitDuration` | Integer | Không | Thời gian chờ giữa retries (ms) |
| `retryConfig.retryOnStatusCodes` | Array\<Integer\> | Không | HTTP status codes trigger retry |
| `circuitBreakerRef` | String | Không | Circuit breaker profile reference |
| `sslConfig` | Object | Không | SSL/TLS configuration |
| `sslConfig.trustStore` | String | Không | Trust store path |
| `sslConfig.skipVerification` | Boolean | Không | Bỏ qua SSL verification (dev only) |
#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Service** — URL, method, headers
- Tab 2: **Request** — Request mapping
- Tab 3: **Response** — Response mapping
- Tab 4: **Authentication** — Auth config
- Tab 5: **Error Handling** — Retry, circuit breaker, error mapping
- Tab 6: **Test** — Test connector

**Layout Chi Tiết:**

**Tab Service:**
- Section "Endpoint": `httpMethod` (Dropdown — color coded: GET=green, POST=blue, PUT=orange, DELETE=red), `endpointUrl` (Text input lớn với placeholder highlighting)
- Section "Headers": Bảng key-value — Name, Value (hỗ trợ PropertyPicker)
- Section "Query Parameters": Bảng key-value
- Section "Path Parameters": Bảng key-value (auto-detect từ URL placeholders)

**Tab Request:**
- `requestMapping.contentType` (Dropdown)
- `requestMapping.bodyTemplate` (CodeEditor — JSON/XML syntax highlighting)
- `requestMapping.dataTransformRef` (RuleReference picker)
- Preview panel: hiển thị request body sẽ gửi

**Tab Response:**
- `responseMapping.targetPage` (PropertyPicker)
- `responseMapping.dataTransformRef` (RuleReference picker)
- JSON path mapper: visual tool map response fields → properties

**Tab Authentication:**
- `authentication.type` (Dropdown)
- Dynamic form theo type đã chọn (BASIC: username/password, OAUTH2: profile picker, API_KEY: header/value)

**Tab Error Handling:**
- Section "Timeout": `timeout` (Number input + slider)
- Section "Retry": `retryConfig.maxAttempts` (Number), `retryConfig.waitDuration` (Number), `retryConfig.retryOnStatusCodes` (Multi-select chips)
- Section "Circuit Breaker": `circuitBreakerRef` (RuleReference)
- Section "Error Mapping": `responseMapping.errorMapping` — map error response fields

**Tab Test:**
- Form nhập parameter values
- Nút "Send Request"
- Response panel: Status code, headers, body (JSON viewer)
- Timing: response time, retry count

**Validation Rules:**
- `endpointUrl` phải là URL hợp lệ (http:// hoặc https://)
- Path parameters trong URL phải có matching entries trong `pathParameters`
- `timeout` phải > 0 và ≤ 60000ms
- OAUTH2 auth phải có `oauthProfileRef`
- BASIC auth phải có username và password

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

# Rule-Connect-REST — REST Connector

> Extracted from design.md §5, §26 (G23). Module: `pega-integration`

## Rule Type
- `rule_type`: `Rule-Connect-REST`
- `applies_to`: any class

## JSONB Content Schema

```java
// Base connector (shared by all 16 connector types)
public record BaseConnectorContent(
    String connectorType, String description, String endpointUrl,
    AuthConfig authentication, ResilienceConfig resilience,
    Map<String,String> requestHeaders, int timeoutMs
) {}
public record AuthConfig(String authType, String profileRef) {}
// authType: NONE, BASIC, OAUTH2, API_KEY, JWT, CERTIFICATE
public record ResilienceConfig(int circuitBreakerThreshold, int retryCount,
    String retryBackoff, int timeoutMs) {}

// REST-specific
public record RestConnectorContent(
    String httpMethod, String requestBodyTemplate, String responseMapping,
    String errorMapping, boolean followRedirects
) {}
```

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/v1/connectors/{name}/execute` | Execute connector |
| POST | `/api/v1/connectors/{name}/test` | Test connection |

## Service Interface

```java
public interface ConnectorService {
    ConnectorResponse execute(String connectorRuleName, String className, Map<String, Object> requestData);
    ConnectionTestResult testConnection(String connectorRuleName);
}
public record ConnectorResponse(int statusCode, JsonNode responseData, Map<String, String> headers, long executionTimeMs) {}
```

## Designer Screen
- Endpoint URL input with variable substitution
- HTTP method selector
- Auth profile picker
- Request/Response mapping editor (drag-drop)
- Headers editor (key-value pairs)
- Resilience config (retry, circuit breaker, timeout)
- Test panel: send request, view response

## Related Properties
- Property 8: JSON Mapping Round-Trip


---

## Cross-Rule Interactions

### Outbound
| Target | Mechanism |
|--------|-----------|
| **Auth Profile** | authProfileId reference — Basic, OAuth2, API Key, Certificate |
| **Mapping** | requestMapping/responseMapping — transform clipboard ↔ HTTP |

### Inbound
| Caller | When |
|--------|------|
| **Activity** (Connect-REST step) | Explicit connector call with input/output mapping |
| **DataPage** (sourceType=CONNECTOR) | Data virtualization — load external data with caching |
| **Flow** (IntegratorShape) | Inline external call during flow execution |

### Resilience
- Circuit Breaker: opens after N failures, half-open after timeout
- Retry: exponential backoff (1s, 2s, 4s) on 500/502/503/429
- TimeLimiter: request timeout (default 10s)
- Fallback: return cached response or empty on circuit open

### Error Handling
- HTTP 4xx → ConnectorResponse with error details, no retry
- HTTP 5xx → retry per config, then FAIL
- Timeout → TimeLimiter triggers, step FAIL
- Circuit OPEN → immediate 503, no request sent

### Performance
- Connection pooling via OkHttp/Apache HttpClient
- Response caching when used via DataPage (RELOAD_ONCE/INTERVAL)

### E2E Coverage
- `features/cross-rule/activity-calls-rules.feature`
- `features/cross-rule/datapage-sources.feature`
- `features/cross-rule/integration-chain.feature`

### E2E Test Coverage
- Per-spec tests: `features/cross-rule-per-spec/rule-connect-rest-cross-rule.feature`
