# Integration Connector Conventions

Các quy tắc bắt buộc áp dụng khi làm việc với module `pega-integration`, dựa trên mô hình Integration Engine của Pega Infinity '25. Kiro phải tuân thủ tuyệt đối khi sinh code.

## 1. Core Concepts

Pega Integration Engine quản lý kết nối với hệ thống bên ngoài qua các **Connector** rules. Mỗi connector định nghĩa cách gọi API, mapping dữ liệu, xử lý lỗi và retry.

## 2. Connector Definition Schema

```java
record ConnectorDefinition(
    UUID id,
    String connectorName,
    ConnectorType connectorType,
    String endpointUrl,             // base URL hoặc full URL
    HttpMethod httpMethod,          // GET, POST, PUT, PATCH, DELETE
    String authProfileId,           // FK → AuthProfile (nullable)
    Map<String, String> headers,    // static headers
    RequestMapping requestMapping,
    ResponseMapping responseMapping,
    RetryConfig retryConfig,
    int timeoutMs,                  // request timeout
    int version,
    String status                   // DRAFT, ACTIVE, DEPRECATED
) {}

enum ConnectorType { REST, SOAP, DATABASE, FILE, EMAIL, KAFKA }
enum HttpMethod { GET, POST, PUT, PATCH, DELETE }
```

## 3. Authentication Profiles

```java
sealed interface AuthProfile permits
    BasicAuth, OAuth2ClientCredentials, OAuth2AuthCode, ApiKeyAuth, CustomAuth {

    record BasicAuth(UUID id, String profileName, String username, String passwordRef) implements AuthProfile {}

    record OAuth2ClientCredentials(
        UUID id, String profileName,
        String tokenUrl, String clientId, String clientSecretRef,
        String scope
    ) implements AuthProfile {}

    record OAuth2AuthCode(
        UUID id, String profileName,
        String authUrl, String tokenUrl,
        String clientId, String clientSecretRef,
        String scope, String redirectUri
    ) implements AuthProfile {}

    record ApiKeyAuth(
        UUID id, String profileName,
        String headerName, String apiKeyRef
    ) implements AuthProfile {}

    record CustomAuth(
        UUID id, String profileName,
        String activityName     // custom activity để set auth headers
    ) implements AuthProfile {}
}
```

Lưu ý: `passwordRef`, `clientSecretRef`, `apiKeyRef` là **reference đến secret store** (VD: Vault, AWS Secrets Manager), KHÔNG lưu plaintext.

## 4. Request & Response Mapping

```java
record RequestMapping(
    String contentType,             // "application/json", "application/xml"
    List<ParameterMapping> pathParams,
    List<ParameterMapping> queryParams,
    List<ParameterMapping> bodyMappings,
    String bodyTemplate             // nullable — raw template (Mustache/FreeMarker)
) {}

record ResponseMapping(
    String expectedContentType,
    List<ParameterMapping> mappings,
    String errorPropertyPath,       // path trong response chứa error message
    Map<Integer, String> statusCodeHandlers  // HTTP status → handler activity
) {}

record ParameterMapping(
    String sourcePath,      // property path từ case/flow data
    String targetPath,      // path trong request/response
    MappingDirection direction  // REQUEST, RESPONSE
) {}

enum MappingDirection { REQUEST, RESPONSE }
```

## 5. Retry & Circuit Breaker

```java
record RetryConfig(
    int maxRetries,             // VD: 3
    int initialDelayMs,         // VD: 1000
    int maxDelayMs,             // VD: 30000
    double backoffMultiplier,   // VD: 2.0
    List<Integer> retryOnStatus // VD: [500, 502, 503, 429]
) {}

record CircuitBreakerConfig(
    int failureThreshold,       // VD: 5 failures → OPEN
    int successThreshold,       // VD: 3 successes → CLOSE
    int halfOpenTimeoutMs       // VD: 60000 (1 phút)
) {}
```

## 6. Connector Instance (Runtime)

```java
record ConnectorExecution(
    UUID id,
    UUID connectorDefinitionId,
    String caseInstanceId,          // nullable
    String flowInstanceId,          // nullable
    Instant startedAt,
    Instant completedAt,
    ExecutionStatus status,         // PENDING, SUCCESS, FAILED, RETRYING
    int attemptCount,
    String requestSnapshot,         // JSONB — request đã gửi
    String responseSnapshot,        // JSONB — response nhận được
    String errorMessage             // nullable
) {}

enum ExecutionStatus { PENDING, SUCCESS, FAILED, RETRYING }
```

## 7. Data Persistence

| Entity | Storage | Mô tả |
|--------|---------|-------|
| `ConnectorDefinition` | Table + JSONB | Metadata + `requestMapping`, `responseMapping`, `retryConfig` as JSONB |
| `AuthProfile` | Table + JSONB | Metadata + config as JSONB. Secrets = references only |
| `ConnectorExecution` | Table + JSONB | Audit log + `requestSnapshot`, `responseSnapshot` as JSONB |
| `CircuitBreakerConfig` | Table | Per-connector config |

## 8. Events phát ra

| Event | Khi nào |
|-------|---------|
| `integration.started` | Connector bắt đầu gọi |
| `integration.success` | Gọi thành công |
| `integration.failed` | Gọi thất bại (sau hết retry) |
| `integration.retry` | Đang retry |
| `integration.circuit.opened` | Circuit breaker mở (quá nhiều lỗi) |
| `integration.circuit.closed` | Circuit breaker đóng (phục hồi) |

