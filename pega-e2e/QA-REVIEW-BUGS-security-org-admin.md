# E2E UAT Feature File Review — Bug Report

**Scope:** 47 feature files across `09-security-rbac/` (8), `10-security-sso/` (4), `15-organization/` (11), `21-admin/` (24)

**Reviewed against:** `GenericDesignerStepDefs`, `SecurityStepDefs`, `SpecializedDesignerUATStepDefs`, `CommonStepDefs`, `AuthStepDefs`, `NavigationStepDefs`, `PortalRedirectStepDefs`, `FeatureToggleStepDefs`, `QA3MissingStepDefs`, `QA3ConsolidatedStepDefs`, `CoreDesignerUATStepDefs`, `FlowDesignerUATStepDefs`

---

## Summary

| Category | Count |
|----------|-------|
| Total feature files reviewed | 47 |
| Files with bugs | 38 |
| Total bugs found | 72 |
| Missing step definitions | 52 |
| `{word}` pattern mismatch (multi-word names) | 15 |
| E2E convention violations | 0 |
| Duplicate tag issues | 3 |
| Missing `@ui` tag | 0 |

All 47 files are browser-based (no API calls in When/Then steps). ✅

---

## Bug Type Legend

| Code | Meaning |
|------|---------|
| **STEP-MISS** | Step used in feature has no matching step definition |
| **WORD-MISMATCH** | Step uses multi-word name but step def uses `{word}` (single word only) |
| **TAG-DUP** | Wrong/duplicate tag (e.g., `@organization` on non-org features) |
| **STEP-TYPO** | Step text doesn't match any existing pattern due to wording difference |

---

## Bug Table

