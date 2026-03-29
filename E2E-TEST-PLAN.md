# E2E Test Plan — BPM Platform (Serenity BDD + Screenplay)

**Mục tiêu:** Khi tất cả E2E tests pass 100%, user có thể sử dụng platform ngay — mọi user journey chính đều đã được verify end-to-end.

**Nguyên tắc:**
- Feature files viết bằng Gherkin tiếng Việt (`# language: vi`)
- Screenplay pattern: Tasks (hành động), Questions (kiểm tra), Abilities (khả năng)
- API tests dùng REST Assured, UI tests dùng Selenium WebDriver
- Mỗi scenario phải tự setup data và cleanup — không phụ thuộc thứ tự chạy

---

## Trạng Thái Hiện Tại (Gap Analysis)

| Khu vực | Feature files | Step defs | Mức độ | Gap |
|---------|--------------|-----------|--------|-----|
| Authentication | login.feature, portal_redirect.feature | AuthStepDefs, PortalRedirectStepDefs | ✅ Tốt | Minor: thêm token refresh |
| Rule CRUD | rule-crud.feature | CoreEngineStepDefs | ⚠️ Cơ bản | Thiếu: version immutability, schema validation |
| Rule Resolution | rule-resolution.feature | CoreEngineStepDefs | ⚠️ Stub | Thiếu: pattern inheritance, directed inheritance, shadowing |
| Class Hierarchy | class-hierarchy.feature | CoreEngineStepDefs | ⚠️ Stub | Thiếu: circular detection, reachability |
| Case Management | case_management.feature | CaseStepDefs | ❌ Rất mỏng | Thiếu: lifecycle, assignment, audit trail |
| Workflow | workflow_management.feature | WorkflowStepDefs | ❌ Rất mỏng | Thiếu: flow execution, shape handling |
| Decision | business_rules.feature | DecisionStepDefs | ❌ Rất mỏng | Thiếu: evaluate DT/DTree/When |
| Security/RBAC | rbac.feature | SecurityStepDefs | ❌ Stub | Setup methods empty |
| Tenant Isolation | tenant-isolation.feature | SecurityStepDefs | ❌ Fake | Gọi sai API |
| SLA | sla_dashboard.feature | SlaStepDefs | ❌ Rất mỏng | Thiếu: escalation, pause/resume |
| UI Designers | case-type-designer, flow-designer, operator-portal | UIDesignerStepDefs | ⚠️ Cơ bản | Thiếu: form interaction, save |
| Shell Navigation | navigation.feature | NavigationStepDefs | ✅ Tốt | OK |
| DX API | — | — | ❌ Không có | Hoàn toàn thiếu |
| Operator Portal Workflow | — | — | ❌ Không có | Hoàn toàn thiếu |

---

## Task Assignments

### PHASE 1: API Foundation (Dev + QA song song)

#### Task 1 — @fullstack-dev: Đảm bảo API test infrastructure hoạt động
**Mục tiêu:** Tất cả REST API endpoints trả về response đúng format khi gọi từ E2E tests.

**Checklist:**
- [ ] Verify `application-test.yml` profile cho phép unauthenticated API access (hoặc cung cấp test JWT)
- [ ] Verify tất cả API endpoints trong design.md đã implement và trả response đúng format
- [ ] Tạo `TestDataSeeder` class seed dữ liệu mẫu khi chạy profile `test`:
  - 1 tenant, 1 operator (admin), 1 Access Group
  - 2 Rulesets (Application + Framework), mỗi cái có vài rules
  - 1 CaseType "Work-Loan-PersonalLoan" với 3 stages
  - 1 Flow definition với Start → Assignment → Decision → End
  - 1 Decision Table, 1 When Rule
  - 1 SLA Definition
- [ ] Verify `GlobalExceptionHandler` trả RFC 7807 ProblemDetail cho mọi error

**Acceptance Criteria:**
```
AC-1: GET /api/v1/rules trả về 200 với paginated list
AC-2: POST /api/v1/rules tạo rule mới trả về 201
AC-3: POST /api/v1/rules/resolve trả về resolved rule hoặc 404
AC-4: POST /api/v1/cases tạo case trả về 201 với caseId format "C-XXXXX"
AC-5: GET /api/v1/cases/{caseId} trả về case data
AC-6: POST /api/v1/cases/{caseId}/advance chuyển stage
AC-7: POST /api/v1/decisions/table/{name}/evaluate trả về result
AC-8: GET /api/dx/view/{name} trả về DXViewResponse (metadata + data + actions)
AC-9: Mọi error trả về format { error, message, details, correlationId, timestamp }
```

