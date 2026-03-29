### Yêu Cầu G23: Rule-Connect-REST — REST Connector

**Rule Type:** `Rule-Connect-REST`
**Nhóm:** Integration
**Mục đích:** Định nghĩa kết nối đến REST API bên ngoài. Connector cấu hình endpoint URL, HTTP method, headers, authentication, request/response mapping, error handling, và circuit breaker.

> **Tham khảo Pega — Connect REST Instance List & Designer:**

![Dev Studio — Danh sách Connect REST instances](../../../screenshots/40-connect-rest-instance-list.png)

![Dev Studio — Connect REST Designer — Service Tab](../../../screenshots/69-connect-rest-service-tab-v2.png)

*Hình: Connect REST — Instance List & Service Tab Designer*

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

### Yêu Cầu G24: Rule-Service-REST — REST Service

**Rule Type:** `Rule-Service-REST`
**Nhóm:** Integration
**Mục đích:** Định nghĩa REST API endpoint được expose ra bên ngoài. Service rule tạo Spring REST controller endpoint tự động từ metadata — cho phép hệ thống bên ngoài gọi vào BPM Platform.

> **Tham khảo Pega — Service REST Instance List & Designer:**

![Dev Studio — Danh sách Service REST instances](../../../screenshots/97-service-rest-instance-list.png)

![Dev Studio — Service REST Designer Detail](../../../screenshots/98-service-rest-designer-detail.png)

*Hình: Service REST — Instance List & Designer Detail*

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `basePath` | String | Có | Base path (VD: `/api/v1/loans`) |
| `httpMethod` | ENUM(`GET`, `POST`, `PUT`, `PATCH`, `DELETE`) | Có | HTTP method |
| `consumes` | ENUM(`APPLICATION_JSON`, `APPLICATION_XML`, `MULTIPART`) | Không | Content-Type nhận |
| `produces` | ENUM(`APPLICATION_JSON`, `APPLICATION_XML`) | Có | Content-Type trả về |
| `requestSchema` | Object | Không | JSON Schema cho request body |
| `responseSchema` | Object | Không | JSON Schema cho response body |
| `requestDataTransform` | String | Không | Data Transform map request → clipboard |
| `responseDataTransform` | String | Không | Data Transform map clipboard → response |
| `activityRule` | String | Không | Activity xử lý logic |
| `authentication` | ENUM(`NONE`, `BASIC`, `BEARER`, `OAUTH2`, `API_KEY`) | Có | Yêu cầu auth |
| `requiredPrivileges` | Array\<String\> | Không | Privileges cần có |
| `rateLimiting` | Object | Không | Rate limiting config |
| `rateLimiting.requestsPerMinute` | Integer | Không | Số request/phút |
| `rateLimiting.burstSize` | Integer | Không | Burst size |
| `openApiSpec` | Object | Không | OpenAPI metadata |
| `openApiSpec.summary` | String | Không | Summary |
| `openApiSpec.tags` | Array\<String\> | Không | Tags |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Service** — Endpoint config
- Tab 2: **Request** — Request mapping
- Tab 3: **Response** — Response mapping
- Tab 4: **Security** — Auth, rate limiting
- Tab 5: **Test** — Test service
- Tab 6: **OpenAPI** — API documentation

**Layout Chi Tiết:**

**Tab Service:**
- `httpMethod` (Dropdown color-coded), `basePath` (Text input)
- `consumes` (Dropdown), `produces` (Dropdown)
- `activityRule` (RuleReference picker)

**Tab Request:**
- JSON Schema editor (CodeEditor) cho `requestSchema`
- `requestDataTransform` (RuleReference)
- Visual schema → property mapper

**Tab Response:**
- JSON Schema editor cho `responseSchema`
- `responseDataTransform` (RuleReference)
- Status code mapping: bảng HTTP status → condition

**Tab Security:**
- `authentication` (Dropdown)
- `requiredPrivileges` (Multi-select)
- Rate limiting: `requestsPerMinute` (Number), `burstSize` (Number)

**Tab Test:**
- cURL command generator
- Request body editor (JSON)
- Nút "Send Test Request"
- Response viewer

**Tab OpenAPI:**
- Auto-generated OpenAPI spec preview
- `openApiSpec.summary` (Text), `openApiSpec.tags` (Tag input)
- Nút "Export OpenAPI JSON"

**Validation Rules:**
- `basePath` phải bắt đầu bằng `/api/`
- `basePath` phải unique trong tenant
- Request/Response schemas phải là JSON Schema hợp Mơi

---

### Yêu Cầu G25: Rule-Connect-SQL — SQL Connector

**Rule Type:** `Rule-Connect-SQL`
**Nhóm:** Integration — Database
**Mục đích:** Định nghĩa kết nối và thao tác truy vấn cơ sở dữ liệu bên ngoài (legacy DB, data warehouse). Cho phép cấu hình SQL statements cho các thao tác CRUD mà không cần viết Java code.

> **Tham khảo Pega — Connect SQL Instance List:**

![Dev Studio — Danh sách Connect SQL instances](../../../screenshots/215-connect-sql-instance-list.png)

*Hình: Connect SQL — Instance List*

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả connector |
| `database` | String | Có | Tên database reference (cấu hình trong Admin Console) |
| `className` | String | Có | Class ánh xạ kết quả (VD: `Data-Account`) |
| `sqlStatements.browse` | String | Không | SQL SELECT cho single record |
| `sqlStatements.list` | String | Không | SQL SELECT cho danh sách |
| `sqlStatements.save` | String | Không | SQL INSERT/UPDATE |
| `sqlStatements.delete` | String | Không | SQL DELETE |
| `parameterBindings` | Array\<Object\> | Không | Danh sách parameter bindings |
| `parameterBindings[].name` | String | Có | Tên parameter (VD: `CustID`) |
| `parameterBindings[].type` | ENUM(`STRING`, `INTEGER`, `DECIMAL`, `DATE`) | Có | Kiểu dữ liệu |
| `parameterBindings[].mapFrom` | String | Có | Property reference trên Clipboard |
| `resultMapping` | Array\<Object\> | Không | Mapping cột DB → property |
| `resultMapping[].column` | String | Có | Tên cột DB |
| `resultMapping[].mapTo` | String | Có | Property reference đích |
| `timeout` | Integer | Không | Timeout (ms), mặc định 10000 |
| `maxRows` | Integer | Không | Số dòng tối đa trả về |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Database, class mapping
- Tab 2: **SQL** — SQL statements editor
- Tab 3: **Parameters** — Parameter bindings
- Tab 4: **Result Mapping** — Column → property mapping
- Tab 5: **Test** — Test query

**Layout Chi Tiết:**

**Tab Definition:**
- `database` (Dropdown — danh sách DB đã cấu hình), `className` (RuleReference picker)
- `timeout` (Number input), `maxRows` (Number input)

**Tab SQL:**
- 4 CodeEditor panels (SQL syntax highlighting) cho: Browse, List, Save, Delete
- Mỗi panel có nút "Validate SQL" và "Format SQL"
- Parameter placeholders hiển thị dạng `{Param.Name}` với syntax highlighting

**Tab Parameters:**
- Bảng editable: Name | Type (Dropdown) | Map From (PropertyPicker)
- Nút "+ Add Parameter"

**Tab Result Mapping:**
- Bảng editable: DB Column | Map To (PropertyPicker)
- Nút "Auto-Map" (tự detect columns từ SQL)

**Tab Test:**
- Form nhập parameter values
- Nút "Execute Query"
- Result table hiển thị kết quả

**Validation Rules:**
- Ít nhất 1 SQL statement phải được cấu hình
- `database` phải tham chiếu đến DB đã đăng ký
- Parameter names phải unique

---

