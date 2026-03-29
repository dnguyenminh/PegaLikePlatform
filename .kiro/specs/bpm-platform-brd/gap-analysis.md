# Gap Analysis — AntiGravity BPM Platform

**Date:** 2025-07-14
**Analyst:** Product Owner (AI)
**Baseline:** Build SUCCESS, 911 unit/property tests PASS, 62/64 E2E FAIL (no browser)

---

## Executive Summary

All 48 main tasks in `tasks.md` are marked complete. The platform has **505 Java main files**, **175 test files**, **261 frontend files** across 15 modules. Build compiles and all 911 unit/property tests pass.

However, source code analysis reveals significant **depth gaps** — many services are interface-only or thin stubs, several modules lack frontend UI despite design requirements, and the E2E test suite is non-functional due to missing browser infrastructure. The platform is approximately **60-65% complete** by implementation depth, despite 100% task checkbox coverage.

### Severity Distribution

| Severity | Count | Description |
|----------|-------|-------------|
| CRITICAL | 4 | Blocks core functionality or demo |
| HIGH | 8 | Major features incomplete or stub-only |
| MEDIUM | 10 | Features present but shallow implementation |
| LOW | 6 | Polish, optimization, nice-to-have |
| **Total** | **28** | |

---

## Module Health Dashboard

| Module | Main Files | Lines | Test Files | Frontend Files | FE Lines | Health | Notes |
|--------|-----------|-------|------------|----------------|----------|--------|-------|
| pega-core | 111 | 5,111 | 24 | 0 | 0 | 🟢 Good | Solid foundation, Rule Resolution 346L |
| pega-case | 27 | 1,326 | 6 | 25 | 3,349 | 🟡 Fair | CaseService 198L, needs depth |
| pega-workflow | 28 | 1,793 | 8 | 11 | 966 | 🟠 Thin | FlowExecutionService is interface-only (68L) |
| pega-decision | 23 | 2,568 | 7 | 9 | 628 | 🟢 Good | DecisionService 507L, solid |
| pega-data | 39 | 2,940 | 14 | 9 | 789 | 🟢 Good | DataTransform 376L, DataPage 298L |
| pega-integration | 31 | 3,021 | 9 | 9 | 379 | 🟡 Fair | ConnectorService 433L, FE thin |
| pega-sla | 27 | 1,782 | 6 | 10 | 396 | 🟡 Fair | SLAService 132L, needs depth |
| pega-security | 44 | 2,801 | 15 | 11 | 421 | 🟡 Fair | SecurityPipeline 84L, needs 7-step impl |
| pega-reporting | 28 | 1,754 | 6 | 9 | 415 | 🟡 Fair | Query builder present |
| pega-ui | 33 | 1,856 | 5 | 35 | 4,240 | 🟡 Fair | DXService 68L stub |
| pega-notification | 17 | 962 | 5 | 0 | 0 | 🔴 Missing FE | No frontend, no UIModule |
| pega-agentic | 52 | 2,299 | 11 | 0 | 0 | 🔴 Missing FE | No frontend, no UIModule |
| pega-app | 19 | 1,337 | 21 | 31 | 3,446 | 🟡 Fair | Shell SPA present |
| pega-devops | 25 | 1,510 | 4 | 0 | 0 | 🔴 Missing FE | No frontend, no UIModule |
| pega-e2e | 0 | 0 | 34 | 0 | 0 | 🔴 Broken | 62/64 tests fail (no browser) |

---

## Gap Details

### CRITICAL Gaps

#### GAP-C1: Flow Execution Engine — No Implementation
**Module:** pega-workflow
**Severity:** CRITICAL
**Impact:** Cannot execute any workflow — core platform capability broken

`FlowExecutionService` is a 68-line **interface only** with no implementation class. `WorkflowEngine` (339L) exists but there is no class implementing `FlowExecutionService`. This means:
- `startFlow()` — cannot start a flow for a case
- `completeAssignment()` — cannot advance flow after assignment completion
- `evaluateDecision()` — cannot branch at decision shapes
- Fork/Join parallel execution — not implemented

