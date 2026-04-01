# E2E Test Plan — 158 Rule Types → Feature Files

**Nguyên tắc:** Mỗi Rule Type = 1 feature file riêng biệt.
**Mục đích:** BDD Living Document — mỗi file là spec sống cho 1 loại Rule.
**Vị trí:** `pega-e2e/src/test/resources/features/rules/{group}/{rule-type}.feature`

## Tổng quan

| Metric | Count |
|--------|-------|
| Tổng Rule Types | 158 |
| Đã có E2E (trực tiếp hoặc gián tiếp) | ~25 |
| Cần tạo mới | ~133 |
| Nhóm (Groups) | 28 |

## Cấu trúc thư mục

```
pega-e2e/src/test/resources/features/rules/
├── 01-process-logic/          # Flow, FlowAction, Activity
├── 02-ui-constellation/       # Section, Harness, Theme, Control, Navigation
├── 03-core-data-model/        # Class, Property, DataPage
├── 04-decision-logic/         # DecisionTable, DecisionTree, When, Expression, MapValue
├── 05-integration-connectors/ # REST, SQL, Kafka, SAP, File, SOAP, JMS, MQ...
├── 06-integration-services/   # Service-REST, Service-SOAP, Service-File...
├── 07-integration-mapping/    # Map-JSON, Map-XML, Parse-Delimited, Parse-Excel...
├── 08-background/             # JobScheduler, QueueProcessor
├── 09-security-rbac/          # AccessRole, AccessDeny, AccessPolicy, Privilege...
├── 10-security-sso/           # OIDC, OAuth, SAML, KEK
├── 11-reporting/              # Report-Definition
├── 12-ai-agentic/             # Copilot, AdaptiveModel, Strategy
├── 13-case-management/        # CaseType, SLA, Ticket, Attachment, Cover, WorkLink
├── 14-declarative/            # Trigger, OnChange, Index, CaseMatch, Constraint
├── 15-organization/           # Application, Ruleset, Product, Patch
├── 16-ux-localization/        # FieldValue, Paragraph
├── 17-file-assets/            # Binary, Text
├── 18-routing/                # Workbasket, Skill, SkilledGroupRouter
├── 19-notification/           # Correspondence
├── 20-circumstance/           # Circumstance-Definition, Circumstance-Template
├── 21-admin/                  # DB-Table, AuthProfile, Feature, SystemSettings, Validate
```

## Mapping chi tiết: Rule Type → Feature File → Status

### Nhóm 01: Process & Logic (3 types)

| # | Rule Type | Feature File | Status | BRD Ref |
|---|-----------|-------------|--------|---------|
| 1 | Rule-Obj-Flow | `01-process-logic/rule-obj-flow.feature` | ✅ EXISTS (flow-execution.feature) | A2, O4 |
| 2 | Rule-Obj-FlowAction | `01-process-logic/rule-obj-flowaction.feature` | ⚠️ PARTIAL (flow-advanced.feature) | A2, O13 |
| 3 | Rule-Obj-Activity | `01-process-logic/rule-obj-activity.feature` | 🔴 NEW | A2, O7 |

### Nhóm 02: UI / Constellation (5 types)

| # | Rule Type | Feature File | Status | BRD Ref |
|---|-----------|-------------|--------|---------|
| 4 | Rule-HTML-Section | `02-ui-constellation/rule-html-section.feature` | 🔴 NEW | A3, O11 |
| 5 | Rule-HTML-Harness | `02-ui-constellation/rule-html-harness.feature` | 🔴 NEW | A3, O12 |
| 6 | Rule-UI-Theme | `02-ui-constellation/rule-ui-theme.feature` | 🔴 NEW | A18 |
| 7 | Rule-HTML-Property | `02-ui-constellation/rule-html-property.feature` | 🔴 NEW | A18 |
| 8 | Rule-Navigation | `02-ui-constellation/rule-navigation.feature` | ⚠️ PARTIAL (navigation.feature) | A12 |

