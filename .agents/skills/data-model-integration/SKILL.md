---
name: data-model-integration
description: Expert skill for building Data Classes, Data Pages, Properties, Connector Framework, and Data Virtualization mirroring Pega Infinity 25.
version: "1.0"
tags: [data, integration, connector, data-page, pega-clone]
---

# Data Model & Integration Skill

This skill enables the AI agent to build the **Data Model Layer** and **Integration Framework** replicating **Pega Infinity '25** data architecture including Data Classes, Data Pages (DAP), Properties, Connectors, and the Clipboard.

## 1. Data Class System (Pega Mapping)

| Pega Concept | Our Implementation | Description |
|---|---|---|
| Class Group | `ClassGroup` | Container for related classes |
| Abstract Class | `AbstractClass` | Template class (no instances) |
| Concrete Class | `ConcreteClass` | Instantiable class with keys |
| Data Class | `DataClass` | Reusable data structure |
| Case Class | `CaseClass` extends DataClass | Work-item-specific class |
| Property | `PropertyDefinition` | Field definition within a class |
| Data Page | `DataPageDefinition` | Cached data access layer |
| Data Transform | See BRE Skill | Data mapping between classes |

## 2. Class Hierarchy (Situational Layer Cake)

```
@baseclass (root of all classes)
├── Work- (all case/work classes)
│   ├── Work-Cover- (top-level cases)
│   │   └── Work-Cover-LoanApp (Loan Application case)
│   └── Work-Object- (supporting work items)
│       └── Work-Object-Review (Review sub-case)
├── Data- (all data classes)
│   ├── Data-Party (people/orgs)
│   │   ├── Data-Party-Person
│   │   └── Data-Party-Org
│   ├── Data-Financial-Account
│   └── Data-Portal (portal definitions)
├── Embed- (embedded/inline pages)
│   ├── Embed-Address
│   └── Embed-PhoneNumber
└── Code- (reference/lookup data)
    ├── Code-Country
    └── Code-Currency
```

## 3. Property Definition Schema

```java
public record PropertyDefinition(
    String id,
    String name,
    String label,
    PropertyType type,
    PropertyMode mode,
    String className,              // Class this property belongs to
    String rulesetName,
    String rulesetVersion,
    // Type-specific attributes
    String pageClass,              // For Page/PageList/PageGroup types
    Integer maxLength,             // For Text type
    Integer precision,             // For Decimal type
    String defaultValue,
    String validationExpression,
    boolean required,
    boolean readOnly,
    // Declare expressions
    String computedExpression,     // Auto-calculated value
    String computeTrigger          // "IMMEDIATE" | "DEFERRED"
) {}

public enum PropertyType {
    TEXT, INTEGER, DECIMAL, BOOLEAN, DATE, DATETIME,
    PAGE, PAGE_LIST, PAGE_GROUP,
    TEXT_LIST, INTEGER_LIST,
    IDENTIFIER, PASSWORD, BINARY
}

public enum PropertyMode {
    VALUE,          // Standard single value
    PAGE,           // Embedded page (object)
    PAGE_LIST,      // List of pages
    PAGE_GROUP,     // Map of pages (keyed)
    JAVA_OBJECT     // Custom Java class reference
}
```

## 4. Data Page (DAP) Schema

```java
public record DataPageDefinition(
    String id,
    String name,
    String className,              // Class of data returned
    DataPageStructure structure,   // LIST | PAGE
    DataPageScope scope,           // THREAD | REQUESTOR | NODE
    String rulesetName,
    String rulesetVersion,
    // Source configuration
    DataSourceConfig source,
    // Refresh strategy
    RefreshStrategy refreshStrategy,
    Long refreshIntervalSeconds,
    // Parameters
    List<DataPageParameter> parameters,
    // Security
    String accessWhenRule
) {}

public enum DataPageStructure { LIST, PAGE }
public enum DataPageScope { THREAD, REQUESTOR, NODE }

public sealed interface DataSourceConfig permits
    ConnectorSource, ActivitySource, ReportSource, LookupSource {
    
    record ConnectorSource(
        String connectorName,
        String methodName,
        Map<String, String> requestMapping,
        Map<String, String> responseMapping
    ) implements DataSourceConfig {}
    
    record ActivitySource(
        String activityName,
        Map<String, String> parameters
    ) implements DataSourceConfig {}
    
    record ReportSource(
        String reportDefinitionName
    ) implements DataSourceConfig {}
    
    record LookupSource(
        String tableName,
        Map<String, String> keyMapping
    ) implements DataSourceConfig {}
}

public record RefreshStrategy(
    String type,                   // "RELOAD_ONCE" | "TIMED" | "ON_DEMAND"
    boolean refreshOnEdit,
    String refreshWhenCondition
) {}

public record DataPageParameter(
    String name,
    String type,
    boolean required,
    String defaultValue,
    String sourceExpression         // How to resolve parameter value
) {}
```

