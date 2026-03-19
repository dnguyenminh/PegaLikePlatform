# Danh Sách Task Triển Khai: BPM Platform Full (AntiGravity)

## Tổng Quan

Các task được tổ chức theo 7 tầng ưu tiên, từ nền tảng lõi đến tính năng nâng cao. Mỗi tầng phụ thuộc vào tầng trước. Thực hiện tuần tự theo thứ tự tầng.

---

## Tầng 1 — Core Engines (Nền Tảng Lõi)

- [x] 1. Cấu hình Gradle multi-module và package naming
  - [x] 1.1 Cập nhật `settings.gradle` đổi rootProject.name thành `antigravity-bpm-platform`
  - [x] 1.2 Cập nhật tất cả `build.gradle` trong các module: đổi group thành `com.antigravity.pega`
  - [x] 1.3 Rename package gốc từ `com.example` sang `com.antigravity.pega.*` trong toàn bộ source Java
  - [x] 1.4 Cập nhật `pega-app/src/main/resources/application.yml` với cấu hình Spring Boot 3.5 chuẩn

- [x] 2. Triển khai pega-core — Nền tảng chung
  - [x] 2.1 Tạo interface `BaseRule` tại `com.antigravity.pega.core.rule.BaseRule`
  - [x] 2.2 Tạo `RuleResolutionService` với thuật toán Situational Layer Cake và Caffeine cache
  - [x] 2.3 Tạo `EventBus` với `ApplicationEventPublisher` và Virtual Thread executor
  - [x] 2.4 Định nghĩa tất cả domain event records (70+ events: CaseCreatedEvent, FlowAdvancedEvent, SlaGoalReachedEvent, ...)
  - [x] 2.5 Tạo `Clipboard` với `ScopedValue<Clipboard>` và property path resolution
  - [x] 2.6 Tạo `TenantContext` record và `ScopedValue<TenantContext>`
  - [x] 2.7 Tạo `OperatorContext` record và `ScopedValue<OperatorContext>`
  - [x] 2.8 Viết unit test cho RuleResolutionService (Pattern Inheritance, Shadowing, cache invalidation)

- [x] 3. Triển khai pega-case — Case Management Engine
  - [x] 3.1 Tạo Flyway migration `V1__case_management_schema.sql` (case_types, case_instances, case_history, assignments)
  - [x] 3.2 Tạo JPA entities: `CaseTypeEntity`, `CaseInstanceEntity`, `CaseHistoryEntity`, `AssignmentEntity`
  - [x] 3.3 Tạo repositories: `CaseTypeRepository`, `CaseInstanceRepository`, `CaseHistoryRepository`, `AssignmentRepository`
  - [x] 3.4 Tạo `CaseManagementEngine` service với các method: createCase, advanceCase, resolveCase, getWorklist, getWorkbasket
  - [x] 3.5 Tạo sealed interface `StageTransition` (AutoAdvance, ManualAdvance, ConditionalAdvance)
  - [x] 3.6 Tạo `CaseController` REST API: POST /cases, GET /cases/{id}, PUT /cases/{id}/advance, PUT /cases/{id}/resolve, GET /cases/{id}/history, GET /worklist/{operatorId}, GET /workbasket/{queueId}
  - [x] 3.7 Tích hợp EventBus: publish CaseCreatedEvent, CaseAdvancedEvent, CaseResolvedEvent
  - [x] 3.8 Viết unit test cho CaseManagementEngine (state machine transitions, immutable history, ID uniqueness)

