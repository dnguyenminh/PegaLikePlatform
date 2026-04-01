# Rule-Obj-DevOps — Ruleset, Product, Patch, ALM

## Requirements

### Yêu Cầu A7: Nhóm 6 — Background Processing & DevOps (2 Rule Types)

**User Story:** Là một System Administrator, tôi muốn lên lịch và quản lý các tác vụ nền, để tự động hóa các công việc định kỳ và xử lý hàng đợi bất đồng bộ.

> **Tham khảo Pega — Agent Schedule & Queue Processor:**
![Agent Schedule Designer — Hiển thị schedule configuration, execution context, và activity reference](../../../screenshots/124-agent-schedule-designer-detail.png)
![Queue Processor Instance List — Danh sách các Queue Processor rules](../../../screenshots/133-queue-processor-instance-list.png)

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Async-JobScheduler` — Định tuyến định kỳ với schedule (CRON expression), executionContext (accessGroup), activity tham chiếu, và nodeClassification để chỉ định node xử lý.
2. THE BPM_Platform SHALL hỗ trợ `Rule-Async-QueueProcessor` — Hàng đợi bất đồng bộ với queueType (STANDARD, PRIORITY), maxRetries, delayBetweenRetries (FIXED, EXPONENTIAL), activity xử lý, và dlqActivity (Dead Letter Queue handler).

---

### Yêu Cầu A11: Nhóm 10 — Organization & Application (4 Rule Types)

**User Story:** Là một Application Architect, tôi muốn định nghĩa cấu trúc ứng dụng, ruleset, và phiên bản bằng metadata, để quản lý vòng đời phát triển và triển khai ứng dụng.

> **Tham khảo Pega — Records Panel Organization Category:**
![Dev Studio Records — Nhóm Application Definition mở rộng](../../../screenshots/120-records-app-definition-expanded.png)

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-Application` — Định nghĩa ứng dụng với name, version (MM.mm.pp), builtOn (danh sách application dependencies), applicationRulesets (name + version), và associatedClasses.
2. THE BPM_Platform SHALL hỗ trợ `Rule-Ruleset-Name` — Tập luật với name, type (APPLICATION, FRAMEWORK, SYSTEM), và description.
3. THE BPM_Platform SHALL hỗ trợ `Rule-Ruleset-Version` — Phiên bản tập luật với rulesetName, version, isLocked flag, và prerequisiteRulesets.
4. THE BPM_Platform SHALL hỗ trợ `Rule-Admin-Product` — Đóng gói triển khai (RAP - Rule Application Package) với name, version, applications list, includeDataTypes, includeOperators, và includeAccessGroups flags.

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

### Yêu Cầu A23: Nhóm 22 — Ruleset, Patch & Testing (2 Rule Types)

**User Story:** Là một QA Engineer, tôi muốn định nghĩa test case và hotfix patch bằng metadata, để tự động hóa kiểm thử và triển khai bản vá.

> **Tham khảo Pega — Product Patch & Test Suite:**
![Test Suite Instance List — Danh sách các Test Suite rules](../../../screenshots/173-test-suite-instance-list.png)
![Ruleset Instance List — Danh sách các Ruleset rules](../../../screenshots/132-ruleset-instance-list.png)

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ `Rule-RuleTest-Case` — PegaUnit test với targetRuleClass, targetRuleName, setup (clipboardPages với mock data), và assertions (PROPERTY_EQUALS, PROPERTY_NOT_NULL, EXCEPTION_THROWN).
2. THE BPM_Platform SHALL hỗ trợ `Rule-Admin-Patch` — Gói vá lỗi khẩn cấp với name, description, và includedRules list (class + name references).

---

### Yêu Cầu D11: Bước 11 — Test và Deploy

**User Story:** Là một QA Engineer, tôi muốn test quy trình hoàn chỉnh và deploy lên production, để đảm bảo chất lượng trước khi go-live.

#### Tiêu Chí Chấp Nhận

