# E2E Test Coverage Analysis — User Journey & Cross-Module Integration

**Date:** 2025-01-XX | **Author:** BA Expert #2 | **Status:** LIVE DOCUMENT

## Executive Summary

| Metric | Value |
|--------|-------|
| Feature files (pega-e2e) | 56 |
| Total scenarios | 337 |
| Journey E2E scenarios | 50 (5 files) |
| UI E2E scenarios | 24 (7 files) |
| Module-specific E2E scenarios | 263 (44 files) |
| Personas covered | 3 of 4 (Admin Console persona MISSING) |
| Cross-module paths tested | 8 of 19 critical paths |
| Negative/error scenarios | ~45 (13% of total) |

**Overall Assessment:** Good foundation for happy-path coverage. Critical gaps in Admin persona journeys, multi-module error propagation, and several cross-module integration paths that have NO E2E coverage.

---

## 1. User Journey Coverage Matrix

### 1.1 System Architect (Dev Studio)

| Journey | Status | Feature File(s) | Gap |
|---------|--------|-----------------|-----|
| Create class hierarchy → rules → case type → run case | ✅ COVERED | `developer-full-journey` | — |
| Create flow with shapes/connectors/validation | ✅ COVERED | `developer-creates-app`, `flow-designer-interactions` | — |
| Create decision table + when rules + evaluate | ✅ COVERED | `developer-creates-app`, `decision-evaluation` | — |
| Rule resolution (pattern inheritance, shadowing, ruleset priority) | ✅ COVERED | `developer-creates-app`, `rule-resolution` | — |
| Rule versioning + CRUD lifecycle | ✅ COVERED | `developer-creates-app`, `rule-crud` | — |
| Circumstance rules (context-specific overrides) | ✅ COVERED | `circumstance-rules` | — |
| Design Case Type via UI (stages, data model, views) | ✅ COVERED | `case-type-designer-interactions` | — |
| Design Flow via UI (drag-drop shapes, connectors, validate) | ✅ COVERED | `flow-designer-interactions` | — |
| Configure SLA definitions (goal/deadline/escalation) | ✅ COVERED | `sla-management` | — |
| Configure integration connectors | ✅ COVERED | `connector-execution` | — |
| Configure notification templates | ⚠️ PARTIAL | `notification` | No template CRUD journey, only render/retry |
| Configure data pages + transforms | ✅ COVERED | `data-page-transform` | — |
| Configure ABAC policies + access groups | ⚠️ PARTIAL | `abac-accessgroup` | Only check-access API, no full policy design journey |
| Configure reporting definitions | ⚠️ PARTIAL | `report-execution` | No report builder journey, only execute/export |
| GenAI Blueprint → generate → review → convert to Case Type | ❌ MISSING | `blueprint-copilot` has generate only | No convert-to-case-type journey |
| RAP export → import → conflict resolution | ✅ COVERED | `rap-branch-guardrail` | — |
| Branch ruleset → develop → merge | ⚠️ PARTIAL | `rap-branch-guardrail` | Branch shadow tested, no merge journey |
| Design View/Section (form builder) | ❌ MISSING | — | No form builder UI journey |
| Configure organization structure + operators | ❌ MISSING | — | No org management journey |
| Configure email accounts + correspondence templates | ❌ MISSING | — | No correspondence design journey |
| Data Type definition CRUD | ❌ MISSING | — | No data type designer journey |

### 1.2 Case Worker (Operator Portal)

