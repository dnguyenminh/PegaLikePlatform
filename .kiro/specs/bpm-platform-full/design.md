# Tài Liệu Thiết Kế: BPM Platform Full (AntiGravity)

## Tổng Quan

BPM Platform Full (AntiGravity) là nền tảng quản lý quy trình nghiệp vụ (BPM) cấp doanh nghiệp, được thiết kế tương đương Pega Infinity 25. Nền tảng cung cấp đầy đủ công cụ thiết kế, thực thi, giám sát và tối ưu hóa quy trình nghiệp vụ, tích hợp AI/Agentic, bảo mật đa lớp và kiến trúc đa thuê bao (multi-tenancy).

### Mục Tiêu Thiết Kế

- **Case-centric**: Mọi business process xoay quanh Case như đơn vị công việc trung tâm
- **Low-code/No-code**: Business Analyst có thể định nghĩa quy trình, quy tắc và giao diện mà không cần viết code
- **Situational Layer Cake**: Tái sử dụng quy tắc theo phân cấp Global → App → Division → Case
- **Agentic AI**: Tích hợp AI Agent vào quy trình với khả năng kiểm toán minh bạch
- **Multi-tenancy**: Cô lập dữ liệu hoàn toàn giữa các tổ chức trên cùng hạ tầng
- **High-throughput**: Xử lý đồng thời 50.000+ FlowInstance với Virtual Threads Java 21

### Phạm Vi Hệ Thống

```
┌─────────────────────────────────────────────────────────────────────────┐
│                    BPM Platform Full (AntiGravity)                      │
│                                                                         │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌────────────┐ │
│  │  Dev Studio  │  │ Worker Portal│  │Manager Portal│  │Admin Portal│ │
│  │  (React 19)  │  │  (React 19)  │  │  (React 19)  │  │ (React 19) │ │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘  └─────┬──────┘ │
│         └─────────────────┴─────────────────┴────────────────┘        │
│                                    │ REST API / WebSocket               │
│  ┌─────────────────────────────────▼───────────────────────────────┐   │
│  │                    Spring Boot 3.5 (Java 21)                     │   │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐           │   │
│  │  │pega-case │ │pega-wflow│ │pega-decis│ │pega-secur│           │   │
│  │  └──────────┘ └──────────┘ └──────────┘ └──────────┘           │   │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐           │   │
│  │  │pega-data │ │pega-sla  │ │pega-integ│ │pega-repor│           │   │
│  │  └──────────┘ └──────────┘ └──────────┘ └──────────┘           │   │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────────────────┐            │   │
│  │  │pega-ui   │ │pega-core │ │      pega-app        │            │   │
│  │  └──────────┘ └──────────┘ └──────────────────────┘            │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                    │                                    │
│                          ┌─────────▼──────────┐                        │
│                          │    PostgreSQL       │                        │
│                          │  (schema-per-tenant)│                        │
│                          └────────────────────┘                        │
└─────────────────────────────────────────────────────────────────────────┘
```


## Kiến Trúc

### Kiến Trúc Tổng Thể

Nền tảng áp dụng kiến trúc **Modular Monolith** với Gradle multi-module, cho phép tách biệt rõ ràng giữa các domain trong khi vẫn triển khai như một ứng dụng Spring Boot duy nhất. Điều này đơn giản hóa vận hành so với microservices trong khi vẫn duy trì ranh giới module rõ ràng.

### Sơ Đồ Phụ Thuộc Module

```mermaid
graph TD
    APP[pega-app<br/>Spring Boot Entry Point] --> CORE
    APP --> CASE
    APP --> WORKFLOW
    APP --> DECISION
    APP --> SECURITY
    APP --> DATA
    APP --> SLA
    APP --> INTEGRATION
    APP --> REPORTING
    APP --> UI

    CASE[pega-case<br/>Case Management] --> CORE
    WORKFLOW[pega-workflow<br/>Workflow Engine] --> CORE
    WORKFLOW --> DECISION
    DECISION[pega-decision<br/>Business Rules] --> CORE
    SECURITY[pega-security<br/>RBAC/ABAC] --> CORE
    DATA[pega-data<br/>Data Model] --> CORE
    SLA[pega-sla<br/>SLA Engine] --> CORE
    SLA --> CASE
    INTEGRATION[pega-integration<br/>Connectors] --> CORE
    REPORTING[pega-reporting<br/>Reports/BI] --> CORE
    UI[pega-ui<br/>UI Engine] --> CORE

    CORE[pega-core<br/>BaseRule, EventBus<br/>RuleResolution, Clipboard]
```

### Nguyên Tắc Kiến Trúc Chính

**1. Situational Layer Cake (Rule Resolution)**

Mọi quy tắc nghiệp vụ được tổ chức theo phân cấp 4 lớp:

```
Global (Framework)
  └── Application
        └── Division
              └── Case (Most Specific)
```

Thuật toán phân giải: Current Class → Pattern Inheritance (A-B-C → A-B → A) → Directed Inheritance → @baseclass. Phiên bản cao nhất trong cùng class thắng. Shadowing: class con ghi đè class cha.

**2. Event-Driven Architecture**

Tất cả giao tiếp giữa module thông qua Spring ApplicationEvents với Virtual Thread executor:

```
Module A → ApplicationEventPublisher.publishEvent() → EventBus
EventBus → @EventListener(async=true) → Module B Handler
```

**3. Virtual Threads (Project Loom)**

- Mỗi Case/Flow instance xử lý trên Virtual Thread riêng
- SLA monitoring loop chạy trên Virtual Thread không chặn main thread
- Fork/Join parallel processing dùng StructuredTaskScope

**4. Scoped Values cho Context Propagation**

```java
// Truyền context an toàn qua Virtual Thread
ScopedValue<TenantContext> TENANT = ScopedValue.newInstance();
ScopedValue<OperatorContext> OPERATOR = ScopedValue.newInstance();
ScopedValue<Clipboard> CLIPBOARD = ScopedValue.newInstance();
```

**5. Multi-Tenancy: Schema-per-Tenant**

Mỗi tenant có PostgreSQL schema riêng. Flyway migration tự động tạo schema khi onboard tenant mới. Spring Security filter xác định tenant từ JWT claim `tenantId` và set schema cho connection.


## Các Thành Phần và Giao Diện

### 1. pega-core — Nền Tảng Chung

Module cốt lõi, không phụ thuộc module nào khác. Cung cấp các contract và service dùng chung.

**BaseRule Interface:**
```java
// com.antigravity.pega.core.rule.BaseRule
public interface BaseRule {
    String getName();
    String getClassName();
    String getRuleset();
    String getVersion();
    String getRuleKey(); // {className}:{name} — dùng cho Shadowing
}
```

