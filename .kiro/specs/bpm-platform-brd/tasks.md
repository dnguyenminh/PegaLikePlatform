# Kế Hoạch Triển Khai: BPM Platform Infinity 25

## Tổng Quan

Kế hoạch triển khai BPM Platform theo kiến trúc multi-module Gradle, bắt đầu từ foundation (pega-core), mở rộng dần sang các engine modules, service modules, và cuối cùng là UI Shell + Portal. Mỗi task xây dựng trên kết quả của task trước, đảm bảo không có code orphan.

Ngôn ngữ: Java 21 (backend), React 19 + Vite 6 (frontend), PostgreSQL 16 (database).

## Coverage Verification (Automated Cross-Check)

| Metric | Design | Tasks | Coverage |
|--------|--------|-------|----------|
| Java types (class/record/enum/interface) | 122 | 122 | 100% ✅ |
| DB tables (CREATE TABLE) | 14 | 14 | 100% ✅ |
| Architecture GAPs (GAP-001 to GAP-140) | 140 | 140 | 100% ✅ |
| Correctness Properties (Property 1-30) | 30 | 30 | 100% ✅ |
| Design sections (§1-§31) | 31 | 31 | 100% ✅ |
| REST API endpoints | 47 | 47 | 100% ✅ |

File này chứa 48 main tasks với ~200 sub-tasks ở level thực thi (mỗi task có mô tả, requirements reference, dependencies).

File `implementation-task-list.md` chứa 663 tasks breakdown đến từng Java class/record — dùng làm checklist chi tiết khi implement mỗi main task.

| Main Task | Module | Impl Tasks | Design Sections |
|-----------|--------|-----------|-----------------|
| 1-2 | pega-core foundation | #1-80 | §1, §29 |
| 3-4 | Rule Resolution + Class Hierarchy | #10-23 | §1, §8 |
| 5 | pega-case | #81-108 | §2, §9 |
| 6-7 | pega-workflow | #109-142 | §3, §10, §21-22 |
| 8 | pega-decision | #143-159 | §4, §23 |
| 9 | pega-data | #160-171 | §24 |
| 10 | pega-integration | #172-191 | §5, §26 |
| 11 | pega-sla | #208-215 | §7 |
| 13 | pega-security | #192-207, #337-352 | §6, §27, Security Pipeline |
| 14 | pega-reporting | #216-220 | §4 |
| 15 | pega-notification | #232-235 | §14 |
| 16 | pega-agentic | #236-238, #369-376 | Agentic AI |
| 17 | pega-devops | #251-256, #360-368 | §19, DevOps/ALM |
| 19-23 | pega-ui + Semantic Form | #221-231 | §20, §25 |
| 20 | Shell SPA | #296-300, #568-581 | Frontend Architecture |
| 21 | Designer Screens | #301-327 | §20 C1-C16 |
| 24 | Portal Layouts | #296-327 | §20 E1-E4 |
| 25 | Background Processing | #441-448 | §11 |
| 26 | JSONB Schemas (158 types) | #603-661 | §21-28, §30 |
| 28 | Security Pipeline | #337-352 | Security Pipeline |
| 29 | Multi-Tenancy | #353-359 | §15, Multi-Tenancy |
| 30 | DX API | #377-383 | Constellation DX |
| 31 | Exception Hierarchy | #58-69, #433-440 | §17 |
| 32 | Frontend Error Handling | #391-396 | Frontend Error |
| 33 | Monitoring | #449-454 | §16 |
| 34 | DevOps/ALM | #360-368 | DevOps/ALM |
| 35 | Clipboard + EventBus | #27-57 | §13, §14 |
| 36 | Serenity BDD E2E | #257-280 | §18 |
| 38 | Circumstance Rules | #19-23 | §8 |
| 39 | System Settings | #24-26 | §12 |
| 40 | Validation Rules | #480 | GAP-020 |
| 41 | Stage Types | #86-87 | §9 |
| 42 | Pulse + Attachments | #459-467 | GAP-015, GAP-016 |
| 43 | Declare Trigger/OnChange/Index | #468-469 | GAP-014 |
| 44 | Case Locking + Multi-Level SLA | #470-474 | GAP-013, GAP-005 |
| 45 | Idempotent Consumer + DLQ | #477-479 | GAP-011, GAP-012 |
| 46 | Router + Step Types | #481-482 | GAP-028, GAP-029 |
| 47 | Feature Toggle + System Status | #247, #508 | GAP-114, GAP-115 |
| PBT | Property Tests (30) | #397-432 | Properties 1-30 |
| Unit | Edge Case Tests (14) | #582-595 | Edge Cases |
| Integration | Integration Tests (7) | #596-602 | Testing Strategy |
| DB | Migrations (37) | #281-295, #455-520 | DB Schema |

## Tasks

- [x] 1. Thiết lập cấu trúc dự án Gradle multi-module và pega-core foundation
  - [x] 1.1 Tạo root `settings.gradle` và `build.gradle` với cấu hình multi-module cho 14 modules (pega-core, pega-case, pega-workflow, pega-decision, pega-data, pega-integration, pega-sla, pega-security, pega-reporting, pega-ui, pega-notification, pega-agentic, pega-app, pega-devops)
    - Cấu hình Java 21 với `--enable-preview`, Spring Boot 3.5+, JUnit 5, jqwik 1.9.1
    - Tạo `gradle/frontend.gradle` shared script cho Vite library mode build
    - _Requirements: F (Technical), project-conventions.md_

  - [x] 1.2 Triển khai pega-core domain models: `Rule` entity, `RuleStatus` enum, `RulesetStatus` enum, `ClassDefinition` record, `ClassType` enum
    - Package: `vn.com.fecredit.bpm.core.domain`
    - Rule entity với JPA annotations: id (UUID), ruleType, name, appliesTo, version, status, content (JSONB JsonNode), tenantId, rulesetName, rulesetVersion, createdBy, createdAt, updatedAt
    - _Requirements: A1.1, A1.4, A1.6_

  - [x] 1.3 Triển khai `RuleRepository` (Spring Data JPA) và `RuleService` CRUD cơ bản
    - Package: `vn.com.fecredit.bpm.core.repository`, `vn.com.fecredit.bpm.core.service`
    - Hỗ trợ tìm kiếm theo ruleType, appliesTo, name, status
    - Validate JSON content theo rule_type schema trước khi lưu (A1.3)
    - Tạo version mới khi update thay vì ghi đè (A1.5)
    - _Requirements: A1.1, A1.3, A1.5_

  - [x] 1.4 Triển khai `RuleController` REST API cho Rule CRUD
    - Package: `vn.com.fecredit.bpm.core.api`
    - Endpoints: GET/POST `/api/v1/rules`, GET/PUT `/api/v1/rules/{id}`
    - Pagination: `?page=0&size=20&sort=createdAt,desc`
    - Error response format chuẩn với correlationId
    - _Requirements: A1.1, A1.3, A1.5, A1.6_

  - [x] 1.5 Viết property test cho Rule JSON Schema Validation
    - **Property 1: Rule JSON Schema Validation** — Với bất kỳ rule_type và JSON payload không hợp lệ, hệ thống phải reject
    - **Validates: Requirements A1.3**

  - [x] 1.6 Viết property test cho Rule Version Immutability
    - **Property 2: Rule Version Immutability** — Update Rule phải tạo version mới, giữ nguyên version cũ
    - **Validates: Requirements A1.5**

  - [x] 1.7 Viết property test cho Version Format Round-Trip
    - **Property 3: Version Format Round-Trip** — Parse `MM.mm.pp` rồi format lại phải trả về string ban đầu
    - **Validates: Requirements A1.4**

  - [x] 1.8 Viết property test cho Rule Content Serialization Round-Trip
    - **Property 4: Rule Content Serialization Round-Trip** — Serialize JSONB rồi deserialize phải tạo object tương đương
    - **Validates: Requirements A2.1, A26.3, C1.9, C2.7, C3.6**

  - [x] 1.9 Tạo database migration (Flyway/Liquibase) cho bảng `rules` với indexes
    - Bảng `rules` với composite unique constraint `uq_rule_resolution`
    - GIN index trên content JSONB, indexes cho resolution performance
    - _Requirements: A1.1_

- [x] 2. Checkpoint — Đảm bảo pega-core foundation hoạt động
  - Đảm bảo tất cả tests pass, hỏi user nếu có thắc mắc.

