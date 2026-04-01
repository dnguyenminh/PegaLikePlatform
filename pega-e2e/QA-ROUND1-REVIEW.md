# QA Round 1 — Structural Review of Feature Files

**Date:** 2025-01-XX
**Reviewer:** QA Expert Agent
**Scope:** 203 feature files in `pega-e2e/src/test/resources/features/`
**Focus:** Structural/syntax issues only (step definition coverage handled separately)

---

## Executive Summary

| Category | Count | Severity |
|----------|-------|----------|
| Nested quotes (Cucumber parse-breaking) | 6 lines in 2 files | 🔴 CRITICAL |
| Inconsistent Designer step pattern (`"trang X"` vs `"X"`) | 13 occurrences in 7 files | 🟡 MEDIUM |
| E2E convention violation (API calls in When/Then) | ~133 steps in 23 files | 🟡 MEDIUM |
| Missing `@ui` tag | 41 files | 🟢 LOW |
| Empty scenarios | 0 | ✅ OK |
| Missing DataTables after colon-steps | 0 | ✅ OK |
| Missing `# language: vi` | 0 | ✅ OK |
| Missing `Tính năng:` keyword | 0 | ✅ OK |
| Unbalanced quotes | 0 | ✅ OK |
| Duplicate scenario names | 0 | ✅ OK |

---

## 🔴 CRITICAL: Nested Quotes (6 occurrences, 2 files)

These lines have **quotes inside quotes** which will cause Cucumber to misparse the step parameters. Cucumber sees the first `"` as opening a parameter and the second `"` as closing it, producing garbage matches.

### Files Affected

**`rules/01-process-logic/rule-obj-flow.feature`** (4 occurrences)
```
L28: Thì "tôi thấy thông báo "Flow đã" được lưu thành công"
L41: Thì "tôi thấy thông báo "Flow đã" được lưu thành công"
L53: Thì "tôi thấy thông báo "Flow đã" được lưu thành công"
L69: Thì "tôi thấy thông báo "Flow đã" được lưu thành công"
```

**`rules/13-case-management/rule-obj-casetype.feature`** (2 occurrences)
```
L29: Thì "tôi thấy thông báo "Case Type đã" được lưu thành công"
L58: Thì "tôi thấy thông báo "Case Type đã" được lưu thành công"
```

### Root Cause
The quoting fix wrapped the entire step text in quotes, but the step text itself already contained quoted substrings. This creates a triple-quote nesting: `"outer "inner" outer"`.

### Recommended Fix
Replace with a simple parameterized step:
```gherkin
# BEFORE (broken):
Thì "tôi thấy thông báo "Flow đã" được lưu thành công"

# AFTER (option A — single quoted message):
Thì tôi thấy thông báo "Flow đã được lưu thành công"

# AFTER (option B — no inner quotes):
Thì tôi thấy thông báo lưu Flow thành công
```

---

## 🟡 MEDIUM: Inconsistent Designer Step Pattern (13 occurrences, 7 files)

Two different patterns exist for the same step:
- **Pattern A** (210 uses): `Cho tôi đang ở "X" Designer` — e.g., `"SLA" Designer cho "DefaultSLA"`
- **Pattern B** (13 uses): `Cho tôi đang ở "trang X" Designer` — e.g., `"trang Flow" Designer cho "CollectInfo"`

Pattern B includes the word `trang` inside the quoted parameter, which means the step definition must handle both `"SLA"` and `"trang Flow"` as the rule type name. This will likely fail to match the step def that expects just the rule type name.

### Files Using Pattern B (inconsistent)

| File | Lines |
|------|-------|
| `rules/01-process-logic/rule-obj-flow.feature` | L20, L31, L45, L56 |
| `rules/13-case-management/rule-obj-casetype.feature` | L20, L32, L42, L52, L61 |
| `ui/flow-designer-interactions.feature` | L10 |
| `ui/case-type-designer-interactions.feature` | L10 |
| `ui/flow-designer.feature` | L10 |
| `ui/case-type-designer.feature` | L10 |

### Recommended Fix
Standardize to Pattern A (remove `trang` from inside quotes):
```gherkin
# BEFORE:
Cho tôi đang ở "trang Flow" Designer cho "CollectInfo"

# AFTER:
Cho tôi đang ở "Flow" Designer cho "CollectInfo"
```

---

## 🟡 MEDIUM: E2E Convention Violations — API Calls in When/Then (23 files)

Per `e2e-testing-conventions.md`, E2E tests must use **browser interactions only** in `Khi` (When) and `Thì` (Then) steps. API calls are only permitted in `Cho` (Given) steps for test data setup.

~133 steps across 23 files use API-style patterns (`gọi GET/POST`, `response status là`, `response chứa`) in When/Then steps.

### Files Affected