### Yêu Cầu G26: Rule-Connect-Kafka — Kafka Connector

**Rule Type:** `Rule-Connect-Kafka`
**Nhóm:** Integration — Messaging
**Mục đích:** Định nghĩa Kafka producer để đẩy message lên Kafka topic. Hỗ trợ cấu hình key, serialization, và retry policy.


![Dev Studio — Danh sách Kafka Connector instances](../../../screenshots/134-kafka-instance-list.png)


#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `topicName` | String | Có | Tên Kafka topic |
| `cluster` | String | Có | Tên Kafka cluster (cấu hình trong Admin) |
| `keyProperty` | String | Không | Property dùng làm message key |
| `messageDataTransform` | String | Có | Data Transform để serialize message |
| `messageFormat` | ENUM(`JSON`, `AVRO`, `PROTOBUF`) | Không | Format, mặc định JSON |
| `compressionType` | ENUM(`NONE`, `GZIP`, `SNAPPY`, `LZ4`) | Không | Compression |
| `retryPolicy.maxRetries` | Integer | Không | Số lần retry, mặc định 3 |
| `retryPolicy.backoffMs` | Integer | Không | Thời gian chờ giữa retries (ms) |
| `retryPolicy.backoffStrategy` | ENUM(`FIXED`, `EXPONENTIAL`) | Không | Chiến lược backoff |
| `headers` | Array\<Object\> | Không | Custom Kafka headers |
| `headers[].key` | String | Có | Header key |
| `headers[].value` | String | Có | Header value hoặc property reference |
| `partitionKey` | String | Không | Partition key expression |
| `acks` | ENUM(`0`, `1`, `all`) | Không | Acknowledgment level |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Topic, cluster, format
- Tab 2: **Message** — Data transform, key, headers
- Tab 3: **Reliability** — Retry, acks, compression
- Tab 4: **Test** — Send test message

**Layout Chi Tiết:**

**Tab Definition:**
- `cluster` (Dropdown), `topicName` (Text input với auto-complete từ cluster)
- `messageFormat` (Radio buttons: JSON/AVRO/PROTOBUF)

**Tab Message:**
- `messageDataTransform` (RuleReference picker)
- `keyProperty` (PropertyPicker)
- `partitionKey` (Text input)
- Headers: Bảng editable Key | Value, nút "+ Add Header"

**Tab Reliability:**
- `acks` (Radio buttons), `compressionType` (Dropdown)
- Retry section: `maxRetries` (Number), `backoffMs` (Number), `backoffStrategy` (Dropdown)

**Tab Test:**
- JSON editor cho test message
- Nút "Publish Test Message"
- Response: partition, offset, timestamp

**Validation Rules:**
- `topicName` không được chứa ký tự đặc biệt
- `messageDataTransform` phải tồn tại
- `maxRetries` phải >= 0 và <= 10

---

### Yêu Cầu G27: Rule-Connect-SAP — SAP Connector

**Rule Type:** `Rule-Connect-SAP`
**Nhóm:** Integration — Enterprise
**Mục đích:** Kết nối SAP qua BAPI/RFC call. Cho phép gọi SAP function modules từ BPM workflow.

> **Tham khảo Pega — Connect SAP Instance List:**

![Dev Studio — Danh sách Connect SAP instances](../../../screenshots/213-connect-sap-instance-list.png)

*Hình: Connect SAP — Instance List*

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `endpointId` | String | Có | SAP endpoint reference |
| `bapiName` | String | Có | Tên BAPI/RFC function |
| `importParameters` | Array\<Object\> | Không | Input parameters |
| `importParameters[].name` | String | Có | Tên parameter SAP |
| `importParameters[].mapFrom` | String | Có | Property reference nguồn |
| `exportParameters` | Array\<Object\> | Không | Output parameters |
| `exportParameters[].name` | String | Có | Tên parameter SAP |
| `exportParameters[].mapTo` | String | Có | Property reference đích |
| `tableParameters` | Array\<Object\> | Không | Table parameters (input/output) |
| `timeout` | Integer | Không | Timeout (ms) |
| `transactionMode` | ENUM(`COMMIT`, `ROLLBACK_ON_ERROR`) | Không | Transaction handling |

#### Mô Tả Màn Hình Designer

**Tabs:** Definition | Import Parameters | Export Parameters | Tables | Test

**Layout:** `endpointId` (Dropdown), `bapiName` (Text + nút "Browse BAPI"). Import/Export tabs là bảng editable mapping SAP param ↔ Clipboard property. Tables tab cho table parameters. Test tab cho phép gọi thử BAPI.

---

### Yêu Cầu G28: Rule-Connect-File — File Connector

**Rule Type:** `Rule-Connect-File`
**Nhóm:** Integration — File
**Mục đích:** Đọc/ghi file từ filesystem hoặc network share.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `operation` | ENUM(`READ`, `WRITE`, `APPEND`, `DELETE`) | Có | Thao tác |
| `destinationPath` | String | Có | Đường dẫn thư mục |
| `fileNameTemplate` | String | Có | Template tên file (hỗ trợ `*`, `{date}`, `{caseId}`) |
| `encoding` | String | Không | Encoding (UTF-8, ISO-8859-1...) |
| `parseRule` | String | Không | Rule-Parse reference (cho READ) |
| `mapRule` | String | Không | Rule-Map reference (cho WRITE) |
| `archivePath` | String | Không | Đường dẫn archive sau khi xử lý |
| `errorPath` | String | Không | Đường dẫn cho file lỗi |

#### Mô Tả Màn Hình Designer

**Tabs:** Definition | File Config | Processing | Test

**Layout:** `operation` (Radio buttons), `destinationPath` (Text + Browse button), `fileNameTemplate` (Text với placeholder hints). Processing tab: `parseRule`/`mapRule` (RuleReference). Archive/Error paths.

---

### Yêu Cầu G29: Rule-Connect-HTTP — HTTP Generic Connector

**Rule Type:** `Rule-Connect-HTTP`
**Nhóm:** Integration — HTTP
**Mục đích:** Kết nối HTTP generic (không phải REST chuẩn). Dùng cho legacy APIs, SOAP endpoints, hoặc custom protocols.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `url` | String | Có | URL endpoint |
| `method` | ENUM(`GET`, `POST`, `PUT`, `DELETE`, `PATCH`, `HEAD`, `OPTIONS`) | Có | HTTP method |
| `headers` | Array\<Object\> | Không | Custom headers |
| `bodyTemplate` | String | Không | Body template (hỗ trợ property interpolation) |
| `contentType` | String | Không | Content-Type header |
| `authProfile` | String | Không | Authentication profile reference |
| `responseMapping` | Object | Không | Response → Clipboard mapping |
| `timeout` | Integer | Không | Timeout (ms) |
| `followRedirects` | Boolean | Không | Follow HTTP redirects |
| `sslConfig` | Object | Không | SSL/TLS configuration |

#### Mô Tả Màn Hình Designer

**Tabs:** Definition | Headers | Request Body | Response | Auth | Test

**Layout:** Tương tự REST Connector nhưng với thêm `bodyTemplate` (CodeEditor cho raw body), `contentType` (Text input tự do), và SSL config section.

---

### Yêu Cầu G30: Rule-Connect-CMIS — Content Management Connector

**Rule Type:** `Rule-Connect-CMIS`
**Nhóm:** Integration — Content Management
**Mục đích:** Kết nối hệ thống quản lý nội dung (Alfresco, SharePoint) qua CMIS protocol.

> **Tham khảo Pega — Connect CMIS Instance List:**

![Dev Studio — Danh sách Connect CMIS instances](../../../screenshots/207-connect-cmis-instance-list.png)