---

#### Task 2 — @qa-expert: Viết feature files API-level hoàn chỉnh

##### 2.1 — Rule CRUD & Validation (mở rộng `rule-crud.feature`)
```gherkin
# Scenarios cần thêm:
- Tạo Rule với content không match schema → 400 (Property 1)
- Update Rule tạo version mới, version cũ vẫn tồn tại (Property 2)
- Version format MM.mm.pp round-trip (Property 3)
- Serialize/deserialize Rule content round-trip (Property 4)
- Tạo Rule trên Ruleset LOCKED → 409 (Property 29)
- Tạo Rule trên Ruleset AVAILABLE → 409
```

##### 2.2 — Rule Resolution (mở rộng `rule-resolution.feature`)
```gherkin
# Scenarios cần thêm:
- Exact match trên className trả về đúng rule
- Pattern Inheritance: A-B-C không có rule → tìm A-B → tìm A → @baseclass (Property 10)
- Directed Inheritance fallback khi Pattern không tìm thấy (Property 13)
- Shadowing: rule ở class con đè rule ở class cha (Property 11)
- Version selection: chọn version cao nhất AVAILABLE/CHECKED_IN (Property 12)
- Ruleset priority: Application > Framework (Property 14)
- Cache: resolve 2 lần liên tiếp, lần 2 nhanh hơn
```

##### 2.3 — Class Hierarchy (mở rộng `class-hierarchy.feature`)
```gherkin
# Scenarios cần thêm:
- Tạo class với inheritsFrom không tồn tại → 400
- Mọi class đều reachable đến @baseclass (Property 9)
- Circular inheritance detection → 400/500
```

##### 2.4 — Case Lifecycle (viết mới `case-lifecycle.feature`)
```gherkin
# Scenarios:
- Tạo case mới → status "New", caseId format "C-XXXXX"
- Advance stage: New → Open → Pending-Approval → Resolved-Completed (Property 23)
- Không cho transition từ Resolved-* sang trạng thái khác
- Update case data (PATCH) → case_data JSONB cập nhật
- Resolve case → resolvedAt được set
- Audit trail: mọi thay đổi ghi vào case_history (Property 24)
- Audit trail immutable: count chỉ tăng không giảm
```

##### 2.5 — Assignment & Routing (viết mới `assignment-routing.feature`)
```gherkin
# Scenarios:
- Tạo assignment → status OPEN
- Complete assignment → advance flow
- Worklist: GET /api/v1/worklist trả về assignments của operator
- Workbasket: GET /api/v1/workbaskets/{name} trả về assignments trong queue
```

##### 2.6 — Flow Execution (viết mới `flow-execution.feature`)
```gherkin
# Scenarios:
- Start flow → FlowInstance RUNNING, current_shape = Start
- Complete assignment → flow advance đến shape tiếp theo
- Decision shape → evaluate When Rule → chọn nhánh đúng
- Flow đến End shape → FlowInstance COMPLETED
- Flow validation: thiếu Start → 400 (Property 16)
- Flow validation: shape cô lập → 400 (Property 17)
```

##### 2.7 — Decision Evaluation (viết mới `decision-evaluation.feature`)
```gherkin
# Scenarios:
- Decision Table FIRST_HIT: trả về row đầu tiên match (Property 5)
- Decision Table: không match → trả về defaultReturn
- When Rule: evaluate "A AND B" đúng Boolean (Property 6)
- When Rule: "A OR B" khi A=true → true
```

##### 2.8 — SLA (mở rộng `sla_dashboard.feature`)
```gherkin
# Scenarios:
- Attach SLA cho assignment → goal_at và deadline_at được set
- Pause SLA khi case Pending → elapsed không tăng (Property 18)
- Resume SLA → tiếp tục đếm
```

##### 2.9 — Security & Tenant (viết lại `rbac.feature`, `tenant-isolation.feature`)
```gherkin
# RBAC scenarios:
- User có permission READ level 5 → GET case thành công (Property 7)
- User không có permission → 403
- RBAC deny → ABAC không evaluate (Property 26)

# Tenant scenarios:
- Query trong context tenant A → chỉ trả về data tenant A (Property 25)
- Cross-tenant access → 403

# Portal scenarios:
- OPERATOR user truy cập /studio/** → 403 (Property 19)
- STUDIO user truy cập /portal/** → 403

# JWT scenarios:
- Token thiếu required claims → 401 (Property 21)
```