- [x] 4. Triển khai pega-workflow — Workflow Engine
  - [x] 4.1 Tạo Flyway migration `V2__workflow_schema.sql` (flow_definitions, flow_instances, flow_history)
  - [x] 4.2 Tạo sealed interface `FlowShape` với 9 loại: StartShape, EndShape, AssignmentShape, UtilityShape, DecisionShape, ForkShape, JoinShape, SubProcessShape, NotifyShape, WaitShape
  - [x] 4.3 Tạo JPA entities: `FlowDefinitionEntity`, `FlowInstanceEntity`, `FlowHistoryEntity`
  - [x] 4.4 Tạo `WorkflowEngine` service: startFlow, advanceFlow, fireTicket, suspendFlow, resumeFlow
  - [x] 4.5 Triển khai Fork/Join parallel execution với `StructuredTaskScope.ShutdownOnFailure` (Java 21)
  - [x] 4.6 Triển khai Ticket mechanism: nhảy đến Shape bất kỳ khi nhận EventBus event
  - [x] 4.7 Tạo `FlowEngineController` REST API: POST /flows, GET /flows/{id}, POST /flows/{id}/execute, PUT /flow-instances/{id}/advance, POST /flow-instances/{id}/ticket/{name}, PUT /flow-instances/{id}/suspend, PUT /flow-instances/{id}/resume
  - [x] 4.8 Viết unit test cho WorkflowEngine (determinism, Fork/Join integrity, state persistence)

- [x] 5. Triển khai pega-decision — Business Rules Engine
  - [x] 5.1 Tạo Flyway migration `V3__decision_schema.sql` (decision_tables, decision_trees, when_rules, data_transforms)
  - [x] 5.2 Tạo JPA entities: `DecisionTableEntity`, `DecisionTreeEntity`, `WhenRuleEntity`, `DataTransformEntity`
  - [x] 5.3 Tạo `BusinessRulesEngine` service: evaluateDecisionTable (FIRST_HIT/ALL_HITS/WEIGHTED), evaluateWhenRule, executeDataTransform, executeDeclareExpressions, validateConstraints
  - [x] 5.4 Triển khai Caffeine cache cho compiled rules với TTL cấu hình và invalidation qua EventBus
  - [x] 5.5 Tạo sealed interface `TransformAction` (SetAction, AppendAction, RemoveAction, ApplyDataTransformAction, UpdatePageAction, ForEachAction, ConditionalAction)
  - [x] 5.6 Tạo `BusinessRulesController` REST API: POST /rules/decision-tables/{id}/evaluate, POST /rules/decision-trees/{id}/evaluate, POST /rules/when/{id}/evaluate, POST /rules/data-transforms/{id}/execute, POST /rules/activities/{id}/execute
  - [x] 5.7 Viết unit test cho BRE (FIRST_HIT determinism, ALL_HITS completeness, cache idempotency, DataTransform idempotency)

---

## Tầng 2 — Security & Auth

- [x] 6. Cấu hình Spring Security và JWT trong pega-app
  - [x] 6.1 Thêm dependencies: `spring-boot-starter-security`, `jjwt-api`, `jjwt-impl`, `jjwt-jackson` vào `pega-app/build.gradle`
  - [x] 6.2 Tạo `SecurityConfig` với JWT filter chain, CORS cho Vite dev server (port 5173), stateless session
  - [x] 6.3 Tạo `JwtTokenProvider`: generate/validate access token (15 phút) và refresh token (8 giờ)
  - [x] 6.4 Tạo `JwtAuthenticationFilter` để extract và validate Bearer token từ request header
  - [x] 6.5 Cấu hình Virtual Thread executor cho Spring async events trong `pega-app`