**Evidence:**
```
FlowExecutionService.java: 68 lines (interface only)
grep "implements FlowExecutionService" → 0 results
WorkflowEngine.java: 339 lines (separate engine, not wired to interface)
```

**Fix Plan:**
1. Create `FlowExecutionServiceImpl` implementing `FlowExecutionService`
2. Wire `WorkflowEngine` logic into the service implementation
3. Implement shape-by-shape execution: Start → Assignment → Decision → Fork/Join → End
4. Publish domain events: `flow.started`, `flow.shape.entered`, `flow.completed`
5. Integration test: Case create → Flow start → Assignment complete → Flow advance

**Agent:** @fullstack-dev
**Effort:** 3-4 days
**Blocked by:** None
**Blocks:** E2E workflow tests, Case-Flow integration

---

#### GAP-C2: Security Pipeline — Shallow 7-Step Implementation
**Module:** pega-security
**Severity:** CRITICAL
**Impact:** Authorization bypass risk, ABAC not enforced

`SecurityPipelineFilter` is only **84 lines** — design specifies a 7-step pipeline:
1. JWT Authentication (signature + expiry)
2. Tenant Resolution (ScopedValue)
3. AccessGroup Resolution (portal match)
4. RBAC Check (deny → 403 immediately)
5. ABAC Check (attribute conditions)
6. Row-Level Security (JPA @Filter)
7. Property-Level Security (response masking)

Current implementation likely covers steps 1-2 only. Steps 4-7 require `ABACCondition` evaluation, `AccessWhenRule` checks, and response serializer masking.

**Evidence:**
```
SecurityPipelineFilter.java: 84 lines (design expects ~300+ lines for 7 steps)
ABACCondition.java, ABACExpression.java exist but may not be wired
```

**Fix Plan:**
1. Expand `SecurityPipelineFilter` with all 7 steps
2. Wire `ABACCondition` evaluation into step 5
3. Implement row-level security via JPA `@Filter` annotation
4. Implement property-level masking in response serializer
5. Test: RBAC deny short-circuits ABAC (Property 26)

**Agent:** @fullstack-dev
**Effort:** 3-4 days
**Blocked by:** None
**Blocks:** Production security, tenant isolation

---

#### GAP-C3: E2E Test Suite — Completely Non-Functional
**Module:** pega-e2e
**Severity:** CRITICAL
**Impact:** No end-to-end validation of any user flow

64 E2E tests exist (15 feature files, 34 Java step definitions) but **62 fail** with `WebDriverException` because no browser is installed in the WSL environment. The tests use Selenium WebDriver which requires Chrome/Firefox.

**Fix Plan:**
Option A (Recommended): Migrate to **Playwright** with auto-download browsers
1. Replace Selenium WebDriver with Playwright Java
2. Configure `playwright.config` with `chromium` auto-install
3. Update step definitions to use Playwright API
4. Add `./gradlew :pega-e2e:installBrowsers` task

Option B: Add **headless Chrome** to WSL
1. Install `chromium-browser` in WSL
2. Configure `DriverConfig.java` for headless Chrome
3. Set `CHROME_BIN` environment variable

Option C: Convert UI E2E to **API-only E2E** tests
1. Keep feature files but replace UI steps with REST API calls
2. Faster, no browser dependency
3. Lose UI validation coverage

**Agent:** @qa-expert
**Effort:** 2-3 days (Option A), 1 day (Option B), 2 days (Option C)
**Blocked by:** None
**Blocks:** CI/CD pipeline green, release confidence

---

#### GAP-C4: Constellation DX API — Stub Implementation
**Module:** pega-ui
**Severity:** CRITICAL
**Impact:** Operator Portal cannot render dynamic forms from case data

`DXService` is only **68 lines** — this is the core service that:
- Resolves View metadata from Rule Resolution
- Loads case data and maps to form fields
- Resolves available actions (Submit, Approve, Reject)
- Handles form submission and flow advancement

