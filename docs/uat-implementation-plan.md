# UAT Implementation Plan — Rule-by-Rule Complete

**Nguyên tắc:** Mỗi Rule Type được implement hoàn chỉnh = UI Screen + UAT Feature File
**Approach:** QA viết feature (user journey), DEV implement UI screen, song song

## Hiện trạng

| Asset | Có | Thiếu |
|-------|-----|-------|
| Designer screens (JSX) | 18 | ~12 cho Batch 1 |
| Page Objects (Selenium) | 9 | ~7 cho Batch 1 |
| UAT feature files (@ui) | 15 | 7 cho Batch 1 |
| Screenplay tasks | 0 | Cần tạo |

## Mỗi Rule Type cần gì

```
Rule-Obj-Property (ví dụ):
├── UI Screen:     pega-ui/frontend/src/studio/PropertyRuleDesigner.jsx  ✅ EXISTS
├── Page Object:   pega-e2e/.../pages/PropertyDesignerPage.java          🔴 NEW
├── UAT Feature:   pega-e2e/.../features/rules/rule-obj-property.feature 🔴 REWRITE
└── Step Defs:     pega-e2e/.../stepdefs/PropertyDesignerStepDefs.java   🔴 NEW
```

## Batch 1: 16 Production-Ready Rule Types

### Delivery per Rule Type

Mỗi rule type = 1 vertical slice hoàn chỉnh:

| # | Rule Type | UI Screen | Page Object | UAT Feature | Priority |
|---|-----------|-----------|-------------|-------------|----------|
| O1 | Rule-Obj-Class | ✅ ClassRuleDesigner.jsx | 🔴 ClassDesignerPage | 🔴 Rewrite | P1 |
| O2 | Rule-Obj-Property | ✅ PropertyRuleDesigner.jsx | 🔴 PropertyDesignerPage | 🔴 Rewrite | P1 |
| O3 | Rule-Obj-CaseType | ✅ CaseTypeDesignerPage.jsx | 🔴 CaseTypeDesignerPage | ⚠️ Exists but stub | P1 |
| O4 | Rule-Obj-Flow | ✅ FlowDesigner.jsx | 🔴 FlowDesignerPage | ⚠️ Exists but stub | P1 |
| O5 | Rule-Declare-Pages | ✅ DataPageDesignerPage.jsx | 🔴 DataPageDesignerPage | 🔴 Rewrite | P1 |
| O6 | Rule-Declare-DecisionTable | ✅ DecisionTableDesigner.jsx | 🔴 DecisionTablePage | 🔴 Rewrite | P1 |
| O7 | Rule-Obj-Activity | ✅ ActivityDesigner.jsx | 🔴 ActivityDesignerPage | 🔴 Rewrite | P2 |
| O8 | Rule-Declare-Expressions | 🔴 ExpressionDesigner.jsx | 🔴 ExpressionDesignerPage | 🔴 New | P2 |
| O9 | Rule-Obj-DataTransform | ✅ DataTransformDesigner.jsx | 🔴 DataTransformPage | 🔴 Rewrite | P2 |
| O10 | Rule-Obj-When | 🔴 WhenRuleDesigner.jsx | 🔴 WhenRuleDesignerPage | 🔴 New | P2 |
| O11 | Rule-HTML-Section | ✅ UISectionDesigner.jsx | 🔴 SectionDesignerPage | 🔴 Rewrite | P2 |
| O12 | Rule-HTML-Harness | 🔴 HarnessDesigner.jsx | 🔴 HarnessDesignerPage | 🔴 New | P3 |
| O13 | Rule-Obj-FlowAction | 🔴 FlowActionDesigner.jsx | 🔴 FlowActionDesignerPage | 🔴 New | P3 |
| O14 | Rule-Obj-SLADefinition | ✅ SLADesigner.jsx | 🔴 SLADesignerPage | 🔴 Rewrite | P3 |
| O15 | Rule-Obj-Corr | 🔴 CorrespondenceDesigner.jsx | 🔴 CorrespondencePage | 🔴 New | P3 |
| O16 | Rule-Connect-REST | 🔴 RESTConnectorDesigner.jsx | 🔴 RESTConnectorPage | 🔴 New | P3 |

### UI Screens cần tạo mới: 6

| Screen | Module | Mô tả |
|--------|--------|-------|
| ExpressionDesigner.jsx | pega-ui | Form: targetProperty, expressionType, function, sourceProperties |
| WhenRuleDesigner.jsx | pega-ui | Form: conditions builder (property, operator, value), logic string |
| HarnessDesigner.jsx | pega-ui | Form: harnessType, layout, sections drag-drop, action buttons |
| FlowActionDesigner.jsx | pega-ui | Form: actionType, harness ref, pre/post processing, connector buttons |
| CorrespondenceDesigner.jsx | pega-ui | Form: channel, subject, body template editor, variables |
| RESTConnectorDesigner.jsx | pega-ui | Form: endpoint URL, method, auth, request/response mapping |

### UAT Feature File Template (User Journey)