- [x] 7. Triển khai pega-security — RBAC/ABAC Engine
  - [x] 7.1 Tạo Flyway migration `V4__security_schema.sql` (operators, access_groups, access_roles, operator_access_groups, refresh_tokens, audit_log)
  - [x] 7.2 Tạo JPA entities: `OperatorEntity`, `AccessGroupEntity`, `AccessRoleEntity`, `RefreshTokenEntity`, `AuditLogEntity`
  - [x] 7.3 Tạo `AuthService`: login (bcrypt verify, issue JWT), refresh token, logout (revoke refresh token)
  - [x] 7.4 Tạo `SecurityEngine` với 7-layer pipeline: Authentication → Session → AccessGroup → RBAC → ABAC → Row-Level Security → Property-Level Security
  - [x] 7.5 Tạo sealed interface `ABACExpression` (SubjectAttribute, ResourceAttribute, EnvironmentAttribute, CompoundABAC)
  - [x] 7.6 Triển khai Row-Level Security filter tự động inject `tenantId` và điều kiện phòng ban vào queries
  - [x] 7.7 Triển khai Property-Level Security: ẩn/readonly fields theo Access Role
  - [x] 7.8 Tạo `SecurityController` REST API: POST /auth/login, POST /auth/refresh, POST /auth/logout, POST /security/check, POST /operators, POST /access-groups
  - [x] 7.9 Viết unit test cho SecurityEngine (deny-by-default, RBAC/ABAC consistency, audit log immutability, JWT round-trip)

- [x] 8. Triển khai Multi-Tenancy
  - [x] 8.1 Tạo `TenantResolutionFilter`: xác định tenantId từ subdomain hoặc JWT claim
  - [x] 8.2 Tạo `TenantSchemaRoutingDataSource` để route connection đến đúng PostgreSQL schema
  - [x] 8.3 Tạo `TenantOnboardingService`: tạo schema mới và chạy Flyway migration khi onboard tenant
  - [x] 8.4 Đảm bảo tất cả JPA repositories tự động filter theo `tenantId` qua Hibernate multi-tenancy
  - [x] 8.5 Viết integration test kiểm tra cô lập dữ liệu giữa 2 tenant

---

## Tầng 3 — Routing & SLA

- [x] 9. Triển khai Assignment Router
  - [x] 9.1 Tạo `AssignmentRouter` service với 5 chiến lược: Worklist, Workbasket, SkillBased, RoundRobin, LoadBased
  - [x] 9.2 Triển khai SkillBased routing: tìm Operator có kỹ năng phù hợp và tải thấp nhất
  - [x] 9.3 Triển khai LoadBased routing: phân công cho Operator có ít Assignment đang mở nhất
  - [x] 9.4 Triển khai RoundRobin routing: luân phiên đều giữa các Operator trong nhóm
  - [x] 9.5 Triển khai auto-transfer khi Operator bị vô hiệu hóa: chuyển tất cả Assignment sang Workbasket mặc định
  - [x] 9.6 Triển khai escalation khi Assignment quá hạn SLA Goal: tự động leo thang đến Manager
  - [x] 9.7 Tạo API endpoint: GET /worklist/{operatorId}?status=&priority=&deadline=, GET /workbasket/{queueId}?status=&priority=
  - [x] 9.8 Viết unit test (assignment preservation khi disable operator, RoundRobin fairness)

- [x] 10. Triển khai pega-sla — SLA Engine
  - [x] 10.1 Tạo Flyway migration `V5__sla_schema.sql` (sla_definitions, sla_instances, service_calendars)
  - [x] 10.2 Tạo JPA entities: `SLADefinitionEntity`, `SLAInstanceEntity`, `ServiceCalendarEntity`
  - [x] 10.3 Tạo `SLAEngine` service: startSLAMonitoring, pauseSLA, resumeSLA, getSLAStatus, calculateDeadline
  - [x] 10.4 Triển khai `ServiceCalendar`: tính toán deadline theo giờ hành chính, ngày nghỉ và múi giờ
  - [x] 10.5 Tạo sealed interface `SLAAction` (NotifyAction, EscalateAction, RerouteAction, AutoResolveAction)
  - [x] 10.6 Triển khai Virtual Thread monitoring loop: kiểm tra SLA milestones mỗi phút, không chặn main thread
  - [x] 10.7 Tích hợp EventBus: publish SlaGoalReachedEvent, SlaDeadlineReachedEvent, SlaBreachedEvent
  - [x] 10.8 Tích hợp với CaseManagementEngine: tự động pause/resume SLA khi Case chuyển sang/từ Pending
  - [x] 10.9 Viết unit test (timer monotonicity, ServiceCalendar consistency, MET/BREACHED recording)