### Nhóm 03: Core Data Model (3 types)

| # | Rule Type | Feature File | Status | BRD Ref |
|---|-----------|-------------|--------|---------|
| 9 | Rule-Obj-Class | `03-core-data-model/rule-obj-class.feature` | ✅ EXISTS (class-hierarchy.feature) | A4, O1 |
| 10 | Rule-Obj-Property | `03-core-data-model/rule-obj-property.feature` | 🔴 NEW | A4, O2 |
| 11 | Rule-Declare-Pages | `03-core-data-model/rule-declare-pages.feature` | ✅ EXISTS (data-page-transform.feature) | A4, O3, O5 |

### Nhóm 04: Decision & Logic (5 types)

| # | Rule Type | Feature File | Status | BRD Ref |
|---|-----------|-------------|--------|---------|
| 12 | Rule-Declare-DecisionTable | `04-decision-logic/rule-declare-decisiontable.feature` | ✅ EXISTS (decision-evaluation.feature) | A5, O6 |
| 13 | Rule-Obj-When | `04-decision-logic/rule-obj-when.feature` | ✅ EXISTS (decision-evaluation.feature) | A5, O10 |
| 14 | Rule-Declare-Expressions | `04-decision-logic/rule-declare-expressions.feature` | 🔴 NEW | A5, O8 |
| 15 | Rule-Obj-MapValue | `04-decision-logic/rule-obj-mapvalue.feature` | 🔴 NEW | A20 |
| 16 | Rule-Obj-Validate | `04-decision-logic/rule-obj-validate.feature` | 🔴 NEW | A8 |

### Nhóm 05: Integration Connectors (16 types)

| # | Rule Type | Feature File | Status | BRD Ref |
|---|-----------|-------------|--------|---------|
| 17 | Rule-Connect-REST | `05-integration-connectors/rule-connect-rest.feature` | ✅ EXISTS (connector-execution.feature) | A6, O16 |
| 18 | Rule-Connect-SQL | `05-integration-connectors/rule-connect-sql.feature` | ⚠️ PARTIAL | A6 |
| 19 | Rule-Connect-Kafka | `05-integration-connectors/rule-connect-kafka.feature` | 🔴 NEW | A19 |
| 20 | Rule-Connect-SOAP | `05-integration-connectors/rule-connect-soap.feature` | 🔴 NEW | A6 |
| 21 | Rule-Connect-SAP | `05-integration-connectors/rule-connect-sap.feature` | 🔴 NEW | A6 |
| 22 | Rule-Connect-File | `05-integration-connectors/rule-connect-file.feature` | 🔴 NEW | A6 |
| 23 | Rule-Connect-HTTP | `05-integration-connectors/rule-connect-http.feature` | 🔴 NEW | A6 |
| 24 | Rule-Connect-CMIS | `05-integration-connectors/rule-connect-cmis.feature` | 🔴 NEW | A6 |
| 25 | Rule-Connect-EJB | `05-integration-connectors/rule-connect-ejb.feature` | 🔴 NEW | A6 |
| 26 | Rule-Connect-Java | `05-integration-connectors/rule-connect-java.feature` | 🔴 NEW | A6 |
| 27 | Rule-Connect-HBase | `05-integration-connectors/rule-connect-hbase.feature` | 🔴 NEW | A6 |
| 28 | Rule-Connect-Cassandra | `05-integration-connectors/rule-connect-cassandra.feature` | 🔴 NEW | A6 |
| 29 | Rule-Connect-OData | `05-integration-connectors/rule-connect-odata.feature` | 🔴 NEW | A6 |
| 30 | Rule-Connect-JMS | `05-integration-connectors/rule-connect-jms.feature` | 🔴 NEW | A6 |
| 31 | Rule-Connect-MQ | `05-integration-connectors/rule-connect-mq.feature` | 🔴 NEW | A6 |
| 32 | Rule-Connect-dotNet | `05-integration-connectors/rule-connect-dotnet.feature` | 🔴 NEW | A6 |