**RuleResolutionService:**
```java
// com.antigravity.pega.core.rule.RuleResolutionService
public class RuleResolutionService {
    // Thuật toán: Current Class → Pattern Inheritance → Directed Inheritance
    public <T extends BaseRule> Optional<T> resolve(
        String className, String ruleName, Class<T> ruleType,
        Function<String, List<T>> repositoryFn
    );
    // Cache key: {className}:{ruleName}:{ruleType}
    // Caffeine cache với TTL cấu hình, invalidate khi class hierarchy thay đổi
}
```

**EventBus:**
```java
// com.antigravity.pega.core.event.EventBus
public class EventBus {
    private final ApplicationEventPublisher publisher;
    // Publish async trên Virtual Thread executor
    public void publish(Object event);
}
// Tất cả domain events là Java Records
public record CaseCreatedEvent(String caseId, String caseTypeId, String operatorId) {}
public record FlowAdvancedEvent(String flowInstanceId, String fromShape, String toShape) {}
public record SlaGoalReachedEvent(String caseId, String slaDefinitionId) {}
// ... 70+ event types
```

**Clipboard (ScopedValue):**
```java
// com.antigravity.pega.core.clipboard.Clipboard
public class Clipboard {
    public static final ScopedValue<Clipboard> CURRENT = ScopedValue.newInstance();
    // Property path resolution: ".Customer.Address.City"
    public Object resolve(String propertyPath);
    public void set(String propertyPath, Object value);
    public ClipboardPage getPage(String pageName);
}
```

**TenantContext (ScopedValue):**
```java
public record TenantContext(String tenantId, String schemaName) {}
public static final ScopedValue<TenantContext> CURRENT_TENANT = ScopedValue.newInstance();
```

---

### 2. pega-case — Case Management Engine

**CaseManagementEngine (Service):**
```java
// com.antigravity.pega.cases.engine.CaseManagementEngine
public class CaseManagementEngine {
    CaseInstance createCase(String caseTypeId, Map<String,Object> initialData, String operatorId);
    CaseInstance advanceCase(String caseId, String operatorId, Map<String,Object> formData);
    void resolveCase(String caseId, String resolution, String operatorId);
    List<Assignment> getWorklist(String operatorId);
    List<Assignment> getWorkbasket(String queueId);
}
```

**CaseType Record:**
```java
public record CaseTypeDefinition(
    String id, String name, String appName,
    String rulesetName, String rulesetVersion,
    List<StageDefinition> stages,
    SLAReference sla, String startingProcess,
    String dataClass, Map<String,Object> defaultValues
) {}
```

**Stage Transition (Sealed Interface):**
```java
public sealed interface StageTransition permits AutoAdvance, ManualAdvance, ConditionalAdvance {
    record AutoAdvance(String nextStage) implements StageTransition {}
    record ManualAdvance(String nextStage, String requiredRole) implements StageTransition {}
    record ConditionalAdvance(String nextStage, String whenExpression) implements StageTransition {}
}
```

**REST API (CaseController):**

| Method | Endpoint | Mô tả |
|--------|----------|-------|
| POST | `/api/v1/cases` | Tạo Case mới |
| GET | `/api/v1/cases/{id}` | Lấy chi tiết Case |
| PUT | `/api/v1/cases/{id}/advance` | Chuyển bước tiếp theo |
| PUT | `/api/v1/cases/{id}/resolve` | Giải quyết Case |
| GET | `/api/v1/cases/{id}/history` | Lịch sử audit |
| GET | `/api/v1/worklist/{operatorId}` | Worklist cá nhân |
| GET | `/api/v1/workbasket/{queueId}` | Workbasket nhóm |

---

### 3. pega-workflow — Workflow Engine

**WorkflowEngine (Service):**
```java
// com.antigravity.pega.workflow.engine.WorkflowEngine
public class WorkflowEngine {
    FlowInstance startFlow(String flowDefinitionId, String caseId, Map<String,Object> params);
    FlowInstance advanceFlow(String instanceId, String operatorId, Map<String,Object> data);
    void fireTicket(String instanceId, String ticketName);
    void suspendFlow(String instanceId);
    void resumeFlow(String instanceId);
}
```

**FlowShape (Sealed Interface — 9 loại):**
```java
public sealed interface FlowShape permits
    StartShape, EndShape, AssignmentShape, UtilityShape,
    DecisionShape, ForkShape, JoinShape, SubProcessShape,
    NotifyShape, WaitShape {
    String id(); String name(); Position position();
}
```

**Fork/Join với StructuredTaskScope:**
```java
// Parallel execution với Virtual Threads
try (var scope = new StructuredTaskScope.ShutdownOnFailure()) {
    parallelPaths.forEach(path -> scope.fork(() -> executeFlowPath(ctx, path)));
    scope.join().throwIfFailed();
}
```

**REST API (FlowEngineController):**

| Method | Endpoint | Mô tả |
|--------|----------|-------|
| POST | `/api/v1/flows` | Tạo FlowDefinition |
| GET | `/api/v1/flows/{id}` | Lấy FlowDefinition |
| POST | `/api/v1/flows/{id}/execute` | Khởi chạy FlowInstance |
| PUT | `/api/v1/flow-instances/{id}/advance` | Chuyển Shape tiếp theo |
| POST | `/api/v1/flow-instances/{id}/ticket/{name}` | Kích hoạt Ticket |
| PUT | `/api/v1/flow-instances/{id}/suspend` | Tạm dừng |
| PUT | `/api/v1/flow-instances/{id}/resume` | Tiếp tục |


---

### 4. pega-decision — Business Rules Engine

**BusinessRulesEngine (Service):**
```java
// com.antigravity.pega.decision.engine.BusinessRulesEngine
public class BusinessRulesEngine {
    DecisionResult evaluateDecisionTable(String tableId, Map<String,Object> input);
    boolean evaluateWhenRule(String ruleId, Map<String,Object> context);
    Map<String,Object> executeDataTransform(String transformId, Map<String,Object> source);
    void executeDeclareExpressions(String className, ClipboardPage page);
    List<ConstraintViolation> validateConstraints(String className, ClipboardPage page);
}
```

**DecisionTable với EvaluationType:**
```java
public record DecisionTableDefinition(
    String id, String name, String rulesetName, String rulesetVersion,
    List<ConditionColumn> conditions, List<ActionColumn> actions,
    List<DecisionRow> rows, EvaluationType evaluationType
) {}
public enum EvaluationType { FIRST_HIT, ALL_HITS, WEIGHTED }
```

**DataTransform Actions (Sealed Interface):**
```java
public sealed interface TransformAction permits
    SetAction, AppendAction, RemoveAction, ApplyDataTransformAction,
    UpdatePageAction, ForEachAction, ConditionalAction {}
```

**Caffeine Cache cho Compiled Rules:**
```java
// Cache key: {ruleType}:{ruleId}:{version}
// TTL: cấu hình qua application.yml
// Invalidation: khi nhận rule.updated event từ EventBus
```