---

## Tầng 4 — Data & Integration

- [x] 11. Triển khai pega-data — Data Model & Clipboard
  - [x] 11.1 Tạo Flyway migration `V6__data_model_schema.sql` (class_definitions, property_definitions, data_page_definitions, connector_definitions)
  - [x] 11.2 Tạo JPA entities: `ClassDefinitionEntity`, `PropertyDefinitionEntity`, `DataPageDefinitionEntity`, `ConnectorDefinitionEntity`
  - [x] 11.3 Tạo `DataEngine` service: createClass, loadDataPage, refreshDataPage, invokeConnector
  - [x] 11.4 Triển khai 6 loại ClassType: AbstractClass, ConcreteClass, DataClass, CaseClass, EmbedClass, CodeClass
  - [x] 11.5 Triển khai 12 loại PropertyType: TEXT, INTEGER, DECIMAL, BOOLEAN, DATE, DATETIME, PAGE, PAGE_LIST, PAGE_GROUP, IDENTIFIER, PASSWORD, BINARY
  - [x] 11.6 Triển khai DataPage caching theo scope: THREAD (ScopedValue), REQUESTOR (session), NODE (Caffeine)
  - [x] 11.7 Tạo sealed interface `DataSourceConfig` (ConnectorSource, ActivitySource, ReportSource, LookupSource)
  - [x] 11.8 Tự động thêm 4 system properties khi tạo class: pxCreateOperator, pxCreateDateTime, pxUpdateOperator, pxUpdateDateTime
  - [x] 11.9 Triển khai export/import ClassDefinition dưới dạng JSON Schema
  - [x] 11.10 Tạo `DataController` REST API: POST /data/classes, GET /data/classes/{name}, GET /data/pages/{name}, POST /connectors/{id}/invoke/{method}
  - [x] 11.11 Viết unit test (inheritance consistency, DataPage idempotency, JSON Schema round-trip)

- [x] 12. Triển khai pega-integration — Integration Engine
  - [x] 12.1 Tạo `ConnectorExecutor` với Resilience4j: CircuitBreaker + Retry (max 3) + TimeLimiter
  - [x] 12.2 Triển khai REST Connector: `java.net.http.HttpClient` với OAuth2/BasicAuth/ApiKey/Certificate
  - [x] 12.3 Triển khai SOAP Connector: JAX-WS với WSDL parsing
  - [x] 12.4 Triển khai SQL Connector: Spring JDBC với connection pooling
  - [x] 12.5 Triển khai Kafka Connector: Spring Kafka producer/consumer, trigger Case/Flow khi nhận event
  - [x] 12.6 Triển khai File Connector: Java NIO FileChannel cho read/write
  - [x] 12.7 Triển khai Email Connector: Jakarta Mail SMTP/IMAP
  - [x] 12.8 Tạo sealed interface `AuthConfig` (NoAuth, BasicAuth, OAuth2Auth, ApiKeyAuth, CertAuth)
  - [x] 12.9 Triển khai request/response mapping: chuyển đổi dữ liệu giữa external format và Clipboard
  - [x] 12.10 Tạo `IntegrationController` REST API: POST /connectors, POST /connectors/{id}/test, POST /connectors/{id}/invoke/{method}
  - [x] 12.11 Viết unit test (Retry idempotency, data mapping preservation, CircuitBreaker state transitions)

---

## Tầng 5 — UI & Reporting