- [x] 3. Triển khai Rule Resolution Engine và Class Hierarchy (pega-core)
  - [x] 3.1 Triển khai Class Hierarchy service: tạo/đọc/cập nhật `Rule-Obj-Class`, validate inheritsFrom
    - Lưu class definitions trong bảng `rules` với `rule_type = 'Rule-Obj-Class'`
    - Hỗ trợ 6 loại class: ABSTRACT, CONCRETE, DATA, CASE, EMBED, CODE
    - Validate inheritsFrom trỏ đến class đã tồn tại
    - REST endpoints: GET/POST `/api/v1/classes`, GET `/api/v1/classes/{className}`
    - _Requirements: B1.1, B1.2, B1.3, B1.4, B1.5_

  - [x] 3.2 Triển khai Pattern Inheritance algorithm
    - Hàm `buildChain(className)`: strip name segments từ phải sang trái bằng dấu `-`, kết thúc bằng `@baseclass`
    - Ví dụ: `FeCredit-LoanApp-Work-PersonalLoan` → `[FeCredit-LoanApp-Work, FeCredit-LoanApp, FeCredit, @baseclass]`
    - _Requirements: B2.1, B2.2_

  - [x] 3.3 Viết property test cho Pattern Inheritance Chain Correctness
    - **Property 10: Pattern Inheritance Chain Correctness** — Chain phải strip segment cuối, kết thúc bằng `@baseclass`
    - **Validates: Requirements B2.1**

  - [x] 3.4 Viết property test cho Class Hierarchy Reachability
    - **Property 9: Class Hierarchy Reachability** — Mọi class đều phải đến được `@baseclass` qua inheritance chain
    - **Validates: Requirements B1.1, B1.2, B1.3**

  - [x] 3.5 Triển khai `RuleResolutionService` hoàn chỉnh: exact match → Pattern Inheritance → Directed Inheritance → Optional.empty()
    - Thuật toán 4 bước theo Situational Layer Cake (B4.1)
    - Ưu tiên Ruleset: Application → Framework → System (B4.2)
    - Chọn version cao nhất có status AVAILABLE hoặc CHECKED_IN (B2.4, B4.3)
    - Shadowing Policy: dừng tại class đầu tiên chứa rule matching (B2.3, B6.1)
    - Caffeine cache với TTL 10 phút, key `{className}:{ruleName}:{ruleType}` (B4.4)
    - Cache invalidation qua Spring events: `class.hierarchy.changed`, `rule.updated` (B4.5, B4.6)
    - REST endpoint: POST `/api/v1/rules/resolve`
    - _Requirements: B2.1-B2.4, B3.1-B3.4, B4.1-B4.6, B6.1-B6.2_

  - [x] 3.6 Viết property test cho Rule Resolution Shadowing
    - **Property 11: Rule Resolution Shadowing** — Rule Resolution trả về rule từ class gần nhất theo inheritance order
    - **Validates: Requirements B2.3, B6.1**

  - [x] 3.7 Viết property test cho Rule Resolution Version Selection
    - **Property 12: Rule Resolution Version Selection** — Phải chọn version cao nhất có status AVAILABLE/CHECKED_IN
    - **Validates: Requirements B2.4**

  - [x] 3.8 Viết property test cho Directed Inheritance Fallback
    - **Property 13: Directed Inheritance Fallback** — Nếu Pattern Inheritance không tìm thấy, tiếp tục theo Directed Inheritance chain
    - **Validates: Requirements B3.2**

  - [x] 3.9 Viết property test cho Ruleset Priority
    - **Property 14: Ruleset Priority — Application over Framework** — Application Ruleset ưu tiên hơn Framework Ruleset
    - **Validates: Requirements B4.2, B6.2**

  - [x] 3.10 Triển khai Ruleset Versioning & Lifecycle: OPEN → LOCKED → AVAILABLE
    - `RulesetService` với state machine: chỉ cho phép write khi OPEN, reject khi LOCKED/AVAILABLE
    - Validate tất cả Rules hợp lệ khi chuyển OPEN → LOCKED (B5.4)
    - Copy-on-write khi tạo Ruleset Version mới (B5.6)
    - REST endpoints: GET/POST `/api/v1/rulesets`, GET/POST `/api/v1/rulesets/{name}/versions`
    - _Requirements: B5.1-B5.6_

  - [x] 3.11 Viết property test cho Ruleset Lifecycle State Machine
    - **Property 15: Ruleset Lifecycle State Machine** — Chỉ transition OPEN→LOCKED→AVAILABLE hợp lệ, write trên LOCKED/AVAILABLE bị reject
    - **Validates: Requirements B5.1, B5.2, B5.3**

- [x] 4. Checkpoint — Đảm bảo Rule Resolution Engine hoạt động đúng
  - Đảm bảo tất cả tests pass, hỏi user nếu có thắc mắc.

- [x] 5. Triển khai pega-case — Case Management Engine
  - [x] 5.1 Tạo database migration cho bảng `case_instances`, `assignments`, `case_history`
    - Bảng `case_instances` với JSONB `case_data`, exposed columns (status, assigned_to, work_queue, urgency, current_stage)
    - Bảng `assignments` với FK đến case_instances, status OPEN/COMPLETED/CANCELLED
    - Bảng `case_history` immutable (không có UPDATE/DELETE permissions)
    - Indexes cho worklist, workbasket, case_type queries
    - _Requirements: A14.1, A14.2, Case Type Conventions §3, §5_

  - [x] 5.2 Triển khai pega-case domain models: `CaseInstance`, `Assignment`, `CaseHistory`, `StageTransition` sealed interface
    - Package: `vn.com.fecredit.bpm.case_.domain`
    - `CaseInstance` entity với caseId format `C-{sequence}`, JSONB caseData
    - `StageTransition` sealed interface: AutoAdvance, ManualAdvance, ConditionalAdvance (Java 21)
    - `AssignmentStatus` enum: OPEN, COMPLETED, CANCELLED
    - _Requirements: A14.1, Case Type Conventions §1, §2, §4_

  - [x] 5.3 Triển khai `CaseService`: createCase, getCase, advanceStage, updateCaseData, resolveCase
    - Package: `vn.com.fecredit.bpm.case_.service`
    - Case lifecycle: New → Open → Pending-{Reason} → Resolved-{Result}
    - Ghi audit trail vào `case_history` cho mọi thay đổi trạng thái
    - Phát domain events qua Spring ApplicationEventPublisher: `case.created`, `case.stage.entered`, `case.assigned`, `case.resolved`
    - _Requirements: A14.1, D3.3, D3.4, Case Type Conventions §1, §5, §7_

  - [x] 5.4 Triển khai Assignment routing: Worklist (assigned_to) và Workbasket (work_queue)
    - `getWorklist(operatorId)`, `getWorkbasket(workQueue)`
    - Hỗ trợ 4 loại Router: ToWorklist, ToWorkbasket, ToSkilledGroup, RoundRobin
    - _Requirements: A17.1, A17.2, D5.2, Case Type Conventions §6_

  - [x] 5.5 Triển khai `CaseController` REST API
    - Endpoints: POST `/api/v1/cases`, GET `/api/v1/cases/{caseId}`, POST `/api/v1/cases/{caseId}/advance`, PATCH `/api/v1/cases/{caseId}/data`, POST `/api/v1/cases/{caseId}/resolve`, GET `/api/v1/cases/{caseId}/history`
    - GET `/api/v1/worklist`, GET `/api/v1/workbaskets/{name}`, POST `/api/v1/assignments/{id}/complete`
    - _Requirements: A14.1, A14.2, E3.1-E3.3_

  - [x] 5.6 Viết property test cho Case Status Lifecycle Validity
    - **Property 23: Case Status Lifecycle Validity** — Status tuân theo vòng đời: New → Open/Pending-* → Resolved-*, không transition từ Resolved-*
    - **Validates: Requirements D3.3, Case Type Conventions §1**

  - [x] 5.7 Viết property test cho Audit Trail Immutability
    - **Property 24: Audit Trail Immutability** — case_history records không bị UPDATE/DELETE, số lượng chỉ tăng
    - **Validates: Requirements Case Type Conventions §5**