### Nhóm 06: Integration Services (8 types)

| # | Rule Type | Feature File | Status | BRD Ref |
|---|-----------|-------------|--------|---------|
| 33 | Rule-Service-REST | `06-integration-services/rule-service-rest.feature` | 🔴 NEW | A25, O14 |
| 34 | Rule-Service-SOAP | `06-integration-services/rule-service-soap.feature` | 🔴 NEW | A25 |
| 35 | Rule-Service-File | `06-integration-services/rule-service-file.feature` | 🔴 NEW | A25 |
| 36 | Rule-Service-JMS | `06-integration-services/rule-service-jms.feature` | 🔴 NEW | A25 |
| 37 | Rule-Service-MQ | `06-integration-services/rule-service-mq.feature` | 🔴 NEW | A25 |
| 38 | Rule-Service-Email | `06-integration-services/rule-service-email.feature` | 🔴 NEW | A25 |
| 39 | Rule-Service-HTTP | `06-integration-services/rule-service-http.feature` | 🔴 NEW | A25 |
| 40 | Rule-Service-Java | `06-integration-services/rule-service-java.feature` | 🔴 NEW | A25 |

### Nhóm 07: Mapping & Parsing (9 types)

| # | Rule Type | Feature File | Status | BRD Ref |
|---|-----------|-------------|--------|---------|
| 41 | Rule-Map-JSON | `07-integration-mapping/rule-map-json.feature` | ⚠️ PARTIAL (mapping-parsing.feature) | A26 |
| 42 | Rule-Parse-JSON | `07-integration-mapping/rule-parse-json.feature` | ⚠️ PARTIAL | A26 |
| 43 | Rule-Map-XML | `07-integration-mapping/rule-map-xml.feature` | 🔴 NEW | A26 |
| 44 | Rule-Parse-XML | `07-integration-mapping/rule-parse-xml.feature` | 🔴 NEW | A15 |
| 45 | Rule-Parse-Delimited | `07-integration-mapping/rule-parse-delimited.feature` | 🔴 NEW | A19 |
| 46 | Rule-Parse-Structured | `07-integration-mapping/rule-parse-structured.feature` | 🔴 NEW | A26 |
| 47 | Rule-Parse-Excel | `07-integration-mapping/rule-parse-excel.feature` | 🔴 NEW | A26 |
| 48 | Rule-Map-Structured | `07-integration-mapping/rule-map-structured.feature` | 🔴 NEW | A26 |
| 49 | Rule-Service-EJB | `07-integration-mapping/rule-service-ejb.feature` | 🔴 NEW | A25 |

### Nhóm 08: Background Processing (2 types)

| # | Rule Type | Feature File | Status | BRD Ref |
|---|-----------|-------------|--------|---------|
| 50 | Rule-Async-JobScheduler | `08-background/rule-async-jobscheduler.feature` | ✅ EXISTS (job-queue-processing.feature) | A7 |
| 51 | Rule-Async-QueueProcessor | `08-background/rule-async-queueprocessor.feature` | ✅ EXISTS (job-queue-processing.feature) | A7 |

### Nhóm 09: Security RBAC (8 types)

| # | Rule Type | Feature File | Status | BRD Ref |
|---|-----------|-------------|--------|---------|
| 52 | Rule-Access-Role-Obj | `09-security-rbac/rule-access-role-obj.feature` | ✅ EXISTS (rbac.feature) | A8, A21 |
| 53 | Rule-Access-Deny-Obj | `09-security-rbac/rule-access-deny-obj.feature` | 🔴 NEW | A21 |
| 54 | Rule-Access-Policy | `09-security-rbac/rule-access-policy.feature` | ⚠️ PARTIAL (abac-accessgroup.feature) | A21 |
| 55 | Rule-Access-Privilege | `09-security-rbac/rule-access-privilege.feature` | 🔴 NEW | A27 |
| 56 | Rule-Access-When | `09-security-rbac/rule-access-when.feature` | 🔴 NEW | A27 |
| 57 | Rule-Access-Setting | `09-security-rbac/rule-access-setting.feature` | 🔴 NEW | A27 |
| 58 | Rule-Access-Attribute | `09-security-rbac/rule-access-attribute.feature` | 🔴 NEW | A27 |
| 59 | Rule-Access-Role-Name | `09-security-rbac/rule-access-role-name.feature` | 🔴 NEW | A27 |