*Hình: Connect CMIS — Instance List*

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `repositoryId` | String | Có | CMIS repository ID |
| `folderPath` | String | Có | Đường dẫn folder mặc định |
| `operation` | ENUM(`CREATE_DOCUMENT`, `GET_DOCUMENT`, `UPDATE_DOCUMENT`, `DELETE_DOCUMENT`, `QUERY`) | Có | Thao tác |
| `documentType` | String | Không | CMIS document type |
| `properties` | Array\<Object\> | Không | CMIS properties mapping |
| `contentStreamProperty` | String | Không | Property chứa binary content |
| `queryStatement` | String | Không | CMIS query (cho operation QUERY) |

#### Mô Tả Màn Hình Designer

**Tabs:** Definition | Document Config | Properties Mapping | Test

---

### Yêu Cầu G31: Rule-Connect-EJB — EJB Connector

**Rule Type:** `Rule-Connect-EJB`
**Nhóm:** Integration — Enterprise Java
**Mục đích:** Gọi Enterprise JavaBeans từ BPM workflow.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `jndiName` | String | Có | JNDI lookup name |
| `methodName` | String | Có | Method name to invoke |
| `parameterTypes` | Array\<String\> | Không | Java parameter types |
| `parameterMappings` | Array\<Object\> | Không | Clipboard → method param mapping |
| `returnMapping` | String | Không | Property để lưu return value |
| `timeout` | Integer | Không | Timeout (ms) |

#### Mô Tả Màn Hình Designer

**Tabs:** Definition | Parameters | Return Mapping | Test

---

### Yêu Cầu G32: Rule-Connect-Java — Java Class Connector

**Rule Type:** `Rule-Connect-Java`
**Nhóm:** Integration — Java
**Mục đích:** Gọi trực tiếp Java class/method từ BPM workflow. Dùng cho custom business logic viết bằng Java.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `className` | String | Có | Fully qualified Java class name |
| `methodName` | String | Có | Method name |
| `isStatic` | Boolean | Không | Static method? |
| `parameterTypes` | Array\<String\> | Không | Java parameter types |
| `parameterMappings` | Array\<Object\> | Không | Clipboard → param mapping |
| `returnMapping` | String | Không | Property cho return value |
| `exceptionHandling` | ENUM(`THROW`, `LOG_AND_CONTINUE`, `FALLBACK`) | Không | Xử lý exception |

#### Mô Tả Màn Hình Designer

**Tabs:** Definition | Parameters | Exception Handling | Test

---

### Yêu Cầu G33: Rule-Connect-HBase — HBase Connector

**Rule Type:** `Rule-Connect-HBase`
**Nhóm:** Integration — NoSQL
**Mục đích:** Kết nối Apache HBase cho big data use cases.

> **Tham khảo Pega — Connect HBase Instance List:**

![Dev Studio — Danh sách Connect HBase instances](../../../screenshots/208-connect-hbase-instance-list.png)

*Hình: Connect HBase — Instance List*

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `tableName` | String | Có | HBase table name |
| `rowKeyPattern` | String | Có | Row key pattern (VD: `CUST-{ID}`) |
| `columnFamily` | String | Có | Column family |
| `columns` | Array\<Object\> | Không | Column → property mapping |
| `operation` | ENUM(`GET`, `PUT`, `SCAN`, `DELETE`) | Có | Thao tác |
| `scanFilter` | Object | Không | Scan filter config |

#### Mô Tả Màn Hình Designer

**Tabs:** Definition | Columns | Scan Config | Test

---

### Yêu Cầu G34: Rule-Connect-Cassandra — Cassandra Connector

**Rule Type:** `Rule-Connect-Cassandra`
**Nhóm:** Integration — NoSQL
**Mục đích:** Kết nối Apache Cassandra.

> **Tham khảo Pega — Connect Cassandra Instance List:**

![Dev Studio — Danh sách Connect Cassandra instances](../../../screenshots/206-connect-cassandra-instance-list.png)

*Hình: Connect Cassandra — Instance List*

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `keyspace` | String | Có | Cassandra keyspace |
| `table` | String | Có | Table name |
| `cqlStatement` | String | Không | CQL query |
| `parameterBindings` | Array\<Object\> | Không | Parameter bindings |
| `consistencyLevel` | ENUM(`ONE`, `QUORUM`, `ALL`, `LOCAL_QUORUM`) | Không | Consistency level |

#### Mô Tả Màn Hình Designer

**Tabs:** Definition | CQL Editor | Parameters | Test

---

### Yêu Cầu G35: Rule-Connect-OData — OData Connector

**Rule Type:** `Rule-Connect-OData`
**Nhóm:** Integration — OData
**Mục đích:** Kết nối OData services (Microsoft Dynamics, SAP Gateway).

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `serviceUrl` | String | Có | OData service URL |
| `entitySet` | String | Có | Entity set name |
| `operation` | ENUM(`READ`, `CREATE`, `UPDATE`, `DELETE`, `QUERY`) | Có | Thao tác |
| `filter` | String | Không | OData $filter expression |
| `select` | Array\<String\> | Không | $select fields |
| `expand` | Array\<String\> | Không | $expand navigation properties |
| `authProfile` | String | Không | Auth profile reference |

#### Mô Tả Màn Hình Designer

**Tabs:** Definition | Query Builder | Auth | Response Mapping | Test

---

### Yêu Cầu G36: Rule-Connect-JMS — JMS Connector

**Rule Type:** `Rule-Connect-JMS`
**Nhóm:** Integration — Messaging
**Mục đích:** Gửi message qua Java Message Service.

> **Tham khảo Pega — Connect JMS Instance List:**

![Dev Studio — Danh sách Connect JMS instances](../../../screenshots/209-connect-jms-instance-list.png)

*Hình: Connect JMS — Instance List*

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `destination` | String | Có | Queue/Topic name |
| `destinationType` | ENUM(`QUEUE`, `TOPIC`) | Có | Loại destination |
| `messageType` | ENUM(`TEXT`, `MAP`, `BYTES`, `OBJECT`) | Có | Loại message |
| `connectionFactory` | String | Có | JNDI connection factory |
| `messageDataTransform` | String | Không | Data Transform serialize |
| `correlationIdProperty` | String | Không | Property cho correlation ID |
| `replyTo` | String | Không | Reply-to destination |
| `timeToLive` | Integer | Không | TTL (ms) |
| `deliveryMode` | ENUM(`PERSISTENT`, `NON_PERSISTENT`) | Không | Delivery mode |

#### Mô Tả Màn Hình Designer

**Tabs:** Definition | Message | Advanced | Test

---

### Yêu Cầu G37: Rule-Connect-MQ — IBM MQ Connector

**Rule Type:** `Rule-Connect-MQ`
**Nhóm:** Integration — IBM MQ
**Mục đích:** Kết nối IBM MQ (WebSphere MQ).

> **Tham khảo Pega — Connect MQ Instance List:**

![Dev Studio — Danh sách Connect MQ instances](../../../screenshots/211-connect-mq-instance-list.png)

*Hình: Connect MQ — Instance List*

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `queueManager` | String | Có | Queue Manager name |
| `queueName` | String | Có | Queue name |
| `channel` | String | Không | MQ channel |
| `host` | String | Không | MQ host |
| `port` | Integer | Không | MQ port |
| `messageFormat` | ENUM(`MQSTR`, `MQHRF2`, `MQCIH`) | Không | Message format |
| `messageDataTransform` | String | Không | Data Transform |
| `correlationId` | String | Không | Correlation ID |
| `replyToQueue` | String | Không | Reply queue |
| `sslCipherSpec` | String | Không | SSL cipher |

#### Mô Tả Màn Hình Designer

**Tabs:** Definition | Message | SSL | Test

---

### Yêu Cầu G38: Rule-Connect-dotNet — .NET Connector