**REST API (BusinessRulesController):**

| Method | Endpoint | Mô tả |
|--------|----------|-------|
| POST | `/api/v1/rules/decision-tables/{id}/evaluate` | Đánh giá Decision Table |
| POST | `/api/v1/rules/decision-trees/{id}/evaluate` | Đánh giá Decision Tree |
| POST | `/api/v1/rules/when/{id}/evaluate` | Đánh giá When Rule |
| POST | `/api/v1/rules/data-transforms/{id}/execute` | Thực thi Data Transform |
| POST | `/api/v1/rules/activities/{id}/execute` | Thực thi Activity |

---

### 5. pega-security — Security Engine

**Pipeline Bảo Mật (7 lớp):**
```
Request
  → [1] Authentication Filter (JWT Bearer)
  → [2] Session Validation
  → [3] Access Group Resolution (từ JWT claim)
  → [4] RBAC Check (Role + Privilege)
  → [5] ABAC Check (Attribute Policy)
  → [6] Row-Level Security Filter
  → [7] Property-Level Security Filter
  → ✅ Proceed / ❌ 403 Forbidden
```

**ABAC Expression (Sealed Interface):**
```java
public sealed interface ABACExpression permits
    SubjectAttribute, ResourceAttribute, EnvironmentAttribute, CompoundABAC {
    record SubjectAttribute(String attribute, String operator, String value) implements ABACExpression {}
    record ResourceAttribute(String propertyRef, String operator, String subjectAttribute) implements ABACExpression {}
    record EnvironmentAttribute(String attribute, String operator, String value) implements ABACExpression {}
    record CompoundABAC(LogicOperator op, List<ABACExpression> children) implements ABACExpression {}
}
```

**JWT Strategy:**
- Access token: 15 phút, chứa `operatorId`, `tenantId`, `roles`, `accessGroupId`
- Refresh token: 8 giờ, lưu trong DB để hỗ trợ revocation
- Bcrypt password hashing với cost factor ≥ 12

**REST API (SecurityController):**

| Method | Endpoint | Mô tả |
|--------|----------|-------|
| POST | `/api/v1/auth/login` | Đăng nhập, nhận JWT |
| POST | `/api/v1/auth/refresh` | Làm mới access token |
| POST | `/api/v1/auth/logout` | Thu hồi refresh token |
| POST | `/api/v1/security/check` | Kiểm tra quyền truy cập |
| POST | `/api/v1/operators` | Tạo Operator |
| POST | `/api/v1/access-groups` | Tạo Access Group |

---

### 6. pega-sla — SLA Engine

**SLAEngine (Service):**
```java
// com.antigravity.pega.sla.engine.SLAEngine
public class SLAEngine {
    void startSLAMonitoring(String caseId, SLADefinition sla);
    void pauseSLA(String caseId);
    void resumeSLA(String caseId);
    SLAStatus getSLAStatus(String caseId);
    Instant calculateDeadline(Instant start, SLAInterval interval, String calendarRef);
}
```

**SLAAction (Sealed Interface):**
```java
public sealed interface SLAAction permits NotifyAction, EscalateAction, RerouteAction, AutoResolveAction {}
```

**Virtual Thread Monitoring Loop:**
```java
Thread.startVirtualThread(() -> {
    while (caseIsOpen(caseId)) {
        checkAndFireSLAMilestones(caseId, sla);
        Thread.sleep(Duration.ofMinutes(1));
    }
});
```

---

### 7. pega-data — Data Model & Integration

**DataEngine (Service):**
```java
// com.antigravity.pega.data.engine.DataEngine
public class DataEngine {
    ClassDefinition createClass(ClassDefinition def);
    DataPage loadDataPage(String name, Map<String,Object> params);
    void refreshDataPage(String name);
    ConnectorResult invokeConnector(String connectorId, String method, Map<String,Object> input);
}
```

**DataPage Scope & Cache:**
- `THREAD`: ScopedValue, tồn tại trong một Virtual Thread
- `REQUESTOR`: Session-scoped, tồn tại trong phiên làm việc
- `NODE`: Application-scoped, Caffeine cache với TTL

**DataSourceConfig (Sealed Interface):**
```java
public sealed interface DataSourceConfig permits
    ConnectorSource, ActivitySource, ReportSource, LookupSource {}
```

**AuthConfig cho Connector (Sealed Interface):**
```java
public sealed interface AuthConfig permits
    NoAuth, BasicAuth, OAuth2Auth, ApiKeyAuth, CertAuth {}
```

**Resilience4j cho Connector:**
```java
// Circuit Breaker + Retry (max 3) + Timeout
@CircuitBreaker(name = "connector", fallbackMethod = "fallback")
@Retry(name = "connector")
@TimeLimiter(name = "connector")
public ConnectorResult invoke(String connectorId, String method, Map<String,Object> input) {}
```

---

### 8. pega-integration — Integration Engine

Kế thừa từ pega-data, cung cấp 6 loại Connector:

| Loại | Giao thức | Thư viện |
|------|-----------|---------|
| REST | HTTP/HTTPS | `java.net.http.HttpClient` |
| SOAP | SOAP/WSDL | JAX-WS |
| SQL | JDBC | Spring JDBC |
| Kafka | Event streaming | Spring Kafka |
| File | NIO | Java NIO FileChannel |
| Email | SMTP/IMAP | Jakarta Mail |

---

### 9. pega-reporting — Reporting & BI

**ReportService:**
```java
// com.antigravity.pega.reporting.service.ReportService
public class ReportService {
    ReportResult executeReport(String reportId, Map<String,Object> filters, Pageable pageable);
    byte[] exportReport(String reportId, ExportFormat format); // CSV, PDF
    DashboardData getDashboardData(String dashboardId);
}
```

**DashboardWidget (Sealed Interface):**
```java
public sealed interface DashboardWidget permits
    KPIWidget, ChartWidget, WorklistWidget, TableWidget,
    SLAGaugeWidget, PulseWidget, CustomWidget {}
```

---

### 10. pega-ui — UI Engine

**UIEngine (Service):**
```java
// com.antigravity.pega.ui.engine.UIEngine
public class UIEngine {
    SectionDefinition resolveSection(String name, String className, RuleResolutionContext ctx);
    RenderedForm renderFormForCase(String caseId, String operatorId);
    PortalDefinition resolvePortal(String name, String accessGroup);
}
```

**LayoutNode (Sealed Interface — 5 loại):**
```java
public sealed interface LayoutNode permits
    GridLayout, ColumnLayout, TabLayout, RepeatLayout, DynamicContainerLayout {}
```

**FieldOrSection (Sealed Interface):**
```java
public sealed interface FieldOrSection permits FieldReference, EmbeddedSection, DynamicField {}
```

---

### 11. pega-app — Spring Boot Entry Point