##### 2.10 — DX API (viết mới `dx-api.feature`)
```gherkin
# Scenarios:
- GET /api/dx/view/{name} trả về metadata + data + actions (Property 30)
- Mỗi propertyRef trong metadata có key tương ứng trong data
- POST /api/dx/case/{id}/view submit form → trả về next view
```

##### 2.11 — Notification (viết mới `notification.feature`)
```gherkin
# Scenarios:
- Render template 2 lần → cùng kết quả (Property 27)
- Send thất bại → retry tối đa 3 lần → status FAILED (Property 28)
```

---

### PHASE 2: UI E2E (QA viết, Dev fix nếu cần)

#### Task 3 — @qa-expert: Viết feature files UI-level

##### 3.1 — Operator Portal Full Journey (viết mới `operator-full-journey.feature`)
```gherkin
# Scenario: Operator xử lý case từ đầu đến cuối
Cho tôi đã đăng nhập với tài khoản operator
Và có case "C-10001" đang ở stage "Thu Thập Thông Tin"
Khi tôi mở case "C-10001" từ worklist
Thì tôi thấy layout 3 cột Constellation
Và Summary Panel bên trái hiển thị Status, Urgency, SLA
Và Work Area giữa hiển thị form
Và Utilities Panel bên phải có tabs Pulse, Attachments, History
Khi tôi điền form và nhấn "Submit"
Thì case chuyển sang stage tiếp theo
Và audit trail ghi nhận thay đổi
```

##### 3.2 — Case Type Designer (mở rộng `case-type-designer.feature`)
```gherkin
# Scenarios cần thêm:
- Workflow tab: thêm Stage, thêm Process, thêm Step
- Context Panel: click Stage → drawer slide ra cấu hình
- Data Model tab: thêm field, chọn type
- Views tab: form builder
- Save → JSON payload tương thích Rule-Obj-CaseType schema
```

##### 3.3 — Flow Designer (mở rộng `flow-designer.feature`)
```gherkin
# Scenarios cần thêm:
- Kéo thả shape từ palette vào canvas
- Vẽ connector giữa 2 shapes
- Properties panel hiển thị config cho shape đã chọn
- Validation overlay: shape không có connector → red badge
- Save → JSON payload tương thích Rule-Obj-Flow schema
```

##### 3.4 — Login & Portal Routing (đã có, verify)
```gherkin
# Verify existing scenarios pass
```

---

### PHASE 3: Step Definitions & Screenplay (QA implement)

#### Task 4 — @qa-expert: Implement step definitions + Screenplay actions

##### 4.1 — API Step Definitions
- [ ] `ApiStepDefs.java` — generic REST Assured steps (POST/GET/PUT/PATCH/DELETE)
- [ ] `RuleStepDefs.java` — rule CRUD, resolution, versioning
- [ ] `CaseLifecycleStepDefs.java` — case create, advance, resolve, audit
- [ ] `FlowStepDefs.java` — flow start, complete assignment, decision
- [ ] `DecisionEvalStepDefs.java` — DT evaluate, When evaluate
- [ ] `SlaApiStepDefs.java` — SLA attach, pause, resume
- [ ] `DxApiStepDefs.java` — DX view, submit
- [ ] `TenantStepDefs.java` — tenant isolation (dùng header X-Tenant-ID)
- [ ] `NotificationStepDefs.java` — template render, retry

##### 4.2 — Screenplay Tasks (UI)
- [ ] `OpenCase.java` — mở case từ worklist
- [ ] `FillForm.java` — điền form fields
- [ ] `SubmitForm.java` — nhấn action button
- [ ] `AddStage.java` — thêm stage trong Case Type Designer
- [ ] `DragShape.java` — kéo shape vào Flow Designer canvas
- [ ] `DrawConnector.java` — vẽ connector giữa shapes
- [ ] `SaveDesigner.java` — save designer (Case Type / Flow)

##### 4.3 — Screenplay Questions (UI)
- [ ] `TheCaseStatus.java` — đọc status từ Case Worker UI
- [ ] `TheStagesPath.java` — đọc stages path (chevron stepper)
- [ ] `TheSummaryPanel.java` — đọc summary panel values
- [ ] `TheAuditHistory.java` — đọc audit entries từ History tab
- [ ] `TheValidationErrors.java` — đọc validation overlay trên canvas

---

### PHASE 4: Dev Fixes (nếu E2E tests fail)

#### Task 5 — @fullstack-dev: Fix issues phát hiện từ E2E tests

