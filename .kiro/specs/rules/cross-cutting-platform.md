# Cross-Cutting Platform — Multi-Tenancy, Clipboard, Events

## Requirements

### Yêu Cầu A1: Kiến Trúc Rule Meta-Model Tổng Quát

**User Story:** Là một Platform Architect, tôi muốn hệ thống lưu trữ tất cả Rule dưới dạng JSONB schema-less trong một bảng duy nhất, để có thể mở rộng loại Rule mới mà không cần thay đổi schema database.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL lưu trữ tất cả 158 loại Rule trong một bảng `rules` với cấu trúc: `id` (UUID), `rule_type` (VARCHAR), `name` (VARCHAR), `applies_to` (VARCHAR), `version` (VARCHAR), `status` (VARCHAR), `content` (JSONB), `tenant_id` (UUID), `created_by` (VARCHAR), `created_at` (TIMESTAMP), `updated_at` (TIMESTAMP).
2. THE BPM_Platform SHALL phân loại 158 loại Rule thành 28 nhóm chủ đề kỹ thuật theo cấu trúc được định nghĩa trong tài liệu Rule Meta-Models.
3. WHEN một Rule mới được tạo, THE BPM_Platform SHALL validate JSON payload của trường `content` theo schema tương ứng với `rule_type` trước khi lưu.
4. THE BPM_Platform SHALL hỗ trợ versioning cho mỗi Rule với format `MM.mm.pp` (Major.Minor.Patch).
5. WHEN một Rule được cập nhật, THE BPM_Platform SHALL tạo version mới thay vì ghi đè version cũ.
6. THE BPM_Platform SHALL hỗ trợ 4 trạng thái Rule: `DRAFT`, `CHECKED_IN`, `LOCKED`, `AVAILABLE`.

---

### Yêu Cầu A8: Nhóm 7 — Security & System Policies (3 Rule Types)

**User Story:** Là một Security Administrator, tôi muốn định nghĩa chính sách bảo mật và cấu hình hệ thống bằng metadata, để quản lý quyền truy cập và tham số hệ thống tập trung.

> **Tham khảo Pega — Access Group Instance List & Designer:**
![Access Group Designer — Tab Definition hiển thị: Group Name, Application, Default Portal, Roles list, Ruleset Name](../../../screenshots/84-access-group-designer-definition-tab.png)

> **Tham khảo Pega — Access Role to Object & Privilege:**
![Access Role to Object Designer — Tab Security hiển thị permissions matrix (Read, Write, Delete, Execute) cho mỗi class](../../../screenshots/86-access-role-to-object-designer-security-tab.png)
![Privilege Designer — Tab Roles hiển thị danh sách Roles được gán Privilege](../../../screenshots/88-privilege-designer-roles-tab.png)

> **Tham khảo Pega — Validate Rule Instance List & Designer:**
![Validate Designer — Danh sách validations với property, required flag, format (REGEX, WHEN_RULE), pattern, và errorMessage](../../../screenshots/80-validate-designer-detail.png)

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Access-Role-Obj` — Bảo mật mức đối tượng (RBAC) với accessRole, appliesToClass, và permissions map (read, write, delete, executeActivities, executeReports) với giá trị từ 0-5.
2. THE BPM_Platform SHALL hỗ trợ `Rule-Admin-System-Settings` — Dynamic System Settings (DSS) với rulesetName, settingPurpose, valueType (STRING, INTEGER, DECIMAL, BOOLEAN), và value.
3. THE BPM_Platform SHALL hỗ trợ `Rule-Obj-Validate` — Quy tắc kiểm tra hợp lệ với danh sách validations, mỗi validation có property, required flag, format (REGEX, WHEN_RULE), pattern, và errorMessage reference.

---

### Yêu Cầu A22: Nhóm 21 — System Administration & DevOps (3 Rule Types)

**User Story:** Là một System Administrator, tôi muốn quản lý mapping database, authentication profile, và feature toggle bằng metadata, để cấu hình hệ thống mà không cần restart.

> **Tham khảo Pega — Authentication Profile & Database Mapping:**
![Database Instance List — Danh sách các Database mapping rules](../../../screenshots/128-database-instance-list.png)
![Dynamic System Settings Instance List — Danh sách các Dynamic System Settings (DSS) rules](../../../screenshots/130-dynamic-system-settings-instance-list.png)

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Admin-DB-Table` — Mapping Java Class và bảng DB với className, database, tableName, và schema (tenant-specific).
2. THE BPM_Platform SHALL hỗ trợ `Rule-Admin-AuthProfile` — Hồ sơ xác thực cho Connector với authProtocol (OAuth2, Basic, API_KEY, CERTIFICATE), grantType, tokenEndpoint, clientId, và clientSecret (encrypted).
3. THE BPM_Platform SHALL hỗ trợ `Rule-Admin-Feature` — Feature Toggle với name, description, status (ON/OFF), và evaluatePerUser flag.