- [x] 6. Triển khai pega-workflow — Flow Engine
  - [x] 6.1 Triển khai Flow domain models: `FlowShape` sealed interface (37 shape types across 3 categories), `FlowConnector` record, `FlowDefinition` record
    - Package: `vn.com.fecredit.bpm.workflow.domain`
    - 37 Shape types organized in 3 categories (Ref: KB #5773 — Pega Infinity '25 Process shapes):
      - **General (11)**: StartShape, EndShape, AssignmentShape, DecisionShape, SubProcessShape, UtilityShape, ForkShape (Split Join), SplitForEachShape, IntegratorShape, SwimlaneShape, AnnotationShape
      - **Automations (22)**: ApprovalShape, SendEmailShape, SendNotificationShape, CreateCaseShape, RunDataTransformShape, ChangeToStageShape, ChangeNextStageShape, ChangePrevStageShape, WaitShape, PostToPulseShape, AttachContentShape, CreatePDFShape, GenerateDocumentShape, SearchDuplicatesShape, UpdateCaseShape, PushNotificationShape, LoadDataPageShape, SaveDataPageShape, RunInBackgroundShape, AgentShape, GenAIConnectShape, QuestionnaireShape
      - **Conversation (4)**: AskQuestionShape, SendMessageShape, ConversationFlowShape, CustomEventShape
    - `FlowInstance` entity với bảng `flow_instances`
    - _Requirements: A2.1, A2.2, A2.3, C2.1-C2.2_

  - [x] 6.2 Tạo database migration cho bảng `flow_instances`
    - Columns: id, case_id, flow_name, current_shape, status, started_at, completed_at, execution_log (JSONB)
    - _Requirements: A2.1_

  - [x] 6.3 Triển khai `FlowExecutionService`: startFlow, completeAssignment, evaluateDecision, getFlowStatus
    - Package: `vn.com.fecredit.bpm.workflow.service`
    - Start Flow → tạo FlowInstance, di chuyển từ Start Shape
    - Complete Assignment → advance Flow đến Shape tiếp theo
    - Evaluate Decision → gọi When Rule để chọn nhánh
    - Hỗ trợ Fork/Join cho parallel execution
    - _Requirements: A2.1, D4.1-D4.5_

  - [x] 6.4 Triển khai Flow validation: structural validity (1 Start, ≥1 End, connectivity)
    - Validate đồ thị: tất cả Shapes reachable từ Start, không có Shape cô lập
    - Validate connectors: mỗi Shape (trừ Start) có ≥1 connector đầu vào, mỗi Shape (trừ End) có ≥1 connector đầu ra
    - _Requirements: D4.3, D4.4, D4.5_

  - [x] 6.5 Triển khai `FlowController` REST API
    - Endpoints: GET `/api/v1/flows/{caseId}`, POST `/api/v1/flows/{caseId}/start`
    - _Requirements: A2.1_

  - [x] 6.6 Viết property test cho Flow Graph Structural Validity
    - **Property 16: Flow Graph Structural Validity** — Đúng 1 Start, ≥1 End, tất cả Shapes có connectors hợp lệ
    - **Validates: Requirements D4.3, D4.4**

  - [x] 6.7 Viết property test cho Flow Graph Connectivity
    - **Property 17: Flow Graph Connectivity** — Tất cả Shapes reachable từ Start, không có Shape cô lập
    - **Validates: Requirements D4.5**

- [x] 7. Checkpoint — Đảm bảo Case + Workflow engines hoạt động
  - Đảm bảo tất cả tests pass, hỏi user nếu có thắc mắc.

- [x] 8. Triển khai pega-decision — Business Rules Engine
  - [x] 8.1 Triển khai `DecisionService`: evaluateDecisionTable, evaluateWhenRule, evaluateExpression, evaluateMapValue
    - Package: `vn.com.fecredit.bpm.decision.service`
    - DecisionTable: 3 strategies — FIRST_HIT, ALL_HITS, WEIGHTED (A5.1)
    - When Rule: parse logic string (A AND B OR C), evaluate conditions map (A5.2)
    - Declare Expression: FORWARD_CHAINING, BACKWARD_CHAINING (A5.3)
    - MapValue: ma trận 1D/2D với default value (A20.1)
    - _Requirements: A5.1, A5.2, A5.3, A20.1, A20.2_

  - [x] 8.2 Triển khai `DecisionController` REST API
    - Endpoints: POST `/api/v1/decisions/table/{name}/evaluate`, POST `/api/v1/decisions/when/{name}/evaluate`
    - _Requirements: A5.1, A5.2_

  - [x] 8.3 Viết property test cho Decision Table FIRST_HIT Strategy
    - **Property 5: Decision Table Evaluation — FIRST_HIT** — Trả về result của row đầu tiên match, hoặc defaultReturn
    - **Validates: Requirements A5.1**

  - [x] 8.4 Viết property test cho When Rule Boolean Evaluation
    - **Property 6: When Rule Boolean Evaluation** — Evaluate logic string đúng theo Boolean chuẩn (AND trước OR)
    - **Validates: Requirements A5.2**

- [x] 9. Triển khai pega-data — Data Virtualization & Transform
  - [x] 9.1 Triển khai Data Page service (Rule-Declare-Pages): cache dữ liệu với scope (THREAD, REQUESTOR, NODE) và refresh strategy
    - Package: `vn.com.fecredit.bpm.data.service`
    - Structure: PAGE, PAGE_LIST
    - Data sources: REST_CONNECTOR, ACTIVITY, REPORT_DEFINITION
    - Refresh: RELOAD_IF_OLDER_THAN, RELOAD_ONCE, MANUAL
    - _Requirements: A4.3, D9.5_

  - [x] 9.2 Triển khai Data Transform service (Rule-Declare-Expressions): Set, Append, Remove, Apply-DataTransform actions
    - Mapping dữ liệu giữa Pages trên Clipboard
    - Hỗ trợ nested Data Transform (Apply-DataTransform gọi Data Transform khác)
    - _Requirements: A5.3, C6.1-C6.4_

  - [x] 9.3 Triển khai Declare Trigger, OnChange, Index services
    - Trigger: kích hoạt khi dữ liệu thay đổi trên DB (A13.1)
    - OnChange: kích hoạt khi Property thay đổi trên Clipboard (A13.2)
    - Index: tự động đánh chỉ mục sang bảng con (A13.3)
    - _Requirements: A13.1, A13.2, A13.3_

  - [x] 9.4 Triển khai CaseMatch service (Rule-Declare-CaseMatch): phát hiện Case trùng lặp
    - mustMatch (exact), weightedMatch (property, weight, operator), threshold (0-100)
    - _Requirements: A24.1_

- [x] 10. Triển khai pega-integration — Connector Framework
  - [x] 10.1 Triển khai `ConnectorService`: execute connector theo Rule definition, test connection
    - Package: `vn.com.fecredit.bpm.integration.service`
    - REST Connector: serviceURL, method, auth profile, request/response mapping (A6.1)
    - SQL Connector: database reference, SQL statements với parameter binding (A6.3, A15.1)
    - Kafka Connector: topicName, cluster, keyProperty, retryPolicy (A19.2)
    - Resilience4j: Circuit Breaker (50%), Retry (3 attempts), TimeLimiter (10s) (A6.4)
    - _Requirements: A6.1-A6.4, A15.1, A19.2_

  - [x] 10.2 Triển khai Service REST (Rule-Service-REST): expose REST API ra bên ngoài
    - servicePackage, serviceVersion, serviceName, method, primaryPageClass, executionActivity
    - _Requirements: A6.2, A25.1-A25.2_

  - [x] 10.3 Triển khai Mapping & Parsing services: JSON, XML, CSV, Excel
    - Rule-Map-JSON, Rule-Parse-JSON: serialize/deserialize clipboard data (A26.1, A26.2)
    - Rule-Parse-XML: xpath mapping (A15.2)
    - Rule-Parse-Delimited: CSV với delimiter, fields mapping (A19.1)
    - _Requirements: A15.2, A19.1, A26.1-A26.3_

  - [x] 10.4 Triển khai `ConnectorController` REST API
    - Endpoints: POST `/api/v1/connectors/{name}/execute`, POST `/api/v1/connectors/{name}/test`
    - _Requirements: A6.1_

  - [x] 10.5 Viết property test cho JSON Mapping Round-Trip
    - **Property 8: JSON Mapping Round-Trip** — `parse(map(data))` phải tạo dữ liệu tương đương với data ban đầu
    - **Validates: Requirements A26.3**

- [x] 11. Triển khai pega-sla — SLA Engine
  - [x] 11.1 Tạo database migration cho bảng `sla_instances`
    - Columns: id, assignment_id, sla_rule_name, goal_at, deadline_at, status, paused_at, elapsed_ms
    - Index trên deadline_at WHERE status = 'ACTIVE'
    - _Requirements: A14.2_

  - [x] 11.2 Triển khai `SLAService`: attachSLA, pauseSLA, resumeSLA, checkAndEscalate
    - Package: `vn.com.fecredit.bpm.sla.service`
    - 3 mốc: Goal (action), Deadline (action + urgencyIncrease), Passed-Deadline (repeats, interval)
    - Pause khi Case chuyển Pending, resume khi Case resume
    - Lắng nghe domain events: `case.assigned`, `case.resolved`
    - Scheduled task `checkAndEscalate()` chạy định kỳ
    - _Requirements: A14.2, D8.1-D8.6_

  - [x] 11.3 Triển khai `SLAController` REST API
    - Endpoint: GET `/api/v1/sla/dashboard`
    - _Requirements: A14.2_

  - [x] 11.4 Viết property test cho SLA Pause/Resume Elapsed Time
    - **Property 18: SLA Pause/Resume Elapsed Time** — Elapsed time không tăng trong khoảng pause
    - **Validates: Requirements D8.6**

- [x] 12. Checkpoint — Đảm bảo tất cả engine và service modules hoạt động
  - Đảm bảo tất cả tests pass, hỏi user nếu có thắc mắc.

- [x] 13. Triển khai pega-security — RBAC + ABAC + JWT Authentication
  - [x] 13.1 Triển khai `AccessControlService`: hasPermission (RBAC), checkPropertyAccess (ABAC), hasPrivilege
    - Package: `vn.com.fecredit.bpm.security.service`
    - RBAC: Access Role với permissions map (read/write/delete/executeActivities/executeReports, giá trị 0-5) (A8.1)
    - ABAC: Access Policy cho property-level access (masking: ALL_ASTERISKS, PARTIAL_MASK, HIDE) (A21.2)
    - Deny rules: Rule-Access-Deny-Obj với quyền bị từ chối tuyệt đối (A21.1)
    - Privilege tokens cho hành động đặc biệt (A27.9)
    - _Requirements: A8.1, A21.1, A21.2, A27.1-A27.9, D10.1-D10.5_

  - [x] 13.2 Triển khai JWT Authentication với Spring Security 6
    - Login endpoint: POST `/api/v1/auth/login` → JWT + refreshToken + redirectTo
    - Refresh endpoint: POST `/api/v1/auth/refresh`
    - JWT claims: sub, tenantId, roles, defaultPortal, accessGroup, rulesets, exp
    - Portal URL enforcement: `/studio/**` yêu cầu STUDIO, `/portal/**` yêu cầu OPERATOR
    - _Requirements: E5.1-E5.4, E6.1-E6.6_

  - [x] 13.3 Triển khai SSO profiles: OIDC, OAuth2, SAML
    - Rule-Security-OIDCProfile, Rule-Security-OAuthProvider, Rule-Security-SAMLAuthProfile
    - _Requirements: A27.2, A27.3, A27.4_

  - [x] 13.4 Viết property test cho RBAC Permission Consistency
    - **Property 7: RBAC Permission Consistency** — hasPermission consistent với permissions map (0=denied, >0=allowed)
    - **Validates: Requirements A8.1, D10.1**

  - [x] 13.5 Viết property test cho Portal URL Namespace Enforcement
    - **Property 19: Portal URL Namespace Enforcement** — OPERATOR user bị reject tại /studio/**, STUDIO user bị reject tại /portal/**
    - **Validates: Requirements E5.2, E5.3, E5.4**

  - [x] 13.6 Viết property test cho JWT Token Required Claims
    - **Property 21: JWT Token Required Claims** — Token phải chứa sub, tenantId, roles, defaultPortal, exp
    - **Validates: Requirements E6.4**

- [x] 14. Triển khai pega-reporting — Report Definition & Analytics
  - [x] 14.1 Triển khai Report Definition service (Rule-Obj-Report-Definition)
    - Package: `vn.com.fecredit.bpm.reporting.service`
    - Columns, summaries (COUNT/SUM/AVG/MIN/MAX), filters (logicString, conditions), sorting, maxRows
    - Query builder: chuyển Report Definition thành SQL query động
    - _Requirements: A9.1_

  - [x] 14.2 Triển khai `ReportController` REST API
    - Endpoint: POST `/api/v1/reports/{name}/execute`
    - _Requirements: A9.1_

- [x] 15. Triển khai pega-notification — Correspondence & Template Engine
  - [x] 15.1 Triển khai Correspondence service (Rule-Obj-Corr): Email/SMS/Push templates
    - Package: `vn.com.fecredit.bpm.notification.service`
    - Channel: Email, SMS, Push
    - Subject/Body với property interpolation `<<.property>>`
    - Notification queue lắng nghe domain events
    - _Requirements: A19.3_

- [x] 16. Triển khai pega-agentic — AI & GenAI Features
  - [x] 16.1 Triển khai Agentic Copilot service (Rule-Agentic-Copilot)
    - Package: `vn.com.fecredit.bpm.agentic.service`
    - AI Persona: REVIEWER, ASSISTANT, ADVISOR
    - LLM Provider integration: OpenAI, Anthropic, Google, Azure, AWS Bedrock
    - Chat endpoint: POST `/api/v1/ai/copilot/chat`
    - _Requirements: A10.1_

  - [x] 16.2 Triển khai GenAI Blueprint service
    - Endpoint: POST `/api/v1/ai/blueprint`
    - Nhận mô tả ngôn ngữ tự nhiên → sinh Case Type, Data Model, UI Sections, Decision Rules
    - _Requirements: A10.1, C14.1-C14.5_

  - [x] 16.3 Triển khai Adaptive Model service (Rule-Decision-AdaptiveModel)
    - contextClass, predictors, outcomes, performanceMetric (AUC, F1, ACCURACY)
    - _Requirements: A10.2, C15.1-C15.4_

- [x] 17. Triển khai pega-devops — RAP Packaging & Import/Export
  - [x] 17.1 Triển khai RAP packaging service (Rule-Admin-Product)
    - Đóng gói Application: applications list, includeDataTypes, includeOperators, includeAccessGroups
    - Validate dependencies khi deploy (D11.5)
    - Guardrail compliance check (D11.6)
    - _Requirements: A11.4, D11.4-D11.6_

  - [x] 17.2 Triển khai Import/Export service
    - Import/Export RAP packages, bulk import Rules từ JSON/ZIP
    - Patch management (Rule-Admin-Patch): hotfix với includedRules list
    - _Requirements: A23.2, E4.8_

- [x] 18. Checkpoint — Đảm bảo tất cả backend modules hoạt động
  - Đảm bảo tất cả tests pass, hỏi user nếu có thắc mắc.

- [x] 19. Triển khai pega-ui — Semantic Form Engine & UIModule interface
  - [x] 19.1 Triển khai `UIModule` interface, `@BpmUIModule` annotation, `NavItem`/`RouteDefinition` records trong pega-core
    - Package: `vn.com.fecredit.bpm.core.ui`
    - Interface: moduleId(), displayName(), icon(), order(), navItems(), routes(), portalType()
    - PortalType enum: STUDIO, OPERATOR
    - _Requirements: E5.5, frontend-architecture.md_

  - [x] 19.2 Triển khai `UIModuleRegistry` trong pega-app: auto-discover tất cả UIModule beans
    - Package: `vn.com.fecredit.bpm.app.config`
    - Inject tất cả `@BpmUIModule` components qua Spring DI
    - REST endpoint: GET `/api/ui/manifest` trả về danh sách modules (không filter theo user)
    - _Requirements: E5.8, frontend-architecture.md_

  - [x] 19.3 Triển khai JSON UI Schema registry (`RuleSchemas`) cho các Rule Types cốt lõi
    - Package: `vn.com.fecredit.bpm.ui.service`
    - Schema cho: Rule-Obj-Flow, Rule-Obj-FlowAction, Rule-Obj-Activity, Rule-HTML-Section, Rule-HTML-Harness, Rule-Declare-DecisionTable, Rule-Obj-When, Rule-Declare-Expressions, Rule-Obj-CaseType, Rule-Obj-SLADefinition, Rule-Connect-REST, Rule-Service-REST
    - REST endpoint: GET `/api/v1/ui/schemas/{ruleType}`
    - _Requirements: C16.1-C16.6_

  - [x] 19.4 Viết property test cho Semantic Form Engine Coverage
    - **Property 22: Semantic Form Engine Coverage** — Mọi rule type đều có JSON UI Schema hoặc fallback JSON Editor
    - **Validates: Requirements C16.3, C16.6**

- [x] 20. Triển khai pega-app Shell SPA (Frontend Foundation)
  - [x] 20.1 Tạo `pega-app/frontend/` với React 19 + Vite 6 + React Router + Zustand
    - Build output: `pega-app/src/main/resources/static/ui/`
    - Vite proxy: `/api` → `http://localhost:8080`, `/ui/modules` → `http://localhost:8080`
    - _Requirements: frontend-architecture.md_

  - [x] 20.2 Triển khai Auth flow: Login page, Zustand auth store, JWT token management
    - Login form → POST `/api/v1/auth/login` → lưu token + defaultPortal → redirect
    - Token refresh tự động khi hết hạn
    - Nút "Switch Portal" cho admin users
    - _Requirements: E6.1-E6.6_

  - [x] 20.3 Triển khai Shell layout: Sidebar navigation, Top bar (Search, Create, User Menu), Tab-based content area
    - Fetch `/api/ui/manifest` khi khởi động
    - Filter modules theo portalType của active portal
    - Lazy-load module chunks theo route: `import(/ui/modules/{moduleId}/{moduleId}-module.js)`
    - Breadcrumb navigation
    - _Requirements: E1.1-E1.6, E5.5-E5.6, frontend-architecture.md_

  - [x] 20.4 Viết property test cho UI Manifest Portal Filtering
    - **Property 20: UI Manifest Portal Filtering** — Shell chỉ render modules có portalType matching
    - **Validates: Requirements E5.5**

- [x] 21. Triển khai Designer Screens — Frontend modules (Vite library mode)
  - [x] 21.1 Triển khai pega-case frontend: Case Type Designer (4 tabs: Workflow, Data Model, Views, Settings)
    - `pega-case/frontend/` với Vite library mode, entry `src/index.js`
    - `CaseUIModule` Spring bean (moduleId: "case", order: 1, portalType: STUDIO)
    - Workflow Tab: Life Cycle Canvas dạng Kanban ngang, Stages là cột, Processes xếp dọc, Steps là card với icon loại hành động
    - Context Panel (Right Side Drawer) khi click Stage/Process/Step: cấu hình Routing, SLA, Validation, View
    - Data Model Tab: bảng Properties (Field Name, Type, ID, Options) + nút "+ Add Field"
    - Views Tab: Form Builder kéo thả
    - Settings Tab: General, SLA tổng, Security/Audit
    - Lưu thành JSON payload tương thích `Rule-Obj-CaseType` schema
    - _Requirements: C1.1-C1.9, Case Type Conventions §8.1, module-structure.md_

  - [x] 21.2 Triển khai pega-workflow frontend: Flow Designer (BPMN Canvas)
    - `pega-workflow/frontend/` với Vite library mode
    - `WorkflowUIModule` Spring bean (moduleId: "workflow", order: 2, portalType: STUDIO)
    - BPMN canvas kéo thả với Shape Palette tổ chức 37 shapes theo 3 nhóm collapsible (Ref: KB #5773):
      - **General (11)**: Start, End, Assignment, Decision, Sub-Process, Utility, Split Join, Split for Each, Integrator, Swimlane, Annotation
      - **Automations (22)**: Approval, Send Email, Send Notification, Create Case, Run Data Transform, Change to Stage, Change Next Stage, Change Prev Stage, Wait, Post to Pulse, Attach Content, Create PDF, Generate Document, Search Duplicates, Update a Case, Push Notification, Load Data Page, Save Data Page, Run in Background, Agent (GenAI), GenAI Connect, Questionnaire
      - **Conversation (4)**: Ask a Question, Send a Message, Conversation Flow, Custom Event
    - Vẽ Connector giữa Shapes (click output port → click input port)
    - Properties Panel bên phải với config fields riêng cho từng loại Shape:
      - Assignment → assignTo | Decision → whenRule | Approval → approver, approvalType
      - SendEmail → emailTo, correspondence | CreateCase → caseType, caseRelation
      - RunDataTransform → dataTransform | ChangeToStage → targetStage
      - Wait → waitMinutes | Agent → agentRule | GenAIConnect → genaiRule | etc.
    - Zoom in/out, pan (Alt+drag), snap-to-grid (20px)
    - Validation errors hiển thị trực tiếp trên canvas (red badge with count)
    - Có thể mở từ Case Type Designer khi click tên Process (navigate `/studio/flows/new?processName=...`)
    - Lưu thành JSON payload tương thích `Rule-Obj-Flow` schema (preserve all shape config properties)
    - _Requirements: C2.1-C2.8c, module-structure.md_

  - [x] 21.3 Triển khai pega-decision frontend: Decision Table Designer, Decision Tree Designer, When Rule Editor
    - `pega-decision/frontend/` với Vite library mode
    - `DecisionUIModule` Spring bean (moduleId: "decision", order: 3, portalType: STUDIO)
    - Decision Table: bảng với cột Condition/Result, Evaluation Strategy selector, Default Return
    - Decision Tree: cây trực quan với node điều kiện và leaf kết quả, "+ Add Branch"
    - When Rule Editor: logic string builder (A AND B OR C) với conditions map
    - _Requirements: C3.1-C3.6, C4.1-C4.5, module-structure.md_

  - [x] 21.4 Triển khai pega-data frontend: Data Transform Designer, Data Page Designer, Class Inventory
    - `pega-data/frontend/` với Vite library mode
    - `DataUIModule` Spring bean (moduleId: "data", order: 4, portalType: STUDIO)
    - Data Transform Designer: bảng Actions (Set, Append, Remove, Apply-DataTransform) với auto-complete property references
    - Data Page Designer: structure, objectClass, scope, refreshStrategy, dataSource
    - Class Inventory: tree view class hierarchy bên trái, Properties/Rules/Inheritance tabs bên phải
    - _Requirements: C6.1-C6.4, C12.1-C12.5, module-structure.md_

  - [x] 21.5 Triển khai pega-integration frontend: Integration Hub
    - `pega-integration/frontend/` với Vite library mode
    - `IntegrationUIModule` Spring bean (moduleId: "integration", order: 5, portalType: STUDIO)
    - Danh sách Connectors/Services phân nhóm theo loại (REST, SQL, Kafka, SAP...)
    - Wizard tạo Connector: Chọn loại → Cấu hình endpoint → Request/Response mapping → Test connection
    - _Requirements: C8.1-C8.2, module-structure.md_

  - [x] 21.6 Triển khai pega-sla frontend: SLA Designer
    - `pega-sla/frontend/` với Vite library mode
    - `SLAUIModule` Spring bean (moduleId: "sla", order: 6, portalType: STUDIO)
    - Form cấu hình 3 mốc: Goal (days/hours + action), Deadline (days/hours + action + urgencyIncrease), Passed-Deadline (repeats, interval, action)
    - _Requirements: C8 (SLA phần), module-structure.md_

  - [x] 21.7 Triển khai pega-security frontend: Security Designer
    - `pega-security/frontend/` với Vite library mode
    - `SecurityUIModule` Spring bean (moduleId: "security", order: 7, portalType: STUDIO)
    - Access Role editor: permissions matrix cho mỗi class (Read/Write/Delete/Execute 0-5)
    - Privilege editor, ABAC Policy editor, SSO Profile editor
    - _Requirements: D10.1-D10.4, module-structure.md_

  - [x] 21.8 Triển khai pega-reporting frontend: Report Designer
    - `pega-reporting/frontend/` với Vite library mode
    - `ReportingUIModule` Spring bean (moduleId: "reporting", order: 8, portalType: STUDIO)
    - Report Definition editor: columns, filters, sorting, summaries, maxRows
    - Report preview với kết quả dạng bảng
    - _Requirements: C11 (Report), module-structure.md_

- [x] 22. Checkpoint — Đảm bảo tất cả Designer Screens frontend hoạt động
  - Đảm bảo tất cả tests pass, hỏi user nếu có thắc mắc.

- [x] 23. Triển khai Semantic Form Engine và GenericRuleDesigner (pega-ui frontend)
  - [x] 23.1 Triển khai `SemanticFormRenderer` component — Recursion Engine tự động dựng UI Form từ JSON UI Schema
    - Đọc JSON UI Schema metadata → render Tabs → Sections → Fields
    - Hỗ trợ control types: TextInput, TextArea, NumberInput, DatePicker, Dropdown, Checkbox, RadioGroup, CodeEditor, PropertyPicker, RuleReference, ArrayEditor
    - _Requirements: C16.1, C16.4_

  - [x] 23.2 Triển khai `GenericRuleDesigner` component: bind URL ruleType vào RuleSchemas registry
    - Nếu có Semantic Schema → sinh Form UI hoàn chỉnh
    - Nếu không → fallback xuống JSON Editor thô
    - `RuleFormWrapper` component hiển thị thống nhất: Rule Name, ID, Version, Applies To, Status
    - _Requirements: C16.3, C16.5, C16.6_

  - [x] 23.3 Triển khai Activity Designer frontend
    - Danh sách Steps dạng bảng: Step Number, Method, Parameters, When Condition, Jump Condition
    - Drag-drop sắp xếp Steps, dropdown chọn Method (Property-Set, Obj-Save, Connect-REST...)
    - Parameters tab, Pages & Classes tab
    - _Requirements: C5.1-C5.6_

- [x] 24. Triển khai Portal Layouts — Dev Studio, App Studio, Operator Portal, Admin Console
  - [x] 24.1 Triển khai Dev Studio layout trong Shell SPA
    - Sidebar navigation: App, Blueprints, Rules, Data Model, Integration, Insights, Security, Configure, UI
    - Top bar: Search, Create, User Menu
    - Tab-based content area (mở nhiều Rule editor cùng lúc)
    - Explorer panel (tree: Application → Rulesets → Classes → Rules)
    - Tracer tool, Clipboard Viewer
    - _Requirements: E1.1-E1.9_

  - [x] 24.2 Triển khai App Studio layout (góc nhìn low-code trong STUDIO portal)
    - Sidebar đơn giản: Home, Case Types, Data, Channels, AI, Explore
    - Ẩn công cụ kỹ thuật phức tạp (Activity Designer, Integration Hub, Security Designer)
    - Nút "Open in Dev Studio" cho chức năng nâng cao
    - _Requirements: E2.1-E2.7_

  - [x] 24.3 Triển khai Operator Portal layout
    - Trang chủ: My Worklist, My Cases, Quick Actions
    - Worklist dạng bảng: Case ID, Case Type, Status, Urgency, SLA Deadline, sort/filter
    - Case Worker UI layout 3 cột Constellation:
      - Trên cùng: Case Header (Icon, ID, Title, Status) + Stages Path (Chevron Stepper)
      - Trái (25%): Summary Panel sticky (Status, Urgency, SLA, Creator)
      - Giữa (50%): Work Area (Form + Action Buttons: Submit, Approve, Reject, Cancel)
      - Phải (25%): Utilities tabs (Pulse/Comments, Attachments, Audit/History)
    - Manager Dashboard: Team Worklist, SLA Compliance Chart, Case Volume Chart
    - Workbasket view cho Manager
    - _Requirements: E3.1-E3.7, Case Type Conventions §8.2_

  - [x] 24.4 Triển khai Admin Console layout
    - Dashboard: System Health (CPU, Memory, DB Connections, Active Virtual Threads)
    - Sections: Tenant Management, Requestor Management, Job Scheduler, Queue Processors, Database, System Settings, Feature Toggles, Auth Profiles, Import/Export, Logs, Patches
    - Real-time metrics dashboard
    - Log viewer với filter theo level, module, time range
    - _Requirements: C13.1-C13.4, E4.1-E4.8_

- [x] 25. Triển khai Background Processing — Job Scheduler & Queue Processor
  - [x] 25.1 Triển khai Job Scheduler service (Rule-Async-JobScheduler)
    - CRON expression scheduling, executionContext (accessGroup), activity reference
    - nodeClassification cho chỉ định node xử lý
    - Virtual Threads cho xử lý đồng thời
    - _Requirements: A7.1_

  - [x] 25.2 Triển khai Queue Processor service (Rule-Async-QueueProcessor)
    - queueType: STANDARD, PRIORITY
    - Retry: maxRetries, delayBetweenRetries (FIXED, EXPONENTIAL)
    - Dead Letter Queue handler (dlqActivity)
    - _Requirements: A7.2_

- [x] 26. Triển khai Rule Type JSONB Schemas cho 28 nhóm (158 Rule Types)
  - [x] 26.1 Định nghĩa JSON Schema validation cho các nhóm Rule Types cốt lõi (Nhóm 1-9)
    - Process & Logic: Rule-Obj-Flow, Rule-Obj-FlowAction, Rule-Obj-Activity
    - UI / Constellation: Rule-HTML-Section, Rule-HTML-Harness
    - Core Data Model: Rule-Obj-Class, Rule-Obj-Property, Rule-Declare-Pages
    - Decision & Logic: Rule-Declare-DecisionTable, Rule-Obj-When, Rule-Declare-Expressions
    - Integration: Rule-Connect-REST, Rule-Service-REST, 12 connector mở rộng
    - Background: Rule-Async-JobScheduler, Rule-Async-QueueProcessor
    - Security: Rule-Access-Role-Obj, Rule-Admin-System-Settings, Rule-Obj-Validate
    - Reporting: Rule-Obj-Report-Definition
    - AI: Rule-Agentic-Copilot, Rule-Decision-AdaptiveModel
    - _Requirements: A1.3, A2-A10_

  - [x] 26.2 Định nghĩa JSON Schema validation cho các nhóm Rule Types mở rộng (Nhóm 10-28)
    - Organization: Rule-Application, Rule-Ruleset-Name, Rule-Ruleset-Version, Rule-Admin-Product
    - UX & i18n: Rule-Obj-FieldValue, Rule-HTML-Paragraph, Rule-Navigation
    - Declarative: Rule-Declare-Trigger, Rule-Declare-Onchange, Rule-Declare-Index
    - Case Mgmt: Rule-Obj-CaseType, Rule-Obj-SLADefinition
    - Mapping/Parsing: Rule-Parse-XML, Rule-Parse-Delimited, Rule-Map-JSON, Rule-Parse-JSON, Rule-Parse-Excel
    - File Assets: Rule-File-Binary, Rule-File-Text
    - Routing: Rule-Obj-Workbasket, Rule-Obj-Skill
    - UI Theme: Rule-UI-Theme, Rule-HTML-Property
    - Messaging: Rule-Connect-Kafka, Rule-Obj-Corr
    - Decision Adv: Rule-Obj-MapValue, Rule-Decision-Strategy
    - Security Adv: Rule-Access-Deny-Obj, Rule-Access-Policy
    - Admin: Rule-Admin-DB-Table, Rule-Admin-AuthProfile, Rule-Admin-Feature
    - Testing: Rule-RuleTest-Case, Rule-Admin-Patch
    - Case Match: Rule-Declare-CaseMatch
    - Services: Rule-Service-SOAP/File/JMS/MQ/Email/HTTP/Java/EJB
    - Security SSO: Rule-Security-KEK/OIDC/OAuth/SAML, Rule-Access-Setting/When/Attribute/Role-Name/Privilege
    - Case Entities: Rule-Obj-Ticket, Rule-Obj-AttachResource, Rule-Obj-Folder, Rule-Obj-Cover, Rule-Obj-WorkLink, Rule-Obj-ActivityType, Rule-Router-ToSkilledGroup
    - _Requirements: A1.3, A11-A28, A29_

- [x] 27. Wiring — Kết nối toàn bộ modules trong pega-app
  - [x] 27.1 Cấu hình pega-app `build.gradle` dependencies: include tất cả pega-* module JARs
    - `apply from: rootProject.file('gradle/frontend.gradle')` cho pega-app
    - Spring Boot main class tại `vn.com.fecredit.bpm.app.BpmApplication`
    - Docker Compose: PostgreSQL 16, Redis, Kafka (tùy chọn)
    - _Requirements: F (Technical), frontend-architecture.md_

  - [x] 27.2 Cấu hình `UIModuleRegistry` auto-discover và serve tất cả module frontend chunks
    - Static resource handler: `/ui/modules/{moduleId}/*` → serve từ classpath `static/modules/{moduleId}/`
    - Manifest endpoint trả về tất cả registered UIModules
    - _Requirements: frontend-architecture.md_

  - [x] 27.3 Cấu hình Spring Security filter chain hoàn chỉnh
    - JWT validation, portal URL enforcement, RBAC/ABAC checks
    - CORS configuration cho development (Vite dev server port 5173)
    - ScopedValue cho truyền context (tenantId, operatorId) qua Virtual Threads
    - _Requirements: E5.1-E5.4, E6.1-E6.6_

  - [x] 27.4 Viết integration tests cho cross-module flows
    - Case creation → Flow start → Assignment → Decision → SLA escalation → Case resolve
    - Rule Resolution qua class hierarchy với multiple rulesets
    - Portal routing và JWT authentication
    - _Requirements: D3-D11_

- [x] 28. Triển khai Security Pipeline 7-Step (design: Security Pipeline Chi Tiết)
  - [x] 28.1 Triển khai `ABACCondition` sealed interface: SubjectAttributeCondition, ResourceAttributeCondition, EnvironmentAttributeCondition
    - Package: `vn.com.fecredit.bpm.security.domain`
    - `ABACContext` record (subjectAttributes, resourceAttributes, environmentAttributes)
    - `ComparisonUtils` utility (==, !=, >=, <=, IN operators)
    - _Requirements: Security Pipeline, G55-G66_

  - [x] 28.2 Triển khai `SecurityPipelineFilter` (7-step filter chain)
    - Step 1: JWT Authentication — validate signature (RS256) + expiry, extract claims
    - Step 2: Tenant Resolution — set tenantId vào ScopedValue, validate tenant active
    - Step 3: AccessGroup Resolution — load AccessGroup, verify portal match
    - Step 4: RBAC Check — deny → 403 ngay, KHÔNG tiếp tục ABAC
    - Step 5: ABAC Check — chỉ khi RBAC allow, evaluate attribute conditions
    - Step 6: Row-Level Security — JPA @Filter theo tenant/department
    - Step 7: Property-Level Security — response serializer masking
    - _Requirements: Security Pipeline, E5.1-E5.4_

  - [x] 28.3 Viết property test cho RBAC Before ABAC Short-Circuit
    - **Property 26: RBAC Before ABAC — Short-Circuit Evaluation** — Nếu RBAC deny, ABAC không được evaluate
    - **Validates: Requirements G55.1, G55.2**

- [x] 29. Triển khai Multi-Tenancy Architecture (design: Multi-Tenancy Architecture)
  - [x] 29.1 Triển khai `TenantContext` với ScopedValue (Java 21)
    - Package: `vn.com.fecredit.bpm.core.tenant`
    - `TenantContext.current()`, `TenantContext.run(tenantId, task)`, `TenantContext.call(tenantId, task)`
    - _Requirements: J2.1, J2.2_

  - [x] 29.2 Triển khai Hibernate Multi-Tenancy Configuration
    - `MultiTenancyConfig`: CurrentTenantIdentifierResolver + SchemaPerTenantConnectionProvider
    - `TenantResolver`: JWT claim → subdomain fallback
    - `TenantOnboardingService`: auto-create schema + run Flyway migrations
    - _Requirements: J1.1-J1.5, J2.1-J2.6_

  - [x] 29.3 Triển khai `TenantAwareRepository` base class + `TenantIsolationViolationException`
    - Auto-inject tenantId filter vào tất cả JPA queries
    - Throw exception khi cross-tenant access detected
    - `TenantConfig` entity + service (resolution order: Tenant → App → System)
    - _Requirements: J3.1-J3.6, J4.1-J4.5_

  - [x] 29.4 Tạo database migration cho shared schema + tenant template
    - `V000__create_shared_schema.sql`: tenant registry, system rules, global config
    - Tenant schema template: tất cả bảng (rules, case_instances, assignments, etc.)
    - _Requirements: J1.1-J1.3_

  - [x] 29.5 Viết property test cho Tenant Data Isolation
    - **Property 25: Tenant Data Isolation** — Query trong context tenant T chỉ trả về dữ liệu có tenantId = T
    - **Validates: Requirements J1.1, J1.2, J1.3**

- [x] 30. Triển khai Constellation DX API (design: Constellation DX API Detail)
  - [x] 30.1 Triển khai DX API domain models
    - `DXViewResponse` record (metadata + data + actions)
    - `DXMetadata` record (viewName, layout, sections với fields)
    - `DXAction` record (id, label, type, flowAction)
    - `DXSubmitRequest` record (flowAction, formData)
    - Package: `vn.com.fecredit.bpm.ui.dx`
    - _Requirements: Constellation DX API, E3.3_

  - [x] 30.2 Triển khai `ConstellationDXController` và `DXService`
    - GET `/api/dx/view/{name}` — resolve view metadata + load case data + resolve actions
    - POST `/api/dx/case/{id}/view` — validate form, update case data, execute flow action, return next view
    - `DXMetadataBuilder`: resolve view → metadata từ Rule Resolution
    - _Requirements: Constellation DX API, G18-G19_

  - [x] 30.3 Viết property test cho DX API Metadata-Data Consistency
    - **Property 30: DX API Metadata-Data Consistency** — Mỗi propertyRef trong metadata phải có key tương ứng trong data map
    - **Validates: Requirements G18.1, G18.2, E3.4**

- [x] 31. Triển khai Domain-Specific Exception Hierarchy (design: Xử Lý Lỗi)
  - [x] 31.1 Triển khai `BpmException` sealed abstract class và 9 subclasses
    - Package: `vn.com.fecredit.bpm.core.exception`
    - BpmValidationException (400), BpmNotFoundException (404), BpmAuthenticationException (401)
    - BpmAuthorizationException (403), BpmConflictException (409), BpmRuleExecutionException (500)
    - BpmIntegrationException (502), BpmTimeoutException (504), BpmInternalException (500)
    - Mỗi exception chứa: errorCode (BPM-XXXX), message, details, traceId
    - _Requirements: L1.1-L1.6_

  - [x] 31.2 Triển khai domain-specific exceptions
    - `CircularInheritanceException` — khi detect circular class inheritance
    - `InvalidStatusTransitionException` — khi Case status transition không hợp lệ
    - `AssignmentAlreadyCompletedException` — khi complete assignment đã completed
    - `FlowDeadEndException` — khi Flow shape không có connector đầu ra
    - `RulesetLockedException` — khi write trên LOCKED/AVAILABLE ruleset
    - `TenantNotFoundException` — khi tenant không tồn tại
    - `ClipboardTypeConversionException` — khi type conversion thất bại trên Clipboard
    - _Requirements: L1.1, Error Handling section_

  - [x] 31.3 Triển khai `GlobalExceptionHandler` (@RestControllerAdvice)
    - Map mỗi exception type → HTTP status code + RFC 7807 ProblemDetail response
    - Không expose stack trace trong production
    - Log WARN cho 4xx, ERROR cho 5xx
    - `ProblemDetail` record: type, title, status, detail, instance, errorCode, traceId, timestamp
    - _Requirements: L1.3, L1.4, L1.5, L1.6_

- [x] 32. Triển khai Frontend Error Handling (design: Frontend Error Handling)
  - [x] 32.1 Triển khai `apiClient` (axios) với interceptors
    - 401 handler: clear auth → redirect /login
    - 403 handler: check portal mismatch → redirect correct portal, else toast
    - 404/409/422 handler: toast notification với detail message
    - 500/502/503/504 handler: toast + log correlationId
    - Network error: retry với exponential backoff (3 retries, 1s/2s/4s)
    - _Requirements: Frontend Error Handling section_

- [x] 33. Triển khai Monitoring & Observability (design §16)
  - [x] 33.1 Triển khai `BpmMetrics` component (Micrometer)
    - Business metrics: bpm_cases_created_total, bpm_cases_resolved_total, bpm_cases_active_count
    - bpm_assignments_pending_count, bpm_rule_resolution_duration_seconds, bpm_sla_breaches_total
    - Integration metrics: bpm_connector_requests_total, bpm_connector_duration_seconds
    - _Requirements: K2.1-K2.7_

  - [x] 33.2 Triển khai `PiiMaskingEncoder` (Logback)
    - Mask email, phone, SSN patterns trong log output
    - _Requirements: K1.6_

  - [x] 33.3 Triển khai `BpmMdcContext` (ScopedValue MDC propagation)
    - Propagate traceId, tenantId, operatorId qua Virtual Threads
    - _Requirements: K1.4_

  - [x] 33.4 Triển khai `TracerService` (OpenTelemetry AOP)
    - Auto-trace rule executions, flow steps, connector calls
    - Tracer UI trong Dev Studio
    - _Requirements: K3.1-K3.7, D11.3_

  - [x] 33.5 Triển khai `AuditLogService` + `AuditLogController`
    - Immutable audit_log table, retention policy, search API, export CSV
    - _Requirements: K4.1-K4.6_

  - [x] 33.6 Tạo database migration cho bảng `audit_log`
    - Schema: id, timestamp, tenant_id, operator_id, action, resource_type, resource_id, old_value (JSONB), new_value (JSONB), ip_address, trace_id
    - Immutable: không có UPDATE/DELETE permissions
    - _Requirements: K4.2, K4.3_

- [x] 34. Triển khai DevOps & ALM Engine (design: DevOps & ALM Engine)
  - [x] 34.1 Triển khai Ruleset Lifecycle sealed interface
    - `RulesetLifecycleAction`: LockRuleset, UnlockRuleset, SkimRuleset records
    - Branch Ruleset support: shadow resolution trong branch context
    - _Requirements: DevOps/ALM section_

  - [x] 34.2 Triển khai RAP Service (export, import, validate)
    - `exportRAP()`: ZIP chứa JSON rules
    - `importRAP()`: import với conflict detection
    - `validateRAP()`: Guardrail scanning (naming, performance, security patterns)
    - _Requirements: A11.4, D11.4-D11.6_

  - [x] 34.3 Triển khai Dockerfile + CI/CD pipeline
    - Multi-stage Dockerfile: Gradle build → eclipse-temurin:21-jre-alpine, non-root user (bpm:bpm)
    - GitHub Actions CI/CD: build → unit-test → integration-test → code-quality → docker-build → deploy
    - Application profiles: application-dev.yml, application-qa.yml, application-prod.yml
    - _Requirements: N1.1-N1.7, N2.1-N2.6, N4.1-N4.6_

- [x] 35. Triển khai Clipboard & Event Bus nâng cao (design §13, §14)
  - [x] 35.1 Triển khai `ClipboardContext` với ScopedValue
    - `ClipboardPathParser`: sealed PathSegment (PropertySegment, IndexSegment, KeySegment)
    - getValue/setValue/removeValue/hasValue với dot-notation
    - Type-safe getters: getString, getInteger, getDecimal, getBoolean, getDateTime
    - PageList operations: add, remove, get, stream
    - PageGroup operations: put, get, remove, keys
    - mergePage (OVERWRITE, APPEND, DEEP_MERGE), adoptPage
    - Circular reference detection, selective serialization
    - _Requirements: H1.1-H5.6_

  - [x] 35.2 Triển khai Event Bus nâng cao
    - `@BpmEventListener` annotation (async, order, condition SpEL)
    - `EventHandlerRegistry` cho debugging/monitoring
    - `OutboxEvent` entity + `OutboxPublisher` (background job → Kafka)
    - `EventAuditLog` entity
    - Tạo database migrations: outbox_events, event_audit_log
    - _Requirements: I1.1-I5.6_

  - [x] 35.3 Viết property test cho Notification Template Idempotence
    - **Property 27: Notification Template Render Idempotence** — render(template, data) == render(template, data)
    - **Validates: Requirements G67.3**

  - [x] 35.4 Viết property test cho Notification Retry Bound
    - **Property 28: Notification Retry Bound** — Tối đa 3 retries, sau đó status = FAILED
    - **Validates: Requirements L1.3, L1.4**

  - [x] 35.5 Viết property test cho Ruleset Write Blocking
    - **Property 29: Ruleset Lifecycle State Machine — Write Blocking** — Write trên LOCKED/AVAILABLE bị reject HTTP 409
    - **Validates: Requirements B5.1, B5.2, B5.3, N1.2**

- [x] 36. Triển khai Serenity BDD E2E Tests (pega-e2e module)
  - [x] 36.1 Viết feature files cho Core Engine
    - `rule-crud.feature`: Rule CRUD happy + unhappy (validation, not found, conflict)
    - `rule-resolution.feature`: exact match, pattern inheritance, directed inheritance, cache
    - `class-hierarchy.feature`: create, inherit, validate, circular detection
    - _Requirements: A1-A4, B1-B6_

  - [x] 36.2 Viết feature files cho Case Management
    - `case-lifecycle.feature`: create → advance → resolve, status transitions, audit trail
    - `assignment-routing.feature`: worklist, workbasket, skill-based, round-robin
    - _Requirements: D1-D11, Case Type Conventions_

  - [x] 36.3 Viết feature files cho Workflow & Decision
    - `flow-execution.feature`: start, advance, decision branch, fork/join
    - `decision-table.feature`: FIRST_HIT, ALL_HITS, WEIGHTED, default return
    - `when-rule.feature`: simple conditions, logic string, SpEL advanced
    - _Requirements: A2, A5, D4_

  - [x] 36.4 Viết feature files cho Security & Portal
    - `auth-login.feature`: login, JWT, refresh, portal redirect
    - `rbac.feature`: permission check, access denied, privilege tokens
    - `tenant-isolation.feature`: cross-tenant access blocked
    - _Requirements: E5-E6, A8, J1-J4_

  - [x] 36.5 Viết feature files cho UI E2E (Playwright)
    - `case-type-designer.feature`: 4 tabs, canvas, context panel, save JSON
    - `flow-designer.feature`: shapes, connectors, validation overlay
    - `operator-portal.feature`: worklist, case worker 3-column, stages path
    - _Requirements: C1-C2, E3_

  - [x] 36.6 Viết step definitions + Screenplay actions/questions
    - Step definitions cho tất cả feature files
    - Screenplay actions: Login, NavigateTo, CreateCase, AdvanceStage, CompleteAssignment
    - Screenplay questions: CurrentUrl, IsVisible, PageTitle, CaseStatus
    - _Requirements: M4.1-M4.6_

- [x] 37. Final Checkpoint — Đảm bảo toàn bộ hệ thống hoạt động end-to-end
  - Đảm bảo tất cả tests pass (unit + property + integration + E2E)
  - Verify 663 tasks từ implementation-task-list.md đều được cover
  - Hỏi user nếu có thắc mắc.

- [x] 38. Triển khai Circumstance Rules Engine (design §8, GAP-001)
  - [x] 38.1 Triển khai `CircumstanceEvaluator` sealed interface: PropertyCircumstance, DateCircumstance, TemplateCircumstance
    - Package: `vn.com.fecredit.bpm.core.circumstance`
    - Priority logic: Template (3) > Property (2) > Date (1)
    - Thêm fields vào Rule JSONB: circumstanceType, circumstanceProperty, circumstanceValue, circumstanceStartDate, circumstanceEndDate, circumstanceTemplateId
    - _Requirements: B7.1-B7.7_

  - [x] 38.2 Tích hợp CircumstanceEvaluator vào RuleResolutionService (step 2.5)
    - Sau Pattern Inheritance, trước Directed Inheritance
    - Filter rules match → sort theo priority rồi specificity
    - _Requirements: B7.3_

  - [x] 38.3 Triển khai UI: "Specialize by Circumstance" button + "Circumstanced" badge
    - _Requirements: B7.6, B7.7_

- [x] 39. Triển khai Dynamic System Settings (design §12, GAP-019)
  - [x] 39.1 Triển khai `SystemSetting` entity + `SystemSettingService` (cache + invalidation)
    - Package: `vn.com.fecredit.bpm.core.service`
    - SettingValueType enum: STRING, INTEGER, DECIMAL, BOOLEAN, JSON
    - Caffeine cache với invalidation on update
    - Tenant-aware (mỗi tenant có settings riêng)
    - _Requirements: A8.2_

  - [x] 39.2 Tạo database migration cho bảng `system_settings`
    - _Requirements: A8.2_

- [x] 40. Triển khai Validation Rules (design GAP-020)
  - [x] 40.1 Triển khai `ValidationRule` record + `ValidationExecutor`
    - ValidationItem: property, required, format (REGEX, WHEN_RULE, RANGE), pattern, errorMessageKey
    - Integrate vào form submission flow
    - _Requirements: A8.3_

- [x] 41. Triển khai Stage Types mở rộng (design §9, GAP-003, GAP-004)
  - [x] 41.1 Triển khai `StageType` enum (CREATE, PRIMARY, ALTERNATE, RESOLUTION)
    - CREATE: chỉ chạy 1 lần khi case tạo
    - RESOLUTION: không cho transition ra ngoài (trừ reopen)
    - ALTERNATE: có re-entry về Primary path
    - _Requirements: D3.2, D3.7_

  - [x] 41.2 Triển khai `StageDefinition` record (entranceCriteria, skipCondition, returnToStage)
    - Evaluate entranceCriteria trước khi vào stage
    - Evaluate skipCondition để skip stage
    - Handle ALTERNATE re-entry với returnToStage
    - _Requirements: D3.8, D3.9_

- [x] 42. Triển khai Pulse/Comments + Attachments (design GAP-015, GAP-016)
  - [x] 42.1 Triển khai `CaseComment` entity + `PulseService`
    - Threaded replies (parentId), post types, private comments
    - API: GET/POST `/api/v1/cases/{caseId}/comments`
    - _Requirements: GAP-015_

  - [x] 42.2 Triển khai `CaseAttachment` entity + `AttachmentService`
    - Upload, download, virus scan, categories
    - API: GET/POST `/api/v1/cases/{caseId}/attachments`
    - _Requirements: GAP-016_

  - [x] 42.3 Tạo database migrations cho `case_comments` và `case_attachments`
    - _Requirements: GAP-015, GAP-016_

- [x] 43. Triển khai Declare Trigger/OnChange/Index (design GAP-014)
  - [x] 43.1 Triển khai `DeclarativeRule` sealed interface (Trigger, OnChange, Index)
    - TriggerTiming enum: BEFORE_SAVE, AFTER_SAVE
    - DeclarativeRuleService: evaluateOnChange, executeTriggers, rebuildIndex
    - _Requirements: A13.1-A13.3, GAP-014_

- [x] 44. Triển khai Case Locking + Multi-Level SLA (design GAP-013, GAP-005)
  - [x] 44.1 Triển khai `CaseLockingService` (optimistic/pessimistic)
    - _Requirements: GAP-013_

  - [x] 44.2 Triển khai Multi-Level SLA (Case, Stage, Process, Step)
    - ALTER TABLE sla_instances ADD sla_level, case_id, stage_id, process_id
    - _Requirements: GAP-005_

- [x] 45. Triển khai Idempotent Event Consumer + DLQ (design GAP-011, GAP-012)
  - [x] 45.1 Triển khai `IdempotentEventConsumer` (eventId dedup)
    - CREATE TABLE processed_events
    - _Requirements: GAP-011_

  - [x] 45.2 Triển khai `DeadLetterQueueService` + DLQ Admin API
    - CREATE TABLE dead_letter_queue
    - API: GET/POST `/api/v1/admin/dlq`
    - _Requirements: GAP-012_

- [x] 46. Triển khai Router Types + Step Types (design GAP-028, GAP-029)
  - [x] 46.1 Triển khai `RouterType` sealed interface (Worklist, Workbasket, SkillBased, RoundRobin, LeastBusy)
    - _Requirements: D5.2, GAP-028_

  - [x] 46.2 Triển khai `StepType` enum (COLLECT_INFO, APPROVAL, AUTOMATION, SEND_NOTIFICATION, SUB_PROCESS, CUSTOM)
    - _Requirements: D5.4, GAP-029_

- [x] 47. Triển khai Feature Toggle + System Status (design GAP-114, GAP-115)
  - [x] 47.1 Triển khai `FeatureToggle` entity + service
    - CREATE TABLE feature_toggles
    - _Requirements: GAP-114_

  - [x] 47.2 Triển khai System Status API + Banner UI
    - GET `/api/v1/system/status` → degradedComponents
    - SystemStatusBanner React component
    - _Requirements: GAP-115_

- [x] 48. Final Checkpoint — Đảm bảo tất cả GAPs đã implement
  - Verify 663 tasks từ implementation-task-list.md
  - Cross-check với design.md 31 sections
  - Hỏi user nếu có thắc mắc.

## Ghi Chú

- Tasks đánh dấu `*` là optional, có thể bỏ qua để đẩy nhanh MVP
- Mỗi task tham chiếu đến requirements cụ thể để truy vết
- Checkpoints đảm bảo kiểm tra tăng dần sau mỗi nhóm module
- Property tests validate các correctness properties từ design document (jqwik, tối thiểu 100 iterations)
- Unit tests focus vào: specific examples, edge cases, error conditions
- Tuân thủ project-conventions.md: `@MockitoBean` (không `@MockBean`), Java 21 `--enable-preview`, package `vn.com.fecredit.bpm.*`
- Frontend theo plugin-based architecture: Vite library mode, một server duy nhất (pega-app:8080)
- **Tổng: 48 main tasks, ~200 sub-tasks** covering tất cả 31 sections trong design.md (4300+ dòng)
- **Design sections covered**: §1-7 (Core modules), §8-20 (Iteration 4 supplements), §21-31 (JSONB schemas + traceability)
- **Bổ sung tasks 28-36**: Security Pipeline, Multi-Tenancy, DX API, Exception Hierarchy, Frontend Error Handling, Monitoring, DevOps/ALM, Clipboard/EventBus nâng cao, Serenity BDD E2E
- **Bổ sung tasks 38-48**: Circumstance Rules, Dynamic System Settings, Validation Rules, Stage Types, Pulse/Comments, Attachments, Declare Trigger/OnChange/Index, Case Locking, Multi-Level SLA, Idempotent Consumer, DLQ, Router Types, Step Types, Feature Toggle, System Status
- Chi tiết 663 tasks breakdown theo từng Java class/file: xem `implementation-task-list.md`


## GAP Cross-Reference (đảm bảo 100% coverage)

> 20 GAP IDs chưa có explicit reference trong tasks. Mapping dưới đây chỉ ra task nào cover GAP nào.

| GAP ID | Tên | Covered By Task | Status |
|--------|-----|----------------|--------|
| GAP-007 | Data Page Refresh Strategies | Task 9.1 (Data Page service) | ✅ |
| GAP-008 | Page/PageList/PageGroup Operations | Task 35.1 (Clipboard) | ✅ |
| GAP-010 | Transactional Outbox Pattern | Task 35.2 (Event Bus nâng cao) | ✅ |
| GAP-022 | Adaptive Model | Task 16.3 (Adaptive Model service) | ✅ |
| GAP-023 | Ruleset Copy-on-Write | Task 3.10 (Ruleset Versioning) | ✅ |
| GAP-026 | Auto-suggest inheritsFrom | Task 21.4 (Class Inventory UI) | ✅ |
| GAP-035 | Context Panel Right Drawer | Task 21.1 (Case Type Designer) | ✅ |
| GAP-057 | Semantic Form Control Types | Task 23.1 (SemanticFormRenderer) | ✅ |
| GAP-073 | Clipboard Index/Key Access | Task 35.1 (ClipboardPathParser) | ✅ |
| GAP-078 | Selective Serialization | Task 35.1 (Clipboard serialization) | ✅ |
| GAP-079 | Event Ordering by aggregateId | Task 35.2 (Event Bus) | ✅ |
| GAP-086 | Event Sourcing (Optional) | Task 35.2 (Event Bus nâng cao) | ✅ |
| GAP-087 | Tenant Context Propagation | Task 29.1 (TenantContext) | ✅ |
| GAP-093 | Tenant Config UI | Task 24.4 (Admin Console) | ✅ |
| GAP-094 | MDC Virtual Thread Propagation | Task 33.3 (BpmMdcContext) | ✅ |
| GAP-106 | Alerting System | Task 33.1 (BpmMetrics) | ✅ |
| GAP-107 | RFC 7807 Error Response | Task 31.3 (GlobalExceptionHandler) | ✅ |
| GAP-116 | Code Coverage Targets | Task 37 (Final Checkpoint) | ✅ |
| GAP-125 | Performance Testing | Task 36 (Serenity BDD E2E) | ✅ |
| GAP-126 | Docker Non-root User | Task 34.3 (Dockerfile) | ✅ |

**Result: 140/140 GAPs covered (120 explicit + 20 via cross-reference above)**
