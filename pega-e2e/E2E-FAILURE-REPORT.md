# E2E Failure Report — AntiGravity BPM Platform

**Date:** 2026-03-29
**Run command:** `./gradlew :pega-e2e:e2eUnitTest`
**App profile:** `dev` (H2 in-memory, non-test SecurityConfig active)
**App URL:** http://localhost:8080

---

## Executive Summary

| Metric | Count |
|--------|-------|
| Total feature files | 56 |
| Total scenarios | 266 |
| Scenarios executed (before timeout) | 195 |
| Scenarios PASSED | 0 |
| Scenarios FAILED | 195 |
| Scenarios not reached (timeout) | 71 |
| **Pass rate** | **0%** |

---

## Root Cause Analysis

### BLOCKER — P0: Backend returns HTTP 403 for ALL authenticated API calls

**Impact:** Blocks ~100% of API-based tests (the majority of the suite).

**Evidence:**
```bash
TOKEN=$(curl -s -X POST http://localhost:8080/api/v1/auth/login \
  -H 'Content-Type: application/json' \
  -d '{"username":"admin","password":"password123"}' | jq -r .token)

curl -s -w "%{http_code}" http://localhost:8080/api/v1/cases \
  -H "Authorization: Bearer $TOKEN"
# Returns: 403 (empty body)
```

**Root cause:** The app runs with `spring.profiles.active=dev`, which activates `SecurityConfig` (`@Profile("!test")`). The `SecurityConfig` chain 3 requires `.anyRequest().authenticated()`. The `JwtAuthenticationFilter` is added to the chain and should authenticate the request. However, the JWT token (containing `ROLE_ADMIN` + `PORTAL_STUDIO` authorities) is being rejected somewhere in the Spring Security pipeline.

**Diagnosis:**
- `/api/v1/auth/login` → 200 ✅ (permitAll, no auth needed)
- `/swagger-ui/index.html` → 200 ✅ (permitAll, no auth needed)
- `/api/v1/cases` with valid JWT → 403 ❌
- `/api/v1/cases` without JWT → 403 ❌ (should be 401)
- `/h2-console/` → 403 ❌ (should be permitAll)
- `/api-docs` → 403 ❌ (should be permitAll)

**Conclusion:** The `JwtAuthenticationFilter` is NOT setting the `SecurityContext`. Even permitAll endpoints like `/h2-console/` return 403, which means the Spring Security authorization check is failing for non-public paths.

**Suspected root cause:** `application.yml` has `spring.threads.virtual.enabled: true`. Virtual threads may cause `SecurityContextHolder` (which uses `ThreadLocal`) to lose authentication context when the virtual thread is unmounted from its carrier thread. The `JwtAuthenticationFilter` sets the `SecurityContext` on one virtual thread, but by the time the authorization check runs, the context may be on a different carrier thread.

**Fix required (BACKEND — not QA scope):**
1. **Quick fix:** Set `SecurityContextHolder.setStrategyName(SecurityContextHolder.MODE_INHERITABLETHREADLOCAL)` or use `SecurityContextHolderStrategy` that works with virtual threads
2. **Alternative:** Disable virtual threads for now: remove `spring.threads.virtual.enabled: true` from `application.yml`
3. **For E2E testing:** Start the app with `--spring.profiles.active=test` which uses `TestSecurityConfig` (permits all requests)

---

## Failure Categories

| Category | Count | % | Description |
|----------|-------|---|-------------|
| ASSERTION_FAIL | 124 | 63.6% | API returns 403/empty → assertion on response status/body fails |
| API_FAILURE | 43 | 22.1% | `JsonPathException` — API returns non-JSON (403 with empty body) |
| UI_FAILURE | 15 | 7.7% | Selenium `TimeoutException` / `NoSuchElementException` |
| UNKNOWN | 13 | 6.7% | Step definitions return before reaching assertion (likely 403 cascade) |

**Note:** ASSERTION_FAIL and API_FAILURE are both caused by the same root issue (403 on API calls). Combined, they account for **85.6%** of all failures.

---

## Failure Details by Feature Area

### Core Engine (26 failures) — P0