---

### Yêu Cầu B4: Thuật Toán Rule Resolution (Situational Layer Cake)

**User Story:** Là một Platform Architect, tôi muốn hệ thống triển khai thuật toán Rule Resolution hoàn chỉnh theo mô hình Situational Layer Cake, để đảm bảo Rule đúng được áp dụng trong đúng ngữ cảnh.

#### Tiêu Chí Chấp Nhận

1. THE Rule_Resolution SHALL triển khai thuật toán tìm kiếm theo thứ tự ưu tiên:
   - Bước 1: Tìm trong className hiện tại (exact match, version cao nhất, status AVAILABLE/CHECKED_IN)
   - Bước 1b: **Circumstance Evaluation** — Nếu tìm thấy base rule, kiểm tra xem có circumstanced version nào match ngữ cảnh hiện tại (property value, date range, template conditions). Nếu có → trả về circumstanced version, nếu không → trả về base rule.
   - Bước 2: Pattern Inheritance — strip name segments từ phải sang trái
   - Bước 3: Directed Inheritance — theo chain directedInheritance
   - Bước 4: Trả về Optional.empty() nếu không tìm thấy
2. THE Rule_Resolution SHALL áp dụng **Ruleset List Layers** với 8 lớp ưu tiên (theo Pega '25):
   - Layer 1: **Personal** — Ruleset cá nhân (rules checked out bởi operator)
   - Layer 2: **Localized** — Rulesets có suffix locale (VD: `_vi_VN`, `_en_US`)
   - Layer 3: **Mobilized** — Rulesets có suffix `_mobile`
   - Layer 4: **Production** — Ruleset versions trong Production Rulesets array của Access Group
   - Layer 5: **Application (current)** — Ruleset versions của application hiện tại + Branch Rulesets
   - Layer 6: **Application (built-on)** — Ruleset versions của built-on applications (đệ quy)
   - Layer 7: **PegaRULES** — Rulesets của platform framework
   - Layer 8: **Pega-RULES** — Foundation rulesets
3. WITHIN mỗi Ruleset, THE Rule_Resolution SHALL ưu tiên version cao nhất có status AVAILABLE hoặc CHECKED_IN.
4. THE Rule_Resolution SHALL cache kết quả phân giải với key `{className}:{ruleName}:{ruleType}:{circumstanceKey}` sử dụng Caffeine cache với TTL 10 phút.
5. WHEN class hierarchy thay đổi (thêm/sửa/xóa class), THE Rule_Resolution SHALL invalidate toàn bộ cache liên quan thông qua EventBus event `class.hierarchy.changed`.
6. WHEN một Rule được cập nhật, THE Rule_Resolution SHALL invalidate cache entry tương ứng thông qua EventBus event `rule.updated`.

#### Sơ Đồ Thuật Toán

```
resolve(className, ruleName, ruleType, context):
  ┌─────────────────────────────────────────────┐
  │ 1. Tìm trong className (exact match)        │
  │    → Duyệt qua 8 Ruleset List Layers        │
  │    → version cao nhất, status AVAILABLE      │
  │    → Nếu tìm thấy → Bước 1b                 │
  └─────────────┬───────────────────────────────┘
                │
  ┌─────────────▼───────────────────────────────┐
  │ 1b. Circumstance Evaluation                  │
  │    → Kiểm tra circumstanced versions:        │
  │      a) Property circumstance (match value)  │
  │      b) Date circumstance (trong khoảng)     │
  │      c) Template circumstance (multi-prop)   │
  │    → Nếu có match → RETURN circumstanced     │
  │    → Nếu không → RETURN base rule            │
  └─────────────┬───────────────────────────────┘
                │ Không tìm thấy ở class hiện tại
  ┌─────────────▼───────────────────────────────┐
  │ 2. Pattern Inheritance                       │
  │    "A-B-C" → "A-B" → "A" → "@baseclass"    │
  │    → Tìm trong mỗi class (Shadowing)        │
  │    → Nếu tìm thấy → Bước 1b (circumstance) │
  └─────────────┬───────────────────────────────┘
                │ Không tìm thấy
  ┌─────────────▼───────────────────────────────┐
  │ 3. Directed Inheritance                      │
  │    → Theo chain directedInheritance          │
  │    → Tìm trong mỗi class (Shadowing)        │
  │    → Nếu tìm thấy → Bước 1b (circumstance) │
  └─────────────┬───────────────────────────────┘
                │ Không tìm thấy
  ┌─────────────▼───────────────────────────────┐
  │ 4. RETURN Optional.empty()                   │
  │    + log WARN "Rule not found"               │
  └─────────────────────────────────────────────┘
```

---

### Yêu Cầu G71: Rule-Admin-System-Settings — Dynamic System Settings (DSS)

**Rule Type:** `Rule-Admin-System-Settings`
**Nhóm:** Administration — System
**Mục đích:** Cấu hình hệ thống runtime — key-value pairs có thể thay đổi mà không cần restart. VD: MaxLoanLimit, EnableFeatureX.
#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `rulesetName` | String | Có | Ruleset chứa setting |
| `settingPurpose` | String | Có | Tên setting (key) |
| `valueType` | ENUM(`STRING`, `INTEGER`, `DECIMAL`, `BOOLEAN`) | Có | Kiểu giá trị |
| `value` | String | Có | Giá trị |
| `description` | String | Không | Mô tả |

**Designer:** Form: Ruleset (Dropdown), Setting Purpose (Text), Value Type (Dropdown), Value (Text — validate theo type), Description (TextArea).

---

### Yêu Cầu G126: Rule-Admin-System — Định Nghĩa Hệ Thống (System Node)

**Rule Type:** `Rule-Admin-System`

**Nhóm:** System Administration

**Mục đích:** Định nghĩa một System (cụm server) trong topology triển khai. Mỗi System chứa nhiều Node, quản lý cấu hình cluster, load balancing, và node classification.

#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |

|----------|--------------|----------|-------|

| `name` | String | Có | Tên system (VD: `Production-Cluster-01`) |

| `description` | String | Không | Mô tả mục đích |

| `productionLevel` | ENUM(`DEVELOPMENT`, `QA`, `STAGING`, `PRODUCTION`) | Có | Mức môi trường |

| `nodes` | Array\<NodeRef\> | Không | Danh sách node references |

| `nodes[].nodeId` | String | Có | ID node |

| `nodes[].host` | String | Có | Hostname/IP |

| `nodes[].port` | Integer | Có | Port |

| `nodes[].classification` | Array\<String\> | Không | Node types: `WebUser`, `BackgroundProcessing`, `Search`, `RealTime` |

| `loadBalancerUrl` | String | Không | URL load balancer |

| `databaseConfig` | Object | Có | Cấu hình database connection |

| `databaseConfig.jdbcUrl` | String | Có | JDBC URL |

| `databaseConfig.schema` | String | Có | Schema name |

| `searchConfig` | Object | Không | Elasticsearch/OpenSearch config |

| `kafkaConfig` | Object | Không | Kafka cluster config |

#### Mô Tả Màn Hình Designer

**Tabs:**

- Tab 1: **Definition** — `name` (Text), `description` (TextArea), `productionLevel` (Dropdown — color coded)

- Tab 2: **Nodes** — Bảng danh sách nodes: Node ID | Host | Port | Classification | Status. Nút "+ Add Node"

- Tab 3: **Database** — `jdbcUrl` (Text), `schema` (Text), Connection Pool settings. Nút "Test Connection"

- Tab 4: **Infrastructure** — `loadBalancerUrl`, `searchConfig`, `kafkaConfig`

- Tab 5: **Monitoring** — Dashboard nhúng: Node health, JVM metrics, Active sessions

---

## Design

# Cross-Cutting: Multi-Tenancy, Clipboard, Events

> Extracted from design.md §13-15. Module: `pega-core`

## Multi-Tenancy (§15)

Schema-per-tenant in PostgreSQL:
```sql
CREATE SCHEMA tenant_550e8400;
```

```java
public class TenantContext {
    static final ScopedValue<String> TENANT_ID = ScopedValue.newInstance();
    public static String current() { return TENANT_ID.get(); }
}
```

Tenant resolution: JWT claim `tenantId` (primary) → Subdomain (fallback)

## Clipboard (§13)

```java
public record ClipboardPage(
    String pageName, String dataTypeName,
    Map<String, Object> properties, List<ClipboardPage> embeddedPages, PageStatus status
) {}
```

- `pyWorkPage` always contains current case data
- Data Pages (prefix `D_`) loaded lazy, cached per scope
- ScopedValue for Virtual Thread safety

## Event-Driven Architecture (§14)

Domain events via Spring ApplicationEventPublisher + Kafka:
- `case.created`, `case.stage.entered`, `case.assigned`, `case.resolved`
- `assignment.created`, `assignment.completed`
- `sla.goal.exceeded`, `sla.deadline.exceeded`
- `decision.table.evaluated`, `decision.constraint.violated`
- `integration.started`, `integration.success`, `integration.failed`
- `notification.sent`, `notification.failed`

## Background Processing (§11)

```java
public interface JobScheduler {
    void schedule(String jobName, String cronExpression, Runnable task);
    void cancel(String jobName);
}

public interface QueueProcessor {
    void enqueue(String queueName, Object message);
    void process(String queueName, Consumer<Object> handler);
}
```

## Related Properties
- Property 25: Tenant Data Isolation


---

## Cross-Rule Interaction Matrix

This section documents how the 158 rule types interact with each other at runtime.

### Interaction Categories

| Category | Description | Test Coverage |
|----------|-------------|---------------|
| Activity Orchestration | Activity calls Activity, DataTransform, Connector, When Rule | `cross-rule/activity-calls-rules.feature` |
| Data Virtualization | DataPage sourced from Connector, Activity, Report, DataTransform | `cross-rule/datapage-sources.feature` |
| Flow Orchestration | Flow uses Decision, Activity, DataTransform, SubProcess, SLA | `cross-rule/flow-orchestration.feature` |
| Declarative Chaining | Expression, Trigger, OnChange, Index, Constraint auto-fire | `cross-rule/declarative-triggers.feature` |
| Decision Composition | DecisionTable, Tree, When, MapValue, Strategy compose | `cross-rule/decision-composition.feature` |
| Case Lifecycle | Stage → Process → Flow → Decision → SLA → Notification | `cross-rule/case-lifecycle-full.feature` |
| Integration Chain | Connector → Mapping → DataPage → Activity → Case | `cross-rule/integration-chain.feature` |
| UI Data Binding | Section/Harness bind DataPage, When Rule, Validation | `cross-rule/ui-data-binding.feature` |

### Key Interaction Patterns

```
CaseType → Flow → AssignmentShape → FlowAction → DataTransform (pre/post)
                                                → Section (view)
                                                → Validation Rule → When Rule
                → DecisionShape → When Rule / DecisionTable
                → UtilityShape → Activity → DataTransform
                                          → Connector → Mapping
                                          → Activity (nested)
                                          → DataPage → Connector
                → SubProcessShape → Flow (child)
                → CreateCaseShape → CaseType (child case)
                → SendEmailShape → Correspondence → DataTransform (variables)
                → IntegratorShape → Connector → Auth Profile

DataPage → Connector (REST/SQL/Kafka) → Mapping (parse response)
         → Activity (custom load logic)
         → Report Definition (query)
         → DataTransform (post-load enrichment)

Declare Expression → auto-compute when dependsOn properties change
Declare Trigger → fire Activity/DataTransform on save/delete
Declare OnChange → fire DataTransform/Activity on property change
Declare Constraint → validate using When Rule on property change
Declare Index → maintain search index on save

SLA → escalation → Activity (RunActivity)
                  → Correspondence (Notify)
                  → Reassign (change routing)

Strategy → DataPage (import candidates)
         → DecisionTable (scoring)
         → When Rule (filtering)
         → Adaptive Model (propensity)
```


## Command Pattern & Rule Tracer

### Cross-Rule Invocation via Command Pattern

Mọi rule-to-rule call đi qua `RuleCommand` → `RuleCommandExecutor`:

| Package | Class | Purpose |
|---------|-------|---------|
| `core.command` | `RuleCommand` | Sealed interface — 13 concrete command records |
| `core.command` | `RuleCommandExecutor` | Interface — execute/executeAsync |
| `core.command` | `CommandResult` | Sealed — Success/Failure |
| `core.command` | `ExecutionContext` | Case data + trace context |
| `core.command` | `CommandTrace` | Execution chain log |
| `app.command` | `RuleCommandExecutorImpl` | Pattern matching dispatch to services |
| `app.command` | `CommandTraceController` | REST API for trace data |

### Rule Tracer (Pega-style Debug Tool)

| Package | Class | Purpose |
|---------|-------|---------|
| `core.tracer` | `RuleTracer` | Session-based tracer with ThreadLocal |
| `core.tracer` | `RuleTracerController` | REST API: start/stop/view sessions |
| `core.tracer` | `RuleTracerConfig` | Spring bean registration |

### Tracer API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/v1/tracer/sessions` | Start tracer session |
| GET | `/api/v1/tracer/sessions/{id}` | Get trace entries |
| GET | `/api/v1/tracer/sessions` | List recent sessions |
| DELETE | `/api/v1/tracer/sessions/{id}` | Stop session |