**Rule Type:** `Rule-Connect-dotNet`
**Nhóm:** Integration — .NET
**Mục đích:** Gọi .NET assembly từ BPM workflow (qua bridge).

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `assemblyName` | String | Có | .NET assembly name |
| `className` | String | Có | .NET class name |
| `methodName` | String | Có | Method name |
| `parameterMappings` | Array\<Object\> | Không | Parameter mappings |
| `returnMapping` | String | Không | Return value mapping |
| `bridgeEndpoint` | String | Có | .NET bridge service URL |

#### Mô Tả Màn Hình Designer

**Tabs:** Definition | Parameters | Test


---

### Yêu Cầu G39: Rule-Service-SOAP — SOAP Service Listener

**Rule Type:** `Rule-Service-SOAP`
**Nhóm:** Integration — Service Exposure
**Mục đích:** Expose endpoint SOAP/WSDL để hệ thống bên ngoài gọi vào BPM platform. Tự động sinh WSDL từ cấu hình.

> **Tham khảo Pega — Service SOAP Instance List:**

![Dev Studio — Danh sách Service SOAP instances](../../../screenshots/244-service-soap-instance-list.png)

*Hình: Service SOAP — Instance List*

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả service |
| `servicePackage` | String | Có | Tên service package (nhóm logic) |
| `serviceVersion` | String | Có | Phiên bản (VD: `v1`) |
| `primaryPageClass` | String | Có | Class chính xử lý request |
| `executionActivity` | String | Có | Activity xử lý logic |
| `wsdlNamespace` | String | Không | WSDL target namespace |
| `soapAction` | String | Không | SOAPAction header value |
| `requestDataTransform` | String | Không | Data Transform parse request |
| `responseDataTransform` | String | Không | Data Transform build response |
| `faultMapping` | Array\<Object\> | Không | Mapping exception → SOAP Fault |
| `faultMapping[].exceptionType` | String | Có | Loại exception |
| `faultMapping[].faultCode` | String | Có | SOAP fault code |
| `faultMapping[].faultString` | String | Có | SOAP fault message |
| `authentication` | ENUM(`NONE`, `BASIC`, `WS_SECURITY`, `CERTIFICATE`) | Không | Xác thực |
| `mtomEnabled` | Boolean | Không | Bật MTOM cho binary attachments |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Service package, version, class
- Tab 2: **Operations** — SOAP operations, activity mapping
- Tab 3: **Request/Response** — Data transforms, schemas
- Tab 4: **Faults** — Exception → SOAP Fault mapping
- Tab 5: **Security** — Authentication, WS-Security
- Tab 6: **WSDL** — Auto-generated WSDL preview

**Layout Chi Tiết:**

**Tab Definition:**
- `servicePackage` (Text input), `serviceVersion` (Text input)
- `primaryPageClass` (RuleReference picker — chỉ Class)
- `executionActivity` (RuleReference picker — chỉ Activity)

**Tab Operations:**
- Bảng: Operation Name | SOAP Action | Activity
- Nút "+ Add Operation"

**Tab Request/Response:**
- `requestDataTransform` (RuleReference), `responseDataTransform` (RuleReference)
- XML Schema preview (read-only CodeEditor)

**Tab Faults:**
- Bảng editable: Exception Type | Fault Code | Fault String
- Nút "+ Add Fault Mapping"

**Tab Security:**
- `authentication` (Dropdown)
- WS-Security section (hiện khi chọn WS_SECURITY): `usernameToken`, `timestampRequired`, `signatureRequired`
- `mtomEnabled` (Checkbox)

**Tab WSDL:**
- Auto-generated WSDL preview (CodeEditor XML, read-only)
- Nút "Download WSDL", "Copy URL"

**Validation Rules:**
- `servicePackage` + `serviceVersion` phải unique
- `executionActivity` phải tồn tại và thuộc `primaryPageClass`
- Mỗi operation phải có activity mapping

---

### Yêu Cầu G40: Rule-Service-File — File Service Listener

**Rule Type:** `Rule-Service-File`
**Nhóm:** Integration — File Processing
**Mục đích:** Lắng nghe thư mục (directory polling) để tự động xử lý file đến. Dùng cho batch processing, file-based integration.

> **Tham khảo Pega — Service File Instance List:**

![Dev Studio — Danh sách Service File instances](../../../screenshots/240-service-file-instance-list.png)

*Hình: Service File — Instance List*

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `listenerName` | String | Có | Tên listener (unique) |
| `sourceDirectory` | String | Có | Thư mục lắng nghe |
| `filePattern` | String | Không | Pattern file (VD: `*.csv`, `order_*.xml`) |
| `processingActivity` | String | Có | Activity xử lý mỗi file |
| `parseRule` | String | Không | Rule-Parse để parse file content |
| `pollingInterval` | Integer | Không | Khoảng thời gian polling (giây), mặc định 60 |
| `archiveDirectory` | String | Không | Thư mục archive sau xử lý |
| `errorDirectory` | String | Không | Thư mục cho file lỗi |
| `maxFilesPerPoll` | Integer | Không | Số file tối đa mỗi lần poll |
| `encoding` | String | Không | File encoding (UTF-8, ISO-8859-1) |
| `deleteAfterProcessing` | Boolean | Không | Xóa file sau khi xử lý thành công |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Listener name, directories
- Tab 2: **File Config** — Pattern, encoding, parse rule
- Tab 3: **Processing** — Activity, polling, batch size
- Tab 4: **Error Handling** — Error directory, retry

**Layout Chi Tiết:**

**Tab Definition:**
- `listenerName` (Text input), `sourceDirectory` (Text + Browse button)
- `archiveDirectory` (Text + Browse), `errorDirectory` (Text + Browse)

**Tab File Config:**
- `filePattern` (Text input với wildcard hints)
- `encoding` (Dropdown: UTF-8, ISO-8859-1, Windows-1252)
- `parseRule` (RuleReference picker — Rule-Parse-*)

**Tab Processing:**
- `processingActivity` (RuleReference picker)
- `pollingInterval` (Number input + đơn vị "giây")
- `maxFilesPerPoll` (Number input)
- `deleteAfterProcessing` (Checkbox)

**Tab Error Handling:**
- Error directory config
- Retry policy: max retries, delay between retries

**Validation Rules:**
- `listenerName` phải unique trong tenant
- `sourceDirectory` phải tồn tại và có quyền đọc
- `processingActivity` phải tồn tại

---

### Yêu Cầu G41: Rule-Service-JMS — JMS Service Listener

**Rule Type:** `Rule-Service-JMS`
**Nhóm:** Integration — Messaging
**Mục đích:** Lắng nghe JMS queue/topic để nhận message từ hệ thống bên ngoài. Tự động trigger Activity khi có message mới.

> **Tham khảo Pega — Service JMS Instance List:**

![Dev Studio — Danh sách Service JMS instances](../../../screenshots/241-service-jms-instance-list.png)

*Hình: Service JMS — Instance List*

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `listenerName` | String | Có | Tên listener |
| `destination` | String | Có | Queue/Topic name |
| `destinationType` | ENUM(`QUEUE`, `TOPIC`) | Có | Loại destination |
| `connectionFactory` | String | Có | JNDI connection factory |
| `processingActivity` | String | Có | Activity xử lý message |
| `messageSelector` | String | Không | JMS message selector expression |
| `ackMode` | ENUM(`AUTO_ACKNOWLEDGE`, `CLIENT_ACKNOWLEDGE`, `DUPS_OK_ACKNOWLEDGE`) | Không | Acknowledgment mode |
| `concurrentConsumers` | Integer | Không | Số consumer đồng thời, mặc định 1 |
| `maxConcurrentConsumers` | Integer | Không | Số consumer tối đa |
| `parseRule` | String | Không | Rule-Parse để parse message body |
| `errorQueue` | String | Không | Dead letter queue |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Listener, destination, connection
- Tab 2: **Message** — Selector, parse rule
- Tab 3: **Processing** — Activity, concurrency
- Tab 4: **Error Handling** — DLQ, retry