Cấu hình tập trung:
- Spring Security JWT filter chain
- HikariCP connection pool (maximumPoolSize, minimumIdle, connectionTimeout)
- Flyway migration với naming `V{version}__{description}.sql`
- Virtual Thread executor cho async events
- GlobalExceptionHandler (RFC 7807 Problem Details)
- CORS cho Vite dev server (port 5173)
- Spring profiles: `dev`, `test`, `prod`
- Actuator: health, metrics, info


---

### 12. Frontend Architecture (React 19 + Vite)

**Cấu Trúc Component:**

```
frontend/src/
├── components/
│   ├── studio/          # Dev Studio tools (FlowDesigner, DecisionTableDesigner, ...)
│   ├── portal/          # Worker Portal (CaseView, DynamicForm, UserPortalHome, ...)
│   ├── dashboard/       # Manager Dashboard (SLADashboard, AdvancedAnalytics, ...)
│   └── constellation/   # Design System (DynamicForm, FieldRenderer, SectionRenderer, ...)
├── App.jsx              # Root routing
└── main.jsx             # Entry point
```

**Routing Strategy:**

| Route | Component | Mô tả |
|-------|-----------|-------|
| `/studio` | `DevStudioShell` | Dev Studio shell |
| `/studio/flow-designer` | `FlowDesigner` | Thiết kế Flow với @xyflow/react |
| `/studio/decision-table` | `DecisionTableDesigner` | Thiết kế Decision Table |
| `/studio/decision-tree` | `DecisionTreeDesigner` | Thiết kế Decision Tree |
| `/studio/data-transform` | `DataTransformDesigner` | Thiết kế Data Transform |
| `/studio/activity` | `ActivityDesigner` | Thiết kế Activity |
| `/studio/class-inventory` | `ClassInventory` | Quản lý Class |
| `/studio/data-studio` | `DataStudio` | Data Model Studio |
| `/studio/integration` | `IntegrationHub` | Integration Hub |
| `/studio/security` | `SecurityDesigner` | Security Designer |
| `/studio/sla` | `SLADesigner` | SLA Designer |
| `/studio/reports` | `ReportDesigner` | Report Designer |
| `/studio/ai-blueprint` | `GenAIBlueprint` | GenAI Blueprint |
| `/portal` | `UserPortalHome` | Worker Portal |
| `/portal/cases/:id` | `CaseView` | Xem/xử lý Case |
| `/manager` | `ManagerPerformanceHub` | Manager Dashboard |
| `/dashboard/sla` | `SLADashboard` | SLA Dashboard |
| `/admin` | `AdminConsole` | Admin Console |

**State Management:**
- Local component state: `useState`, `useReducer`
- Server state: React Query (TanStack Query) cho data fetching và caching
- Global UI state: Zustand store (auth, theme, notifications)
- Real-time: WebSocket cho collaborative design và live notifications

**FlowDesigner với @xyflow/react:**
```jsx
// Custom node renderers cho 9 loại Shape
const nodeTypes = {
  start: StartShapeNode,
  end: EndShapeNode,
  assignment: AssignmentShapeNode,
  utility: UtilityShapeNode,
  decision: DecisionShapeNode,
  fork: ForkShapeNode,
  join: JoinShapeNode,
  subprocess: SubProcessShapeNode,
  notify: NotifyShapeNode,
};
```

**DynamicForm Component:**
```jsx
// Render form từ SectionDefinition JSON
// Hỗ trợ 9 loại field: TextField, DropdownField, DatePickerField,
// AutocompleteField, CheckboxField, RadioGroupField,
// CurrencyField, FileUploadField, RichTextField
// Hỗ trợ 5 loại layout: GridLayout, ColumnLayout, TabLayout,
// RepeatLayout, DynamicContainer
// Chế độ: EDIT, READ, AUTO
```


## Mô Hình Dữ Liệu

### Database Schema Tổng Quan

Mỗi tenant có schema PostgreSQL riêng. Flyway tạo schema khi onboard tenant.

### Schema: Case Management

```sql
CREATE TABLE case_types (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE,
    app_name VARCHAR(255) NOT NULL,
    ruleset_name VARCHAR(100) NOT NULL,
    ruleset_version VARCHAR(20) NOT NULL,
    stages_json JSONB NOT NULL,
    sla_json JSONB,
    starting_process VARCHAR(255),
    data_class VARCHAR(255),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE case_instances (
    id VARCHAR(50) PRIMARY KEY,          -- Format: {CaseType}-{sequence}, e.g. "LOAN-10001"
    case_type_id BIGINT REFERENCES case_types(id),
    status VARCHAR(50) NOT NULL DEFAULT 'New',
    -- Status: New | Open | Pending | Resolved-Completed | Resolved-Withdrawn
    current_stage VARCHAR(100),
    current_step VARCHAR(100),
    urgency INTEGER DEFAULT 10,          -- 0-100
    priority VARCHAR(20) DEFAULT 'Medium',
    assigned_to VARCHAR(100),
    work_queue VARCHAR(100),
    parent_case_id VARCHAR(50),          -- Hỗ trợ phân cấp tối đa 5 cấp
    case_data JSONB NOT NULL DEFAULT '{}',
    sla_goal_at TIMESTAMP,
    sla_deadline_at TIMESTAMP,
    created_by VARCHAR(100),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE case_history (
    id BIGSERIAL PRIMARY KEY,
    case_id VARCHAR(50) REFERENCES case_instances(id),
    action VARCHAR(100) NOT NULL,
    from_status VARCHAR(50),
    to_status VARCHAR(50),
    performed_by VARCHAR(100),
    details JSONB,
    created_at TIMESTAMP DEFAULT NOW()
    -- KHÔNG có UPDATE/DELETE — immutable audit trail
);

CREATE TABLE assignments (
    id BIGSERIAL PRIMARY KEY,
    case_id VARCHAR(50) REFERENCES case_instances(id),
    step_name VARCHAR(100),
    assigned_to VARCHAR(100),
    work_queue VARCHAR(100),
    status VARCHAR(50) DEFAULT 'Open',
    urgency INTEGER DEFAULT 10,
    instructions TEXT,
    created_at TIMESTAMP DEFAULT NOW(),
    completed_at TIMESTAMP
);
```

### Schema: Workflow Engine

