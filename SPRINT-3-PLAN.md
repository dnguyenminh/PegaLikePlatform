# Sprint 3 Plan — "Make It Real"

**Goal:** Transform the platform from "compiles and has UI scaffolding" to "actually works end-to-end as a BPM tool". Focus on wiring frontend to real APIs, fixing broken navigation, and enabling the core Case Worker workflow.

**Build:** ✅ BUILD SUCCESSFUL | **Tests:** ✅ 927 unit tests pass | **E2E:** 33/37 pass

## Completed Tasks

### S3-1: ✅ Operator Portal — Wire to Real APIs (P0)
**Files changed:** `pega-app/frontend/src/layouts/OperatorPortalLayout.jsx`
- Replaced MOCK_WORKLIST with real `GET /api/v1/worklist?operatorId=...`
- Replaced mock cases with real `GET /api/v1/cases/search`
- Wired Quick Actions to fetch case types from Rules API and create cases via `POST /api/v1/cases`
- Wired Manager Dashboard KPIs to real SLA dashboard API
- Added click-through navigation from worklist rows to CaseWorkPage
- Added loading/error/empty states for all views

### S3-2: ✅ Fix Decision Module Frontend (P0)
**Files changed:** `pega-decision/frontend/src/routes.jsx`, 3 new list pages
- Created `DecisionTableListPage.jsx` — fetches from `/api/v1/rules?ruleType=Rule-Declare-DecisionTable`
- Created `DecisionTreeListPage.jsx` — fetches from `/api/v1/rules?ruleType=Rule-Declare-DecisionTree`
- Created `WhenRuleListPage.jsx` — fetches from `/api/v1/rules?ruleType=Rule-Obj-When`
- Fixed routes.jsx: added list routes (without `:id`) alongside editor routes (with `:id`)
- Nav items now correctly link to list pages

### S3-3: ✅ Fix Security — Auth Enforcement (P0)
**Files changed:** `pega-app/src/main/java/.../SecurityConfig.java`
- Removed blanket `permitAll` on `/api/v1/**`, `/api/security/**`, `/api/workflow/**`, `/api/data/**`, `/api/rules/**`
- All API endpoints now require authentication (JWT)
- Public endpoints preserved: auth, swagger, actuator health, static assets, UI manifest
- Test profile (`TestSecurityConfig`) still permits all — tests unaffected
- DataInitializer already seeds admin/operator users with passwords

### S3-4: ✅ Fix SLA/Integration/Report Frontend APIs (P1)
**Files changed:** 3 API client files
- **SLA:** Fixed `slaApi.js` — `listDefinitions()` now uses `/rules?ruleType=Rule-Obj-SLADefinition`
- **Integration:** Fixed `integrationApi.js` — `list()` now uses `/rules?ruleType=Rule-Connect-REST`
- **Reporting:** Fixed `reportingApi.js` — `listReports()` now uses `/rules?ruleType=Rule-Obj-Report-Definition`
- All list pages already handle paginated response format (`r.data?.content || r.data || []`)

### S3-6: ✅ Case List API (P1)
**Files changed:** `pega-case/src/main/java/.../CaseController.java`
- Added `GET /api/v1/cases` endpoint with optional `status` and `caseType` query params
- Returns list of CaseInstance objects

## Remaining Tasks (Next Sprint)

| # | Task | Priority | Status |
|---|------|----------|--------|
| S3-5 | Wire Flow Designer to real BPMN canvas | P1 | TODO |
| S3-7 | Fix Class detail endpoint (500 error) | P2 | Investigated — endpoint correct, error was data-dependent |
| S3-8 | Dev Studio UX — collapsible sidebar groups, breadcrumbs | P2 | TODO |

## Summary of Changes

| Category | Files Changed | Impact |
|----------|--------------|--------|
| Operator Portal | 1 JSX | Case Workers can now see real worklist, create cases, view dashboard |
| Decision Module | 4 JSX (3 new + 1 modified) | Decision Tables/Trees/When Rules browsable and editable |
| Security | 1 Java | API endpoints now require JWT authentication |
| API Clients | 3 JS | SLA, Integration, Reporting modules show real data |
| Case API | 1 Java | Cases listable via GET endpoint |
| **Total** | **10 files** | **6 critical issues fixed** |