**Layout Chi Tiết:**

**Tab Definition:**
- `listenerName` (Text), `destination` (Text), `destinationType` (Radio: QUEUE/TOPIC)
- `connectionFactory` (Dropdown — JNDI resources đã cấu hình)

**Tab Message:**
- `messageSelector` (Text input — JMS selector syntax)
- `parseRule` (RuleReference picker)
- `ackMode` (Dropdown)

**Tab Processing:**
- `processingActivity` (RuleReference picker)
- `concurrentConsumers` (Number), `maxConcurrentConsumers` (Number)

**Tab Error Handling:**
- `errorQueue` (Text input)
- Retry: max retries, backoff strategy

**Validation Rules:**
- `listenerName` phải unique
- `destination` không được rỗng
- `maxConcurrentConsumers` >= `concurrentConsumers`

---

### Yêu Cầu G42: Rule-Service-MQ — IBM MQ Service Listener

**Rule Type:** `Rule-Service-MQ`
**Nhóm:** Integration — IBM MQ
**Mục đích:** Lắng nghe IBM MQ queue để nhận message. Dùng cho tích hợp với core banking, legacy systems.

> **Tham khảo Pega — Service MQ Instance List:**

![Dev Studio — Danh sách Service MQ instances](../../../screenshots/242-service-mq-instance-list.png)

*Hình: Service MQ — Instance List*

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `queueManager` | String | Có | Queue Manager name |
| `queueName` | String | Có | Queue name để lắng nghe |
| `channel` | String | Không | MQ channel |
| `host` | String | Không | MQ host |
| `port` | Integer | Không | MQ port |
| `processingActivity` | String | Có | Activity xử lý message |
| `parseRule` | String | Không | Rule-Parse cho message body |
| `correlationIdProperty` | String | Không | Property lưu correlation ID |
| `replyToQueue` | String | Không | Queue gửi response |
| `sslCipherSpec` | String | Không | SSL cipher specification |
| `backoutThreshold` | Integer | Không | Số lần retry trước khi chuyển DLQ |
| `backoutQueue` | String | Không | Dead letter queue |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Queue manager, queue, connection
- Tab 2: **Message** — Parse rule, correlation
- Tab 3: **Reply** — Reply-to queue config
- Tab 4: **SSL** — SSL/TLS configuration
- Tab 5: **Error Handling** — Backout, DLQ

**Layout Chi Tiết:**

**Tab Definition:**
- `queueManager` (Text), `queueName` (Text)
- `host` (Text), `port` (Number), `channel` (Text)

**Tab Message:**
- `processingActivity` (RuleReference picker)
- `parseRule` (RuleReference picker)
- `correlationIdProperty` (PropertyPicker)

**Tab Reply:**
- `replyToQueue` (Text input)
- Response data transform (RuleReference)

**Tab SSL:**
- `sslCipherSpec` (Dropdown — danh sách cipher specs)
- Keystore/Truststore config

**Tab Error Handling:**
- `backoutThreshold` (Number), `backoutQueue` (Text)

**Validation Rules:**
- `queueManager` + `queueName` phải unique
- `processingActivity` phải tồn tại

---

### Yêu Cầu G43: Rule-Service-Email — Email Service Listener

**Rule Type:** `Rule-Service-Email`
**Nhóm:** Integration — Email
**Mục đích:** Lắng nghe email inbox (IMAP/POP3) để tự động tạo Case hoặc trigger workflow khi nhận email mới.

> **Tham khảo Pega — Service Email Instance List & Designer:**

![Dev Studio — Danh sách Service Email instances](../../../screenshots/99-service-email-instance-list.png)

![Dev Studio — Service Email Designer Detail](../../../screenshots/100-service-email-designer-detail.png)

*Hình: Service Email — Instance List & Designer Detail*

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `emailAccount` | String | Có | Email address lắng nghe |
| `protocol` | ENUM(`IMAP`, `POP3`) | Có | Protocol |
| `host` | String | Có | Mail server host |
| `port` | Integer | Có | Mail server port |
| `useSsl` | Boolean | Không | Sử dụng SSL/TLS |
| `processingActivity` | String | Có | Activity xử lý email |
| `pollingInterval` | Integer | Không | Khoảng thời gian polling (giây) |
| `folderName` | String | Không | Folder lắng nghe (mặc định INBOX) |
| `subjectFilter` | String | Không | Filter theo subject (regex) |
| `senderFilter` | String | Không | Filter theo sender |
| `attachmentHandling` | ENUM(`IGNORE`, `SAVE_TO_CASE`, `PARSE`) | Không | Xử lý attachment |
| `markAsRead` | Boolean | Không | Đánh dấu đã đọc sau xử lý |
| `deleteAfterProcessing` | Boolean | Không | Xóa email sau xử lý |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Email account, protocol, server
- Tab 2: **Filters** — Subject, sender filters
- Tab 3: **Processing** — Activity, polling, attachments
- Tab 4: **Test** — Test connection, fetch sample

**Layout Chi Tiết:**

**Tab Definition:**
- `emailAccount` (Text), `protocol` (Radio: IMAP/POP3)
- `host` (Text), `port` (Number), `useSsl` (Checkbox)
- Nút "Test Connection"

**Tab Filters:**
- `folderName` (Text, mặc định "INBOX")
- `subjectFilter` (Text — regex pattern)
- `senderFilter` (Text — email pattern)

**Tab Processing:**
- `processingActivity` (RuleReference picker)
- `pollingInterval` (Number + đơn vị "giây")
- `attachmentHandling` (Dropdown)
- `markAsRead` (Checkbox), `deleteAfterProcessing` (Checkbox)

**Tab Test:**
- Nút "Test Connection" — kiểm tra kết nối
- Nút "Fetch Sample" — lấy 5 email mẫu hiển thị preview

**Validation Rules:**
- `emailAccount` phải là email hợp lệ
- `host` + `port` phải kết nối được
- `processingActivity` phải tồn tại

---

### Yêu Cầu G44: Rule-Service-HTTP — HTTP Service Listener (Webhook)

**Rule Type:** `Rule-Service-HTTP`
**Nhóm:** Integration — HTTP
**Mục đích:** Expose HTTP endpoint (webhook) để nhận request từ bên ngoài. Linh hoạt hơn REST Service, hỗ trợ custom content types.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `servicePackage` | String | Có | Service package name |
| `endpointPath` | String | Có | URL path (VD: `/webhook/payment`) |
| `method` | ENUM(`POST`, `PUT`, `GET`, `DELETE`, `PATCH`) | Có | HTTP method |
| `processingActivity` | String | Có | Activity xử lý request |
| `requestContentType` | String | Không | Expected content type |
| `parseRule` | String | Không | Rule-Parse cho request body |
| `responseContentType` | String | Không | Response content type |
| `responseDataTransform` | String | Không | Data Transform build response |
| `authentication` | ENUM(`NONE`, `BASIC`, `TOKEN`, `HMAC`) | Không | Xác thực |
| `hmacSecret` | String | Không | HMAC secret (cho webhook verification) |
| `hmacHeader` | String | Không | Header chứa HMAC signature |
| `rateLimitPerMinute` | Integer | Không | Rate limit |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Package, endpoint, method
- Tab 2: **Request** — Content type, parse rule
- Tab 3: **Response** — Content type, data transform
- Tab 4: **Security** — Auth, HMAC, rate limit
- Tab 5: **Test** — cURL generator, test request

**Layout Chi Tiết:**