### Nhóm 10: Security SSO (4 types)

| # | Rule Type | Feature File | Status | BRD Ref |
|---|-----------|-------------|--------|---------|
| 60 | Rule-Security-OIDCProfile | `10-security-sso/rule-security-oidcprofile.feature` | 🔴 NEW | A27 |
| 61 | Rule-Security-OAuthProvider | `10-security-sso/rule-security-oauthprovider.feature` | 🔴 NEW | A27 |
| 62 | Rule-Security-SAMLAuthProfile | `10-security-sso/rule-security-samlauthprofile.feature` | 🔴 NEW | A27 |
| 63 | Rule-Security-KEK | `10-security-sso/rule-security-kek.feature` | 🔴 NEW | A27 |

### Nhóm 11: Reporting (1 type)

| # | Rule Type | Feature File | Status | BRD Ref |
|---|-----------|-------------|--------|---------|
| 64 | Rule-Obj-Report-Definition | `11-reporting/rule-obj-report-definition.feature` | ✅ EXISTS (report-execution.feature) | A9 |

### Nhóm 12: AI & Agentic (3 types)

| # | Rule Type | Feature File | Status | BRD Ref |
|---|-----------|-------------|--------|---------|
| 65 | Rule-Agentic-Copilot | `12-ai-agentic/rule-agentic-copilot.feature` | ✅ EXISTS (blueprint-copilot.feature) | A10 |
| 66 | Rule-Decision-AdaptiveModel | `12-ai-agentic/rule-decision-adaptivemodel.feature` | 🔴 NEW | A10 |
| 67 | Rule-Decision-Strategy | `12-ai-agentic/rule-decision-strategy.feature` | ✅ EXISTS (decision-strategies.feature) | A20 |

### Nhóm 13: Case Management (7 types)

| # | Rule Type | Feature File | Status | BRD Ref |
|---|-----------|-------------|--------|---------|
| 68 | Rule-Obj-CaseType | `13-case-management/rule-obj-casetype.feature` | ✅ EXISTS (case-lifecycle.feature) | A14, O3 |
| 69 | Rule-Obj-SLADefinition | `13-case-management/rule-obj-sladefinition.feature` | ✅ EXISTS (sla-management.feature) | A14, O14 |
| 70 | Rule-Obj-Ticket | `13-case-management/rule-obj-ticket.feature` | 🔴 NEW | A28 |
| 71 | Rule-Obj-AttachResource | `13-case-management/rule-obj-attachresource.feature` | ⚠️ PARTIAL (pulse-attachments.feature) | A28 |
| 72 | Rule-Obj-Folder | `13-case-management/rule-obj-folder.feature` | 🔴 NEW | A28 |
| 73 | Rule-Obj-Cover | `13-case-management/rule-obj-cover.feature` | 🔴 NEW | A28 |
| 74 | Rule-Obj-WorkLink | `13-case-management/rule-obj-worklink.feature` | 🔴 NEW | A28 |

### Nhóm 14: Declarative Rules (5 types)

| # | Rule Type | Feature File | Status | BRD Ref |
|---|-----------|-------------|--------|---------|
| 75 | Rule-Declare-Trigger | `14-declarative/rule-declare-trigger.feature` | ✅ EXISTS (declare-rules.feature) | A13 |
| 76 | Rule-Declare-Onchange | `14-declarative/rule-declare-onchange.feature` | ✅ EXISTS (declare-rules.feature) | A13 |
| 77 | Rule-Declare-Index | `14-declarative/rule-declare-index.feature` | ✅ EXISTS (declare-rules.feature) | A13 |
| 78 | Rule-Declare-CaseMatch | `14-declarative/rule-declare-casematch.feature` | 🔴 NEW | A24 |
| 79 | Rule-Declare-Expressions (DataTransform) | `14-declarative/rule-declare-datatransform.feature` | ✅ EXISTS (data-page-transform.feature) | A5, O9 |