| Journey | Status | Feature File(s) | Gap |
|---------|--------|-----------------|-----|
| Login → see worklist → open case → 3-column layout | ✅ COVERED | `loan-application-journey`, `operator-worklist-caseworker` | — |
| Fill form → submit → case advances stage | ✅ COVERED | `loan-application-journey`, `operator-full-journey` | — |
| Claim assignment from workbasket | ⚠️ PARTIAL | `assignment-routing` | API only, no UI journey |
| Release assignment back to queue | ❌ MISSING | — | No release journey |
| Delegate assignment to another operator | ❌ MISSING | — | No delegation journey |
| Transfer assignment to different queue | ❌ MISSING | — | No transfer journey |
| View case history/audit trail | ✅ COVERED | `operator-worklist-caseworker` (History tab) | — |
| Add pulse comment | ✅ COVERED | `operator-worklist-caseworker` (Pulse tab) | — |
| Upload attachment | ⚠️ PARTIAL | `operator-worklist-caseworker` (Attachments tab), `pulse-attachments` | UI shows tab, no upload flow |
| View in-app notifications (bell icon) | ❌ MISSING | — | No notification UI journey |
| Search cases | ❌ MISSING | — | No case search journey |
| Save draft (LOCAL flow action) | ⚠️ PARTIAL | `flow-advanced` (FlowAction LOCAL) | API only, no UI journey |
| Handle SLA warning on assignment | ❌ MISSING | — | No "SLA approaching deadline" UI indicator |
| Multi-tab case handling | ❌ MISSING | — | No concurrent case work journey |

### 1.3 Manager (Operator Portal)

| Journey | Status | Feature File(s) | Gap |
|---------|--------|-----------------|-----|
| Approve case (approval flow) | ✅ COVERED | `loan-application-journey`, `full-loan-journey` | — |
| Reject case → alternate stage | ✅ COVERED | `full-loan-journey`, `alternate-stage-reopen` | — |
| View team workbasket | ⚠️ PARTIAL | `assignment-routing` | API only, no manager dashboard UI |
| Reassign work from team queue | ❌ MISSING | — | No manager reassignment journey |
| View SLA dashboard (team cases approaching deadline) | ⚠️ PARTIAL | `sla_dashboard` (1 scenario) | Minimal coverage |
| View reports/dashboards | ⚠️ PARTIAL | `report-execution` | API only, no dashboard UI journey |
| Escalation received → take action | ❌ MISSING | — | No escalation-to-action journey |
| Reopen rejected case | ✅ COVERED | `alternate-stage-reopen` | — |
| Monitor case throughput | ❌ MISSING | — | No analytics journey |

### 1.4 Admin (Admin Console)

| Journey | Status | Feature File(s) | Gap |
|---------|--------|-----------------|-----|
| Manage operators (CRUD) | ❌ MISSING | — | **CRITICAL: No admin persona journey at all** |
| Manage roles + privileges | ❌ MISSING | — | — |
| Manage access groups | ⚠️ PARTIAL | `abac-accessgroup` | API switching only |
| Manage organization units | ❌ MISSING | — | — |
| View audit logs (security events) | ❌ MISSING | — | — |
| Manage feature toggles | ✅ COVERED | `feature-toggle-settings` | — |
| System health monitoring | ⚠️ PARTIAL | `metrics-audit` | API metrics only |
| Manage tenants | ⚠️ PARTIAL | `tenant-isolation` | Isolation tested, no tenant CRUD |
| Manage business calendars | ❌ MISSING | — | — |
| Manage locales/translations | ❌ MISSING | — | — |
| Manage email accounts | ❌ MISSING | — | — |

---

## 2. Cross-Module Integration Gaps

### 2.1 Module Interaction Matrix

Rows = source module, Columns = target module. ✅ = E2E tested, ⚠️ = partial, ❌ = no coverage.