**Tab Definition:**
- `servicePackage` (Text), `endpointPath` (Text — bắt đầu `/`)
- `method` (Dropdown), `processingActivity` (RuleReference)

**Tab Request:**
- `requestContentType` (Dropdown: application/json, application/xml, text/plain, multipart/form-data)
- `parseRule` (RuleReference picker)

**Tab Response:**
- `responseContentType` (Dropdown)
- `responseDataTransform` (RuleReference)
- Status code mapping table

**Tab Security:**
- `authentication` (Dropdown)
- HMAC section (hiện khi chọn HMAC): `hmacSecret` (Password input), `hmacHeader` (Text)
- `rateLimitPerMinute` (Number)

**Tab Test:**
- Auto-generated cURL command
- Request body editor
- Nút "Send Test Request"

**Validation Rules:**
- `endpointPath` phải bắt đầu bằng `/`
- `endpointPath` phải unique trong service package
- `processingActivity` phải tồn tại

---

### Yêu Cầu G45: Rule-Service-Java — Java Service Listener

**Rule Type:** `Rule-Service-Java`
**Nhóm:** Integration — Java
**Mục đích:** Expose Java interface để các module nội bộ hoặc custom code gọi vào BPM engine. Dùng cho programmatic integration.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `className` | String | Có | Fully qualified Java class name |
| `methodName` | String | Có | Method name to expose |
| `parameterTypes` | Array\<String\> | Không | Java parameter types |
| `returnType` | String | Không | Java return type |
| `processingActivity` | String | Có | Activity xử lý |
| `parameterMappings` | Array\<Object\> | Không | Java param → Clipboard mapping |
| `parameterMappings[].javaParam` | String | Có | Java parameter name |
| `parameterMappings[].mapTo` | String | Có | Clipboard property |
| `returnMapping` | String | Không | Clipboard property → return value |
| `transactional` | Boolean | Không | Wrap trong transaction |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Class, method, return type
- Tab 2: **Parameters** — Parameter types & mappings
- Tab 3: **Processing** — Activity, transaction
- Tab 4: **Test** — Invoke test

**Layout Chi Tiết:**

**Tab Definition:**
- `className` (Text input), `methodName` (Text input)
- `returnType` (Dropdown: void, String, int, Object, List)

**Tab Parameters:**
- Bảng editable: Java Param | Type | Map To (PropertyPicker)
- Nút "+ Add Parameter"

**Tab Processing:**
- `processingActivity` (RuleReference picker)
- `transactional` (Checkbox)

**Tab Test:**
- Form nhập parameter values
- Nút "Invoke"
- Result viewer

**Validation Rules:**
- `className` phải là valid Java class name
- `methodName` phải là valid Java method name
- `processingActivity` phải tồn tại

---

### Yêu Cầu G46: Rule-Service-EJB — EJB Service Listener

**Rule Type:** `Rule-Service-EJB`
**Nhóm:** Integration — Enterprise Java
**Mục đích:** Expose EJB interface để application server khác gọi vào BPM platform qua RMI/IIOP.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `jndiName` | String | Có | JNDI name để expose |
| `interfaceType` | ENUM(`REMOTE`, `LOCAL`) | Có | EJB interface type |
| `processingActivity` | String | Có | Activity xử lý |
| `parameterMappings` | Array\<Object\> | Không | EJB param → Clipboard mapping |
| `returnMapping` | String | Không | Return value mapping |
| `transactionAttribute` | ENUM(`REQUIRED`, `REQUIRES_NEW`, `SUPPORTS`, `NOT_SUPPORTED`) | Không | Transaction attribute |
| `securityRole` | String | Không | Required security role |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — JNDI, interface type
- Tab 2: **Parameters** — Mappings
- Tab 3: **Transaction & Security** — TX attribute, role
- Tab 4: **Test** — Invoke test

**Layout Chi Tiết:**

**Tab Definition:**
- `jndiName` (Text), `interfaceType` (Radio: REMOTE/LOCAL)
- `processingActivity` (RuleReference picker)

**Tab Parameters:**
- Bảng editable: EJB Param | Map To (PropertyPicker)
- Nút "+ Add Parameter"

**Tab Transaction & Security:**
- `transactionAttribute` (Dropdown)
- `securityRole` (RuleReference picker — Role)

**Validation Rules:**
- `jndiName` phải unique
- `processingActivity` phải tồn tại


---

### Yêu Cầu G47: Rule-Map-Structured — Structured Data Mapping (Fixed-Length)

**Rule Type:** `Rule-Map-Structured`
**Nhóm:** Integration — Data Mapping
**Mục đích:** Chuyển đổi dữ liệu từ Clipboard sang định dạng fixed-length record (flat file). Dùng cho tích hợp với hệ thống legacy sử dụng file cố định chiều dài.

> **Tham khảo Pega — Map Structured Instance List:**

![Dev Studio — Danh sách Map Structured instances](../../../screenshots/218-map-structured-instance-list.png)

*Hình: Map Structured — Instance List*

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `recordLength` | Integer | Có | Chiều dài mỗi record (bytes) |
| `encoding` | String | Không | Encoding (UTF-8, ASCII, EBCDIC) |
| `paddingChar` | String | Không | Ký tự padding, mặc định space |
| `fields` | Array\<Object\> | Có | Danh sách field mappings |
| `fields[].name` | String | Có | Tên field |
| `fields[].offset` | Integer | Có | Vị trí bắt đầu (0-based) |
| `fields[].length` | Integer | Có | Chiều dài field |
| `fields[].type` | ENUM(`STRING`, `INTEGER`, `DECIMAL`, `DATE`) | Có | Kiểu dữ liệu |
| `fields[].mapFrom` | String | Có | Property reference nguồn |
| `fields[].alignment` | ENUM(`LEFT`, `RIGHT`) | Không | Căn lề |
| `fields[].dateFormat` | String | Không | Format ngày (cho type DATE) |
| `headerRecord` | Object | Không | Cấu hình header record |
| `trailerRecord` | Object | Không | Cấu hình trailer record |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Record length, encoding
- Tab 2: **Field Mapping** — Visual field layout
- Tab 3: **Header/Trailer** — Header & trailer records
- Tab 4: **Preview** — Sample output preview

**Layout Chi Tiết:**

**Tab Definition:**
- `recordLength` (Number input), `encoding` (Dropdown)
- `paddingChar` (Text input — 1 ký tự)

**Tab Field Mapping:**
- Visual ruler hiển thị vị trí byte (0, 10, 20, 30...)
- Bảng editable: Name | Offset | Length | Type | Map From (PropertyPicker) | Alignment
- Nút "+ Add Field"
- Visual preview: hiển thị record layout dạng đồ họa (mỗi field là một block màu)

**Tab Header/Trailer:**
- Header record: bảng field mapping riêng
- Trailer record: bảng field mapping riêng (thường chứa record count, checksum)

**Tab Preview:**
- Sample data input
- Generated fixed-length output preview

**Validation Rules:**
- Tổng chiều dài các fields không được vượt `recordLength`
- Fields không được overlap (offset + length không chồng lấn)
- `offset` + `length` <= `recordLength`

---

### Yêu Cầu G48: Rule-Map-XML — XML Data Mapping

**Rule Type:** `Rule-Map-XML`
**Nhóm:** Integration — Data Mapping
**Mục đích:** Chuyển đổi dữ liệu từ Clipboard sang XML document. Dùng cho SOAP integration, XML-based file export.



