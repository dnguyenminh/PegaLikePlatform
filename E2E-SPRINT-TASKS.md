# E2E Sprint — Task Assignments

**Sprint Goal:** `./gradlew :pega-e2e:e2eTest` pass 100% → user sẵn sàng sử dụng platform.

---

## Đã Hoàn Thành (PO đã tạo)

### Feature Files — 3 User Journey Tests (28 scenarios)

| File | Mô tả | Scenarios |
|------|-------|-----------|
| `journey/loan-application-journey.feature` | Case Worker xử lý đơn vay từ tạo → resolve | 10 |
| `journey/developer-creates-app.feature` | Developer tạo app trên Dev Studio | 13 |
| `journey/security-boundaries.feature` | Tenant isolation, RBAC, portal enforcement | 12 |

### Step Definitions — 3 classes

| File | Mô tả |
|------|-------|
| `LoanJourneyStepDefs.java` | Case create, worklist, advance, resolve, audit |
| `DeveloperJourneyStepDefs.java` | Class hierarchy, rule CRUD, resolution, flow, DT |
| `SecurityBoundaryStepDefs.java` | Tenant, portal, RBAC, auth, SLA, DX API |

### Test Data Seeder

| File | Mô tả |
|------|-------|
| `TestDataSeeder.java` | Seeds rulesets, case type, flow, DT, when rules, SLA, view, sample cases |

---

## @fullstack-dev — DEV-01: Đảm bảo API hoạt động cho E2E

**Effort:** 2-3 ngày

Chạy `./gradlew :pega-e2e:e2eTest` và fix mọi API failure. Cụ thể:

### Checklist

- [ ] `TestDataSeeder` chạy thành công với profile `test` — verify bằng `./gradlew :pega-app:bootRun --args='--spring.profiles.active=test'`
- [ ] Fix mọi API endpoint trả sai format (xem bảng dưới)
- [ ] Fix mọi business logic bug phát hiện bởi E2E tests
- [ ] Đảm bảo `application-test.yml` cho phép API access cho E2E tests

### API Endpoints cần verify

| Endpoint | Expected Response | Journey |
|----------|-------------------|---------|
| `POST /api/v1/cases` | 201 + `{caseId, status, currentStage}` | Loan |
| `GET /api/v1/worklist` | 200 + `[{id, caseId, status}]` | Loan |
| `PATCH /api/v1/cases/{id}/data` | 200 | Loan |
| `POST /api/v1/assignments/{id}/complete` | 200 | Loan |
| `POST /api/v1/cases/{id}/advance` | 200 or 409 | Loan |
| `POST /api/v1/cases/{id}/resolve` | 200 + `{resolvedAt}` | Loan |
| `GET /api/v1/cases/{id}/history` | 200 + `[{eventType}]` | Loan |
| `POST /api/v1/decisions/table/{name}/evaluate` | 200 + `{result}` | Loan+Dev |
| `POST /api/v1/classes` | 201 | Dev |
| `POST /api/v1/rules` | 201 + `{id, version, status}` | Dev |
| `PUT /api/v1/rules/{id}` | 200 | Dev |
| `POST /api/v1/rules/resolve` | 200 + `{appliesTo, rulesetName}` | Dev |
| `POST /api/v1/decisions/when/{name}/evaluate` | 200 + `{result: bool}` | Dev |
| `GET /api/dx/view/{name}` | 200 + `{metadata, data, actions}` | Security |

### Khi QA report failure

Mỗi failure QA report, Dev phải:
1. Reproduce bằng cách chạy scenario đơn lẻ: `./gradlew :pega-e2e:test -Dcucumber.filter.tags="@journey"`
2. Fix root cause
3. Verify fix bằng re-run scenario
4. Commit + push

---

## @qa-expert — QA-01: Chạy E2E Suite và Report Failures

**Effort:** 3-4 ngày (song song với Dev fix)

### Workflow

```
1. Chờ Dev confirm TestDataSeeder hoạt động
2. Chạy: ./gradlew :pega-e2e:e2eTest
3. Mở report: pega-e2e/target/site/serenity/index.html
4. Với mỗi failure:
   - Nếu API trả sai → tạo bug cho Dev (ghi rõ endpoint, expected, actual)
   - Nếu step definition sai → fix step definition
   - Nếu selector UI sai → update selector
5. Re-run cho đến 100% pass
```

### Priority chạy

**Đợt 1 — Journey tests (28 scenarios):**
```bash
./gradlew :pega-e2e:test -Dcucumber.filter.tags="@journey"
```

**Đợt 2 — Tất cả tests (~88 scenarios):**
```bash
./gradlew :pega-e2e:e2eTest
```

### Step definitions cần review/fix

| File | Vấn đề tiềm ẩn |
|------|----------------|
| `LoanJourneyStepDefs.java` | Verify API response field names match actual |
| `DeveloperJourneyStepDefs.java` | `pendingShapes` pattern cần test kỹ |
| `SecurityBoundaryStepDefs.java` | Header `X-Tenant-ID` / `X-Operator-ID` cần match SecurityConfig |
| `SecurityStepDefs.java` (cũ) | Setup methods empty — cần rewrite hoặc xóa |

### Khi phát hiện bug

Tạo issue với format:
```
Feature: [tên feature file]
Scenario: [tên scenario]
Step: [step bị fail]
Expected: [expected behavior]
Actual: [actual behavior]
API Response: [response body nếu có]
Screenshot: [attach nếu UI test]
```

---

## Definition of Done

Khi 100% E2E pass, user có thể:

### Case Worker (Operator Portal)
- ✅ Đăng nhập → thấy worklist
- ✅ Mở case → layout 3 cột (Summary | Form | Utilities)
- ✅ Điền form → Submit → case chuyển stage
- ✅ Manager approve/reject → case resolved
- ✅ Audit trail ghi nhận mọi thay đổi

### Developer (Dev Studio)
- ✅ Tạo class hierarchy (inheritance, circular detection)
- ✅ CRUD rules (create, version, schema validation)
- ✅ Rule Resolution (pattern inheritance, shadowing, ruleset priority)
- ✅ Tạo Flow (shapes, connectors, validation)
- ✅ Tạo Decision Table (evaluate FIRST_HIT)
- ✅ When Rule evaluation (Boolean logic)
- ✅ Ruleset lifecycle (LOCKED blocks writes)

### Platform Security
- ✅ Tenant A không thấy data Tenant B
- ✅ Operator không vào Dev Studio
- ✅ RBAC deny → 403
- ✅ No JWT → 401
- ✅ SLA pause/resume
- ✅ DX API metadata-data consistency

---

## Commands

```bash
# Full E2E (auto-start app)
./gradlew :pega-e2e:e2eTest

# Chỉ journey tests
./gradlew :pega-e2e:test -Dcucumber.filter.tags="@journey"

# Chỉ API tests
./gradlew :pega-e2e:test -Dcucumber.filter.tags="@api"

# Chỉ UI tests
./gradlew :pega-e2e:test -Dcucumber.filter.tags="@ui"

# Với app đang chạy
./gradlew :pega-e2e:test -PappUrl=http://localhost:8080

# Xem Serenity report
open pega-e2e/target/site/serenity/index.html
```