| File | Issue |
|------|-------|
| `case/alternate-stage-reopen.feature` | `response status là 400` |
| `case/assignment-actions.feature` | `response status là 409` |
| `case/assignment-routing.feature` | `response status là 200`, `worklist response chứa` |
| `case/case-locking.feature` | `response status là 409` |
| `case/pulse-attachments.feature` | `response status là 403` |
| `case/case-lifecycle.feature` | API-style assertions |
| `core/class-hierarchy.feature` | API-style assertions |
| `core/feature-toggle-settings.feature` | API-style assertions |
| `core/rule-crud.feature` | API-style assertions |
| `core/rule-resolution.feature` | API-style assertions |
| `dx/dx-api.feature` | `gọi GET/POST /api/dx/...` |
| `integration/connector-execution.feature` | `gọi POST /api/v1/connectors/...` |
| `journey/full-loan-journey.feature` | `response chứa` |
| `journey/security-boundaries.feature` | API-style assertions |
| `monitoring/metrics-audit.feature` | API-style assertions |
| `reporting/report-execution.feature` | `gọi POST /api/v1/reports/...` |
| `security/abac-accessgroup.feature` | `response status là` (multiple) |
| `security/jwt-validation.feature` | `gọi API với JWT`, `response status là` |
| `security/portal-enforcement.feature` | `gọi API đến`, `response status là 403` |
| `security/rbac.feature` | `gọi GET/POST /api/v1/...`, `response status là` |
| `security/tenant-isolation.feature` | API-style assertions |
| `sla/sla-management.feature` | `gọi GET /api/v1/sla/dashboard` |
| `workflow/flow-execution.feature` | `response status là 200/400/201` |

### Note
Some of these files (security, dx, integration) may intentionally test API behavior. However, per the E2E conventions, these should live in `pega-app/src/test/` as integration tests, not in `pega-e2e/`. Consider:
1. Moving pure API tests to `pega-app/src/test/` integration tests
2. Rewriting remaining E2E tests to use browser interactions
3. Or adding a `@api` tag to distinguish them from `@ui` tests

---

## 🟢 LOW: Missing `@ui` Tag (41 files)

Per E2E conventions, all feature files should have the `@ui` tag. 41 files (mostly in `case/`, `core/`, `security/`, `workflow/`, `data/`, `sla/`, `notification/`, `journey/`) are missing it.

These are the same files that tend to have API-style steps (see above). If they are intentionally API-focused integration tests, they should use `@api` or `@integration` tags instead and potentially be relocated.

### Files Missing `@ui`

<details>
<summary>Click to expand full list (41 files)</summary>

- `agentic/blueprint-copilot.feature`
- `background/job-queue-processing.feature`
- `case/alternate-stage-reopen.feature`
- `case/assignment-actions.feature`
- `case/assignment-routing.feature`
- `case/case-hierarchy.feature`
- `case/case-lifecycle.feature`
- `case/case-locking.feature`
- `case/pulse-attachments.feature`
- `core/circumstance-rules.feature`
- `core/class-hierarchy.feature`
- `core/event-bus.feature`
- `core/feature-toggle-settings.feature`
- `core/rule-crud.feature`
- `core/rule-resolution.feature`
- `data/clipboard-operations.feature`
- `data/data-page-transform.feature`
- `data/declare-rules.feature`
- `decision/decision-evaluation.feature`
- `decision/decision-strategies.feature`
- `devops/rap-branch-guardrail.feature`
- `dx/dx-api.feature`
- `integration/connector-execution.feature`
- `integration/mapping-parsing.feature`
- `journey/developer-creates-app.feature`
- `journey/developer-full-journey.feature`
- `journey/full-loan-journey.feature`
- `journey/security-boundaries.feature`
- `monitoring/metrics-audit.feature`
- `notification/notification-channels.feature`
- `notification/notification.feature`
- `reporting/report-execution.feature`
- `security/abac-accessgroup.feature`
- `security/jwt-validation.feature`
- `security/portal-enforcement.feature`
- `security/rbac.feature`
- `security/tenant-isolation.feature`
- `sla/sla-escalation.feature`
- `sla/sla-management.feature`
- `workflow/flow-advanced.feature`
- `workflow/flow-execution.feature`

</details>

---

## ✅ Verified: Quoting Fix Looks Correct

Sampled 10+ files across different rule categories. The quoting fix (adding double quotes around multi-word rule type names) was applied correctly:

```gherkin
# Correct examples verified:
Cho tôi đang ở "Access Control Policy" Designer
Cho tôi đang ở "Decision Strategy" Designer
Cho tôi đang ở "Kafka Connector" Designer
Thì "Kafka Connector" được lưu thành công
Thì "Access Control Policy" được lưu thành công
```

---

## Recommended Fix Priority

| Priority | Action | Files | Effort |
|----------|--------|-------|--------|
| 1 (NOW) | Fix 6 nested quote lines | 2 files | 5 min |
| 2 (NOW) | Standardize `"trang X"` → `"X"` in Designer steps | 7 files, 13 lines | 10 min |
| 3 (NEXT) | Decide on API-test strategy: move to integration or rewrite as browser tests | 23 files | 2-4 hours |
| 4 (LATER) | Add `@ui` or `@api`/`@integration` tags to 41 untagged files | 41 files | 30 min |

---

## Appendix: Counts

- Total feature files: **203**
- Total steps (from UNDEFINED-STEPS-REPORT): **3696**
- Defined steps: **3226** (87.3%)
- Undefined steps: **470** (12.7%)
- Structural issues found: **6 critical + 13 medium + ~174 low = ~193 total**