Without a real DX API, the Operator Portal's Case Worker UI (3-column Constellation layout) cannot function.

**Evidence:**
```
DXService.java: 68 lines
ConstellationDXController.java exists but DXService is stub
```

**Fix Plan:**
1. Implement `DXService.getView()`: resolve ViewDefinition → build DXMetadata → load case data → resolve actions
2. Implement `DXService.submitForm()`: validate → update case data → execute flow action → return next view
3. Wire to `RuleResolutionService` for view resolution
4. Test: Property 30 (DX API Metadata-Data Consistency)

**Agent:** @fullstack-dev
**Effort:** 3-4 days
**Blocked by:** GAP-C1 (Flow Execution needed for form submission)
**Blocks:** Operator Portal functionality

---

### HIGH Gaps

#### GAP-H1: Missing Frontend — pega-notification
**Module:** pega-notification
**Severity:** HIGH
**Impact:** No UI for managing notification templates, delivery logs, correspondence

Module has 17 Java files (962L) with `CorrespondenceServiceImpl` (259L) but:
- No `frontend/` directory
- No `UIModule` bean
- No template editor, delivery log viewer, or email account manager

**Fix Plan:**
1. Create `pega-notification/frontend/` with Vite library mode
2. Implement `NotificationUIModule` Spring bean
3. Pages: Template List, Template Editor (WYSIWYG), Delivery Log, Email Account Manager
4. Apply `gradle/frontend.gradle`

**Agent:** @frontend-designer (design) → @fullstack-dev (implement)
**Effort:** 3-4 days

---

#### GAP-H2: Missing Frontend — pega-agentic
**Module:** pega-agentic
**Severity:** HIGH
**Impact:** No UI for Blueprint Generator, Agent Builder, Execution Monitor

Module has 52 Java files (2,299L) — the largest service module — but:
- No `frontend/` directory
- No `UIModule` bean
- Blueprint Generator, Agent Builder, Execution Monitor, Test Panel all missing

**Fix Plan:**
1. Create `pega-agentic/frontend/` with Vite library mode
2. Implement `AgenticUIModule` Spring bean
3. Pages: Blueprint Generator (text input → case type preview), Agent Builder (model/tools/trigger config), Execution Monitor (step log + token usage)
4. Apply `gradle/frontend.gradle`

**Agent:** @frontend-designer (design) → @fullstack-dev (implement)
**Effort:** 4-5 days

---

#### GAP-H3: Missing Frontend — pega-devops
**Module:** pega-devops
**Severity:** HIGH
**Impact:** No UI for RAP packaging, import/export, guardrail scanning

Module has 25 Java files (1,510L) with `RAPServiceImpl` (353L) but:
- No `frontend/` directory
- No `UIModule` bean
- No RAP export wizard, import UI, guardrail report viewer

**Fix Plan:**
1. Create `pega-devops/frontend/` with Vite library mode
2. Implement `DevOpsUIModule` Spring bean
3. Pages: RAP Export Wizard, Import UI (upload + conflict resolution), Guardrail Report, Patch Manager
4. Apply `gradle/frontend.gradle`

**Agent:** @frontend-designer (design) → @fullstack-dev (implement)
**Effort:** 3-4 days

---

#### GAP-H4: Activity Execution Engine — Not Implemented
**Module:** pega-workflow (or pega-core)
**Severity:** HIGH
**Impact:** Cannot execute Activity rules (sequential steps with method calls)

Design §10 specifies Activity Execution Engine (GAP-017):
- Activity = sequential steps, each calling a method (Property-Set, Obj-Save, Connect-REST, etc.)
- `ActivityExecutionService` with step-by-step execution, error handling, jump conditions
- No `Activity*.java` service files found (only `ActivityDesignerUIModule` in pega-ui)

**Fix Plan:**
1. Create `ActivityDefinition` record (steps, pages, parameters)
2. Create `ActivityExecutionService` with step executor
3. Implement method dispatch: Property-Set, Obj-Save, Connect-REST, Page-New, etc.
4. Wire into Flow Engine (AutomationShape calls Activity)