```gherkin
# language: vi
@ui @designer @{rule-type-tag}
Tính năng: Thiết kế {Rule Type Name}
  Là một System Architect sử dụng Dev Studio
  Tôi muốn tạo và cấu hình {Rule Type Name}
  Để định nghĩa {business purpose}

  Nền:
    Cho tôi đã đăng nhập Dev Studio với role "System Architect"

  Tình huống: Tạo {Rule Type} mới từ Dev Studio
    Khi tôi mở menu "Rules" và chọn "New Rule"
    Và tôi chọn loại rule "{Rule Type}"
    Và tôi nhập tên rule "{name}"
    Và tôi chọn class "{className}"
    Thì form designer cho "{Rule Type}" hiển thị

  Tình huống: Cấu hình {Rule Type} và Save
    Cho tôi đang ở form designer cho "{Rule Type}" tên "{name}"
    Khi tôi cấu hình {specific fields}
    Và tôi click "Save"
    Thì rule được lưu thành công
    Và version hiển thị "01.01.01"

  Tình huống: Mở {Rule Type} đã tồn tại để chỉnh sửa
    Cho đã có rule "{name}" loại "{Rule Type}"
    Khi tôi tìm kiếm rule "{name}" trong Explorer
    Và tôi click mở rule
    Thì form designer hiển thị với dữ liệu đã lưu

  Tình huống: Validate lỗi khi thiếu trường bắt buộc
    Cho tôi đang ở form designer cho "{Rule Type}"
    Khi tôi để trống trường bắt buộc "{field}"
    Và tôi click "Save"
    Thì hiển thị thông báo lỗi validation
```

## Execution Plan — Song song QA + DEV

### Sprint 1 (P1): 6 Rule Types đã có UI Screen

**QA làm:**
- Rewrite 6 UAT feature files (user journey, browser-based)
- Tạo 6 Page Objects (Selenium/Playwright)
- Tạo step definitions cho browser interactions

**DEV làm:**
- Fix/enhance 6 existing designer screens nếu thiếu fields
- Đảm bảo navigation routes hoạt động
- Seed test data cho UAT

| Rule Type | QA: Feature + PageObject | DEV: Fix UI Screen |
|-----------|--------------------------|-------------------|
| Rule-Obj-Class | ClassDesigner UAT | Fix ClassRuleDesigner.jsx |
| Rule-Obj-Property | PropertyDesigner UAT | Fix PropertyRuleDesigner.jsx |
| Rule-Obj-CaseType | CaseTypeDesigner UAT | Fix CaseTypeDesignerPage.jsx |
| Rule-Obj-Flow | FlowDesigner UAT | Fix FlowDesigner.jsx |
| Rule-Declare-Pages | DataPageDesigner UAT | Fix DataPageDesignerPage.jsx |
| Rule-Declare-DecisionTable | DecisionTableDesigner UAT | Fix DecisionTableDesigner.jsx |

### Sprint 2 (P2): 4 Rule Types — 2 có UI, 2 cần tạo mới

**QA làm:**
- 4 UAT feature files + Page Objects

**DEV làm:**
- Fix 2 existing screens (Activity, DataTransform)
- Create 2 new screens (Expression, WhenRule)

| Rule Type | QA | DEV |
|-----------|-----|-----|
| Rule-Obj-Activity | ActivityDesigner UAT | Fix ActivityDesigner.jsx |
| Rule-Declare-Expressions | ExpressionDesigner UAT | **NEW** ExpressionDesigner.jsx |
| Rule-Obj-DataTransform | DataTransformDesigner UAT | Fix DataTransformDesigner.jsx |
| Rule-Obj-When | WhenRuleDesigner UAT | **NEW** WhenRuleDesigner.jsx |

### Sprint 3 (P3): 6 Rule Types — 1 có UI, 5 cần tạo mới

**QA làm:**
- 6 UAT feature files + Page Objects

**DEV làm:**
- Fix 1 existing screen (Section)
- Create 5 new screens (Harness, FlowAction, SLA, Correspondence, RESTConnector)

| Rule Type | QA | DEV |
|-----------|-----|-----|
| Rule-HTML-Section | SectionDesigner UAT | Fix UISectionDesigner.jsx |
| Rule-HTML-Harness | HarnessDesigner UAT | **NEW** HarnessDesigner.jsx |
| Rule-Obj-FlowAction | FlowActionDesigner UAT | **NEW** FlowActionDesigner.jsx |
| Rule-Obj-SLADefinition | SLADesigner UAT | Fix SLADesigner.jsx |
| Rule-Obj-Corr | CorrespondenceDesigner UAT | **NEW** CorrespondenceDesigner.jsx |
| Rule-Connect-REST | RESTConnectorDesigner UAT | **NEW** RESTConnectorDesigner.jsx |

## Operator Portal UAT (Song song)

Ngoài Designer screens, cần UAT cho Case Worker journey:

| Journey | Feature File | Status |
|---------|-------------|--------|
| Login → Portal redirect | login.feature | ⚠️ Stub |
| Worklist → Open Case → Fill Form → Submit | operator-worklist.feature | ⚠️ Stub |
| Case lifecycle (New→Open→Resolve) | case-lifecycle-uat.feature | 🔴 New |
| SLA deadline → Escalation notification | sla-escalation-uat.feature | 🔴 New |
| Manager approve/reject | manager-approval-uat.feature | 🔴 New |

## Definition of Done per Rule Type

- [ ] UI Designer screen renders correctly
- [ ] User can create new rule via UI
- [ ] User can edit existing rule via UI
- [ ] User can save and see version increment
- [ ] Validation errors display on missing required fields
- [ ] UAT feature file passes in browser (Playwright/Selenium)
- [ ] Serenity report shows scenario with screenshots
- [ ] Page Object covers all interactive elements

## Tổng effort estimate

| Sprint | Rule Types | New UI Screens | UAT Features | Effort |
|--------|-----------|---------------|-------------|--------|
| Sprint 1 | 6 | 0 (fix only) | 6 | 3 days |
| Sprint 2 | 4 | 2 new | 4 | 3 days |
| Sprint 3 | 6 | 5 new | 6 | 5 days |
| Operator Portal | - | 0 | 5 | 2 days |
| **Total Batch 1** | **16** | **7 new** | **21** | **13 days** |

---

*Plan created: 2026-03-30*
*Next action: Start Sprint 1 — QA writes 6 UAT features, DEV fixes 6 UI screens*