## 5. Clipboard (In-Memory Data Context)

The Clipboard is Pega's in-memory data store for a user's session:

```java
public class Clipboard {
    private final Map<String, ClipboardPage> pages = new ConcurrentHashMap<>();
    
    // Thread-local clipboard per virtual thread
    private static final ScopedValue<Clipboard> CURRENT = ScopedValue.newInstance();
    
    public ClipboardPage getPage(String pageName) { ... }
    public void putPage(String pageName, ClipboardPage page) { ... }
    public void removePage(String pageName) { ... }
    
    // Property path resolution: ".Customer.Address.City"
    public Object resolvePropertyPath(String path) {
        String[] segments = path.split("\\.");
        ClipboardPage current = pages.get(segments[0]);
        for (int i = 1; i < segments.length; i++) {
            current = current.getEmbeddedPage(segments[i]);
        }
        return current;
    }
}

public class ClipboardPage {
    private String className;
    private Map<String, Object> properties;
    private Map<String, ClipboardPage> embeddedPages;
    private Map<String, List<ClipboardPage>> pageLists;
    private Map<String, Map<String, ClipboardPage>> pageGroups;
}
```

## 6. Connector Framework

### 6.1 Connector Types

| Type | Description | Implementation |
|---|---|---|
| REST Connector | HTTP REST API calls | `java.net.http.HttpClient` |
| SOAP Connector | SOAP/WSDL services | JAX-WS client |
| SQL Connector | Database queries | Spring JDBC |
| Kafka Connector | Event streaming | Spring Kafka |
| File Connector | File read/write | NIO FileChannel |
| Email Connector | SMTP/IMAP | JavaMail |
| SAP Connector | SAP integration | JCo connector |

### 6.2 Connector Definition Schema

```java
public record ConnectorDefinition(
    String id,
    String name,
    ConnectorType type,
    String rulesetName,
    String rulesetVersion,
    // Connection settings
    String baseUrl,
    AuthConfig authentication,
    Map<String, String> headers,
    // Methods
    List<ConnectorMethod> methods,
    // Resilience
    ResilienceConfig resilience
) {}

public record ConnectorMethod(
    String name,
    String httpMethod,             // GET, POST, PUT, DELETE
    String path,                   // Relative path
    String requestDataTransform,   // Map request data
    String responseDataTransform,  // Map response data
    String requestSchema,          // JSON Schema
    String responseSchema,         // JSON Schema
    int timeoutMs,
    Map<String, String> queryParams,
    Map<String, String> pathParams
) {}

public sealed interface AuthConfig permits
    NoAuth, BasicAuth, OAuth2Auth, ApiKeyAuth, CertAuth {
    record NoAuth() implements AuthConfig {}
    record BasicAuth(String username, String passwordRef) implements AuthConfig {}
    record OAuth2Auth(String tokenUrl, String clientId, String clientSecretRef, String scope) implements AuthConfig {}
    record ApiKeyAuth(String headerName, String keyRef) implements AuthConfig {}
    record CertAuth(String keystorePath, String keystorePasswordRef) implements AuthConfig {}
}

public record ResilienceConfig(
    boolean circuitBreakerEnabled,
    int failureThreshold,
    int waitDurationSeconds,
    boolean retryEnabled,
    int maxRetries,
    int retryDelayMs,
    int timeoutMs
) {}
```

## 7. REST API Contract

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/v1/data/classes` | Create a data class |
| GET | `/api/v1/data/classes/{name}` | Get class definition |
| GET | `/api/v1/data/classes/{name}/properties` | List class properties |
| POST | `/api/v1/data/classes/{name}/properties` | Add property to class |
| POST | `/api/v1/data/pages` | Create data page definition |
| GET | `/api/v1/data/pages/{name}` | Load data page (with caching) |
| POST | `/api/v1/data/pages/{name}/refresh` | Force refresh data page |
| POST | `/api/v1/connectors` | Create connector definition |
| POST | `/api/v1/connectors/{id}/test` | Test connector connectivity |
| POST | `/api/v1/connectors/{id}/invoke/{method}` | Invoke connector method |
| GET | `/api/v1/clipboard/{sessionId}` | Inspect clipboard state |

## 8. Event Hooks

- `datapage.loaded` → Cache data, emit metrics
- `datapage.refreshed` → Invalidate dependents
- `datapage.error` → Trigger fallback/retry
- `connector.invoked` → Log request/response
- `connector.failed` → Circuit breaker evaluation
- `connector.timeout` → Alert and retry logic
- `property.changed` → Trigger declare expressions
- `class.created` → Generate default properties (pxCreateOperator, etc.)