```sql
CREATE TABLE flow_definitions (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    app_name VARCHAR(255),
    ruleset_name VARCHAR(100) NOT NULL,
    ruleset_version VARCHAR(20) NOT NULL,
    applies_to VARCHAR(255),
    purpose VARCHAR(50) DEFAULT 'Primary',
    shapes_json JSONB NOT NULL,
    connectors_json JSONB NOT NULL,
    tickets_json JSONB,
    created_by VARCHAR(100),
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE flow_instances (
    id BIGSERIAL PRIMARY KEY,
    flow_definition_id BIGINT REFERENCES flow_definitions(id),
    case_id VARCHAR(50),
    current_shape_id VARCHAR(100),
    status VARCHAR(50) DEFAULT 'Active',
    -- Status: Active | Suspended | Completed | Error
    flow_data JSONB DEFAULT '{}',
    parallel_paths JSONB,
    started_at TIMESTAMP DEFAULT NOW(),
    completed_at TIMESTAMP,
    error_info TEXT
);

CREATE TABLE flow_history (
    id BIGSERIAL PRIMARY KEY,
    flow_instance_id BIGINT REFERENCES flow_instances(id),
    shape_id VARCHAR(100),
    shape_name VARCHAR(255),
    action VARCHAR(100),
    performed_by VARCHAR(100),
    details JSONB,
    timestamp TIMESTAMP DEFAULT NOW()
);
```

### Schema: Security

```sql
CREATE TABLE operators (
    id VARCHAR(100) PRIMARY KEY,
    username VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255),          -- bcrypt cost ≥ 12
    full_name VARCHAR(255),
    email VARCHAR(255),
    organization VARCHAR(100),
    division VARCHAR(100),
    default_access_group_id VARCHAR(100),
    skills JSONB DEFAULT '{}',
    is_active BOOLEAN DEFAULT true,
    failed_login_count INTEGER DEFAULT 0,
    locked_until TIMESTAMP,
    last_login TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE access_groups (
    id VARCHAR(100) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    application_name VARCHAR(255) NOT NULL,
    default_portal VARCHAR(100),
    role_names JSONB NOT NULL,
    ruleset_stack JSONB NOT NULL,
    organization VARCHAR(100),
    division VARCHAR(100),
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE access_roles (
    id VARCHAR(100) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    privileges JSONB DEFAULT '[]',
    object_access JSONB DEFAULT '[]',    -- RoleObjectAccess per class
    ruleset_name VARCHAR(100),
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE operator_access_groups (
    operator_id VARCHAR(100) REFERENCES operators(id),
    access_group_id VARCHAR(100) REFERENCES access_groups(id),
    PRIMARY KEY (operator_id, access_group_id)
);

CREATE TABLE refresh_tokens (
    id UUID PRIMARY KEY,
    operator_id VARCHAR(100) REFERENCES operators(id),
    token_hash VARCHAR(255) NOT NULL,
    expires_at TIMESTAMP NOT NULL,
    revoked BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE audit_log (
    id BIGSERIAL PRIMARY KEY,
    operator_id VARCHAR(100),
    action VARCHAR(100),
    resource_type VARCHAR(100),
    resource_id VARCHAR(255),
    result VARCHAR(20),                  -- ALLOWED | DENIED
    details JSONB,
    ip_address VARCHAR(50),
    timestamp TIMESTAMP DEFAULT NOW()
    -- KHÔNG có UPDATE/DELETE — immutable
);
```

### Schema: Business Rules

```sql
CREATE TABLE decision_tables (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    class_name VARCHAR(255) NOT NULL,
    ruleset_name VARCHAR(100) NOT NULL,
    ruleset_version VARCHAR(20) NOT NULL,
    evaluation_type VARCHAR(20) NOT NULL, -- FIRST_HIT | ALL_HITS | WEIGHTED
    conditions_json JSONB NOT NULL,
    actions_json JSONB NOT NULL,
    rows_json JSONB NOT NULL,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE decision_trees (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    class_name VARCHAR(255) NOT NULL,
    ruleset_name VARCHAR(100) NOT NULL,
    ruleset_version VARCHAR(20) NOT NULL,
    tree_json JSONB NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE when_rules (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    class_name VARCHAR(255) NOT NULL,
    ruleset_name VARCHAR(100) NOT NULL,
    ruleset_version VARCHAR(20) NOT NULL,
    expression_json JSONB NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE data_transforms (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    class_name VARCHAR(255) NOT NULL,
    ruleset_name VARCHAR(100) NOT NULL,
    ruleset_version VARCHAR(20) NOT NULL,
    actions_json JSONB NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);
```

### Schema: Data Model

```sql
CREATE TABLE class_definitions (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    class_type VARCHAR(50) NOT NULL,     -- AbstractClass | ConcreteClass | DataClass | CaseClass | EmbedClass | CodeClass
    parent_class VARCHAR(255),
    directed_inheritance VARCHAR(255),
    ruleset_name VARCHAR(100) NOT NULL,
    ruleset_version VARCHAR(20) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE property_definitions (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    class_name VARCHAR(255) NOT NULL,
    property_type VARCHAR(50) NOT NULL,  -- TEXT | INTEGER | DECIMAL | BOOLEAN | DATE | DATETIME | PAGE | PAGE_LIST | PAGE_GROUP | IDENTIFIER | PASSWORD | BINARY
    page_class VARCHAR(255),
    max_length INTEGER,
    default_value TEXT,
    required BOOLEAN DEFAULT false,
    computed_expression TEXT,
    compute_trigger VARCHAR(20),         -- IMMEDIATE | DEFERRED
    ruleset_name VARCHAR(100) NOT NULL,
    ruleset_version VARCHAR(20) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE data_page_definitions (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    class_name VARCHAR(255) NOT NULL,
    structure VARCHAR(10) NOT NULL,      -- LIST | PAGE
    scope VARCHAR(20) NOT NULL,          -- THREAD | REQUESTOR | NODE
    source_config JSONB NOT NULL,
    refresh_strategy JSONB NOT NULL,
    parameters_json JSONB,
    ruleset_name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE connector_definitions (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    connector_type VARCHAR(20) NOT NULL, -- REST | SOAP | SQL | Kafka | File | Email
    base_url TEXT,
    auth_config JSONB NOT NULL,
    methods_json JSONB NOT NULL,
    resilience_config JSONB NOT NULL,
    ruleset_name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);
```

### Schema: SLA & Reporting

```sql
CREATE TABLE sla_definitions (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    goal_interval JSONB NOT NULL,        -- {days, hours, minutes}
    deadline_interval JSONB NOT NULL,
    passed_deadline_interval JSONB,
    goal_action JSONB,
    deadline_action JSONB,
    service_calendar_ref VARCHAR(255),
    ruleset_name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE sla_instances (
    id BIGSERIAL PRIMARY KEY,
    case_id VARCHAR(50) REFERENCES case_instances(id),
    sla_definition_id BIGINT REFERENCES sla_definitions(id),
    goal_at TIMESTAMP,
    deadline_at TIMESTAMP,
    status VARCHAR(20) DEFAULT 'ACTIVE', -- ACTIVE | PAUSED | MET | BREACHED
    paused_at TIMESTAMP,
    total_paused_ms BIGINT DEFAULT 0,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE report_definitions (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    class_name VARCHAR(255) NOT NULL,
    report_type VARCHAR(30) NOT NULL,    -- LIST | SUMMARY | CHART | DASHBOARD_WIDGET | EXPORT
    columns_json JSONB NOT NULL,
    filters_json JSONB,
    sorts_json JSONB,
    group_by_json JSONB,
    chart_config JSONB,
    ruleset_name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE dashboard_definitions (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    portal_type VARCHAR(20) NOT NULL,
    slots_json JSONB NOT NULL,
    refresh_interval_sec INTEGER DEFAULT 30,
    created_at TIMESTAMP DEFAULT NOW()
);
```

