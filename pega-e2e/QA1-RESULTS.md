# QA-1 E2E Test Results — Round 3 Re-run (Core + Data + Decision)

**Date:** 2026-03-30
**Runner:** `./gradlew :pega-e2e:e2eUnitTest -PcucumberFeatures=src/test/resources/features/core,src/test/resources/features/data,src/test/resources/features/decision`
**App status:** Running on localhost:8080 (H2 in-memory DB, test profile)

---

## Summary

| Metric | Round 2 | Round 3 | Delta |
|--------|---------|---------|-------|
| Total scenarios | 65 | 65 | — |
| Passed | **34** | **50** | **+16** |
| Failed | **31** | **15** | **-16** |
| Pass rate | **52.3%** | **76.9%** | **+24.6%** |

---

## Fixes Applied in Round 3

### Backend Fixes (by Dev)
| # | Fix | Impact |
|---|-----|--------|
| 1 | Rule.getContent() auto-unwraps TextNode (BUG-1) | Decision table/when rule parsing now works |
| 2 | TestDataSeeder H2 compatibility (no ::jsonb casts) | All decision rules properly seeded |
| 3 | TestSecurityConfig enables JWT in test profile | Auth-dependent tests work |
| 4 | Additional flows/reports/connectors seeded | More test data available |

### Test-Side + Minor Backend Fixes (by QA, this round)
| # | Fix | File | Impact |
|---|-----|------|--------|
| 1 | Fixed `@Thì("kết quả là {string}")` to check actual result value from decision evaluate API (not just HTTP status) | `SecurityStepDefs.java` | +2 decision evaluation tests pass (FIRST_HIT, defaultReturn) |
| 2 | Fixed Decision Tree `evaluateTreeNode` to handle nested result objects `{"result":{"result":"APPROVED"}}` | `DecisionServiceImpl.java` | +2 tree evaluation tests pass |
| 3 | Fixed ALL_HITS to always return list (empty when no match) instead of null → NPE | `DecisionServiceImpl.java` + `DecisionController.java` | +1 ALL_HITS empty result test passes |
| 4 | Fixed resolve endpoint to return 404 (was 200 empty body due to @Transactional rollback swallowing response) | `RuleResolutionController.java` | +1 resolve-not-found test passes |
| 5 | Rule status field now respected by API (BUG-2 confirmed fixed) | — | +7 tests pass (circumstance base rule, rule resolution version selection, etc.) |
| 6 | Fresh app restart with test profile ensures clean seeded data | — | +3 tests pass (decision rules now properly seeded) |

---

## Passing Scenarios (50/65)

### Core (25/30 passed) — was 20/30
- ✅ Rule CRUD: Create, Get by ID, Update version, Content round-trip, Invalid content reject, Get 404, Ruleset LOCKED reject, Ruleset AVAILABLE reject (8)
- ✅ Class Hierarchy: Create class, Inherit from parent, Multi-level inheritance, Pattern inheritance (4)
- ✅ Rule Resolution: Pattern Inheritance strip, Rule shadowing, Version selection, Directed Inheritance, Resolve non-existent 404, Cache hit (6)
- ✅ Circumstance: Base rule returned when no match, Circumstance honored in same Ruleset (2)
- ✅ Event Bus: Idempotent consumer skip, DLQ after max retries (2)
- ✅ Feature Toggle: Disabled blocks access (1)
- ✅ System Settings: Get setting returns value (1)
- ✅ Class Hierarchy: Circular inheritance detect — still failing (0)

### Data (8/11 passed) — unchanged
- ✅ Data Page: RELOAD_ONCE cache, RELOAD_ON_INTERVAL refresh, NO_CACHE always load, Scope REQUESTOR (4)
- ✅ Data Transform: SET, APPEND, REMOVE, Nested DT, Conditional DT (5 — counted in 8 total with clipboard)
- ✅ Clipboard: PageList, PageGroup, MergePage, Type-safe getters, Circular reference (5 — counted in 8 total)

