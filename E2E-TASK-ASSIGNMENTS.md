# E2E Task Assignments — Sprint E2E Readiness

**Sprint Goal:** Khi `./gradlew :pega-e2e:e2eTest` pass 100% → platform sẵn sàng cho user.

**Deadline:** End of Sprint  
**Run command:** `./gradlew :pega-e2e:e2eTest`  
**Report:** `pega-e2e/target/site/serenity/index.html`

---

## Inventory hiện tại

- 25 feature files (Gherkin tiếng Việt), ~88 scenarios
- 17 step definition classes
- 10 Screenplay tasks/questions
- 13 page objects
- Serenity BDD 4.2.9 + Cucumber 7.15 + REST Assured 5.5 + Selenium 4.25

---

## @fullstack-dev — Task DEV-E2E-01: Test Data Seeder + API Readiness

**Priority:** P0 — Blocker cho tất cả E2E tests  
**Effort:** 2-3 ngày

### Mục tiêu
Tạo `TestDataSeeder` chạy khi profile `test` active, seed đủ data để tất cả 25 feature files có thể chạy mà không cần setup thủ công.

### Deliverables

**1. File `pega-app/src/main/java/vn/com/fecredit/bpm/app/config/TestDataSeeder.java`**

```java
@Component
@Profile("test")
public class TestDataSeeder implements ApplicationRunner {
    @Override
    public void run(ApplicationArguments args) {
        // Seed data below
    }
}
```

Seed data cần thiết:

| Entity | Data | Dùng bởi feature |
|--------|------|-------------------|
| Tenant | `tenant-A` (3 cases), `tenant-B` (2 cases) | tenant-isolation.feature |
| Operator | `admin` (STUDIO), `operator001` (OPERATOR), `caseWorker01` (READ level 5), `readOnlyUser` (READ level 0), `deniedUser` (no permission), `developer01` (STUDIO) | rbac.feature, portal-enforcement.feature |
| Access Group | `LoanApp:Workers` (OPERATOR), `LoanApp:Developers` (STUDIO) | portal-enforcement.feature |
| Ruleset | `LoanApp:01.02` (OPEN), `PegaFW:08.01` (OPEN), `LockedRS` (LOCKED), `AvailableRS` (AVAILABLE) | rule-crud.feature |
| CaseType | `Work-Loan-PersonalLoan` (3 stages: Thu Thập → Thẩm Định → Giải Ngân) | case-lifecycle.feature |
| Flow | `CollectLoanInfo` (Start → Assignment → Decision → End), `SimpleFlow` (Start → End) | flow-execution.feature |
| Decision Table | `RiskAssessment` (FIRST_HIT, rows: 750/LOW, 650/MEDIUM, default HIGH) | decision-evaluation.feature |
| When Rule | `IsEligible` (A AND B), `HasException` (A OR B), `IsApproved` | decision-evaluation.feature |
| SLA Definition | `DefaultSLA` (goal 2h, deadline 4h) | sla-management.feature |
| View | `PersonalLoanReview` (3-column, fields: CustomerName, LoanAmount, LoanType) | dx-api.feature |
| Notification Template | `LoanApproved` (variables: CustomerName, LoanAmount) | notification.feature |

**2. File `pega-app/src/main/resources/application-test.yml`**

```yaml
spring:
  profiles: test
  security:
    # Cho phép API access không cần JWT cho E2E API tests
    # HOẶC cung cấp test JWT endpoint
server:
  port: 8080
```

**3. Verify API endpoints trả response đúng format**

Chạy manual test cho mỗi endpoint dưới đây, fix nếu response sai:

| Endpoint | Method | Expected | Feature file |
|----------|--------|----------|-------------|
| `/api/v1/rules` | POST | 201 + `{id, name, ruleType, ...}` | rule-crud |
| `/api/v1/rules/{id}` | GET | 200 + rule object | rule-crud |
| `/api/v1/rules/{id}` | PUT | 200 + new version | rule-crud |
| `/api/v1/rules/resolve` | POST | 200 + resolved rule OR 404 | rule-resolution |
| `/api/v1/classes` | POST | 201 + class object | class-hierarchy |
| `/api/v1/cases` | POST | 201 + `{caseId: "C-XXXXX", status: "New"}` | case-lifecycle |
| `/api/v1/cases/{id}` | GET | 200 + case object | case-lifecycle |
| `/api/v1/cases/{id}/advance` | POST | 200 + updated case | case-lifecycle |
| `/api/v1/cases/{id}/resolve` | POST | 200 + resolved case | case-lifecycle |
| `/api/v1/cases/{id}/data` | PATCH | 200 + updated case | case-lifecycle |
| `/api/v1/cases/{id}/history` | GET | 200 + `[{eventType, ...}]` | case-lifecycle |
| `/api/v1/worklist` | GET | 200 + assignments list | assignment-routing |
| `/api/v1/workbaskets/{name}` | GET | 200 + assignments list | assignment-routing |
| `/api/v1/assignments/{id}/complete` | POST | 200 | assignment-routing |
| `/api/v1/flows/{caseId}/start` | POST | 200 + flow instance | flow-execution |
| `/api/v1/flows/{caseId}` | GET | 200 + flow status | flow-execution |
| `/api/v1/decisions/table/{name}/evaluate` | POST | 200 + `{result: "..."}` | decision-evaluation |
| `/api/v1/decisions/when/{name}/evaluate` | POST | 200 + `{result: true/false}` | decision-evaluation |
| `/api/v1/sla/dashboard` | GET | 200 | sla-management |
| `/api/dx/view/{name}` | GET | 200 + `{metadata, data, actions}` | dx-api |
| `/api/dx/case/{id}/view` | POST | 200 + next view | dx-api |
| `/api/v1/auth/login` | POST | 200 + `{token, defaultPortal, redirectTo}` | login |