1. THE BPM_Platform SHALL hỗ trợ tạo Rule Test Case (Rule-RuleTest-Case) để unit test từng Rule riêng lẻ.
2. THE BPM_Platform SHALL hỗ trợ chạy Case end-to-end từ Dev Studio bằng nút "Run" trên Case Type Designer.
3. WHEN chạy test Case, THE BPM_Platform SHALL hiển thị Tracer (execution log) với chi tiết: Rule nào được gọi, thời gian thực thi, dữ liệu đầu vào/ra.
4. THE BPM_Platform SHALL hỗ trợ tạo RAP (Rule-Admin-Product) để đóng gói Application cho deployment.
5. WHEN deploy RAP, THE BPM_Platform SHALL validate tất cả dependencies (Rulesets, Classes, Rules) đều có mặt trong package.
6. THE BPM_Platform SHALL hỗ trợ Guardrail compliance check trước khi deploy: kiểm tra best practices, broken references, performance warnings.

---

### Yêu Cầu G70: Rule-Admin-Product — Đóng Gói Triển Khai (RAP)

**Rule Type:** `Rule-Admin-Product`
**Nhóm:** Organization — Deployment
**Mục đích:** Đóng gói ứng dụng để triển khai — bao gồm applications, data types, access groups. Tương đương deployment artifact.
#### Bảng Properties (JSONB Content Schema)

| Property | Kiểu Dữ Liệu | Bắt Buộc | Mô Tả |
|----------|--------------|----------|-------|
| `name` | String | Có | Tên Product |
| `version` | String | Có | Version |
| `applications` | Array\<String\> | Có | Applications bao gồm |
| `includeDataTypes` | Array\<String\> | Không | Data types bao gồm |
| `includeOperators` | Boolean | Không | Bao gồm operators |
| `includeAccessGroups` | Boolean | Không | Bao gồm access groups |

**Designer:** Tab Definition (name, version), Tab Content (checkboxes: applications, data types, operators, access groups), Tab Export (nút "Generate RAP").

---

## Design

# Rule-Obj-DevOps — DevOps, ALM, RAP Packaging

> Extracted from design.md DevOps section. Module: `pega-devops`

## Rule Types
- `Rule-Obj-Ruleset` — Ruleset definition & versioning
- `Rule-Obj-Product` — RAP packaging
- `Rule-Obj-Patch` — Patch management
- `Rule-Obj-TestCase` — Rule test cases

## Ruleset Lifecycle

```
OPEN → LOCKED → AVAILABLE
```

```java
public record RulesetNameContent(String rulesetType, String description) {}
public record RulesetVersionContent(String rulesetName, String version, boolean isLocked,
    List<String> prerequisiteRulesets) {}
```

## RAP Packaging

```java
public record ProductContent(String productName, String productVersion, List<String> applications,
    boolean includeDataTypes, boolean includeOperators, boolean includeAccessGroups) {}
public record PatchContent(String patchName, String description, List<RuleRef> includedRules) {}
public record RuleRef(String className, String ruleName, String ruleType) {}
```

## Rule Test Cases

```java
public record RuleTestCaseContent(String targetRuleClass, String targetRuleName, String targetRuleType,
    List<ClipboardSetup> setup, List<TestAssertion> assertions) {}
public record ClipboardSetup(String pageName, String className, JsonNode mockData) {}
public record TestAssertion(String type, String property, Object expectedValue) {}
```

## Guardrail Scanning
- Automated compliance checks on rules
- Warning levels: INFO, WARNING, ERROR
- Categories: performance, security, maintainability

## Branching & Merging
- Branch Ruleset for parallel development
- Merge conflict detection and resolution
- Version comparison (diff)

## Related Properties
- Property 15: Ruleset Lifecycle State Machine
- Property 29: Ruleset Lifecycle State Machine — Write Blocking


---

## Cross-Rule Interactions

### Outbound
| Target | Mechanism |
|--------|-----------|
| **Rule** | Export/import rules in RAP packages |
| **Ruleset** | Version management (OPEN → LOCKED → AVAILABLE) |
| **Guardrail** | Compliance scanning on merge/import |

### Inbound
| Caller | When |
|--------|------|
| **CI/CD Pipeline** | Automated build/deploy |
| **Admin Console** | Manual import/export |

### Branch Ruleset
- Shadow resolution: branch rules override base rules in branch context
- Merge via Pull Request with guardrail scanning

### E2E Coverage
- `features/devops/rap-branch-guardrail.feature`

### E2E Test Coverage
- Per-spec tests: `features/cross-rule-per-spec/rule-obj-devops-cross-rule.feature`