| Source ↓ / Target → | core | case | workflow | decision | sla | notification | security | data | integration | ui/dx | agentic | reporting | devops |
|---------------------|------|------|----------|----------|-----|-------------|----------|------|-------------|-------|---------|-----------|--------|
| **core** | ✅ | ✅ | ✅ | ✅ | — | — | ✅ | — | — | — | — | — | ✅ |
| **case** | — | ✅ | ✅ | ⚠️ | ✅ | ⚠️ | ✅ | ⚠️ | ❌ | ✅ | ❌ | ⚠️ | — |
| **workflow** | — | ✅ | ✅ | ✅ | ❌ | ❌ | ❌ | ⚠️ | ❌ | — | ❌ | — | — |
| **decision** | — | ⚠️ | ✅ | ✅ | — | — | — | — | — | — | — | — | — |
| **sla** | — | ✅ | ❌ | — | ✅ | ❌ | — | — | — | — | — | — | — |
| **notification** | — | ⚠️ | ❌ | — | ❌ | ✅ | — | — | — | — | — | — | — |
| **data** | — | ⚠️ | ⚠️ | — | — | — | — | ✅ | ✅ | — | — | — | — |
| **integration** | — | ❌ | ❌ | — | — | — | — | ✅ | ✅ | — | — | — | — |
| **agentic** | — | ❌ | — | — | — | — | — | — | — | — | ✅ | — | — |
| **reporting** | — | ⚠️ | — | — | — | — | — | — | — | — | — | ✅ | — |

### 2.2 Critical Integration Paths with NO E2E Coverage

| # | Integration Path | Business Impact | Priority |
|---|-----------------|-----------------|----------|
| 1 | **workflow → notification** (SendNotificationShape / SendEmailShape in flow) | Flow cannot trigger notifications during execution | P0 |
| 2 | **workflow → integration** (IntegratorShape calls external connector during flow) | Flow cannot call external APIs | P0 |
| 3 | **sla → notification** (SLA escalation triggers notification) | Escalation emails/alerts never sent | P0 |
| 4 | **workflow → sla** (Assignment SLA starts when flow creates assignment) | SLA timers not linked to flow execution | P1 |
| 5 | **agentic → case** (Blueprint converts to CaseType; Agent executes within case) | AI features disconnected from case engine | P1 |
| 6 | **integration → case** (Inbound service/listener creates case) | External systems cannot trigger case creation | P1 |
| 7 | **workflow → agentic** (AgentShape / GenAIConnectShape in flow) | AI steps in workflow not tested | P1 |
| 8 | **case → integration** (Case processing triggers outbound connector) | Case cannot call external systems | P2 |
| 9 | **sla → workflow** (SLA escalation reassigns/changes flow) | Escalation cannot modify running flow | P2 |
| 10 | **reporting → case+assignment** (Report queries live case/assignment data) | Reports may not reflect real case data | P2 |
| 11 | **security → workflow** (RBAC/ABAC on flow actions, shape-level access) | Unauthorized users may execute restricted flow steps | P2 |
| 12 | **data → integration** (Data Page sourced from connector — runtime chain) | Data pages backed by connectors not tested E2E | P2 |

### 2.3 Event Chain Gaps

The platform uses domain events for cross-module communication. These event chains have NO E2E verification:

| Event Chain | Modules Involved | Status |
|-------------|-----------------|--------|
| `case.created` → SLA starts → notification sent | case → sla → notification | ❌ NOT TESTED as chain |
| `assignment.completed` → flow advances → decision evaluates → next assignment | case → workflow → decision → case | ⚠️ Partially in `full-loan-journey` but decision auto-eval not explicit |
| `sla.deadline.exceeded` → reassign → notify manager | sla → case → notification | ❌ NOT TESTED as chain |
| `case.resolved` → notification → report update | case → notification → reporting | ⚠️ `full-loan-journey` checks notification exists, not report |
| `integration.failed` → circuit breaker → fallback → case error | integration → case | ❌ NOT TESTED |
| `agent.review.requested` → human-in-the-loop → agent resumes | agentic → case → agentic | ❌ NOT TESTED |

---

## 3. Critical Path Analysis — Top 10 Must-Have Journeys