| Feature File | Scenarios | Failures | Primary Error |
|-------------|-----------|----------|---------------|
| rule-crud.feature | 8 | 8 | ASSERTION_FAIL (403 on POST/GET /api/v1/rules) |
| rule-resolution.feature | 7 | 7 | ASSERTION_FAIL (403 on resolve API) |
| class-hierarchy.feature | 5 | 5 | ASSERTION_FAIL (403 on /api/v1/classes) |
| circumstance-rules.feature | 5 | 5 | ASSERTION_FAIL (403 on resolve API) |
| event-bus.feature | 4 | 4 | ASSERTION_FAIL + API_FAILURE |
| feature-toggle-settings.feature | 4 | 4 | ASSERTION_FAIL (403 on /api/v1/admin) |

### Case Management (32 failures) — P0

| Feature File | Scenarios | Failures | Primary Error |
|-------------|-----------|----------|---------------|
| case-lifecycle.feature | 7 | 7 | API_FAILURE (403 on /api/v1/cases) |
| alternate-stage-reopen.feature | 6 | 6 | API_FAILURE (403) |
| pulse-attachments.feature | 6 | 4 | API_FAILURE (403) |
| assignment-actions.feature | 5 | 5 | API_FAILURE + ASSERTION_FAIL |
| assignment-routing.feature | 4 | 4 | ASSERTION_FAIL |
| case-hierarchy.feature | 3 | 3 | API_FAILURE (403) |
| case-locking.feature | 3 | 3 | API_FAILURE + ASSERTION_FAIL |

### Workflow (8 failures) — P0

| Feature File | Scenarios | Failures | Primary Error |
|-------------|-----------|----------|---------------|
| flow-execution.feature | 6 | * | Not reached (timeout) |
| flow-advanced.feature | 10 | * | Not reached (timeout) |

### Decision Engine (11 failures) — P1

| Feature File | Scenarios | Failures | Primary Error |
|-------------|-----------|----------|---------------|
| decision-evaluation.feature | 4 | 2 | API_FAILURE (403) |
| decision-strategies.feature | 7 | 5 | API_FAILURE + ASSERTION_FAIL |

### Data Management (20 failures) — P1

| Feature File | Scenarios | Failures | Primary Error |
|-------------|-----------|----------|---------------|
| data-page-transform.feature | 10 | 10 | ASSERTION_FAIL |
| clipboard-operations.feature | 6 | 6 | API_FAILURE + ASSERTION_FAIL |
| declare-rules.feature | 4 | 4 | ASSERTION_FAIL |

### Integration (9 failures) — P1

| Feature File | Scenarios | Failures | Primary Error |
|-------------|-----------|----------|---------------|
| connector-execution.feature | 6 | 6 | ASSERTION_FAIL |
| mapping-parsing.feature | 3 | 3 | ASSERTION_FAIL |

### Security (18 failures) — P1

| Feature File | Scenarios | Failures | Primary Error |
|-------------|-----------|----------|---------------|
| abac-accessgroup.feature | 8 | 4 | ASSERTION_FAIL |
| rbac.feature | 3 | 2 | UNKNOWN |
| jwt-validation.feature | 2 | 2 | ASSERTION_FAIL |
| tenant-isolation.feature | 2 | * | Not reached |
| portal-enforcement.feature | 2 | * | Not reached |

### UI Tests (17 failures) — P2

| Feature File | Scenarios | Failures | Primary Error |
|-------------|-----------|----------|---------------|
| case-type-designer-interactions.feature | 5 | 5 | UI_FAILURE (TimeoutException) |
| flow-designer-interactions.feature | 6 | 3 | UI_FAILURE (TimeoutException) |
| operator-portal.feature | 1 | * | Not reached |
| operator-worklist-caseworker.feature | 7 | * | Not reached |
| navigation.feature | 7 | 2 | UI_FAILURE (TimeoutException) |

### SLA (10 failures) — P1

| Feature File | Scenarios | Failures | Primary Error |
|-------------|-----------|----------|---------------|
| sla-escalation.feature | 6 | 6 | UNKNOWN (step defs likely return early) |
| sla-management.feature | 3 | 3 | ASSERTION_FAIL |
| sla_dashboard.feature | 1 | 1 | UI_FAILURE |

### Journeys (27 failures) — P0

| Feature File | Scenarios | Failures | Primary Error |
|-------------|-----------|----------|---------------|
| developer-creates-app.feature | 14 | 14 | ASSERTION_FAIL (403 cascade) |
| loan-application-journey.feature | 10 | 10 | API_FAILURE + ASSERTION_FAIL |
| full-loan-journey.feature | 3 | 2 | API_FAILURE |
| security-boundaries.feature | 11 | 4 | ASSERTION_FAIL |
| developer-full-journey.feature | 1 | 1 | UNKNOWN |