**Agent:** @pega-lsa (design) → @fullstack-dev (implement)
**Effort:** 4-5 days
**Blocks:** AutomationShape execution, UtilityShape execution

---

#### GAP-H5: SLA Service — Thin Implementation
**Module:** pega-sla
**Severity:** HIGH
**Impact:** SLA escalation may not work correctly in production

`SLAServiceImpl` is only **132 lines** for a service that must:
- Calculate goal/deadline/passed-deadline timestamps
- Handle BUSINESS_DAYS calculation with ServiceCalendar
- Execute escalation actions (notify, reassign, change urgency)
- Support repeating passed-deadline events
- Pause/resume on case status changes
- Run scheduled `checkAndEscalate()` job

**Fix Plan:**
1. Expand `SLAServiceImpl` with full escalation action execution
2. Implement BUSINESS_DAYS calculation using `ServiceCalendar`
3. Implement repeating passed-deadline with `limitPassedDeadlineEvents`
4. Wire escalation actions: NotifyAction → NotificationService, ReassignAction → AssignmentService
5. Test: Property 18 (SLA Pause/Resume)

**Agent:** @fullstack-dev
**Effort:** 2-3 days

---

#### GAP-H6: Localization/i18n — Not Implemented
**Module:** Cross-cutting
**Severity:** HIGH
**Impact:** Platform is English-only, no multi-language support

Per `localization-conventions.md`:
- No `locales/` directories in any frontend module
- No `messages*.properties` files for backend i18n
- No `FieldLocalization` or `MessageBundle` entities
- No `LocaleDefinition` table
- All UI strings are hardcoded in JSX

**Fix Plan:**
1. Add `react-intl` or `i18next` to shell and module frontends
2. Create `en-US.json` and `vi-VN.json` locale files per module
3. Create `FieldLocalization` and `MessageBundle` entities + migration
4. Add `Accept-Language` header handling in API responses
5. Create Locale Admin UI (manager, translation editor, coverage report)

**Agent:** @fullstack-dev
**Effort:** 5-7 days (cross-cutting, touches all modules)

---

#### GAP-H7: Case Worker UI — Incomplete Constellation Layout
**Module:** pega-app, pega-case
**Severity:** HIGH
**Impact:** Operator Portal case processing experience is incomplete

`CaseWorkerUI.jsx` (261L) and `OperatorPortalLayout.jsx` (213L) exist but the full Constellation 3-column layout requires:
- Left (25%): Summary Panel (Status, Urgency, SLA, Creator) — may be stub
- Center (50%): Dynamic form from DX API (blocked by GAP-C4)
- Right (25%): Utilities tabs (Pulse/Comments, Attachments, History)
- Top: Stages Path chevron stepper
- Action buttons wired to flow actions

**Fix Plan:**
1. Fix GAP-C4 (DX API) first
2. Wire CaseWorkerUI to DX API for dynamic form rendering
3. Implement Pulse/Comments tab (API exists via `PulseService`)
4. Implement Attachments tab (API exists via `AttachmentService`)
5. Implement History tab (API exists via `CaseHistory`)
6. Wire action buttons to flow advancement

**Agent:** @frontend-designer (design) → @fullstack-dev (implement)
**Effort:** 3-4 days
**Blocked by:** GAP-C4

---

#### GAP-H8: EventBus — Minimal Implementation
**Module:** pega-core
**Severity:** HIGH
**Impact:** Domain events may not propagate correctly across modules

`EventBus.java` is only **27 lines**. Design §14 specifies:
- `@BpmEventListener` annotation with async, order, condition SpEL
- `EventHandlerRegistry` for debugging/monitoring
- `OutboxEvent` entity + `OutboxPublisher` (background job → Kafka)
- `EventAuditLog` entity

The entities exist (`OutboxEvent.java`, `EventAuditLog.java`) but the EventBus itself is minimal. `BpmEventBus.java` (separate file) may have more logic.