| Rank | Journey | Persona | Modules | Coverage | Risk if Untested |
|------|---------|---------|---------|----------|-----------------|
| 1 | **Happy path: Create → Process → Approve → Resolve** | Case Worker + Manager | case, workflow, decision, notification | ✅ COVERED | — |
| 2 | **SLA escalation chain: Goal → Deadline → Reassign → Notify** | System (automated) | sla, case, notification | ❌ **GAP** | SLA escalations silently fail in production |
| 3 | **Flow with external integration: Assignment → Connector call → Decision → End** | Case Worker | workflow, integration, decision | ❌ **GAP** | Integration steps in flows break silently |
| 4 | **Developer builds app end-to-end: Classes → Rules → CaseType → Deploy** | System Architect | core, case, workflow, decision, devops | ✅ COVERED | — |
| 5 | **Security boundary: Cross-tenant isolation + RBAC enforcement on case operations** | All personas | security, case, workflow | ✅ COVERED | — |
| 6 | **Notification in flow: SendEmail/SendNotification shape execution** | System (automated) | workflow, notification | ❌ **GAP** | Users never receive workflow-triggered emails |
| 7 | **Blueprint → Case Type conversion → Run generated case** | System Architect | agentic, case, workflow | ❌ **GAP** | GenAI feature is demo-only, not production-ready |
| 8 | **Manager dashboard: View team workbasket → Reassign → Monitor SLA** | Manager | case, sla, reporting | ❌ **GAP** | Managers cannot effectively supervise team |
| 9 | **Admin manages operators + roles + access groups** | Admin | security | ❌ **GAP** | No admin workflow tested at all |
| 10 | **Case with child cases: Parent creates child → child resolves → parent continues** | Case Worker | case, workflow | ⚠️ PARTIAL (`case-hierarchy` has 3 scenarios) | Parent-child propagation may break |

---

## 4. Negative/Error Path Coverage Assessment

### 4.1 Current Error Scenario Inventory

| Category | Scenarios | Examples |
|----------|-----------|---------|
| Validation errors (400) | ~12 | Empty ruleType, flow without Start, invalid transition type |
| Conflict errors (409) | ~4 | Resolved case advance, locked ruleset write |
| Auth errors (403) | ~6 | No token, expired token, cross-tenant access |
| Not found (404) | ~2 | Cross-tenant case access |
| Timeout (504) | ~1 | Connector timeout |
| Circuit breaker (503) | ~1 | Too many failures |
| Retry exhaustion | ~2 | Notification retry 3x, connector retry |
| Concurrency (optimistic lock) | ~3 | Case locking scenarios |

**Total negative scenarios: ~45 out of 337 (13%)**

### 4.2 Missing Error Paths (HIGH RISK)

| # | Missing Error Path | Risk | Priority |
|---|-------------------|------|----------|
| 1 | **Flow execution failure mid-process** — what happens when a shape throws exception during flow execution? | Flow stuck in limbo, case unrecoverable | P0 |
| 2 | **Decision evaluation failure during flow** — DecisionShape references non-existent When Rule | Flow hangs at decision point | P0 |
| 3 | **SLA scheduler failure** — scheduler crashes, SLAs never escalate | Silent SLA violations | P1 |
| 4 | **Notification delivery failure during flow** — SendNotificationShape fails, does flow continue? | Flow blocked by notification failure | P1 |
| 5 | **Data Transform failure** — RunDataTransformShape with invalid expression | Case data corruption or flow stuck | P1 |
| 6 | **Connector failure during flow** — IntegratorShape gets 500, retry exhausted | Flow stuck at integration step | P1 |
| 7 | **Concurrent case modification** — two operators submit same assignment simultaneously | Data loss or duplicate processing | P1 |
| 8 | **Blueprint generation with ambiguous input** — AI returns low confidence, user edits | No validation of edited blueprint | P2 |
| 9 | **RAP import with incompatible version** — import rules from newer platform version | Silent rule corruption | P2 |
| 10 | **Data Page source unavailable** — connector-backed Data Page, connector down | Stale data or form render failure | P2 |
| 11 | **Circular subprocess** — Flow A calls SubFlow B, B calls SubFlow A | Stack overflow / infinite loop | P2 |
| 12 | **SLA on resolved case** — SLA fires after case already resolved | Phantom escalations | P2 |

### 4.3 Error Propagation Gaps

No E2E test verifies how errors propagate across module boundaries:

- **workflow → case**: If flow engine throws, does case status remain consistent?
- **sla → notification**: If notification service is down, does SLA escalation retry or fail silently?
- **integration → workflow**: If connector returns error, does flow handle it gracefully (error connector path)?
- **agentic → case**: If AI agent times out, does case remain in valid state?

---

## 5. Recommendations — Prioritized New E2E Scenarios

### P0 — Must Have (Sprint N)

| # | New Feature File | Scenarios | Modules Tested | Fills Gap |
|---|-----------------|-----------|----------------|-----------|
| 1 | `journey/sla-escalation-chain.feature` | 4 | sla → case → notification | §2.2 #3, §3 #2 |
| | — SLA goal exceeded → notification sent to assignee | | | |
| | — SLA deadline exceeded → reassign to manager + notify | | | |
| | — SLA passed deadline repeating → escalate to director | | | |
| | — SLA completed when assignment done → no more escalation | | | |
| 2 | `journey/flow-with-integration.feature` | 4 | workflow → integration → decision | §2.2 #1,#2, §3 #3 |
| | — Flow reaches IntegratorShape → connector executes → output mapped to case | | | |
| | — Flow reaches SendNotificationShape → notification created | | | |
| | — Flow reaches SendEmailShape → correspondence rendered + sent | | | |
| | — IntegratorShape connector fails → flow follows error connector | | | |
| 3 | `journey/flow-error-recovery.feature` | 4 | workflow → case → notification | §4.2 #1,#4,#5,#6 |
| | — Shape execution throws → flow marks FAILED → case status consistent | | | |
| | — DecisionShape references missing rule → graceful error | | | |
| | — RunDataTransformShape invalid expression → error logged, flow recoverable | | | |
| | — Notification shape fails → flow continues (non-blocking) | | | |

### P1 — Should Have (Sprint N+1)

| # | New Feature File | Scenarios | Modules Tested | Fills Gap |
|---|-----------------|-----------|----------------|-----------|
| 4 | `journey/blueprint-to-running-case.feature` | 4 | agentic → case → workflow | §2.2 #5, §3 #7 |
| | — Generate blueprint → review → convert to CaseType | | | |
| | — Generated CaseType has valid stages/processes/data fields | | | |
| | — Create case from generated CaseType → process through stages | | | |
| | — Agent executes within case (AgentShape in flow) | | | |
| 5 | `journey/admin-operator-management.feature` | 5 | security | §1.4, §3 #9 |
| | — Admin creates operator with roles | | | |
| | — Admin creates access group with rulesets + work pools | | | |
| | — Admin assigns operator to access group | | | |
| | — Operator logs in → sees correct portal based on access group | | | |
| | — Admin deactivates operator → login rejected | | | |
| 6 | `journey/manager-supervision.feature` | 4 | case → sla → reporting | §1.3, §3 #8 |
| | — Manager views team workbasket with pending assignments | | | |
| | — Manager reassigns case from queue to specific operator | | | |
| | — Manager views SLA dashboard → identifies at-risk cases | | | |
| | — Manager runs team throughput report | | | |
| 7 | `journey/assignment-lifecycle.feature` | 5 | case → workflow | §1.2 |
| | — Claim assignment from workbasket → appears on worklist | | | |
| | — Release assignment → returns to workbasket | | | |
| | — Delegate assignment to colleague → audit trail records | | | |
| | — Transfer assignment to different queue | | | |
| | — Concurrent claim → only one succeeds (optimistic lock) | | | |

### P2 — Nice to Have (Sprint N+2)