### Other (17 failures) — P1

| Feature File | Scenarios | Failures | Primary Error |
|-------------|-----------|----------|---------------|
| notification-channels.feature | 5 | 5 | ASSERTION_FAIL + UNKNOWN |
| notification.feature | 2 | 2 | UNKNOWN |
| report-execution.feature | 5 | 5 | ASSERTION_FAIL |
| metrics-audit.feature | 5 | 4 | ASSERTION_FAIL |
| blueprint-copilot.feature | 4 | 4 | API_FAILURE |
| rap-branch-guardrail.feature | 6 | 6 | ASSERTION_FAIL |
| job-queue-processing.feature | 4 | 2 | ASSERTION_FAIL |

---

## Action Items

### For Backend Team (P0 — MUST FIX FIRST)

1. **[CRITICAL] Fix HTTP 403 on authenticated API calls**
   - The `SecurityConfig` chain 3 returns 403 for all `/api/v1/**` requests despite valid JWT
   - Root cause: `spring.threads.virtual.enabled: true` in `application.yml` likely causes `SecurityContextHolder` (ThreadLocal-based) to lose auth context on virtual threads
   - Quick fix: disable virtual threads OR configure `SecurityContextHolder` for virtual thread compatibility
   - Test: `curl -H "Authorization: Bearer <valid-token>" http://localhost:8080/api/v1/cases` → should return 200
   - This single fix will unblock ~86% of test failures

2. **[HIGH] Ensure E2E-compatible app startup**
   - For E2E testing, start app with `--spring.profiles.active=test` which uses `TestSecurityConfig` (permits all)
   - The `e2eTest` Gradle task already does this (`--args=--spring.profiles.active=test`)

### For QA Team (P1 — after backend fix)

3. **[MEDIUM] Fix assertion failures in step definitions**
   - Many `ASSERTION_FAIL` at `CommonStepDefs.java:86` (`response status là {int}`) — these will auto-resolve once 403 is fixed
   - Some step defs have hardcoded expected values that may not match actual API responses

4. **[MEDIUM] Fix UI test timeouts**
   - 15 UI tests fail with `TimeoutException` — likely the UI pages don't render expected elements
   - Check if the Shell SPA is properly built and served at `/ui/*`
   - Verify CSS selectors/XPaths in Page Objects match actual DOM

5. **[LOW] Implement missing step definitions**
   - 13 scenarios have UNKNOWN failures — likely missing or incomplete step definitions
   - Primarily in: SLA escalation, notification, RBAC features

---

## Test Infrastructure Notes

- Compilation: ✅ PASSES (`./gradlew :pega-e2e:compileTestJava` — BUILD SUCCESSFUL)
- Step definition coverage: 779 step patterns defined for 866 unique step lines
- Test runner: Cucumber + JUnit Platform Engine via `e2eUnitTest` task
- Default `test` task is disabled (`test.enabled = false`)
- Full test run exceeds 600s timeout (195/266 scenarios reached)

---

## Recommended Fix Order

```
1. Backend: Fix 403 issue (unblocks 86% of tests)
2. QA: Re-run full suite, capture new baseline
3. QA: Fix remaining assertion mismatches
4. QA: Fix UI test selectors/waits
5. QA: Add missing step definitions
6. QA: Final full run → target 100% pass
```

---

## QA Fixes Applied (This Session)

### 1. Added missing step definitions for `notification.feature`
- `FinalStepDefs.java`: Added 7 new step definitions matching exact wording in feature file
  - `hệ thống có notification template {string} với variables`
  - `case data cố định với CustomerName {string} và LoanAmount {string}`
  - `tôi render template {string} lần {int}`
  - `kết quả render lần {int} và lần {int} giống nhau`
  - `hệ thống có notification gửi đến địa chỉ không tồn tại`
  - `notification được gửi và thất bại`
  - `tổng số lần gọi send không quá {int}`

### 2. Added missing step definition for `sla-escalation.feature` Background
- `RemainingStepDefs.java`: Added `hệ thống đã có SLA Definition {string} với:` (DataTable variant)

### 3. Added missing step definitions for `developer-full-journey.feature`
- `DeveloperJourneyStepDefs.java`: Added 2 new step definitions
  - `tôi tạo class {string} inherits từ {string}`
  - `cả {int} classes tồn tại trong hệ thống`

### Compilation Status: ✅ PASSES