#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `rootElementName` | String | Có | Tên root element |
| `namespace` | String | Không | XML namespace URI |
| `namespacePrefix` | String | Không | Namespace prefix |
| `schema` | String | Không | XSD schema reference |
| `mappings` | Array\<Object\> | Có | Property → XML element mappings |
| `mappings[].xpath` | String | Có | XPath đích |
| `mappings[].mapFrom` | String | Có | Property reference nguồn |
| `mappings[].type` | ENUM(`ELEMENT`, `ATTRIBUTE`, `CDATA`) | Không | Loại XML node |
| `includeXmlDeclaration` | Boolean | Không | Thêm XML declaration |
| `prettyPrint` | Boolean | Không | Format XML output |
| `cdataSections` | Array\<String\> | Không | Elements wrap trong CDATA |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Root element, namespace, schema
- Tab 2: **Mapping** — Property → XPath mapping
- Tab 3: **Options** — Declaration, formatting
- Tab 4: **Preview** — Sample XML output

**Layout Chi Tiết:**

**Tab Definition:**
- `rootElementName` (Text), `namespace` (Text), `namespacePrefix` (Text)
- `schema` (File upload hoặc URL — XSD)

**Tab Mapping:**
- Tree view bên trái: XML structure (từ XSD hoặc manual)
- Bảng bên phải: XPath | Map From (PropertyPicker) | Node Type
- Drag-and-drop từ property tree sang XML tree
- Nút "+ Add Mapping"

**Tab Options:**
- `includeXmlDeclaration` (Checkbox), `prettyPrint` (Checkbox)
- `cdataSections` (Multi-select — chọn elements)

**Tab Preview:**
- Sample XML output (CodeEditor XML, read-only)

**Validation Rules:**
- `rootElementName` phải là valid XML element name
- XPath expressions phải hợp lệ
- Nếu có `schema`, mappings phải conform XSD

---

### Yêu Cầu G49: Rule-Map-JSON — JSON Data Mapping

**Rule Type:** `Rule-Map-JSON`
**Nhóm:** Integration — Data Mapping
**Mục đích:** Chuyển đổi dữ liệu từ Clipboard sang JSON document. Dùng cho REST API integration, JSON file export.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `rootClass` | String | Có | Class nguồn trên Clipboard |
| `mappingDirection` | ENUM(`CLIPBOARD_TO_JSON`, `JSON_TO_CLIPBOARD`) | Có | Hướng mapping |
| `mappings` | Array\<Object\> | Có | Property → JSON path mappings |
| `mappings[].jsonPath` | String | Có | JSON path đích (VD: `$.customer.name`) |
| `mappings[].mapFrom` | String | Có | Property reference nguồn |
| `mappings[].dataType` | ENUM(`STRING`, `NUMBER`, `BOOLEAN`, `ARRAY`, `OBJECT`) | Không | JSON data type |
| `nullHandling` | ENUM(`OMIT`, `INCLUDE_NULL`, `EMPTY_STRING`) | Không | Xử lý null values |
| `dateFormat` | String | Không | Format ngày mặc định (ISO 8601) |
| `prettyPrint` | Boolean | Không | Format JSON output |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Root class, direction
- Tab 2: **Mapping** — Property ↔ JSON path
- Tab 3: **Options** — Null handling, date format
- Tab 4: **Preview** — Sample JSON output

**Layout Chi Tiết:**

**Tab Definition:**
- `rootClass` (RuleReference picker — Class)
- `mappingDirection` (Radio: Clipboard→JSON / JSON→Clipboard)

**Tab Mapping:**
- Split view: Clipboard properties (tree) | JSON structure (tree)
- Bảng: JSON Path | Map From | Data Type
- Drag-and-drop mapping
- Nút "+ Add Mapping", "Auto-Map" (tự detect từ class properties)

**Tab Options:**
- `nullHandling` (Dropdown), `dateFormat` (Text — pattern)
- `prettyPrint` (Checkbox)

**Tab Preview:**
- Sample JSON output (CodeEditor JSON)

**Validation Rules:**
- `rootClass` phải tồn tại
- JSON paths phải hợp lệ
- Mapping direction phải consistent

---

### Yêu Cầu G50: Rule-Parse-Structured — Structured Data Parser (Fixed-Length)

**Rule Type:** `Rule-Parse-Structured`
**Nhóm:** Integration — Data Parsing
**Mục đích:** Parse file fixed-length record thành Clipboard properties. Ngược lại với Rule-Map-Structured.

> **Tham khảo Pega — Parse Structured Instance List:**

![Dev Studio — Danh sách Parse Structured instances](../../../screenshots/221-parse-structured-instance-list.png)

*Hình: Parse Structured — Instance List*

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `recordLength` | Integer | Có | Chiều dài mỗi record |
| `encoding` | String | Không | File encoding |
| `fields` | Array\<Object\> | Có | Field definitions |
| `fields[].name` | String | Có | Tên field |
| `fields[].offset` | Integer | Có | Vị trí bắt đầu |
| `fields[].length` | Integer | Có | Chiều dài |
| `fields[].type` | ENUM(`STRING`, `INTEGER`, `DECIMAL`, `DATE`) | Có | Kiểu dữ liệu |
| `fields[].mapTo` | String | Có | Property reference đích |
| `fields[].trimWhitespace` | Boolean | Không | Trim whitespace |
| `fields[].dateFormat` | String | Không | Date format pattern |
| `headerLines` | Integer | Không | Số dòng header bỏ qua |
| `trailerLines` | Integer | Không | Số dòng trailer bỏ qua |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Record length, encoding
- Tab 2: **Field Mapping** — Visual field layout (giống G47 nhưng hướng ngược)
- Tab 3: **Header/Trailer** — Skip lines config
- Tab 4: **Test** — Upload sample file, preview parsed data

**Layout Chi Tiết:**

**Tab Field Mapping:**
- Visual ruler + bảng editable: Name | Offset | Length | Type | Map To (PropertyPicker) | Trim
- Nút "+ Add Field"

**Tab Test:**
- File upload area
- Parsed result table

**Validation Rules:**
- Giống G47: fields không overlap, tổng <= recordLength

---

### Yêu Cầu G51: Rule-Parse-JSON — JSON Parser

**Rule Type:** `Rule-Parse-JSON`
**Nhóm:** Integration — Data Parsing
**Mục đích:** Parse JSON document thành Clipboard properties. Dùng cho REST API response parsing, JSON file import.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `rootClass` | String | Có | Class đích trên Clipboard |
| `mappingDirection` | String | Có | Luôn là `JSON_TO_CLIPBOARD` |
| `mappings` | Array\<Object\> | Có | JSON path → Property mappings |
| `mappings[].jsonPath` | String | Có | JSON path nguồn |
| `mappings[].mapTo` | String | Có | Property reference đích |
| `mappings[].dataType` | ENUM(`STRING`, `NUMBER`, `BOOLEAN`, `ARRAY`, `OBJECT`) | Không | Expected data type |
| `mappings[].defaultValue` | String | Không | Giá trị mặc định nếu path không tồn tại |
| `strictMode` | Boolean | Không | Fail nếu JSON không match schema |
| `arrayHandling` | ENUM(`FIRST_ELEMENT`, `ALL_ELEMENTS`, `PAGE_LIST`) | Không | Xử lý JSON arrays |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Root class
- Tab 2: **Mapping** — JSON path → Property
- Tab 3: **Options** — Strict mode, array handling
- Tab 4: **Test** — Paste JSON, preview parsed result

**Layout Chi Tiết:**

**Tab Mapping:**
- JSON tree view (từ sample hoặc schema) bên trái
- Property tree bên phải
- Bảng: JSON Path | Map To | Data Type | Default
- Nút "Auto-Map from Sample"

**Tab Test:**
- JSON input (CodeEditor)
- Nút "Parse"
- Result: bảng Property | Value

**Validation Rules:**
- `rootClass` phải tồn tại
- JSON paths phải hợp lệ

---

### Yêu Cầu G52: Rule-Parse-Excel — Excel Parser