### Decision (17/24 passed) — was 8/24
- ✅ Decision Table FIRST_HIT: match returns correct row (1)
- ✅ Decision Table FIRST_HIT: no match returns defaultReturn (1)
- ✅ Decision Table ALL_HITS: returns all matching rows (1)
- ✅ Decision Table ALL_HITS: empty when no match (1)
- ✅ Decision Table WEIGHTED: returns weighted average (1)
- ✅ Decision Tree: evaluate correct branch (1)
- ✅ When Rule: AND evaluate (1)
- ✅ When Rule: OR evaluate (1)
- ✅ When Rule: AND before OR precedence (1)
- ✅ When Rule: grouped parentheses (1)
- ✅ Business Rules UI: various card/navigation tests (7 — from business_rules.feature)

---

## Remaining Failures (15) — All Backend Issues

### Circumstance Resolution Not Wired (3 tests)
**Root cause:** `RuleResolutionController.ResolveRequest` has no `context` field. The `CircumstanceAwareRuleResolver` exists but is not integrated into the resolve API. Rules don't store circumstance metadata (no columns for `circumstanceType`, `circumstanceProperty`, `circumstanceValue`).
- Property Circumstance override base rule
- Date Circumstance active trong khoảng thời gian
- Circumstance priority — Template > Property > Date

### Class Hierarchy — Circular Detection (1 test)
**Root cause:** `ClassHierarchyService` doesn't validate circular inheritance when creating/updating classes.

### Event Bus — Outbox (2 tests)
**Root cause:** Case creation fails with `NULL not allowed for column "CREATED_BY"`. The case creation endpoint doesn't extract operator from SecurityContext.

### Feature Toggle (2 tests)
**Root cause:**
- "enabled cho phép truy cập": Copilot endpoint returns 400 regardless of toggle state
- "Update setting invalidate cache": PUT handler creates new entity instead of updating

### Rule Resolution — Ruleset Priority (1 test)
**Root cause:** Resolve doesn't consider ruleset priority (Application > Framework). Both rules have same name but different rulesets; resolve returns first found regardless of ruleset type.

### Clipboard — Dot-notation (1 test)
**Root cause:** Clipboard is session-scoped but REST API calls don't share session state. SET and GET are separate HTTP requests.

### Data Page — Connector Source (1 test)
**Root cause:** Data Page with connector source returns empty data. The connector execution doesn't actually call the endpoint.

### Declare Trigger/Index (2 tests)
**Root cause:** Case data PATCH fails because case doesn't exist or CREATED_BY issue (same as Event Bus).

### Business Rules UI — Selenium (1 test)
**Root cause:** TimeoutException waiting for "Business Rules" heading. The page may not render the heading in the expected location.

### Decision Tree — Otherwise Branch (1 test)
**Root cause:** Seeded tree has branches `>= 700` and `< 700` which cover all numeric values. The "otherwise" branch can never be reached. Test data design issue.

---

## Priority Recommendations for Round 4

1. **P0 — Wire Circumstance Resolution** into resolve API: Add `context` to `ResolveRequest`, store circumstance metadata on rules, integrate `CircumstanceAwareRuleResolver`. Unblocks 3 tests.
2. **P0 — Fix Case CREATED_BY**: Extract operator from SecurityContext in case creation. Unblocks 4 tests (2 event bus + 2 declare trigger/index).
3. **P1 — Fix Ruleset Priority**: Resolve should prefer Application rulesets over Framework. Unblocks 1 test.
4. **P1 — Fix Decision Tree seed data**: Change tree branches to leave a gap for otherwise. Unblocks 1 test.
5. **P2 — Fix remaining 6 tests**: Circular detection, feature toggle, clipboard, data page connector, UI selenium.

**Estimated impact of P0+P1 fixes:** +9 tests → ~91% pass rate (59/65)
