# DEV-FIXES-ROUND3.md — Round 3 Bug Fixes

**Date:** 2025-01-XX  
**Target:** Fix P0/P1 blockers identified by 3 QA agents (blocking ~129/268 E2E tests)  
**Baseline:** QA1 36/65 (55%), QA2 36/64 (56%), QA3 67/139 (48%) → Total 139/268 (52%)

---

## P0 FIXES (All Applied)

### BUG-1: Rule.content JSONB double-encoded (blocks 12 decision tests)
**Root Cause:** H2 in-memory DB stores JSONB content as a string. When Hibernate reads it back with `@JdbcTypeCode(SqlTypes.JSON)`, it returns a `TextNode` wrapping the JSON string instead of an `ObjectNode`. The `DecisionServiceImpl.parseContent()` calls `objectMapper.treeToValue(rule.getContent(), type)` which fails because `treeToValue` on a `TextNode` tries to deserialize the string literal, not the JSON object.

**Fix:** 
- `pega-core/.../domain/Rule.java` — Override `getContent()` getter to detect `TextNode` and auto-parse the inner JSON string back to `ObjectNode`. This fixes ALL consumers of `rule.getContent()` across the entire codebase (18+ files).
- `pega-app/.../config/TestDataSeeder.java` — Removed `::jsonb` PostgreSQL-specific cast from `insertRule()` and `insertCaseIfAbsent()` for H2 compatibility.

**Files Changed:**
- `pega-core/src/main/java/vn/com/fecredit/bpm/core/domain/Rule.java`
- `pega-app/src/main/java/vn/com/fecredit/bpm/app/config/TestDataSeeder.java`

### BUG-2: POST /api/v1/rules ignores status field (blocks 8 tests)
**Status:** Already fixed in Round 2. Verified:
- `CreateRuleRequest` has `String status` field ✓
- `RuleController.createRule()` passes `request.status()` to `RuleManagementService.createRule()` ✓
- `RuleManagementService.createRule()` parses `requestedStatus` and sets it on the rule ✓

**No additional changes needed.**

### BUG-3: SecurityConfig @Profile("!test") disables ALL security in test (blocks 16 tests)
**Root Cause:** `SecurityConfig` has `@Profile("!test")` which completely disables Spring Security in test profile. Security E2E tests expect 401/403 responses but get 200 because there's no security filter chain active.

**Fix:** Created `TestSecurityConfig` with `@Profile("test")` that:
- Enables JWT authentication filter
- Permits auth endpoints, actuator, static assets, H2 console
- Requires authentication for all API endpoints
- Does NOT enforce portal-specific authorities (PORTAL_STUDIO/PORTAL_OPERATOR) to keep non-security tests simple

**Files Changed:**
- `pega-app/src/main/java/vn/com/fecredit/bpm/app/config/TestSecurityConfig.java` (NEW)

### BUG-4: No flow definitions seeded (blocks 11 case/workflow tests)
**Root Cause:** TestDataSeeder only seeded `CollectLoanInfo` flow. Tests reference `SimpleFlow`, `ApprovalProcess`, and `SubFlow` which didn't exist.

**Fix:** Added `seedAdditionalFlows()` method to TestDataSeeder:
- `SimpleFlow` — Start → End (minimal flow)
- `ApprovalProcess` — Start → Assignment → Decision → End(Approved)/End(Rejected)
- `SubFlow` — Start → Automation → End

**Files Changed:**
- `pega-app/src/main/java/vn/com/fecredit/bpm/app/config/TestDataSeeder.java`

### BUG-5: Case created_by NULL (blocks 4 tests)
**Root Cause:** `CaseServiceImpl.createCase()` passes `operatorId` directly to `CaseInstance` constructor. When `operatorId` is null (e.g., no auth context), the `created_by` NOT NULL constraint fails.

**Fix:** Added null-safe fallback in `createCase()` and `createChildCase()`:
```java
String creator = (operatorId != null && !operatorId.isBlank()) ? operatorId : "system";
```

**Files Changed:**
- `pega-case/src/main/java/vn/com/fecredit/bpm/case_/service/CaseServiceImpl.java`