## 9. Integration Designer UI

- **Connector List:** Danh sách connectors, filter theo type/status.
- **Connector Editor:** Form cấu hình endpoint, method, auth, headers.
- **Mapping Editor:** Drag-drop mapping giữa case properties và request/response fields.
- **Test Panel:** Gửi test request, xem response, validate mapping.
- **Execution Log:** Xem lịch sử gọi connector (request/response snapshots).
- **Auth Profile Manager:** CRUD auth profiles, test connection.
- **Service Package Manager:** CRUD service packages, manage inbound endpoints.
- **Listener Manager:** CRUD listeners, monitor status.

## 10. Service Package (Inbound API Exposure)

Pega có dual integration model: **Connectors** (outbound — gọi hệ thống ngoài) + **Services** (inbound — expose API cho hệ thống ngoài gọi vào). Service Package nhóm các Service endpoints lại.

### 10.1. Service Package Definition

```java
record ServicePackageDefinition(
    UUID id,
    String packageName,             // VD: "LoanAPI", "CustomerService"
    String basePath,                // VD: "/api/ext/loan"
    String description,
    String authProfileId,           // FK → AuthProfile — auth chung cho cả package (nullable)
    List<String> allowedOrigins,    // CORS origins (nullable)
    boolean requireAuth,            // true = tất cả endpoints yêu cầu auth
    int version,
    String status                   // DRAFT, ACTIVE, DEPRECATED
) {}
```

### 10.2. Service Definition (Inbound Endpoint)

```java
record ServiceDefinition(
    UUID id,
    String serviceName,
    String servicePackageId,        // FK → ServicePackageDefinition
    ServiceType serviceType,        // REST, SOAP, JMS, KAFKA
    String path,                    // VD: "/cases/{caseId}" (relative to package basePath)
    HttpMethod httpMethod,          // GET, POST, PUT, DELETE (cho REST)
    RequestMapping requestMapping,  // reuse từ Connector
    ResponseMapping responseMapping,
    String activityName,            // activity/service method xử lý request
    String inputDataTypeName,       // FK → DataTypeDefinition (request body schema)
    String outputDataTypeName,      // FK → DataTypeDefinition (response body schema)
    String accessPrivilege,         // privilege cần có để gọi endpoint (nullable)
    int version,
    String status                   // DRAFT, ACTIVE, DEPRECATED
) {}

enum ServiceType { REST, SOAP, JMS, KAFKA }
```

### 10.3. Quy tắc
- Service Package tự động đăng ký endpoints vào Spring Boot khi status = ACTIVE.
- Mỗi Service endpoint có thể trigger: tạo case, update case, gọi activity, hoặc trả dữ liệu.
- Auth cho inbound services reuse `AuthProfile` (validate incoming token/credentials).
- Request/Response mapping reuse cùng `ParameterMapping` model với Connectors.

## 11. Listener Definition (Inbound Event Listeners)

Listeners lắng nghe events từ hệ thống ngoài (file, email, message queue) và trigger actions trong platform.

```java
record ListenerDefinition(
    UUID id,
    String listenerName,
    ListenerType listenerType,
    ListenerConfig config,
    String activityName,            // activity xử lý khi nhận event
    String caseTypeId,              // nullable — tự động tạo case khi nhận event
    String dataTransformId,         // nullable — transform input data trước khi xử lý
    boolean active,
    int version,
    String status                   // DRAFT, ACTIVE, DEPRECATED
) {}

enum ListenerType { FILE, EMAIL, JMS, KAFKA, MQ }

sealed interface ListenerConfig permits
    FileListenerConfig, EmailListenerConfig, JmsListenerConfig, KafkaListenerConfig, MqListenerConfig {

    record FileListenerConfig(
        String directoryPath,
        String filePattern,         // glob pattern VD: "*.csv"
        int pollIntervalSeconds
    ) implements ListenerConfig {}

    record EmailListenerConfig(
        String imapHost,
        int imapPort,
        String emailAccountId,      // FK → EmailAccountDefinition
        String folderName,          // VD: "INBOX"
        int pollIntervalSeconds
    ) implements ListenerConfig {}

    record JmsListenerConfig(
        String connectionFactory,
        String destinationName,
        String destinationType      // QUEUE, TOPIC
    ) implements ListenerConfig {}

    record KafkaListenerConfig(
        String bootstrapServers,
        String topicName,
        String groupId,
        String offsetReset          // EARLIEST, LATEST
    ) implements ListenerConfig {}

    record MqListenerConfig(
        String queueManager,
        String queueName,
        String channel
    ) implements ListenerConfig {}
}
```

### 11.1. Events

| Event | Khi nào |
|-------|---------|
| `listener.event.received` | Listener nhận event từ bên ngoài |
| `listener.processing.completed` | Xử lý event hoàn thành |
| `listener.processing.failed` | Xử lý event thất bại |
| `service.invoked` | Inbound service endpoint được gọi |
| `service.completed` | Inbound service xử lý xong |

### 11.2. Data Persistence bổ sung

| Entity | Storage | Mô tả |
|--------|---------|-------|
| `ServicePackageDefinition` | Table + JSONB | Metadata + `allowedOrigins` as JSONB |
| `ServiceDefinition` | Table + JSONB | Metadata + `requestMapping`, `responseMapping` as JSONB |
| `ListenerDefinition` | Table + JSONB | Metadata + `config` as JSONB |
