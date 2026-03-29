# E2E Test Suite — Task Assignment

**Mục tiêu:** 56 feature files, ~170 scenarios PASS 100% → Platform sẵn sàng cho user.

**Nguyên tắc:**
- QA viết feature files (Gherkin tiếng Việt) + step definitions + screenplay code
- DEV fix tất cả bugs mà QA phát hiện qua E2E tests
- Khi 170/170 scenarios GREEN → release

---

## QA Tasks — Screenplay Framework + Cucumber

### Kiến trúc test hiện tại

```
pega-e2e/
  stepdefs/          ← Cucumber step definitions (Cho/Khi/Thì)
  screenplay/
    tasks/           ← Screenplay Actions (Login, CreateCase, AdvanceStage...)
    questions/       ← Screenplay Questions (CaseStatus, IsVisible, CurrentUrl...)
  pages/             ← Page Objects (LoginPage, CaseDetailPage...)
  context/
    ApiHelper.java   ← REST Assured base config
    WorldContext.java ← Shared state giữa steps
  config/
    DriverConfig.java ← Selenium WebDriver config
```

### Quy tắc code

- Step definitions dùng `io.cucumber.java.vi.Cho/Khi/Thì` (tiếng Việt)
- API tests dùng `ApiHelper.api()` (REST Assured) — KHÔNG dùng WebDriver
- UI tests dùng `WorldContext.getDriver()` (Selenium)
- Screenplay tasks: `performAs(WebDriver)` hoặc `performAs(RequestSpecification)`
- Screenplay questions: `answeredBy(WebDriver)` hoặc `answeredBy(Response)`
- Assertions dùng AssertJ: `Assertions.assertThat(...)`
- Shared state qua `WorldContext` (response, caseId, token...)

---

### QA-1: Step Definitions cho 28 feature files MỚI

**Priority: P0 — Blocking release**

Tạo step definitions cho tất cả feature files mới. Nhóm theo module:

| StepDef class cần tạo | Feature files | Ước tính |
|------------------------|---------------|----------|
| `DataPageStepDefs.java` | data/data-page-transform.feature | 10 steps |
| `ClipboardStepDefs.java` | data/clipboard-operations.feature | 6 steps |
| `DeclareRuleStepDefs.java` | data/declare-rules.feature | 4 steps |
| `FlowAdvancedStepDefs.java` | workflow/flow-advanced.feature | 11 steps |
| `AssignmentActionStepDefs.java` | case/assignment-actions.feature | 5 steps |
| `AlternateStageStepDefs.java` | case/alternate-stage-reopen.feature | 6 steps |
| `CaseHierarchyStepDefs.java` | case/case-hierarchy.feature | 3 steps |
| `CaseLockingStepDefs.java` | case/case-locking.feature | 3 steps |
| `PulseAttachmentStepDefs.java` | case/pulse-attachments.feature | 6 steps |
| `CircumstanceStepDefs.java` | core/circumstance-rules.feature | 5 steps |
| `EventBusStepDefs.java` | core/event-bus.feature | 4 steps |
| `FeatureToggleStepDefs.java` | core/feature-toggle-settings.feature | 4 steps |
| `DecisionStrategyStepDefs.java` | decision/decision-strategies.feature | 7 steps |
| `AbacStepDefs.java` | security/abac-accessgroup.feature | 8 steps |
| `NotificationStepDefs.java` | notification/notification-channels.feature | 5 steps |
| `ReportStepDefs.java` | reporting/report-execution.feature | 5 steps |
| `DevOpsStepDefs.java` | devops/rap-branch-guardrail.feature | 6 steps |
| `AgenticStepDefs.java` | agentic/blueprint-copilot.feature | 4 steps |
| `MonitoringStepDefs.java` | monitoring/metrics-audit.feature | 5 steps |
| `BackgroundStepDefs.java` | background/job-queue-processing.feature | 4 steps |
| `ConnectorStepDefs.java` | integration/connector-execution.feature | 6 steps |
| `MappingStepDefs.java` | integration/mapping-parsing.feature | 3 steps |
| `JourneyStepDefs.java` (extend) | journey/full-loan-journey.feature, developer-full-journey.feature | 10 steps |