### Schema: AI & Agentic

```sql
CREATE TABLE agent_definitions (
    id VARCHAR(100) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    purpose VARCHAR(50) NOT NULL,        -- CASE_WORKER | REVIEWER | ANALYST | ORCHESTRATOR
    persona_json JSONB NOT NULL,
    tool_ids JSONB NOT NULL,
    constraints_json JSONB NOT NULL,
    gen_connect_id VARCHAR(100),
    system_prompt TEXT,
    ruleset_name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE agent_traces (
    id UUID PRIMARY KEY,
    agent_id VARCHAR(100) REFERENCES agent_definitions(id),
    session_id VARCHAR(100),
    action VARCHAR(255),
    reasoning TEXT,
    tool_used VARCHAR(100),
    input_json JSONB,
    output_json JSONB,
    confidence DECIMAL(5,4),
    human_approved BOOLEAN,
    operator_id VARCHAR(100),
    latency_ms BIGINT,
    tokens_used INTEGER,
    timestamp TIMESTAMP DEFAULT NOW()
    -- KHÔNG có UPDATE/DELETE — immutable audit trail
);
```


    required BOOLEAN DEFAULT false,
    computed_expression TEXT,
    compute_trigger VARCHAR(20),         -- IMMEDIATE | DEFERRED
    ruleset_name VARCHAR(100) NOT NULL,
    ruleset_version VARCHAR(20) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE data_page_definitions (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    class_name VARCHAR(255) NOT NULL,
    structure VARCHAR(10) NOT NULL,      -- LIST | PAGE
    scope VARCHAR(20) NOT NULL,          -- THREAD | REQUESTOR | NODE
    source_config JSONB NOT NULL,
    refresh_strategy JSONB NOT NULL,
    parameters_json JSONB,
    ruleset_name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE connector_definitions (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    connector_type VARCHAR(20) NOT NULL, -- REST | SOAP | SQL | Kafka | File | Email
    base_url TEXT,
    auth_config JSONB NOT NULL,
    methods_json JSONB NOT NULL,
    resilience_config JSONB NOT NULL,
    ruleset_name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);
```

### Schema: SLA & Reporting

```sql
CREATE TABLE sla_definitions (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    goal_interval JSONB NOT NULL,        -- {days, hours, minutes}
    deadline_interval JSONB NOT NULL,
    passed_deadline_interval JSONB,
    goal_action JSONB,
    deadline_action JSONB,
    service_calendar_ref VARCHAR(255),
    ruleset_name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE sla_instances (
    id BIGSERIAL PRIMARY KEY,
    case_id VARCHAR(50) REFERENCES case_instances(id),
    sla_definition_id BIGINT REFERENCES sla_definitions(id),
    goal_at TIMESTAMP,
    deadline_at TIMESTAMP,
    status VARCHAR(20) DEFAULT 'ACTIVE', -- ACTIVE | PAUSED | MET | BREACHED
    paused_at TIMESTAMP,
    total_paused_ms BIGINT DEFAULT 0,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE report_definitions (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    class_name VARCHAR(255) NOT NULL,
    report_type VARCHAR(30) NOT NULL,    -- LIST | SUMMARY | CHART | DASHBOARD_WIDGET | EXPORT
    columns_json JSONB NOT NULL,
    filters_json JSONB,
    sorts_json JSONB,
    group_by_json JSONB,
    chart_config JSONB,
    ruleset_name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE dashboard_definitions (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    portal_type VARCHAR(20) NOT NULL,
    slots_json JSONB NOT NULL,
    refresh_interval_sec INTEGER DEFAULT 30,
    created_at TIMESTAMP DEFAULT NOW()
);
```

### Schema: AI & Agentic

```sql
CREATE TABLE agent_definitions (
    id VARCHAR(100) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    purpose VARCHAR(50) NOT NULL,        -- CASE_WORKER | REVIEWER | ANALYST | ORCHESTRATOR
    persona_json JSONB NOT NULL,
    tool_ids JSONB NOT NULL,
    constraints_json JSONB NOT NULL,
    gen_connect_id VARCHAR(100),
    system_prompt TEXT,
    ruleset_name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE agent_traces (
    id UUID PRIMARY KEY,
    agent_id VARCHAR(100) REFERENCES agent_definitions(id),
    session_id VARCHAR(100),
    action VARCHAR(255),
    reasoning TEXT,
    tool_used VARCHAR(100),
    input_json JSONB,
    output_json JSONB,
    confidence DECIMAL(5,4),
    human_approved BOOLEAN,
    operator_id VARCHAR(100),
    latency_ms BIGINT,
    tokens_used INTEGER,
    timestamp TIMESTAMP DEFAULT NOW()
    -- KHÔNG có UPDATE/DELETE — immutable audit trail
);
```

### Schema: Notification & DevOps

```sql
CREATE TABLE notification_templates (
    id VARCHAR(100) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    channel VARCHAR(20) NOT NULL,        -- EMAIL | SMS | PUSH | IN_APP
    subject VARCHAR(500),
    body_template TEXT NOT NULL,         -- Handlebars syntax
    from_address VARCHAR(255),
    ruleset_name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE notification_log (
    id BIGSERIAL PRIMARY KEY,
    template_id VARCHAR(100),
    recipient VARCHAR(255) NOT NULL,
    channel VARCHAR(20) NOT NULL,
    subject VARCHAR(500),
    body TEXT,
    status VARCHAR(20) DEFAULT 'PENDING', -- PENDING | SENT | FAILED | READ
    retry_count INTEGER DEFAULT 0,
    case_id VARCHAR(50),
    scheduled_for TIMESTAMP,
    sent_at TIMESTAMP,
    read_at TIMESTAMP,
    error_message TEXT,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE ruleset_definitions (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    major_version VARCHAR(5) NOT NULL,
    minor_version VARCHAR(5) NOT NULL,
    status VARCHAR(20) DEFAULT 'OPEN',   -- OPEN | LOCKED | AVAILABLE
    description TEXT,
    owner VARCHAR(100),
    locked_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW(),
    UNIQUE(name, major_version, minor_version)
);

CREATE TABLE tenants (
    id VARCHAR(100) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    schema_name VARCHAR(100) NOT NULL UNIQUE,
    subdomain VARCHAR(100) UNIQUE,
    status VARCHAR(20) DEFAULT 'ACTIVE', -- ACTIVE | DISABLED
    auth_provider VARCHAR(20) DEFAULT 'LOCAL',
    max_cases INTEGER,
    max_operators INTEGER,
    created_at TIMESTAMP DEFAULT NOW()
);
```


## Các Luồng Xử Lý Chính

### Luồng 1: Tạo và Xử Lý Case

```
Client                  CaseController          CaseManagementEngine    WorkflowEngine
  │                          │                          │                     │
  │── POST /api/v1/cases ───>│                          │                     │
  │                          │── createCase() ─────────>│                     │
  │                          │                          │── validate CaseType │
  │                          │                          │── persist CaseInstance (status=New)
  │                          │                          │── publish CaseCreatedEvent
  │                          │                          │── startFlow() ─────>│
  │                          │                          │                     │── create FlowInstance
  │                          │                          │                     │── execute StartShape
  │                          │                          │                     │── advance to first AssignmentShape
  │                          │                          │                     │── create Assignment
  │                          │                          │                     │── publish FlowAdvancedEvent
  │                          │                          │<── FlowInstance ────│
  │                          │<── CaseInstance ─────────│                     │
  │<── 201 Created ──────────│                          │                     │
```

### Luồng 2: Xác Thực và Phân Quyền

```
Client              JwtFilter           SecurityEngine          OperatorRepository
  │                     │                     │                        │
  │── GET /api/v1/cases ─>│                   │                        │
  │                     │── extractJWT()      │                        │
  │                     │── validateToken()   │                        │
  │                     │── resolveAccessGroup()─>│                    │
  │                     │                     │── checkRBAC(role, privilege)
  │                     │                     │── checkABAC(attribute policy)
  │                     │                     │── applyRowLevelSecurity()
  │                     │<── SecurityContext ─│                        │
  │                     │── setSecurityContext()                        │
  │<── proceed to handler│                    │                        │
```

### Luồng 3: Đánh Giá Business Rule

```
WorkflowEngine          BusinessRulesEngine         CaffeineCache       Repository
  │                           │                          │                  │
  │── evaluateDecisionTable() ─>│                        │                  │
  │                           │── checkCache(key) ──────>│                  │
  │                           │<── cache miss ───────────│                  │
  │                           │── loadRule() ────────────────────────────>│
  │                           │<── DecisionTableDefinition ────────────────│
  │                           │── compileRule()           │                  │
  │                           │── putCache(key, compiled) ─>│               │
  │                           │── evaluate(input)         │                  │
  │<── DecisionResult ─────────│                          │                  │
```

### Luồng 4: SLA Monitoring

```
CaseManagementEngine    SLAEngine               EventBus            NotificationService
  │                        │                       │                       │
  │── startSLAMonitoring() ─>│                     │                       │
  │                        │── calculateDeadlines() (ServiceCalendar)      │
  │                        │── startVirtualThread()                        │
  │                        │   [loop every 1 min]                          │
  │                        │   checkMilestones()                           │
  │                        │   IF goal reached:                            │
  │                        │── publish(SlaGoalReachedEvent) ─>│            │
  │                        │                       │── @EventListener ────>│
  │                        │                       │                       │── sendNotification()
  │                        │   IF deadline reached:                        │
  │                        │── publish(SlaDeadlineReachedEvent) ─>│        │
  │                        │                       │── escalateToManager() │
```

### Luồng 5: Render Dynamic Form

```
Client (React)          UIEngine                RuleResolutionService   CaseEngine
  │                        │                           │                    │
  │── GET /ui/render/{id} ─>│                          │                    │
  │                        │── getCaseData() ──────────────────────────>│
  │                        │<── CaseInstance ───────────────────────────│
  │                        │── resolveSection(name, className) ─────────>│
  │                        │<── SectionDefinition ──────────────────────│
  │                        │── applyVisibilityConditions(caseData)       │
  │                        │── applyFieldModeByStatus()                  │
  │                        │── applyPropertyLevelSecurity()              │
  │<── RenderedForm JSON ───│                           │                    │
  │── render DynamicForm() │                           │                    │
```


## Cấu Hình Build và Dependencies

### Root build.gradle (cập nhật)

```groovy
plugins {
    id 'java'
    id 'org.springframework.boot' version '3.5.0' apply false
    id 'io.spring.dependency-management' version '1.1.7' apply false
}

allprojects {
    group = 'com.antigravity'   // ← đổi từ com.example
    version = '1.0.0-SNAPSHOT'
    repositories { mavenCentral() }
}

subprojects {
    apply plugin: 'java'
    apply plugin: 'io.spring.dependency-management'

    java {
        sourceCompatibility = JavaVersion.VERSION_21
        targetCompatibility = JavaVersion.VERSION_21
    }

    dependencyManagement {
        imports {
            mavenBom org.springframework.boot.gradle.plugin.SpringBootPlugin.BOM_COORDINATES
        }
    }

    dependencies {
        compileOnly 'org.projectlombok:lombok'
        annotationProcessor 'org.projectlombok:lombok'
        testImplementation 'org.springframework.boot:spring-boot-starter-test'
        testImplementation 'org.mockito:mockito-core'
        testRuntimeOnly 'org.junit.platform:junit-platform-launcher'
    }

    test { useJUnitPlatform() }

    tasks.withType(JavaCompile) {
        options.encoding = 'UTF-8'
        options.compilerArgs << '-parameters'
        // Bật preview features cho Java 21 (Scoped Values)
        options.compilerArgs << '--enable-preview'
    }
}
```

### pega-core/build.gradle

```groovy
dependencies {
    implementation 'org.springframework.boot:spring-boot-starter-data-jpa'
    implementation 'org.springframework.boot:spring-boot-starter-cache'
    implementation 'com.github.ben-manes.caffeine:caffeine'
    implementation 'com.fasterxml.jackson.datatype:jackson-datatype-jsr310'
}
```

### pega-app/build.gradle

```groovy
apply plugin: 'org.springframework.boot'

dependencies {
    implementation project(':pega-core')
    implementation project(':pega-case')
    implementation project(':pega-workflow')
    implementation project(':pega-decision')
    implementation project(':pega-security')
    implementation project(':pega-data')
    implementation project(':pega-sla')
    implementation project(':pega-integration')
    implementation project(':pega-reporting')
    implementation project(':pega-ui')

    // Web & Security
    implementation 'org.springframework.boot:spring-boot-starter-web'
    implementation 'org.springframework.boot:spring-boot-starter-security'
    implementation 'org.springframework.boot:spring-boot-starter-websocket'
    implementation 'org.springframework.boot:spring-boot-starter-actuator'
    implementation 'org.springframework.boot:spring-boot-starter-validation'

    // JWT
    implementation 'io.jsonwebtoken:jjwt-api:0.12.6'
    runtimeOnly 'io.jsonwebtoken:jjwt-impl:0.12.6'
    runtimeOnly 'io.jsonwebtoken:jjwt-jackson:0.12.6'

    // Database
    implementation 'org.flywaydb:flyway-core'
    implementation 'org.flywaydb:flyway-database-postgresql'
    runtimeOnly 'org.postgresql:postgresql'
    runtimeOnly 'com.h2database:h2'

    // Resilience
    implementation 'io.github.resilience4j:resilience4j-spring-boot3'

    // API Docs
    implementation 'org.springdoc:springdoc-openapi-starter-webmvc-ui:2.8.0'

    // Email
    implementation 'org.springframework.boot:spring-boot-starter-mail'

    // Kafka
    implementation 'org.springframework.kafka:spring-kafka'
}
```

### pega-security/build.gradle

```groovy
dependencies {
    implementation project(':pega-core')
    implementation 'org.springframework.boot:spring-boot-starter-data-jpa'
    implementation 'org.springframework.boot:spring-boot-starter-security'
    implementation 'org.springframework.security:spring-security-oauth2-resource-server'
    implementation 'org.springframework.security:spring-security-oauth2-jose'
}
```

### pega-decision/build.gradle

```groovy
dependencies {
    implementation project(':pega-core')
    implementation 'org.springframework.boot:spring-boot-starter-data-jpa'
    implementation 'org.springframework.boot:spring-boot-starter-cache'
    implementation 'com.github.ben-manes.caffeine:caffeine'
    // SpEL cho expression evaluation
    implementation 'org.springframework:spring-expression'
}
```

### pega-integration/build.gradle

```groovy
dependencies {
    implementation project(':pega-core')
    implementation project(':pega-data')
    implementation 'org.springframework.boot:spring-boot-starter-data-jpa'
    implementation 'io.github.resilience4j:resilience4j-spring-boot3'
    implementation 'org.springframework.kafka:spring-kafka'
    implementation 'org.springframework.boot:spring-boot-starter-mail'
}
```


## Chiến Lược Kiểm Thử

### Tầng 1: Unit Tests (JUnit 5 + Mockito)

Mỗi Engine/Service phải có unit test với coverage ≥ 80%:

```java
// Ví dụ: RuleResolutionServiceTest
@ExtendWith(MockitoExtension.class)
class RuleResolutionServiceTest {

    @Test
    void resolve_shouldReturnChildClassRule_whenShadowingApplies() {
        // Given: child class và parent class đều có rule cùng tên
        // When: resolve từ child class
        // Then: trả về rule của child class (Shadowing)
    }

    @Test
    void resolve_shouldFollowPatternInheritance_whenRuleNotInCurrentClass() {
        // Given: rule chỉ tồn tại ở class "Work-Cover"
        // When: resolve từ "Work-Cover-LoanApp"
        // Then: tìm thấy rule ở "Work-Cover" sau khi strip segment
    }

    @Test
    void resolve_shouldReturnHighestVersion_whenMultipleVersionsExist() {
        // Given: rule tồn tại ở version 01-01 và 01-02
        // When: resolve
        // Then: trả về version 01-02
    }
}
```

### Tầng 2: Integration Tests (TestContainers)

```java
@SpringBootTest
@Testcontainers
class CaseManagementEngineIntegrationTest {

    @Container
    static PostgreSQLContainer<?> postgres = new PostgreSQLContainer<>("postgres:16");

    @Test
    void createCase_shouldStartFlowAndCreateAssignment() {
        // Given: CaseType với startingProcess
        // When: createCase()
        // Then: CaseInstance tồn tại, FlowInstance active, Assignment được tạo
    }
}
```

### Tầng 3: Property-Based Tests (jqwik)

```java
// Kiểm tra correctness properties từ requirements
@Property
void caseStatus_shouldAlwaysBeOneOfFiveValidStates(
    @ForAll @From("validCaseTransitions") CaseTransition transition
) {
    CaseInstance result = caseEngine.applyTransition(transition);
    assertThat(result.status()).isIn(
        "New", "Open", "Pending", "Resolved-Completed", "Resolved-Withdrawn"
    );
}

@Property
void ruleResolution_shouldBeDeterministic(
    @ForAll String className, @ForAll String ruleName
) {
    Optional<BaseRule> first = ruleResolutionService.resolve(className, ruleName, ...);
    Optional<BaseRule> second = ruleResolutionService.resolve(className, ruleName, ...);
    assertThat(first).isEqualTo(second);
}
```

### Tầng 4: Frontend Tests

```
- Unit: Vitest + React Testing Library cho components
- Integration: MSW (Mock Service Worker) cho API mocking
- E2E: Playwright cho critical paths (login → create case → advance → resolve)
```


## Các Quyết Định Kỹ Thuật Quan Trọng

### ADR-001: Modular Monolith thay vì Microservices
**Quyết định**: Triển khai như một Spring Boot application duy nhất với Gradle multi-module.
**Lý do**: Đơn giản hóa vận hành, tránh network latency giữa modules, dễ debug. Có thể tách thành microservices sau khi platform ổn định.

### ADR-002: React 19 + Vite thay vì Next.js
**Quyết định**: Giữ nguyên React 19 + Vite cho frontend thay vì chuyển sang Next.js.
**Lý do**: Codebase frontend đã có nhiều components. Dev Studio không cần SSR. Vite build nhanh hơn cho development.

### ADR-003: Schema-per-Tenant thay vì Row-Level Tenant
**Quyết định**: Mỗi tenant có PostgreSQL schema riêng.
**Lý do**: Cô lập dữ liệu tuyệt đối, dễ backup/restore per-tenant, không cần thêm `tenant_id` vào mọi bảng.

### ADR-004: Spring ApplicationEvents thay vì Kafka cho Internal Events
**Quyết định**: Dùng Spring ApplicationEvents cho giao tiếp nội bộ giữa modules.
**Lý do**: Đơn giản hơn, không cần infrastructure Kafka cho internal events. Kafka chỉ dùng cho external integration.

### ADR-005: Caffeine Cache thay vì Redis cho Rule Cache
**Quyết định**: Dùng Caffeine in-process cache cho compiled rules.
**Lý do**: Không cần network round-trip, đủ cho single-node deployment. Redis có thể thêm sau khi scale out.

### ADR-006: Package Naming Migration
**Quyết định**: Đổi toàn bộ từ `com.example.pega_bpm_backend` sang `com.antigravity.pega.*`.
**Mapping**:
- `pega-core` → `com.antigravity.pega.core`
- `pega-case` → `com.antigravity.pega.cases`
- `pega-workflow` → `com.antigravity.pega.workflow`
- `pega-decision` → `com.antigravity.pega.decision`
- `pega-security` → `com.antigravity.pega.security`
- `pega-data` → `com.antigravity.pega.data`
- `pega-sla` → `com.antigravity.pega.sla`
- `pega-integration` → `com.antigravity.pega.integration`
- `pega-reporting` → `com.antigravity.pega.reporting`
- `pega-ui` → `com.antigravity.pega.ui`
- `pega-app` → `com.antigravity.pega.app`
