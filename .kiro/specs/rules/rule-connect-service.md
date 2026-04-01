# Rule-Connect-Service — Service Package & Inbound Services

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

### Yêu Cầu A25: Nhóm 24 — Integration Services mở rộng (8 Rule Types)

**User Story:** Là một Integration Architect, tôi muốn expose API ra bên ngoài qua nhiều protocol, để hệ thống bên ngoài có thể tương tác với BPM Platform.

> **Tham khảo Pega — Integration Services:**
![Service File Instance List — Danh sách các Service File rules](../../../screenshots/240-service-file-instance-list.png)
![Service SOAP Instance List — Danh sách các Service SOAP rules](../../../screenshots/244-service-soap-instance-list.png)

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ 8 loại Service: `Rule-Service-SOAP` (WSDL-based), `Rule-Service-File` (file listener), `Rule-Service-JMS` (JMS listener), `Rule-Service-MQ` (IBM MQ listener), `Rule-Service-Email` (email inbound), `Rule-Service-HTTP` (generic HTTP), `Rule-Service-Java` (Java API), `Rule-Service-EJB` (EJB facade).
2. WHEN một Service nhận request, THE BPM_Platform SHALL thực thi processingActivity được chỉ định trong Service definition.

---

## Design

# Rule-Connect-Service — Service Package (Inbound API)

> Extracted from design.md §26. Module: `pega-integration`

## Rule Types
- `Rule-Service-REST` — Inbound REST endpoints
- `Rule-Service-SOAP` — Inbound SOAP endpoints
- `Rule-Service-JMS` / `Rule-Service-MQ` / `Rule-Service-Email` / `Rule-Service-File`

## JSONB Content Schema

```java
public record BaseServiceContent(
    String serviceType, String description, String basePath,
    AuthConfig authentication, List<ServiceOperation> operations
) {}

public record ServiceOperation(String name, String method, String path,
    String requestSchema, String responseSchema) {}
```

## Service Package (from conventions)

```java
public record ServicePackageDefinition(
    UUID id, String packageName, String basePath, String description,
    String authProfileId, List<String> allowedOrigins,
    boolean requireAuth, int version, String status
) {}

public record ServiceDefinition(
    UUID id, String serviceName, String servicePackageId,
    ServiceType serviceType, String path, HttpMethod httpMethod,
    RequestMapping requestMapping, ResponseMapping responseMapping,
    String activityName, String inputDataTypeName, String outputDataTypeName,
    String accessPrivilege, int version, String status
) {}
```

## Behavior
- Service Package auto-registers endpoints in Spring Boot when status = ACTIVE
- Each endpoint can trigger: create case, update case, call activity, return data
- Auth reuses `AuthProfile` (validate incoming token/credentials)

## Designer Screen
- Service package list with CRUD
- Endpoint editor: path, method, request/response schema
- Auth config
- Test panel: send inbound request, view response


---

## Cross-Rule Interactions

### Outbound
| Target | Mechanism |
|--------|-----------|
| **Activity** | Request handler — Activity processes inbound request |
| **DataTransform** | Request/response mapping |
| **Auth Profile** | Inbound authentication validation |

### Inbound
| Caller | When |
|--------|------|
| **External systems** | Inbound API calls to exposed endpoints |

### Service Types
- REST: HTTP endpoints auto-registered in Spring Boot
- SOAP: WSDL-based service exposure
- JMS/MQ: Message queue listeners

### Error Handling
- Auth failure → 401/403 response
- Activity handler fails → 500 with error details
- Request validation fails → 400 with field errors

### E2E Coverage
- `features/integration/connector-execution.feature`

### E2E Test Coverage
- Per-spec tests: `features/cross-rule-per-spec/rule-connect-service-cross-rule.feature`