**Pattern mẫu cho API step definition:**

```java
public class DataPageStepDefs {
    private RequestSpecification api() { return ApiHelper.api(); }
    private void setResponse(Response r) { WorldContext.setLastResponse(r); }

    @Cho("hệ thống đã có Data Page {string} với refreshStrategy {word}")
    public void dataPageExists(String name, String strategy) {
        api().body(Map.of("pageName", name, "refreshStrategy", strategy,
            "structure", "LIST", "scope", "REQUESTOR",
            "dataSource", Map.of("type", "CONNECTOR", "connectorRule", "MockConnector")
        )).post("/api/v1/data/pages");
    }

    @Khi("tôi load Data Page {string} {int} lần")
    public void loadDataPage(String name, int times) {
        Response resp = null;
        for (int i = 0; i < times; i++)
            resp = api().get("/api/v1/data/pages/" + name + "/load");
        setResponse(resp);
    }
}
```

### QA-2: Screenplay Tasks mới

| Task class | Mô tả |
|------------|--------|
| `ClaimAssignment.java` | Claim assignment từ workbasket |
| `ReleaseAssignment.java` | Release assignment về workbasket |
| `DelegateAssignment.java` | Delegate cho operator khác |
| `PostPulseComment.java` | Post comment trên case |
| `UploadAttachment.java` | Upload file attachment |
| `ExportReport.java` | Export report CSV/PDF |
| `ExecuteConnector.java` | Execute integration connector |

### QA-3: Screenplay Questions mới

| Question class | Mô tả |
|----------------|--------|
| `TheAuditTrail.java` | Lấy audit trail entries cho case |
| `TheSLAStatus.java` | Lấy SLA instance status |
| `TheFlowTokens.java` | Lấy active flow tokens (parallel) |
| `TheNotifications.java` | Lấy danh sách notifications |
| `TheDataPageContent.java` | Lấy content của Data Page |

### QA-4: UI Step Definitions (Playwright/Selenium)

Cho 3 feature files UI mới:
- `UIDesignerStepDefs.java` — extend cho case-type-designer-interactions + flow-designer-interactions
- `OperatorPortalStepDefs.java` — extend cho operator-worklist-caseworker

**Pattern mẫu cho UI step:**

```java
@Thì("tôi thấy Stages Path \\(Chevron Stepper\\)")
public void seeStagesPath() {
    By stagesPath = By.cssSelector("[data-testid='stages-path'], .stages-path");
    driverWait().until(ExpectedConditions.visibilityOfElementLocated(stagesPath));
    Assertions.assertThat(driver().findElement(stagesPath).isDisplayed()).isTrue();
}
```

### QA-5: Chạy test suite và báo cáo bugs

1. Chạy `./gradlew :pega-e2e:test` 
2. Với mỗi scenario FAIL → tạo bug report format:

```
## BUG-XXX: [Module] Mô tả ngắn
**Feature:** <tên feature file>
**Scenario:** <tên scenario>
**Expected:** <behavior mong đợi theo Pega KB>
**Actual:** <behavior thực tế>
**Error:** <stack trace hoặc assertion message>
**Pega Reference:** <KB doc ID hoặc concept>
**Priority:** P0/P1/P2
```

---

## DEV Tasks — Fix bugs từ E2E tests

### Quy trình

```
QA chạy tests → FAIL scenarios → Bug reports → DEV fix → QA re-run → PASS
```

### DEV-1: Fix API endpoint bugs (P0)

Khi QA report bugs, DEV fix theo thứ tự priority:

| Priority | Module | Loại bug thường gặp |
|----------|--------|---------------------|
| P0 | pega-core | Rule Resolution trả sai kết quả, Circumstance không match |
| P0 | pega-case | Case status transition sai, Audit trail thiếu events |
| P0 | pega-workflow | Flow không advance, Fork/Join logic sai |
| P0 | pega-security | RBAC/ABAC deny sai, Tenant isolation leak |
| P1 | pega-decision | Decision Table evaluate sai, When Rule logic sai |
| P1 | pega-data | Data Page cache sai, Data Transform actions sai |
| P1 | pega-sla | SLA escalation không trigger, Urgency tính sai |
| P1 | pega-integration | Connector timeout không handle, Circuit breaker sai |
| P2 | pega-notification | Template render sai, Retry logic sai |
| P2 | pega-reporting | Report query sai, Export format sai |
| P2 | pega-devops | RAP import conflict, Branch shadow sai |
| P2 | pega-agentic | Blueprint response thiếu fields |

### DEV-2: Fix missing API endpoints

Nếu QA report 404 cho endpoint chưa implement:

| Endpoint | Module | Cần implement |
|----------|--------|---------------|
| `POST /api/v1/data/pages/{name}/load` | pega-data | DataPageController |
| `POST /api/v1/cases/{id}/comments` | pega-case | PulseController |
| `POST /api/v1/cases/{id}/attachments` | pega-case | AttachmentController |
| `POST /api/v1/connectors/{name}/execute` | pega-integration | ConnectorController |
| `POST /api/v1/reports/{name}/execute` | pega-reporting | ReportController |
| `POST /api/v1/devops/rap/export` | pega-devops | RAPController |
| `POST /api/v1/ai/blueprint` | pega-agentic | BlueprintController |
| `GET /api/v1/system/status` | pega-app | SystemStatusController |
| `POST /api/v1/cases/{id}/lock` | pega-case | CaseLockingController |
| `POST /api/v1/assignments/{id}/claim` | pega-case | AssignmentController |
| `POST /api/v1/assignments/{id}/delegate` | pega-case | AssignmentController |
| `GET /api/v1/notifications` | pega-notification | NotificationController |

### DEV-3: Fix UI bugs

Khi QA report UI test failures:
- Missing `data-testid` attributes trên React components
- CSS selectors thay đổi → update Page Objects
- Form submission không hoạt động → fix API integration
- Stages Path không render → fix StagesPath component

### DEV-4: Fix data setup issues

Nếu tests fail vì thiếu test data:
- Tạo Flyway migration cho test fixtures
- Seed data cho: CaseType "Work-Loan-PersonalLoan", Decision Table "RiskAssessment", SLA "DefaultSLA"
- Tạo test operators: admin, operator001, manager01, developer01

---

## Execution Plan

### Phase 1: API Tests (Week 1-2)

```
QA: Viết step defs cho 40 API feature files
DEV: Fix bugs khi QA report
Target: 130 API scenarios PASS
```

### Phase 2: UI Tests (Week 3)

```
QA: Viết step defs cho 8 UI feature files  
DEV: Fix UI bugs + add data-testid attributes
Target: 25 UI scenarios PASS
```

### Phase 3: Journey Tests (Week 4)

```
QA: Viết step defs cho 5 journey feature files
DEV: Fix cross-module integration bugs
Target: 15 journey scenarios PASS
```

### Phase 4: Stabilization (Week 5)

```
QA: Re-run full suite, report flaky tests
DEV: Fix flaky tests, add retry logic
Target: 170/170 scenarios GREEN
```

---

## Definition of Done

✅ 56 feature files với ~170 scenarios
✅ Tất cả step definitions implemented
✅ Tất cả screenplay tasks/questions implemented  
✅ `./gradlew :pega-e2e:test` → 170/170 PASS (0 failures)
✅ Không có flaky tests (chạy 3 lần liên tiếp đều PASS)
✅ Bug report cho mọi issue phát hiện, tất cả RESOLVED
✅ Test report (Cucumber HTML report) được generate

**Khi đạt 100% PASS → Platform sẵn sàng cho user sử dụng.**