### Nhóm 15: Organization & ALM (5 types)

| # | Rule Type | Feature File | Status | BRD Ref |
|---|-----------|-------------|--------|---------|
| 80 | Rule-Application | `15-organization/rule-application.feature` | 🔴 NEW | A11 |
| 81 | Rule-Ruleset-Name | `15-organization/rule-ruleset-name.feature` | 🔴 NEW | A11 |
| 82 | Rule-Ruleset-Version | `15-organization/rule-ruleset-version.feature` | 🔴 NEW | A11 |
| 83 | Rule-Admin-Product | `15-organization/rule-admin-product.feature` | ⚠️ PARTIAL (rap-branch-guardrail.feature) | A11 |
| 84 | Rule-Admin-Patch | `15-organization/rule-admin-patch.feature` | 🔴 NEW | A23 |

### Nhóm 16: UX & Localization (3 types)

| # | Rule Type | Feature File | Status | BRD Ref |
|---|-----------|-------------|--------|---------|
| 85 | Rule-Obj-FieldValue | `16-ux-localization/rule-obj-fieldvalue.feature` | 🔴 NEW | A12 |
| 86 | Rule-HTML-Paragraph | `16-ux-localization/rule-html-paragraph.feature` | 🔴 NEW | A12 |
| 87 | Rule-Obj-ActivityType | `16-ux-localization/rule-obj-activitytype.feature` | 🔴 NEW | A28 |

### Nhóm 17: File Assets (2 types)

| # | Rule Type | Feature File | Status | BRD Ref |
|---|-----------|-------------|--------|---------|
| 88 | Rule-File-Binary | `17-file-assets/rule-file-binary.feature` | 🔴 NEW | A16 |
| 89 | Rule-File-Text | `17-file-assets/rule-file-text.feature` | 🔴 NEW | A16 |

### Nhóm 18: Routing & Work Organization (3 types)

| # | Rule Type | Feature File | Status | BRD Ref |
|---|-----------|-------------|--------|---------|
| 90 | Rule-Obj-Workbasket | `18-routing/rule-obj-workbasket.feature` | ⚠️ PARTIAL (assignment-routing.feature) | A17 |
| 91 | Rule-Obj-Skill | `18-routing/rule-obj-skill.feature` | 🔴 NEW | A17 |
| 92 | Rule-Router-ToSkilledGroup | `18-routing/rule-router-toskilledgroup.feature` | 🔴 NEW | A28 |

### Nhóm 19: Notification (1 type)

| # | Rule Type | Feature File | Status | BRD Ref |
|---|-----------|-------------|--------|---------|
| 93 | Rule-Obj-Corr | `19-notification/rule-obj-corr.feature` | ⚠️ PARTIAL (notification-channels.feature) | A19, O15 |

### Nhóm 20: Circumstance Rules (2 types)

| # | Rule Type | Feature File | Status | BRD Ref |
|---|-----------|-------------|--------|---------|
| 94 | Rule-Circumstance-Definition | `20-circumstance/rule-circumstance-definition.feature` | ✅ EXISTS (circumstance-rules.feature) | B7 |
| 95 | Rule-Circumstance-Template | `20-circumstance/rule-circumstance-template.feature` | ✅ EXISTS (circumstance-rules.feature) | B7 |

### Nhóm 21: Admin & System (5 types)