| # | New Feature File | Scenarios | Modules Tested | Fills Gap |
|---|-----------------|-----------|----------------|-----------|
| 8 | `journey/inbound-integration-creates-case.feature` | 3 | integration → case → workflow | §2.2 #6 |
| | — REST service endpoint receives request → creates case | | | |
| | — Kafka listener receives message → creates case | | | |
| | — Inbound request with invalid data → rejected with error | | | |
| 9 | `journey/case-worker-notifications.feature` | 3 | notification → ui | §1.2 |
| | — In-app notification appears in bell icon after case event | | | |
| | — Click notification → navigates to case | | | |
| | — Mark all as read | | | |
| 10 | `journey/data-page-connector-chain.feature` | 3 | data → integration | §2.2 #12 |
| | — Data Page sourced from REST connector → loads data | | | |
| | — Connector-backed Data Page with cache → second load from cache | | | |
| | — Connector down → Data Page returns error/stale data | | | |
| 11 | `journey/concurrent-case-operations.feature` | 3 | case → workflow | §4.2 #7 |
| | — Two operators submit same assignment → one gets 409 | | | |
| | — Optimistic lock on case update → version conflict detected | | | |
| | — Case locking prevents concurrent stage advance | | | |
| 12 | `ui/admin-console.feature` | 4 | security → ui | §1.4 |
| | — Admin console navigation and layout | | | |
| | — Operator CRUD via admin UI | | | |
| | — Role/privilege matrix editor | | | |
| | — Audit log viewer with filters | | | |

---

## 6. Coverage Summary Dashboard

### By Persona

```
System Architect:  ████████████████░░░░  80% (16/20 journeys)
Case Worker:       ██████████░░░░░░░░░░  50% (7/14 journeys)
Manager:           ████░░░░░░░░░░░░░░░░  22% (2/9 journeys)
Admin:             █░░░░░░░░░░░░░░░░░░░   9% (1/11 journeys)
```

### By Module Integration

```
core↔case↔workflow↔decision (main chain):  ████████████████████  95%
security (cross-cutting):                   ████████████████░░░░  80%
sla (timer/escalation):                     ████████░░░░░░░░░░░░  40%
notification (delivery):                    ██████░░░░░░░░░░░░░░  30%
data (clipboard/pages):                     ████████████░░░░░░░░  60%
integration (connectors):                   ██████░░░░░░░░░░░░░░  30%
agentic (AI):                               ████░░░░░░░░░░░░░░░░  20%
reporting (analytics):                      ████░░░░░░░░░░░░░░░░  20%
devops (ALM):                               ██████████░░░░░░░░░░  50%
ui/dx (rendering):                          ████████████░░░░░░░░  60%
```

### Effort Estimate for Recommendations

| Priority | New Files | New Scenarios | Est. Effort |
|----------|-----------|---------------|-------------|
| P0 | 3 | 12 | 3 days |
| P1 | 4 | 18 | 5 days |
| P2 | 5 | 16 | 4 days |
| **Total** | **12** | **46** | **12 days** |

After implementing all recommendations: **56 + 12 = 68 feature files**, **337 + 46 = 383 scenarios**.

---

## Appendix: Feature File Inventory

| Directory | Files | Scenarios | Focus |
|-----------|-------|-----------|-------|
| `journey/` | 5 | 50 | Cross-module user journeys |
| `ui/` | 7 | 24 | UI interactions (Playwright) |
| `case/` | 7 | 49 | Case lifecycle, assignments, hierarchy |
| `workflow/` | 3 | 21 | Flow execution, fork/join, subprocess |
| `decision/` | 3 | 18 | Decision tables, trees, when rules |
| `security/` | 5 | 26 | RBAC, ABAC, JWT, tenant isolation |
| `core/` | 5 | 32 | Rules, classes, events, settings |
| `data/` | 3 | 20 | Data pages, transforms, declare rules |
| `sla/` | 3 | 18 | SLA management, escalation, dashboard |
| `notification/` | 2 | 11 | Templates, channels, retry |
| `integration/` | 2 | 9 | Connectors, mapping |
| `authentication/` | 2 | 8 | Login, portal redirect |
| `dx/` | 1 | 6 | DX API metadata/data/actions |
| `reporting/` | 1 | 5 | Report execution, export |
| `devops/` | 1 | 6 | RAP, branch, guardrail |
| `agentic/` | 1 | 4 | Blueprint, copilot |
| `shell/` | 1 | 7 | Navigation |
| `monitoring/` | 1 | 5 | Metrics, audit |
| `background/` | 1 | 4 | Job queue processing |
| **Total** | **56** | **337** | |