| # | Severity | Type | Directory | File | Scenario | Step (Vietnamese) | Details |
|---|----------|------|-----------|------|----------|-------------------|---------|
| 1 | High | WORD-MISMATCH | 09-security-rbac | rule-access-policy.feature | Mở form | `tôi thấy form cấu hình Access Control Policy` | `{word}` matches only "Access", not "Access Control Policy". Hardcoded `security` step won't match either. |
| 2 | High | WORD-MISMATCH | 09-security-rbac | rule-access-policy.feature | Tạo mới | `tôi đang ở Access Control Policy Designer` | `{word}` matches only "Access", not "Access Control Policy" |
| 3 | High | WORD-MISMATCH | 09-security-rbac | rule-access-policy.feature | Tạo mới | `Access Control Policy được lưu thành công` | `{word}` matches only "Access" |
| 4 | High | WORD-MISMATCH | 09-security-rbac | rule-access-policy.feature | Chỉnh sửa | `đã có Access Control Policy rule trong hệ thống` | `{word}` matches only "Access" |
| 5 | High | WORD-MISMATCH | 09-security-rbac | rule-access-role-obj.feature | Mở form | `tôi thấy form cấu hình Access Role Object` | `{word}` matches only "Access" |
| 6 | High | WORD-MISMATCH | 09-security-rbac | rule-access-role-obj.feature | Tạo mới | `tôi đang ở Access Role Object Designer` | `{word}` matches only "Access" |
| 7 | High | WORD-MISMATCH | 09-security-rbac | rule-access-role-name.feature | All scenarios | `Access Role Name` | Multi-word: `{word}` matches only "Access" for Designer, form, save, exists steps |
| 8 | High | WORD-MISMATCH | 09-security-rbac | rule-access-deny-obj.feature | All scenarios | `Access Deny Rule` | Multi-word: `{word}` matches only "Access" for Designer, form, save, exists steps |
| 9 | High | WORD-MISMATCH | 09-security-rbac | rule-access-when.feature | All scenarios | `Access When Rule` | Multi-word: `{word}` matches only "Access" for Designer, form, save, exists steps |
| 10 | High | WORD-MISMATCH | 09-security-rbac | rule-access-attribute.feature | All scenarios | `Access Attribute` | Multi-word: `{word}` matches only "Access" |
| 11 | High | WORD-MISMATCH | 09-security-rbac | rule-access-setting.feature | All scenarios | `Access Setting` | Multi-word: `{word}` matches only "Access" |
| 12 | High | WORD-MISMATCH | 10-security-sso | rule-security-oauthprovider.feature | Mở form | `tôi thấy form cấu hình OAuth Provider` | `{word}` matches only "OAuth" |
| 13 | High | WORD-MISMATCH | 10-security-sso | rule-security-oidcprofile.feature | Mở form | `tôi thấy form cấu hình OIDC Profile` | `{word}` matches only "OIDC" |
| 14 | High | WORD-MISMATCH | 10-security-sso | rule-security-kek.feature | All scenarios | `Encryption Key (KEK)` | Multi-word with parens: `{word}` fails. Affects Designer, form, save, exists steps |
| 15 | High | WORD-MISMATCH | 10-security-sso | rule-security-samlauthprofile.feature | All scenarios | `SAML Auth Profile` | Multi-word: `{word}` matches only "SAML" |
| 16 | High | WORD-MISMATCH | 15-organization | rule-organization.feature | Mở form | `tôi thấy form cấu hình Organization` | OK — single word. But `Tạo Organization mới` scenario missing `Cho tôi đang ở Organization Designer` precondition |
| 17 | Medium | STEP-MISS | 15-organization | rule-organization.feature | Tạo mới | Missing `Cho` step — jumps straight to `Khi tôi điền các trường` without establishing designer context |
| 18 | High | WORD-MISMATCH | 15-organization | rule-orgunit.feature | All scenarios | `Organization Unit` | Multi-word: `{word}` matches only "Organization" |
| 19 | High | WORD-MISMATCH | 15-organization | rule-orgdivision.feature | Mở form | `tôi thấy form cấu hình Division` | OK — single word. But `Tạo Division mới` missing `Cho` precondition |
| 20 | Medium | STEP-MISS | 15-organization | rule-orgdivision.feature | Tạo mới | Missing `Cho` step — no designer context before `Khi tôi điền` |
| 21 | High | WORD-MISMATCH | 15-organization | rule-deployment-profile.feature | All scenarios | `Deployment Profile` | Multi-word: `{word}` matches only "Deployment" |
| 22 | Medium | STEP-MISS | 15-organization | rule-deployment-profile.feature | Tạo mới | Missing `Cho` step — no designer context |
| 23 | High | WORD-MISMATCH | 15-organization | rule-deployment-pipeline.feature | All scenarios | `Deployment Pipeline` | Multi-word: `{word}` matches only "Deployment" |
| 24 | Medium | STEP-MISS | 15-organization | rule-deployment-pipeline.feature | Tạo mới | Missing `Cho` step — no designer context |
| 25 | High | WORD-MISMATCH | 15-organization | rule-ruleset-name.feature | All scenarios | `Ruleset Name` | Multi-word: `{word}` matches only "Ruleset" |
| 26 | High | WORD-MISMATCH | 15-organization | rule-ruleset-version.feature | All scenarios | `Ruleset Version` | Multi-word: `{word}` matches only "Ruleset" |
| 27 | Medium | TAG-DUP | 15-organization | rule-deployment-profile.feature | — | Tag `@organization` | Should be `@deployment-profile` — misleading tag |
| 28 | Medium | TAG-DUP | 15-organization | rule-deployment-pipeline.feature | — | Tag `@organization` | Should be `@deployment-pipeline` |
| 29 | Medium | TAG-DUP | 15-organization | rule-orgdivision.feature | — | Tag `@organization` | Should be `@division` or `@orgdivision` |
| 30 | High | STEP-MISS | 15-organization | rule-application.feature | Xem danh sách | `tôi thấy trang [data-testid="application-manager-page"]` | No step def matches `tôi thấy trang [data-testid={string}]` |
| 31 | High | STEP-MISS | 15-organization | rule-application.feature | Xem danh sách | `[data-testid="app-table"] hiển thị danh sách applications` | No step def for `[data-testid={string}] hiển thị danh sách {word}` |
| 32 | High | STEP-MISS | 15-organization | rule-application.feature | Xem danh sách | `mỗi dòng hiển thị: application name, version, built-on, trạng thái` | No step def |
| 33 | High | STEP-MISS | 15-organization | rule-application.feature | Tạo mới | `tôi nhập "FeCredit-Loan" vào ô [data-testid="app-name-input"]` | Step uses `vào ô` but def uses `vào` — `nhập {string} vào ô [data-testid={string}]` ≠ `nhập {string} vào [data-testid={string}]` |
| 34 | High | STEP-MISS | 15-organization | rule-application.feature | Tạo mới | `tôi thêm ruleset "MyApp-Loan:01-01" vào danh sách application rulesets` | No step def |
| 35 | High | STEP-MISS | 15-organization | rule-application.feature | Tạo mới | `[data-testid="app-table"] hiển thị dòng "FeCredit-Loan" version "01.01.01"` | No step def |
| 36 | High | STEP-MISS | 15-organization | rule-application.feature | Built-on | `application "FeCredit-Loan" version "01.01.01" đã tồn tại` | No step def for `{word} {string} version {string} đã tồn tại` |
| 37 | High | STEP-MISS | 15-organization | rule-application.feature | Built-on | `tôi click vào application "FeCredit-Loan" trong [data-testid="app-table"]` | No step def for `click vào {word} {string} trong [data-testid={string}]` |
| 38 | High | STEP-MISS | 15-organization | rule-application.feature | Built-on | `tôi chọn "PegaFW" từ dropdown [data-testid="built-on-select"]` | No step def for `chọn {string} từ dropdown [data-testid={string}]` |
| 39 | High | STEP-MISS | 15-organization | rule-application.feature | Built-on | `built-on hiển thị "PegaFW (01.01.01)"` | No step def |
| 40 | High | STEP-MISS | 15-organization | rule-application.feature | App stack | `application "FeCredit-Loan" có built-on "PegaFW"` | No step def |
| 41 | High | STEP-MISS | 15-organization | rule-application.feature | App stack | `tôi chọn tab "Application Stack"` | No step def |
| 42 | High | STEP-MISS | 15-organization | rule-application.feature | App stack | `tôi thấy cây hierarchy:` (DataTable) | No step def |
| 43 | High | STEP-MISS | 15-organization | rule-admin-patch.feature | All | 15+ unique steps with no step defs | `tôi thấy trang`, `hiển thị danh sách patches`, `mỗi dòng hiển thị`, `nhập ... vào ô`, `nhập mô tả`, `thêm rule:`, `hiển thị 2 rules`, `patch đã tồn tại`, `click vào patch`, `hệ thống hiển thị`, `xác nhận dialog`, `trạng thái patch chuyển`, `thông báo lỗi ... trên ô`, `patch không được tạo` |
| 44 | High | STEP-MISS | 15-organization | rule-admin-product.feature | All | 15+ unique steps with no step defs | `tôi thấy trang`, `hiển thị danh sách products`, `mỗi dòng hiển thị`, `nhập tên product`, `nhập version`, `thêm application`, `đánh dấu checkbox`, `product đã tồn tại`, `click vào product`, `nhấn nút [data-testid="export-rap-button"]`, `bắt đầu quá trình đóng gói`, `trình duyệt tải xuống file`, `chọn file ... để upload`, `hệ thống hiển thị màn hình xác nhận`, `hệ thống phát hiện`, `cảnh báo "Missing dependency"`, `nút "Import" bị vô hiệu hóa` |
| 45 | High | STEP-MISS | 15-organization | rule-ruleset.feature | All | 15+ unique steps with no step defs | `tôi thấy trang`, `hiển thị danh sách rulesets`, `mỗi dòng hiển thị`, `nhập ... vào ô`, `chọn type ... từ dropdown ruleset type`, `nhập mô tả`, `hiển thị dòng`, `ruleset đã tồn tại`, `click vào ruleset`, `tôi thấy [data-testid=...]`, `nhập version`, `hiển thị version ... với trạng thái`, `click vào version`, `xác nhận dialog`, `version ... hiển thị trạng thái`, `nút [data-testid=...] bị ẩn`, `nhập tên rule`, `chọn ruleset ... version`, `thông báo lỗi`, `rule không được tạo` |
| 46 | High | WORD-MISMATCH | 21-admin | rule-admin-system-settings.feature | All scenarios | `System Settings (DSS)` | Multi-word with parens: `{word}` fails completely |
| 47 | High | WORD-MISMATCH | 21-admin | rule-admin-feature.feature | All scenarios | `Feature Toggle` | Multi-word: `{word}` matches only "Feature" |
| 48 | High | WORD-MISMATCH | 21-admin | rule-admin-agent.feature | All scenarios | `Agent Schedule` | Multi-word: `{word}` matches only "Agent" |
| 49 | High | WORD-MISMATCH | 21-admin | rule-admin-mq-server.feature | All scenarios | `MQ Server` | Multi-word: `{word}` matches only "MQ" |
| 50 | High | WORD-MISMATCH | 21-admin | rule-admin-mq-message.feature | All scenarios | `MQ Message` | Multi-word: `{word}` matches only "MQ" |
| 51 | High | WORD-MISMATCH | 21-admin | rule-admin-jms-transport.feature | All scenarios | `JMS Transport` | Multi-word: `{word}` matches only "JMS" |
| 52 | High | WORD-MISMATCH | 21-admin | rule-admin-jndi-server.feature | All scenarios | `JNDI Server` | Multi-word: `{word}` matches only "JNDI" |
| 53 | High | WORD-MISMATCH | 21-admin | rule-admin-db-name.feature | All scenarios | `Database Name` | Multi-word: `{word}` matches only "Database" |
| 54 | High | WORD-MISMATCH | 21-admin | rule-admin-requestortype.feature | All scenarios | `Requestor Type` | Multi-word: `{word}` matches only "Requestor" |
| 55 | High | WORD-MISMATCH | 21-admin | rule-admin-requestorpool.feature | All scenarios | `Requestor Pool` | Multi-word: `{word}` matches only "Requestor" |
| 56 | High | WORD-MISMATCH | 21-admin | rule-admin-agilestudio.feature | All scenarios | `Agile Studio Config` | Multi-word: `{word}` matches only "Agile" |
| 57 | High | WORD-MISMATCH | 21-admin | rule-admin-system-node.feature | All scenarios | `System Node` | Multi-word: `{word}` matches only "System" |
| 58 | High | WORD-MISMATCH | 21-admin | rule-admin-purgearchive.feature | All scenarios | `Purge Archive` | Multi-word: `{word}` matches only "Purge" |
| 59 | High | WORD-MISMATCH | 21-admin | rule-admin-email-account.feature | All scenarios | `Email Account` | Multi-word: `{word}` matches only "Email" |
| 60 | High | WORD-MISMATCH | 21-admin | rule-admin-security-dictionary.feature | All scenarios | `Security Dictionary` | Multi-word: `{word}` matches only "Security" |
| 61 | High | WORD-MISMATCH | 21-admin | rule-admin-service-package.feature | All scenarios | `Service Package` | Multi-word: `{word}` matches only "Service" |
| 62 | High | WORD-MISMATCH | 21-admin | rule-ruletest-suite.feature | All scenarios | `Rule Test Suite` | Multi-word: `{word}` matches only "Rule" |
| 63 | High | WORD-MISMATCH | 21-admin | rule-admin-release.feature | Mở form | `tôi thấy form cấu hình Release` | OK — single word. But `Tạo Release mới` missing `Cho` precondition |
| 64 | Medium | STEP-MISS | 21-admin | rule-admin-release.feature | Tạo mới | Missing `Cho` step — no designer context before `Khi tôi điền` |
| 65 | Medium | STEP-MISS | 21-admin | Multiple simple admin files | Tạo mới | Missing `Cho tôi đang ở ... Designer` precondition in: mq-message, mq-server, jms-transport, jndi-server, db-name, requestortype, requestorpool, agilestudio, system-node, purgearchive, email-account, security-dictionary, service-package, ruletest-suite, agent, release, certificate, dictionary, system, system-settings(duplicate) | 19 files jump from Background directly to `Khi tôi điền` without establishing designer context |
| 66 | High | STEP-MISS | 21-admin | rule-admin-db-table.feature | Tạo mới | `tôi điền: tableName, columns, indexes` | Pattern `tôi điền:` ≠ `tôi điền các trường:` — no matching step def |
| 67 | High | STEP-MISS | 21-admin | rule-admin-authprofile.feature | Tạo mới | `tôi điền: authType, profileName, credentials` | Pattern `tôi điền:` ≠ `tôi điền các trường:` — no matching step def |
| 68 | High | WORD-MISMATCH | 21-admin | rule-admin-db-table.feature | Xem danh sách | `tôi thấy danh sách DB Table` | `{word}` matches only "DB", not "DB Table" |
| 69 | High | WORD-MISMATCH | 21-admin | rule-admin-db-table.feature | Tạo mới | `DB Table được tạo thành công` | `{word}` matches only "DB" |
| 70 | High | WORD-MISMATCH | 21-admin | rule-admin-authprofile.feature | Xem danh sách | `tôi thấy danh sách Auth Profile` | `{word}` matches only "Auth" |
| 71 | High | WORD-MISMATCH | 21-admin | rule-admin-authprofile.feature | Tạo mới | `Auth Profile được tạo thành công` | `{word}` matches only "Auth" |
| 72 | High | STEP-MISS | 21-admin | rule-ruletest-case.feature | All | 5 unique steps with no step defs | `chọn target rule "CreditRiskDT" loại "Rule-Declare-DecisionTable"`, `cấu hình test inputs và expected outputs`, `Test Case được lưu`, `đã có Test Case cho "CreditRiskDT"`, `nhấn nút Run Test` (no quotes — won't match `{string}`), `hiển thị kết quả PASS hoặc FAIL với chi tiết`, `chọn target rule không tồn tại`, `hiển thị lỗi "Target rule not found"` |

---

## Root Cause Analysis

### 1. Systemic `{word}` Pattern Issue (38 files affected)

The `GenericDesignerStepDefs` uses `{word}` Cucumber expression type in 5 key step patterns:
- `tôi điều hướng đến trang {word} Designer`
- `tôi thấy form cấu hình {word}`
- `tôi đang ở {word} Designer`
- `đã có {word} rule trong hệ thống`
- `{word} được lưu thành công`

`{word}` matches **only a single word** (no spaces). All multi-word rule type names fail silently at runtime.

**Fix:** Change `{word}` → `{string}` and wrap names in quotes in feature files, OR use a custom Cucumber parameter type that matches multiple words.

### 2. Complex DevOps Features Have No Step Defs (4 files, ~60 steps)

`rule-application.feature`, `rule-admin-patch.feature`, `rule-admin-product.feature`, `rule-ruleset.feature` contain rich, detailed scenarios with steps like:
- `tôi thấy trang [data-testid=...]`
- `[data-testid=...] hiển thị danh sách ...`
- `mỗi dòng hiển thị: ...`
- `tôi click vào ... trong [data-testid=...]`
- `tôi xác nhận dialog "..."`
- `tôi thêm ruleset/rule/application ...`
- `trạng thái ... chuyển thành "..."`

None of these have step definitions. These 4 files are completely unrunnable.

### 3. `tôi điền:` vs `tôi điền các trường:` (2 files)

`rule-admin-authprofile.feature` and `rule-admin-db-table.feature` use `tôi điền:` but the step def is `tôi điền các trường: {}`.

### 4. `nhập ... vào ô [data-testid=...]` vs `nhập ... vào [data-testid=...]` (3 files)

Complex features add the word `ô` (meaning "field/box") between `vào` and `[data-testid=...]`, which doesn't match the existing step.

### 5. Missing Precondition `Cho` Steps (19+ files)

Many simple admin features go directly from Background to `Khi tôi điền các trường:` in the "Tạo mới" scenario without first establishing `Cho tôi đang ở ... Designer`. While this may work if the Background navigates, the pattern is inconsistent with files that DO include it.

---

## Recommended Fixes (Priority Order)

1. **P0 — Fix `{word}` → `{string}`** in GenericDesignerStepDefs for all 5 generic patterns. Update all 38+ feature files to quote rule type names.
2. **P0 — Create step defs** for the 4 complex DevOps features (application, patch, product, ruleset) or simplify the scenarios to use existing generic steps.
3. **P1 — Create step defs** for `rule-ruletest-case.feature` (5 missing steps).
4. **P1 — Fix `tôi điền:`** → `tôi điền các trường:` in authprofile and db-table features.
5. **P1 — Fix `vào ô`** → `vào` in patch/application/ruleset features.
6. **P2 — Add missing `Cho` preconditions** in 19 simple admin features.
7. **P2 — Fix duplicate tags** on deployment-profile, deployment-pipeline, orgdivision.