**4. Error response format**

Mọi error phải trả RFC 7807:
```json
{"error": "CODE", "message": "...", "details": [...], "correlationId": "...", "timestamp": "..."}
```

### Acceptance Criteria
- [ ] `./gradlew :pega-app:bootRun --args='--spring.profiles.active=test'` khởi động thành công
- [ ] Tất cả 22 API endpoints trên trả response đúng format
- [ ] TestDataSeeder seed đủ data cho 25 feature files
- [ ] Error responses đúng RFC 7807 format

---

## @qa-expert — Task QA-E2E-01: Run Suite + Fix Step Definitions

**Priority:** P0  
**Effort:** 3-4 ngày (sau khi DEV-E2E-01 done)  
**Depends on:** DEV-E2E-01

### Mục tiêu
Chạy full E2E suite, fix step definitions cho đến khi 100% pass.

### Workflow

```
1. Chạy: ./gradlew :pega-e2e:e2eTest
2. Xem report: pega-e2e/target/site/serenity/index.html
3. Với mỗi failure:
   a. Nếu API trả sai → file bug cho Dev (DEV-E2E-02)
   b. Nếu step definition sai → fix step definition
   c. Nếu UI selector sai → update selector
4. Re-run cho đến 100%
```

### Feature files cần verify (theo priority)

**P0 — Must pass (core user journeys):**

| # | Feature | Scenarios | Step Defs | Verify |
|---|---------|-----------|-----------|--------|
| 1 | `authentication/login.feature` | 5 | AuthStepDefs | Login/logout/redirect |
| 2 | `core/rule-crud.feature` | 8 | CoreEngineStepDefs | CRUD + validation + versioning |
| 3 | `core/rule-resolution.feature` | 7 | CoreEngineStepDefs | Pattern/Directed/Shadowing |
| 4 | `core/class-hierarchy.feature` | 5 | CoreEngineStepDefs | Inheritance + circular detect |
| 5 | `case/case-lifecycle.feature` | 7 | CaseLifecycleStepDefs | Create → advance → resolve + audit |
| 6 | `workflow/flow-execution.feature` | 6 | FlowExecutionStepDefs | Start → assignment → decision → end |
| 7 | `decision/decision-evaluation.feature` | 4 | DecisionEvalStepDefs | DT FIRST_HIT + When Rule |
| 8 | `security/rbac.feature` | 3 | SecurityStepDefs | Permission check + ABAC short-circuit |
| 9 | `security/tenant-isolation.feature` | 2 | SecurityStepDefs | Cross-tenant blocked |
| 10 | `ui/operator-full-journey.feature` | 3 | OperatorPortalStepDefs | Worklist → case → form → submit |

**P1 — Should pass (extended features):**

| # | Feature | Scenarios | Step Defs |
|---|---------|-----------|-----------|
| 11 | `case/assignment-routing.feature` | 4 | FlowExecutionStepDefs (reuse) |
| 12 | `sla/sla-management.feature` | 3 | SlaApiStepDefs |
| 13 | `security/portal-enforcement.feature` | 2 | SecurityStepDefs |
| 14 | `security/jwt-validation.feature` | 2 | SecurityStepDefs |
| 15 | `dx/dx-api.feature` | 3 | DxApiStepDefs |
| 16 | `ui/case-type-designer.feature` | 5 | UIDesignerStepDefs |
| 17 | `ui/flow-designer.feature` | 5 | UIDesignerStepDefs |
| 18 | `shell/navigation.feature` | 4 | NavigationStepDefs |

**P2 — Nice to have:**

| # | Feature | Scenarios | Step Defs |
|---|---------|-----------|-----------|
| 19 | `notification/notification.feature` | 2 | (new) NotificationStepDefs |
| 20 | `authentication/portal_redirect.feature` | 3 | PortalRedirectStepDefs |
| 21-25 | remaining features | ~8 | existing step defs |

### Step definitions cần fix/implement

Các step defs mới đã được tạo nhưng cần verify chạy đúng:

| File | Status | Action needed |
|------|--------|---------------|
| `CaseLifecycleStepDefs.java` | Mới tạo | Verify API calls match actual endpoints |
| `FlowExecutionStepDefs.java` | Mới tạo | Verify flow start/complete logic |
| `DecisionEvalStepDefs.java` | Mới tạo | Verify evaluate response parsing |
| `SlaApiStepDefs.java` | Mới tạo | Verify SLA attach/pause/resume |
| `DxApiStepDefs.java` | Mới tạo | Verify DX metadata-data consistency check |
| `OperatorPortalStepDefs.java` | Mới tạo | Verify UI selectors match actual DOM |
| `SecurityStepDefs.java` | Cần rewrite | Setup methods empty — cần gọi API tạo operators/roles |
| `CoreEngineStepDefs.java` | Cần mở rộng | Thêm steps cho ruleset LOCKED/AVAILABLE scenarios |

### Screenplay components cần verify

| Component | Type | Verify |
|-----------|------|--------|
| `OpenCase` | Task | Click case in worklist → case detail loads |
| `FillForm` | Task | Find input by name/placeholder/label → type value |
| `SubmitForm` | Task | Find button by text → click |
| `TheStagesPath` | Question | Read stage names from chevron stepper |
| `TheSummaryPanel` | Question | Read key-value pairs from summary panel |

### Acceptance Criteria
- [ ] `./gradlew :pega-e2e:e2eTest` runs without compilation errors
- [ ] P0 features (10 files, ~50 scenarios): 100% pass
- [ ] P1 features (8 files, ~28 scenarios): 100% pass
- [ ] P2 features (7 files, ~10 scenarios): 100% pass
- [ ] Serenity report generates at `target/site/serenity/index.html`
- [ ] No `@skip` tags remaining on any scenario

---

## @fullstack-dev — Task DEV-E2E-02: Fix Failures from QA

**Priority:** P0  
**Effort:** Ongoing (as QA reports failures)  
**Depends on:** QA-E2E-01 running

### Mục tiêu
Fix mọi backend/frontend issue mà QA phát hiện khi chạy E2E tests.

### Common failure categories

| Category | Example | Fix location |
|----------|---------|-------------|
| API 404 | Endpoint not implemented | `pega-*/api/*Controller.java` |
| API wrong format | Missing field in response | `pega-*/service/*Service.java` |
| API 500 | NullPointerException | Business logic bug |
| Status transition rejected | Case can't advance | `CaseService.advanceStage()` |
| Rule resolution wrong | Returns wrong rule | `RuleResolutionServiceImpl` |
| UI element not found | Selector changed | Frontend component |
| Auth issue | 401 in test profile | `SecurityConfig` test profile |

### Acceptance Criteria
- [ ] Mọi bug QA report được fix trong 24h
- [ ] Không introduce regression (existing tests vẫn pass)

---

## Definition of Done — "User Sẵn Sàng Sử Dụng"

Khi tất cả E2E tests pass 100%, các user journey sau đã được verify:

### Cho Developer/Architect (Dev Studio)
- [x] Đăng nhập → redirect đúng portal
- [x] CRUD Rules (tạo, đọc, sửa) với schema validation
- [x] Rule Resolution hoạt động (pattern inheritance, shadowing, directed)
- [x] Class Hierarchy (tạo, kế thừa, circular detection)
- [x] Case Type Designer (workflow tab, data model, views, settings)
- [x] Flow Designer (shapes, connectors, validation)
- [x] Decision Table/Tree/When Rule evaluation
- [x] Ruleset lifecycle (OPEN → LOCKED → AVAILABLE, write blocking)

### Cho Case Worker/Manager (Operator Portal)
- [x] Đăng nhập → redirect đúng portal
- [x] Worklist hiển thị assignments
- [x] Mở case → layout 3 cột Constellation
- [x] Điền form → Submit → case advance stage
- [x] Stages Path cập nhật
- [x] Audit trail ghi nhận mọi thay đổi

### Cho Platform (Non-functional)
- [x] Tenant isolation — cross-tenant access blocked
- [x] RBAC — permission denied khi không có quyền
- [x] Portal enforcement — OPERATOR không vào /studio
- [x] SLA — attach, pause/resume
- [x] DX API — metadata + data + actions consistent
- [x] Notification — template render idempotent, retry bounded

---

## Timeline

```
Day 1-3:  DEV-E2E-01 (TestDataSeeder + API readiness)
Day 2-3:  QA-E2E-01 starts (run P0 features, report failures)
Day 3-5:  DEV-E2E-02 (fix failures) + QA re-run
Day 5-7:  QA runs P1+P2 features, Dev fixes remaining
Day 7:    Final run — target 100% pass
```

## Chạy Tests

```bash
# Full suite (auto-start app)
./gradlew :pega-e2e:e2eTest

# Chỉ API tests
./gradlew :pega-e2e:test -Dcucumber.filter.tags="@api"

# Chỉ UI tests
./gradlew :pega-e2e:test -Dcucumber.filter.tags="@ui"

# Chỉ P0
./gradlew :pega-e2e:test -Dcucumber.filter.tags="@api and not @skip"

# Với app đang chạy sẵn
./gradlew :pega-e2e:test -PappUrl=http://localhost:8080
```