**Fix Plan:**
1. Verify `BpmEventBus.java` covers async dispatch, ordering, condition evaluation
2. Implement `OutboxPublisher` background job (poll outbox → publish to Kafka)
3. Wire `EventHandlerRegistry` for monitoring
4. Test: event ordering by aggregateId

**Agent:** @fullstack-dev
**Effort:** 2-3 days

---

### MEDIUM Gaps

#### GAP-M1: Case Service — Needs Depth
**Module:** pega-case
**Severity:** MEDIUM
**Evidence:** `CaseServiceImpl.java` = 198 lines

Missing or shallow:
- Parent-child case creation (ChildCase, SpinOffCase, CoverCase)
- Case locking (optimistic/pessimistic) — `CaseLockingService` exists but depth unknown
- Urgency manual adjustment API
- Case search with JSONB property filters

**Agent:** @fullstack-dev | **Effort:** 2-3 days

---

#### GAP-M2: Flow Designer Frontend — Basic Canvas
**Module:** pega-workflow
**Severity:** MEDIUM
**Evidence:** `FlowDesignerPage.jsx` = 203 lines, `FlowCanvas.jsx` exists

Design requires:
- 37 shape types in 3 collapsible groups in palette
- Drag-drop from palette to canvas
- Connector drawing (click output → click input)
- Properties panel per shape type
- Zoom/pan/snap-to-grid
- Validation overlay (red badges)

Current implementation likely covers basic canvas but not full shape palette or connector drawing.

**Agent:** @frontend-designer → @fullstack-dev | **Effort:** 4-5 days

---

#### GAP-M3: Case Type Designer — Needs 4-Tab Completion
**Module:** pega-case
**Severity:** MEDIUM
**Evidence:** `CaseTypeDesignerPage.jsx` = 213 lines, tabs exist as separate components

4 tabs required: Workflow, Data Model, Views, Settings. Components exist (`WorkflowTab.jsx`, `DataModelTab.jsx`, `ViewsTab.jsx`, `SettingsTab.jsx`) but depth of each tab needs verification.

**Agent:** @fullstack-dev | **Effort:** 2-3 days

---

#### GAP-M4: Report Query Builder — JSONB Query Support
**Module:** pega-reporting
**Severity:** MEDIUM

Design specifies OPTIMIZED (exposed columns only) and STANDARD (JSONB queries) modes. `ReportQueryBuilder` exists but STANDARD mode with PostgreSQL JSONB operators (`->`, `->>`, `@>`) may not be fully implemented.

**Agent:** @fullstack-dev | **Effort:** 2 days

---

#### GAP-M5: Integration Frontend — Thin
**Module:** pega-integration
**Severity:** MEDIUM
**Evidence:** Frontend = 379 lines total (9 files)

Connector wizard, mapping editor, test panel, and execution log viewer are likely stubs.

**Agent:** @fullstack-dev | **Effort:** 2-3 days

---

#### GAP-M6: Admin Console — Needs Real Metrics
**Module:** pega-app (AdminConsoleLayout)
**Severity:** MEDIUM

`AdminConsoleLayout.jsx` exists but real-time metrics (CPU, Memory, DB Connections, Active Virtual Threads), log viewer, and tenant management may be placeholder UI.

**Agent:** @fullstack-dev | **Effort:** 2-3 days

---

#### GAP-M7: Semantic Form Engine — Needs More Control Types
**Module:** pega-ui, pega-app
**Severity:** MEDIUM
**Evidence:** `SemanticFormRenderer.jsx` = 243L (pega-app) + 204L (pega-ui)

Design requires: TextInput, TextArea, NumberInput, DatePicker, Dropdown, Checkbox, RadioGroup, CodeEditor, PropertyPicker, RuleReference, ArrayEditor, RepeatingGrid, DataReferencePicker. Current implementation may cover basic types only.

**Agent:** @fullstack-dev | **Effort:** 2-3 days

---

#### GAP-M8: SSO Profiles — Likely Stubs
**Module:** pega-security
**Severity:** MEDIUM

`OIDCProfile.java`, `OAuthProvider.java`, `SAMLAuthProfile.java` exist but actual OAuth2/OIDC/SAML integration with Spring Security may be stub-only. `SSOProfileService.java` exists.