Khi QA chạy E2E tests và phát hiện failures, Dev sẽ:
- [ ] Fix API response format không đúng spec
- [ ] Fix missing endpoints
- [ ] Fix UI elements không tìm thấy (selector changes)
- [ ] Fix business logic bugs (wrong status transition, wrong resolution)
- [ ] Fix CORS/auth issues trong test profile

---

## Thứ Tự Thực Hiện

```
Week 1:
  Dev: Task 1 (API infrastructure + test data seeder)
  QA:  Task 2.1-2.4 (Rule, Resolution, Class, Case feature files)

Week 2:
  QA:  Task 2.5-2.9 (Assignment, Flow, Decision, SLA, Security feature files)
  QA:  Task 4.1 (API step definitions)
  Dev: Fix issues từ API tests

Week 3:
  QA:  Task 2.10-2.11 (DX API, Notification feature files)
  QA:  Task 3.1-3.3 (UI feature files)
  QA:  Task 4.2-4.3 (Screenplay tasks/questions)

Week 4:
  QA:  Run full suite, report failures
  Dev: Task 5 (Fix all failures)
  QA:  Re-run, verify 100% pass
```

---

## Definition of Done

E2E test suite pass 100% nghĩa là:

1. **Authentication:** Login/logout/refresh/portal redirect hoạt động
2. **Rule Engine:** CRUD, resolution (pattern + directed + shadowing), versioning, schema validation
3. **Case Management:** Create → advance stages → resolve, audit trail immutable
4. **Workflow:** Flow start → assignment → decision → complete
5. **Decision:** Decision Table evaluate, When Rule evaluate
6. **SLA:** Attach, pause/resume, escalation
7. **Security:** RBAC permission check, ABAC short-circuit, tenant isolation, portal enforcement
8. **DX API:** View metadata + data + actions consistency
9. **Operator Portal:** Worklist → open case → 3-column layout → fill form → submit → next stage
10. **Case Type Designer:** Add stages/processes/steps → save valid JSON
11. **Flow Designer:** Drag shapes → draw connectors → validation → save valid JSON
12. **Notification:** Template idempotent render, retry bound

**Khi tất cả 12 khu vực trên pass → Platform sẵn sàng cho user sử dụng.**

---

## Chạy E2E Tests

```bash
# Chạy tất cả (auto-start app)
./gradlew :pega-e2e:e2eTest

# Chạy với app đang chạy sẵn
./gradlew :pega-e2e:test -PappUrl=http://localhost:8080

# Chạy tag cụ thể
./gradlew :pega-e2e:test -Dcucumber.filter.tags="@api"

# Xem report
# target/site/serenity/index.html
```

## Feature File Inventory (Target: 23 files)

| # | Feature File | Type | Scenarios | Priority |
|---|-------------|------|-----------|----------|
| 1 | authentication/login.feature | UI | 5 | P0 |
| 2 | authentication/portal_redirect.feature | UI | 3 | P0 |
| 3 | core/rule-crud.feature | API | 8 | P0 |
| 4 | core/rule-resolution.feature | API | 7 | P0 |
| 5 | core/class-hierarchy.feature | API | 5 | P0 |
| 6 | case/case-lifecycle.feature | API | 7 | P0 |
| 7 | case/assignment-routing.feature | API | 4 | P1 |
| 8 | workflow/flow-execution.feature | API | 6 | P0 |
| 9 | decision/decision-evaluation.feature | API | 4 | P0 |
| 10 | sla/sla-management.feature | API | 3 | P1 |
| 11 | security/rbac.feature | API | 3 | P0 |
| 12 | security/tenant-isolation.feature | API | 2 | P0 |
| 13 | security/portal-enforcement.feature | API | 2 | P1 |
| 14 | security/jwt-validation.feature | API | 2 | P1 |
| 15 | dx/dx-api.feature | API | 3 | P1 |
| 16 | notification/notification.feature | API | 2 | P2 |
| 17 | ui/operator-full-journey.feature | UI | 3 | P0 |
| 18 | ui/case-type-designer.feature | UI | 5 | P1 |
| 19 | ui/flow-designer.feature | UI | 5 | P1 |
| 20 | ui/operator-portal.feature | UI | 3 | P1 |
| 21 | shell/navigation.feature | UI | 4 | P1 |
| 22 | case/case_management.feature | UI | 2 | P1 |
| 23 | workflow/workflow_management.feature | UI | 2 | P2 |
| | **TOTAL** | | **~88** | |