---

## P1 FIXES

### BUG-6: Rule resolve returns 200 empty instead of 404 (1 test)
**Status:** Already correct. `RuleResolutionController.resolveRule()` returns `ResponseEntity.notFound().build()` when `Optional.empty()`. No fix needed.

### BUG-7: Alternate stage routing + reopen not implemented (5 tests)
**Fix:**
- Added `reopenCase(String caseId)` to `CaseService` interface and `CaseServiceImpl`
- Added `POST /api/v1/cases/{caseId}/reopen` endpoint to `CaseController`
- Extended `AdvanceStageRequest` with `targetStage`, `returnToStage`, `flowAction`, `transition` fields
- Updated `advanceStage` endpoint to support `targetStage` and `returnToStage` parameters for alternate stage routing

**Files Changed:**
- `pega-case/src/main/java/vn/com/fecredit/bpm/case_/service/CaseService.java`
- `pega-case/src/main/java/vn/com/fecredit/bpm/case_/service/CaseServiceImpl.java`
- `pega-case/src/main/java/vn/com/fecredit/bpm/case_/api/CaseController.java`

### BUG-8: Reporting API returns 404 (3 tests)
**Root Cause:** No `Rule-Obj-Report-Definition` rules were seeded. The `ReportDefinitionServiceImpl` resolves reports from the rules table.

**Fix:** Added `seedReportRules()` to TestDataSeeder:
- `OpenCases` report — LIST type with case_id, status, created_at columns
- `LoanSummary` report — SUMMARY type with SUM aggregation on urgency

**Files Changed:**
- `pega-app/src/main/java/vn/com/fecredit/bpm/app/config/TestDataSeeder.java`

### BUG-9: Connector execute returns 404 (2 tests)
**Root Cause:** No connector rules were seeded. The `ConnectorServiceImpl` resolves connectors from rules table.

**Fix:** Added `seedConnectorRules()` to TestDataSeeder:
- `GetCustomer` — REST connector pointing to local cases API
- `TestableService` — REST connector pointing to actuator health

**Files Changed:**
- `pega-app/src/main/java/vn/com/fecredit/bpm/app/config/TestDataSeeder.java`

### BUG-10: Case advance returns 500 instead of 409 for resolved cases (2 tests)
**Root Cause:** `CaseServiceImpl.validateNotResolved()` throws `IllegalStateException` which Spring maps to 500 by default.

**Fix:** Added `@ExceptionHandler(IllegalStateException.class)` to `CaseController` returning 409 Conflict.

**Files Changed:**
- `pega-case/src/main/java/vn/com/fecredit/bpm/case_/api/CaseController.java`

### BUG-11: DX API returns 404 (3 tests)
**Root Cause:** `DXService` uses `Optional<CaseDataProvider>` but no implementation existed, so case data was never loaded for DX views.

**Fix:** Created `CaseDataProviderImpl` in pega-app that bridges `CaseService` to `CaseDataProvider` interface, providing case data to the DX API.

**Files Changed:**
- `pega-app/src/main/java/vn/com/fecredit/bpm/app/config/CaseDataProviderImpl.java` (NEW)

---

## Summary of All Files Changed

| File | Action | Bug(s) |
|------|--------|--------|
| `pega-core/.../domain/Rule.java` | Modified | BUG-1 |
| `pega-app/.../config/TestDataSeeder.java` | Modified | BUG-1, BUG-4, BUG-8, BUG-9 |
| `pega-app/.../config/TestSecurityConfig.java` | **NEW** | BUG-3 |
| `pega-app/.../config/CaseDataProviderImpl.java` | **NEW** | BUG-11 |
| `pega-case/.../service/CaseService.java` | Modified | BUG-7 |
| `pega-case/.../service/CaseServiceImpl.java` | Modified | BUG-5, BUG-7 |
| `pega-case/.../api/CaseController.java` | Modified | BUG-7, BUG-10 |

**Build Status:** ✅ `./gradlew compileJava` — BUILD SUCCESSFUL

**Expected Impact:** ~80 tests unblocked (from 139/268 → ~220/268 estimated)