| # | Rule Type | Feature File | Status | BRD Ref |
|---|-----------|-------------|--------|---------|
| 96 | Rule-Admin-System-Settings | `21-admin/rule-admin-system-settings.feature` | ✅ EXISTS (feature-toggle-settings.feature) | A8 |
| 97 | Rule-Admin-DB-Table | `21-admin/rule-admin-db-table.feature` | 🔴 NEW | A21 |
| 98 | Rule-Admin-AuthProfile | `21-admin/rule-admin-authprofile.feature` | 🔴 NEW | A27 |
| 99 | Rule-Admin-Feature | `21-admin/rule-admin-feature.feature` | ✅ EXISTS (feature-toggle-settings.feature) | A21 |
| 100 | Rule-RuleTest-Case | `21-admin/rule-ruletest-case.feature` | 🔴 NEW | A23 |

## Tổng kết Status

| Status | Count | % |
|--------|-------|---|
| ✅ EXISTS (đã có E2E) | 25 | 25% |
| ⚠️ PARTIAL (có nhưng chưa đủ) | 10 | 10% |
| 🔴 NEW (cần tạo mới) | 65 | 65% |
| **Total (unique types listed)** | **100** | |

> Lưu ý: Danh sách trên là 100 rule types chính. 58 types còn lại là variants/subtypes
> (ví dụ: Rule-Connect-SOAP là variant của connector pattern, Rule-Service-* là variants
> của service pattern). Chúng follow cùng template với type chính trong nhóm.

## Implementation Priority

### Batch 1 — Production-Ready (O1-O16): 16 types
Ưu tiên cao nhất — đây là 16 rule types quan trọng nhất theo Section O.

### Batch 2 — Core Engine (B1-B7): 10 types
Class, Rule Resolution, Circumstance — foundation.

### Batch 3 — Case & Workflow (D1-D11): 12 types
CaseType, Flow, FlowAction, Activity, SLA, Assignment.

### Batch 4 — Decision & Data (A4-A5): 8 types
DecisionTable, DecisionTree, When, Expression, DataTransform, DataPage.

### Batch 5 — Integration (A6, A25): 24 types
Connectors + Services — largest group.

### Batch 6 — Security (A8, A21, A27): 12 types
RBAC, ABAC, SSO profiles.

### Batch 7 — Remaining (A7-A28): 76 types
Background, Reporting, AI, Organization, UX, Files, Routing, etc.

## Template cho mỗi Feature File

```gherkin
# language: vi
@api @rules @{group-tag}
Tính năng: {Rule-Type-Name} — CRUD & Evaluation
  Là một developer trên BPM Platform
  Tôi muốn quản lý {Rule-Type-Name} rules
  Để {business value}

  Bối cảnh:
    Cho hệ thống đã khởi tạo với test data

  # ── CRUD ──────────────────────────────────────────
  Tình huống: Tạo {Rule-Type} mới thành công
    Khi tôi gửi POST request tạo rule type "{Rule-Type}" với content hợp lệ
    Thì response status là 201
    Và response chứa field "id"

  Tình huống: Tạo {Rule-Type} với content không hợp lệ bị reject
    Khi tôi gửi POST request tạo rule type "{Rule-Type}" với content thiếu required fields
    Thì response status là 400

  Tình huống: Đọc {Rule-Type} theo ID
    Cho đã có rule type "{Rule-Type}" trong hệ thống
    Khi tôi gửi GET request lấy rule theo ID
    Thì response status là 200
    Và response chứa đúng rule type "{Rule-Type}"

  Tình huống: Cập nhật {Rule-Type} tạo version mới
    Cho đã có rule type "{Rule-Type}" version "01.01.01"
    Khi tôi gửi PUT request cập nhật rule
    Thì response status là 200
    Và version mới là "01.01.02"

  # ── Rule Resolution ──────────────────────────────
  Tình huống: Resolve {Rule-Type} theo className
    Cho đã có rule type "{Rule-Type}" applies to "Work-Loan"
    Khi tôi resolve rule với className "Work-Loan"
    Thì response trả về đúng rule

  # ── Business Logic (type-specific) ───────────────
  # Thêm scenarios đặc thù cho từng rule type
```

---

*Document generated: 2026-03-30*
*Next step: Implement Batch 1 (16 Production-Ready rule types)*