**Agent:** @fullstack-dev | **Effort:** 3-4 days

---

#### GAP-M9: Adaptive Model — Likely Stub
**Module:** pega-agentic
**Severity:** MEDIUM

`AdaptiveModelServiceImpl.java` exists but actual ML model training, prediction, and performance tracking (AUC, F1, ACCURACY) is likely placeholder.

**Agent:** @fullstack-dev | **Effort:** 3-4 days

---

#### GAP-M10: Declare Trigger/OnChange/Index — Needs Runtime Wiring
**Module:** pega-data
**Severity:** MEDIUM

`DeclarativeRuleServiceImpl.java` exists but runtime wiring (auto-fire triggers on save, auto-update indexes on data change) may not be connected to JPA lifecycle events.

**Agent:** @fullstack-dev | **Effort:** 2 days

---

### LOW Gaps

#### GAP-L1: Pulse/Comments — Frontend Integration
**Module:** pega-case
**Severity:** LOW

Backend `PulseService` and `CaseComment` entity exist. Frontend integration in Case Worker UI utilities panel needs verification.

**Agent:** @fullstack-dev | **Effort:** 1 day

---

#### GAP-L2: Attachment Virus Scanning
**Module:** pega-case
**Severity:** LOW

`AttachmentService` exists but virus scanning integration (ClamAV or similar) is likely not implemented.

**Agent:** @fullstack-dev | **Effort:** 1 day

---

#### GAP-L3: Report Export (CSV/PDF/Excel)
**Module:** pega-reporting
**Severity:** LOW

Design specifies async export for large reports, PDF via wkhtmltopdf/Flying Saucer, Excel via Apache POI. Likely not implemented.

**Agent:** @fullstack-dev | **Effort:** 2-3 days

---

#### GAP-L4: Guardrail Scanning Depth
**Module:** pega-devops
**Severity:** LOW

`GuardrailResult` and `GuardrailViolation` exist but actual scanning rules (naming conventions, performance patterns, security patterns) may be minimal.

**Agent:** @fullstack-dev | **Effort:** 1-2 days

---

#### GAP-L5: Rule Test Cases
**Module:** pega-devops
**Severity:** LOW

Design mentions `Rule-RuleTest-Case` for automated rule testing. No dedicated test case runner found.

**Agent:** @fullstack-dev | **Effort:** 1-2 days

---

#### GAP-L6: Tracer/Debugging Tool UI
**Module:** pega-ui, pega-app
**Severity:** LOW

`TracerService.java` exists in pega-core but the Dev Studio Tracer UI (real-time rule execution tracing) may be minimal.

**Agent:** @fullstack-dev | **Effort:** 2 days

---

## Fix Priority Matrix

### Sprint 1 — Critical Path (Week 1-2)

| # | Gap | Agent | Days | Dependency |
|---|-----|-------|------|------------|
| 1 | GAP-C1: Flow Execution Engine | @fullstack-dev | 4 | None |
| 2 | GAP-C2: Security Pipeline 7-Step | @fullstack-dev | 4 | None |
| 3 | GAP-C3: E2E Test Infrastructure | @qa-expert | 2 | None |
| 4 | GAP-C4: DX API Implementation | @fullstack-dev | 4 | GAP-C1 |
| 5 | GAP-H8: EventBus Completion | @fullstack-dev | 2 | None |

**Sprint 1 Goal:** Core engines functional — flows execute, security enforced, DX API renders forms.

### Sprint 2 — Missing Frontends (Week 3-4)

| # | Gap | Agent | Days | Dependency |
|---|-----|-------|------|------------|
| 6 | GAP-H1: Notification Frontend | @fullstack-dev | 3 | None |
| 7 | GAP-H2: Agentic Frontend | @fullstack-dev | 5 | None |
| 8 | GAP-H3: DevOps Frontend | @fullstack-dev | 3 | None |
| 9 | GAP-H4: Activity Execution Engine | @fullstack-dev | 4 | GAP-C1 |
| 10 | GAP-H5: SLA Service Depth | @fullstack-dev | 3 | None |