**Rule Type:** `Rule-Parse-Excel`
**Nhóm:** Integration — Data Parsing
**Mục đích:** Parse file Excel (.xlsx, .xls) thành Clipboard properties. Dùng cho bulk import, report data ingestion.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `templateFile` | String | Không | Template Excel file reference |
| `sheetName` | String | Không | Tên sheet (mặc định sheet đầu tiên) |
| `sheetIndex` | Integer | Không | Index sheet (0-based) |
| `headerRow` | Integer | Không | Dòng header (mặc định 1) |
| `mappingRow` | Integer | Có | Dòng bắt đầu data |
| `columns` | Array\<Object\> | Có | Column mappings |
| `columns[].columnIndex` | Integer | Có | Index cột (0-based) hoặc letter (A, B, C) |
| `columns[].columnLetter` | String | Không | Letter cột (A, B, C...) |
| `columns[].mapTo` | String | Có | Property reference đích |
| `columns[].dataType` | ENUM(`STRING`, `NUMBER`, `DATE`, `BOOLEAN`) | Không | Kiểu dữ liệu |
| `columns[].dateFormat` | String | Không | Date format |
| `maxRows` | Integer | Không | Số dòng tối đa |
| `stopOnEmptyRow` | Boolean | Không | Dừng khi gặp dòng trống |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Template, sheet config
- Tab 2: **Column Mapping** — Column → Property mapping
- Tab 3: **Options** — Max rows, empty row handling
- Tab 4: **Test** — Upload Excel, preview parsed data

**Layout Chi Tiết:**

**Tab Definition:**
- `templateFile` (File upload), `sheetName` (Text) hoặc `sheetIndex` (Number)
- `headerRow` (Number), `mappingRow` (Number)

**Tab Column Mapping:**
- Excel preview (nếu có template): hiển thị header row
- Bảng editable: Column (Letter/Index) | Header Label | Map To (PropertyPicker) | Data Type
- Nút "+ Add Column", "Auto-Detect from Template"

**Tab Options:**
- `maxRows` (Number), `stopOnEmptyRow` (Checkbox)

**Tab Test:**
- File upload area (.xlsx, .xls)
- Parsed result table (hiển thị 10 dòng đầu)

**Validation Rules:**
- `mappingRow` phải > `headerRow`
- Column indexes không được trùng
- `mapTo` properties phải tồn tại trong target class

---

### Yêu Cầu G53: Rule-Parse-XML — XML Parser

**Rule Type:** `Rule-Parse-XML`
**Nhóm:** Integration — Data Parsing
**Mục đích:** Parse XML document thành Clipboard properties. Dùng cho SOAP response parsing, XML file import.

> **Tham khảo Pega — Parse XML Instance List:**

![Dev Studio — Danh sách Parse XML instances](../../../screenshots/222-parse-xml-instance-list.png)

*Hình: Parse XML — Instance List*

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `rootElementName` | String | Có | Root element name |
| `namespace` | String | Không | XML namespace |
| `mappings` | Array\<Object\> | Có | XPath → Property mappings |
| `mappings[].xpath` | String | Có | XPath expression |
| `mappings[].mapTo` | String | Có | Property reference đích |
| `mappings[].dataType` | ENUM(`STRING`, `INTEGER`, `DECIMAL`, `DATE`, `BOOLEAN`) | Không | Kiểu dữ liệu |
| `mappings[].defaultValue` | String | Không | Giá trị mặc định |
| `namespaceBindings` | Array\<Object\> | Không | Namespace prefix bindings |
| `namespaceBindings[].prefix` | String | Có | Prefix |
| `namespaceBindings[].uri` | String | Có | Namespace URI |
| `validationSchema` | String | Không | XSD schema cho validation |
| `stripNamespaces` | Boolean | Không | Bỏ namespace khi parse |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Root element, namespace
- Tab 2: **Mapping** — XPath → Property
- Tab 3: **Namespaces** — Namespace bindings
- Tab 4: **Test** — Paste XML, preview parsed result

**Layout Chi Tiết:**

**Tab Definition:**
- `rootElementName` (Text), `namespace` (Text)
- `validationSchema` (File upload — XSD)
- `stripNamespaces` (Checkbox)

**Tab Mapping:**
- XML tree view bên trái (từ sample hoặc XSD)
- Bảng: XPath | Map To (PropertyPicker) | Data Type | Default
- Drag-and-drop từ XML tree sang property
- Nút "+ Add Mapping"

**Tab Namespaces:**
- Bảng editable: Prefix | URI
- Nút "+ Add Namespace"

**Tab Test:**
- XML input (CodeEditor)
- Nút "Parse"
- Result table: Property | Value

**Validation Rules:**
- XPath expressions phải hợp lệ
- Nếu có `validationSchema`, XML phải conform

---

### Yêu Cầu G54: Rule-Parse-Delimited — Delimited File Parser (CSV)

**Rule Type:** `Rule-Parse-Delimited`
**Nhóm:** Integration — Data Parsing
**Mục đích:** Parse file CSV/TSV hoặc bất kỳ delimited file nào thành Clipboard properties. Dùng cho bulk data import.


![Dev Studio — Danh sách Parse Delimited instances](../../../screenshots/219-parse-delimited-instance-list.png)

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `description` | String | Không | Mô tả |
| `delimiter` | String | Có | Ký tự phân cách (`,`, `\t`, `|`, `;`) |
| `escapeCharacter` | String | Không | Ký tự escape (thường `"`) |
| `encoding` | String | Không | File encoding |
| `hasHeader` | Boolean | Không | File có header row |
| `fields` | Array\<Object\> | Có | Field mappings |
| `fields[].index` | Integer | Có | Index cột (1-based) |
| `fields[].headerName` | String | Không | Tên header (nếu hasHeader=true) |
| `fields[].mapTo` | String | Có | Property reference đích |
| `fields[].dataType` | ENUM(`STRING`, `INTEGER`, `DECIMAL`, `DATE`, `BOOLEAN`) | Không | Kiểu dữ liệu |
| `fields[].dateFormat` | String | Không | Date format pattern |
| `fields[].trimWhitespace` | Boolean | Không | Trim whitespace |
| `skipLines` | Integer | Không | Số dòng bỏ qua đầu file |
| `maxRecords` | Integer | Không | Số record tối đa |
| `stopOnError` | Boolean | Không | Dừng khi gặp lỗi parse |

#### Mô Tả Màn Hình Designer

**Tabs:**
- Tab 1: **Definition** — Delimiter, encoding, header
- Tab 2: **Field Mapping** — Column → Property
- Tab 3: **Options** — Skip lines, max records, error handling
- Tab 4: **Test** — Upload CSV, preview parsed data

**Layout Chi Tiết:**

**Tab Definition:**
- `delimiter` (Dropdown: Comma, Tab, Pipe, Semicolon, Custom)
- `escapeCharacter` (Text — 1 ký tự)
- `encoding` (Dropdown), `hasHeader` (Checkbox)

**Tab Field Mapping:**
- Nếu có sample file: hiển thị preview 5 dòng đầu
- Bảng editable: Index | Header Name | Map To (PropertyPicker) | Data Type | Date Format | Trim
- Nút "+ Add Field", "Auto-Detect from Sample"

**Tab Options:**
- `skipLines` (Number), `maxRecords` (Number)
- `stopOnError` (Checkbox)

**Tab Test:**
- File upload area (.csv, .tsv, .txt)
- Hoặc paste text area
- Parsed result table

**Validation Rules:**
- `delimiter` phải là 1 ký tự
- Field indexes phải unique và > 0
- `mapTo` properties phải tồn tại


---

### Yêu Cầu G55: Rule-Access-Role-Obj — Role-Based Access Control (RBAC)

**Rule Type:** `Rule-Access-Role-Obj`