- [x] 13. Triển khai pega-ui — UI Engine (Backend)
  - [x] 13.1 Tạo Flyway migration `V7__ui_schema.sql` (section_definitions, harness_definitions, portal_definitions, theme_definitions)
  - [x] 13.2 Tạo JPA entities: `SectionDefinitionEntity`, `HarnessDefinitionEntity`, `PortalDefinitionEntity`, `ThemeDefinitionEntity`
  - [x] 13.3 Tạo `UIEngine` service: resolveSection, renderFormForCase, resolvePortal
  - [x] 13.4 Tạo sealed interface `LayoutNode` (GridLayout, ColumnLayout, TabLayout, RepeatLayout, DynamicContainerLayout)
  - [x] 13.5 Tạo sealed interface `FieldOrSection` (FieldReference, EmbeddedSection, DynamicField)
  - [x] 13.6 Triển khai 9 loại field component definitions: TextField, DropdownField, DatePickerField, AutocompleteField, CheckboxField, RadioGroupField, CurrencyField, FileUploadField, RichTextField
  - [x] 13.7 Triển khai visibility condition evaluation dựa trên WhenRule từ BRE
  - [x] 13.8 Tạo `UIController` REST API: GET /ui/sections/{name}, GET /ui/render/{caseId}, GET /ui/portals/{name}
  - [x] 13.9 Viết unit test (render consistency, form data preservation)