**Sprint 2 Goal:** All modules have functional UI, Activity engine works.

### Sprint 3 — Depth & Polish (Week 5-6)

| # | Gap | Agent | Days | Dependency |
|---|-----|-------|------|------------|
| 11 | GAP-H7: Case Worker UI | @fullstack-dev | 4 | GAP-C4 |
| 12 | GAP-H6: Localization/i18n | @fullstack-dev | 5 | None |
| 13 | GAP-M2: Flow Designer Full | @fullstack-dev | 4 | None |
| 14 | GAP-M1-M10: Medium gaps | @fullstack-dev | 10 | Various |
| 15 | GAP-L1-L6: Low gaps | @fullstack-dev | 8 | Various |

**Sprint 3 Goal:** Production-ready depth, i18n, polished UIs.

---

## Metrics Summary

| Metric | Current | Target | Gap |
|--------|---------|--------|-----|
| Java main files | 505 | ~600 | ~95 files |
| Java main lines | ~31,060 | ~50,000 | ~19,000 lines |
| Frontend files | 261 | ~320 | ~59 files |
| Frontend lines | ~15,029 | ~25,000 | ~10,000 lines |
| Unit/Property tests | 911 | 911+ | ✅ |
| E2E tests passing | 2/64 | 64/64 | 62 tests |
| Modules with frontend | 10/14 | 13/14 | 3 modules |
| Modules with UIModule | 11/14 | 13/14 | 3 modules |
| DB migrations | 17 | ~20 | ~3 |
| Implementation depth | ~60-65% | 90%+ | ~25-30% |

---

## Risk Assessment

| Risk | Probability | Impact | Mitigation |
|------|------------|--------|------------|
| Flow Engine not working blocks demo | HIGH | CRITICAL | Fix GAP-C1 first |
| Security bypass in production | HIGH | CRITICAL | Fix GAP-C2 before any deployment |
| E2E never runs in CI | HIGH | HIGH | Fix GAP-C3 with Playwright |
| DX API blocks Operator Portal | HIGH | CRITICAL | Fix GAP-C4 after GAP-C1 |
| i18n retrofit is expensive | MEDIUM | HIGH | Start GAP-H6 early, extract strings incrementally |
| Activity engine missing blocks automation shapes | HIGH | HIGH | Fix GAP-H4 in Sprint 2 |

---

## Appendix: Source File Counts by Module

```
pega-core:         main=111  test=24   frontend=0    (5,111L / 5,337L / 0L)
pega-case:         main=27   test=6    frontend=25   (1,326L / 1,394L / 3,349L)
pega-workflow:     main=28   test=8    frontend=11   (1,793L / 1,660L / 966L)
pega-decision:     main=23   test=7    frontend=9    (2,568L / 1,738L / 628L)
pega-data:         main=39   test=14   frontend=9    (2,940L / 3,192L / 789L)
pega-integration:  main=31   test=9    frontend=9    (3,021L / 1,962L / 379L)
pega-sla:          main=27   test=6    frontend=10   (1,782L / 883L / 396L)
pega-security:     main=44   test=15   frontend=11   (2,801L / 2,845L / 421L)
pega-reporting:    main=28   test=6    frontend=9    (1,754L / 1,039L / 415L)
pega-ui:           main=33   test=5    frontend=35   (1,856L / 682L / 4,240L)
pega-notification: main=17   test=5    frontend=0    (962L / 631L / 0L)
pega-agentic:      main=52   test=11   frontend=0    (2,299L / 1,262L / 0L)
pega-app:          main=19   test=21   frontend=31   (1,337L / 2,196L / 3,446L)
pega-devops:       main=25   test=4    frontend=0    (1,510L / 883L / 0L)
pega-e2e:          main=0    test=34   frontend=0    (0L / ~2,000L / 0L)
TOTAL:             main=504  test=175  frontend=159+  (~31K / ~24K / ~15K)
```