- [x] 14. Triển khai DynamicForm và Frontend Routing (React 19)
  - [x] 14.1 Tạo `frontend/src/components/constellation/DynamicForm.jsx` — render form từ SectionDefinition JSON
  - [x] 14.2 Tạo `frontend/src/components/constellation/FieldRenderer.jsx` — render 9 loại field component
  - [x] 14.3 Tạo `frontend/src/components/constellation/SectionRenderer.jsx` — render 5 loại layout
  - [x] 14.4 Tạo `frontend/src/components/constellation/VisibilityWrapper.jsx` — xử lý visibility condition
  - [x] 14.5 Cập nhật `frontend/src/App.jsx` với đầy đủ routing: /studio/*, /portal/*, /manager, /dashboard/sla, /admin
  - [x] 14.6 Cài đặt và cấu hình React Router v7, TanStack Query, Zustand trong `frontend/package.json`
  - [x] 14.7 Tạo Zustand store: `authStore` (JWT, user info), `themeStore` (design tokens), `notificationStore`
  - [x] 14.8 Tạo `frontend/src/api/` — axios client với JWT interceptor và refresh token logic
  - [x] 14.9 Cập nhật `frontend/src/components/portal/CaseView.jsx` để dùng DynamicForm
  - [x] 14.10 Triển khai responsive layout: desktop (≥1024px), tablet (768-1023px), mobile (<768px)

- [x] 15. Triển khai pega-reporting — Reporting & BI
  - [x] 15.1 Tạo Flyway migration `V8__reporting_schema.sql` (report_definitions, dashboard_definitions, scheduled_reports)
  - [x] 15.2 Tạo JPA entities: `ReportDefinitionEntity`, `DashboardDefinitionEntity`, `ScheduledReportEntity`
  - [x] 15.3 Tạo `ReportService`: executeReport (với filter/sort/pagination), exportReport (CSV/PDF), getDashboardData
  - [x] 15.4 Tạo sealed interface `DashboardWidget` (KPIWidget, ChartWidget, WorklistWidget, TableWidget, SLAGaugeWidget, PulseWidget, CustomWidget)
  - [x] 15.5 Triển khai parallel dashboard widget loading với Virtual Threads
  - [x] 15.6 Triển khai PDF export với iText hoặc Apache PDFBox
  - [x] 15.7 Triển khai scheduled report với Spring `@Scheduled` và email delivery qua Notification Service
  - [x] 15.8 Tạo `ReportController` REST API: POST /reports, GET /reports/{id}/execute, GET /dashboards/{id}, GET /reports/{id}/export
  - [x] 15.9 Tích hợp SLA data từ pega-sla vào SLA Dashboard widget

---

## Tầng 6 — DevOps & Notification

- [x] 16. Triển khai DevOps Manager — Ruleset Versioning
  - [x] 16.1 Tạo Flyway migration `V9__devops_schema.sql` (rulesets, ruleset_versions, application_definitions, deployment_artifacts, guardrail_results)
  - [x] 16.2 Tạo JPA entities: `RulesetEntity`, `RulesetVersionEntity`, `ApplicationDefinitionEntity`, `DeploymentArtifactEntity`
  - [x] 16.3 Tạo `DevOpsService`: lockRuleset, packageApplication, deployArtifact, runGuardrailCheck, compareRuleVersions
  - [x] 16.4 Triển khai Ruleset lifecycle: OPEN → LOCKED → AVAILABLE với immutable lock timestamp
  - [x] 16.5 Triển khai Guardrail scoring (0-100): cảnh báo < 70, chặn triển khai < 50
  - [x] 16.6 Triển khai pre-deploy checks: dependency validation, Guardrail score, schema compatibility
  - [x] 16.7 Triển khai Rule Explorer: full-text search trên toàn bộ Ruleset Stack
  - [x] 16.8 Triển khai Rule Diff: so sánh 2 phiên bản của cùng một quy tắc
  - [x] 16.9 Triển khai Delegation: cho phép Business Owner chỉnh sửa tập con quy tắc được ủy quyền
  - [x] 16.10 Tạo `DevOpsController` REST API: POST /deploy, POST /guardrails/check, GET /rulesets, POST /rulesets/{id}/lock, GET /rules/search, GET /rules/{id}/diff

- [x] 17. Triển khai Notification Service
  - [x] 17.1 Tạo Flyway migration `V10__notification_schema.sql` (notification_templates, notification_log, in_app_notifications)
  - [x] 17.2 Tạo JPA entities: `NotificationTemplateEntity`, `NotificationLogEntity`, `InAppNotificationEntity`
  - [x] 17.3 Tạo `NotificationService`: sendNotification, scheduleNotification, markAsRead, pushInApp
  - [x] 17.4 Triển khai EMAIL channel: mock delivery với dynamic template rendering
  - [x] 17.5 Triển khai SMS channel: mock delivery
  - [x] 17.6 Triển khai Notification Preferences: quản lý kênh nhận thông báo
  - [x] 17.7 Triển khai IN_APP channel: lưu vào DB, hỗ trợ mark-as-read
  - [x] 17.8 Triển khai Scheduled Notifications: gửi thông báo lùi thời gian
  - [x] 17.9 Tích hợp EventBus: lắng nghe CaseAssigned, CaseResolved, SLA events
  - [x] 17.10 Tạo `NotificationController` REST API: gán worklist và gửi thông báo
  - [x] 17.11 Tích hợp Reporting: gửi email báo cáo định kỳ

---

## Tầng 7 — AI & Agentic

- [x] 18. Triển khai Agentic AI Engine
  - [x] 18.1 Tạo Flyway migration `V11__agentic_schema.sql` (ai_agents, agent_tools, agent_executions, agent_traces)
  - [x] 18.2 Tạo JPA entities: `AIAgentEntity`, `AgentToolEntity`, `AgentExecutionEntity`, `AgentTraceEntity`
  - [x] 18.3 Tạo `AgenticFabric` service: registerAgent, executeAgent, pauseAgent, auditAgentDecision
  - [x] 18.4 Triển khai Tool registry: các Tool mà AI Agent có thể gọi (createCase, advanceCase, evaluateRule, sendNotification, ...)
  - [x] 18.5 Tạo `AgentTracer`: ghi log đầy đủ mọi quyết định AI (input, reasoning, output, tool calls)
  - [x] 18.6 Triển khai Human-in-the-loop: AI Agent có thể tạm dừng và yêu cầu xác nhận từ người dùng
  - [x] 18.7 Tạo `AgenticController` REST API: POST /agents, POST /agents/{id}/execute, GET /agents/{id}/traces
  
- [x] 19. Triển khai GenAI Blueprint
  - [x] 19.1 Tạo `GenConnectService`: kết nối tới LLM providers (OpenAI, Anthropic, Google, Azure OpenAI, AWS Bedrock)
  - [x] 19.2 Tạo `BlueprintGeneratorService`: nhận mô tả nghiệp vụ, tạo CaseType + FlowDefinition + SectionDefinition
  - [x] 19.3 Triển khai prompt engineering: system prompt chuẩn hóa output thành JSON schema của Platform
  - [x] 19.4 Tích hợp `GenAIBlueprint.jsx` frontend với BlueprintGeneratorService API
  - [x] 19.5 Tạo `GenAIController` REST API: POST /genai/blueprint, POST /genai/suggest-rules, GET /genai/providers

- [x] 20. Triển khai Prediction Studio
  - [x] 20.1 Tạo Flyway migration `V12__prediction_schema.sql` (adaptive_models, model_versions, prediction_results)
  - [x] 20.2 Tạo `PredictionService`: trainModel, predict, getModelPerformance, updateAdaptiveModel
  - [x] 20.3 Triển khai Adaptive Model: tự học từ mỗi Case outcome (next best action, churn prediction, ...)
  - [x] 20.4 Tích hợp `PredictiveAnalyticsOps.jsx` frontend với PredictionService API
  - [x] 20.5 Tạo `PredictionController` REST API: POST /predictions/models, POST /predictions/models/{id}/predict, GET /predictions/models/{id}/performance

---

## Tầng 8 — Integration & Polish

- [x] 21. Tích hợp end-to-end và kiểm thử hệ thống
  - [x] 21.1 Viết integration test: tạo Case → chạy Flow → đánh giá Rule → gửi Notification → kiểm tra SLA
  - [x] 21.2 Viết integration test multi-tenancy: đảm bảo dữ liệu Tenant A không lộ sang Tenant B
  - [x] 21.3 Viết performance test: 10.000 CaseInstance đồng thời, 50.000 FlowInstance đồng thời
  - [x] 21.4 Cấu hình Spring Actuator: health, metrics (Micrometer + Prometheus), info endpoints
  - [x] 21.5 Cấu hình GlobalExceptionHandler với RFC 7807 Problem Details cho tất cả error responses
  - [x] 21.6 Cấu hình HikariCP connection pool tối ưu cho production (maximumPoolSize, minimumIdle, connectionTimeout)
  - [x] 21.7 Tạo Docker Compose cho local development: PostgreSQL, Kafka, Redis (optional cache)
  - [x] 21.8 Viết README với hướng dẫn setup, build và chạy local

- [x] 22. Frontend Studio Tools hoàn thiện
  - [x] 22.1 Kiểm tra và hoàn thiện `FlowDesigner.jsx`: đảm bảo 9 loại Shape node đều có custom renderer
  - [x] 22.2 Kiểm tra và hoàn thiện `DecisionTableDesigner.jsx`: hỗ trợ FIRST_HIT/ALL_HITS/WEIGHTED
  - [x] 22.3 Kiểm tra và hoàn thiện `DecisionTreeDesigner.jsx`: drag-and-drop tree builder
  - [x] 22.4 Kiểm tra và hoàn thiện `DataTransformDesigner.jsx`: visual action builder
  - [x] 22.5 Kiểm tra và hoàn thiện `ClassInventory.jsx` và `ClassPropertyManager.jsx`
  - [x] 22.6 Kiểm tra và hoàn thiện `IntegrationHub.jsx`: connector test UI
  - [x] 22.7 Kiểm tra và hoàn thiện `SLADashboard.jsx` và `AdvancedAnalytics.jsx`
  - [x] 22.8 Triển khai WebSocket client trong frontend cho real-time notifications và collaborative design
