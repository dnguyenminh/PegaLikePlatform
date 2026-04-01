# E2E QA Execution Plan — Parallel 4-QA Strategy

**Total:** 898 scenarios, 85 batches
**Strategy:** 4 QA agents chạy song song, mỗi batch ~10 scenarios
**Workflow:** QA test → log bugs → DEV fix → QA re-test → loop until 0 bugs

## QA Assignments

| QA Agent | Scenarios | Batches | Batch IDs |
|----------|-----------|---------|-----------|
| QA-1 | 223 | 21 | 1, 7, 10, 17, 20, 22, 26, 30, 34, 38, 42, 46, 50, 54, 58, 62, 66, 69, 73, 79, 82 |
| QA-2 | 224 | 22 | 2, 6, 11, 13, 15, 18, 24, 28, 32, 36, 40, 44, 48, 52, 56, 60, 64, 68, 72, 77, 80, 83 |
| QA-3 | 222 | 21 | 3, 5, 12, 14, 19, 23, 27, 31, 35, 39, 43, 47, 51, 55, 59, 63, 67, 71, 74, 78, 84 |
| QA-4 | 229 | 21 | 4, 8, 9, 16, 21, 25, 29, 33, 37, 41, 45, 49, 53, 57, 61, 65, 70, 75, 76, 81, 85 |

## Execution Protocol

### Round N (QA Phase)
```
1. Mỗi QA agent nhận danh sách batch IDs của mình
2. Chạy từng batch: ./pega-e2e/run-batch.sh <batch_id> <QA-name>
3. Ghi nhận kết quả vào logs/round-YYYYMMDD/bugs-<batch>-<QA>.md
4. Format bug report:
   - Scenario name + feature file
   - Step bị fail (copy exact text)
   - Error message / stack trace snippet
   - Root cause analysis (STEP-MISS / BACKEND-BUG / UI-BUG / DATA-SETUP)
5. Tổng hợp tất cả bugs vào ROUND-N-BUGS.md
```

### Round N (DEV Phase)
```
1. 4 DEV agents nhận bugs từ QA, chia theo module:
   - DEV-1: pega-core, pega-case (backend)
   - DEV-2: pega-workflow, pega-decision, pega-data (backend)
   - DEV-3: pega-integration, pega-security, pega-sla (backend)
   - DEV-4: pega-e2e step defs, frontend, test data (test infra)
2. Fix bugs, commit
3. Chạy ./gradlew test để verify không regression
4. Ghi nhận fixes vào ROUND-N-FIXES.md
```

### Exit Criteria
```
- Round kết thúc khi ROUND-N-BUGS.md có 0 bugs
- Hoặc tất cả remaining bugs là KNOWN-ISSUE (deferred)
```

## Batch Details

### Batch 01 → QA-1 (11 scenarios)
- `features/agentic/blueprint-copilot.feature`
- `features/authentication/login.feature`
- `features/authentication/portal_redirect.feature`

### Batch 02 → QA-2 (10 scenarios)
- `features/background/job-queue-processing.feature`
- `features/case/alternate-stage-reopen.feature`

### Batch 03 → QA-3 (5 scenarios)
- `features/case/assignment-actions.feature`

### Batch 04 → QA-4 (11 scenarios)
- `features/case/assignment-routing.feature`
- `features/case/case-hierarchy.feature`

### Batch 05 → QA-3 (16 scenarios)
- `features/case/case-lifecycle.feature`

### Batch 06 → QA-2 (11 scenarios)
- `features/case/case-locking.feature`
- `features/case/case_management.feature`
- `features/case/pulse-attachments.feature`

### Batch 07 → QA-1 (10 scenarios)
- `features/core/circumstance-rules.feature`
- `features/core/class-hierarchy.feature`

### Batch 08 → QA-4 (8 scenarios)
- `features/core/event-bus.feature`
- `features/core/feature-toggle-settings.feature`

### Batch 09 → QA-4 (14 scenarios)
- `features/core/rule-crud.feature`

### Batch 10 → QA-1 (14 scenarios)
- `features/core/rule-resolution.feature`

### Batch 11 → QA-2 (6 scenarios)
- `features/data/clipboard-operations.feature`

### Batch 12 → QA-3 (10 scenarios)
- `features/data/data-page-transform.feature`

### Batch 13 → QA-2 (5 scenarios)
- `features/data/declare-rules.feature`
- `features/decision/business_rules.feature`

### Batch 14 → QA-3 (10 scenarios)
- `features/decision/decision-evaluation.feature`

### Batch 15 → QA-2 (7 scenarios)
- `features/decision/decision-strategies.feature`

### Batch 16 → QA-4 (12 scenarios)
- `features/devops/rap-branch-guardrail.feature`
- `features/dx/dx-api.feature`

### Batch 17 → QA-1 (9 scenarios)
- `features/integration/connector-execution.feature`
- `features/integration/mapping-parsing.feature`

### Batch 18 → QA-2 (14 scenarios)
- `features/journey/developer-creates-app.feature`

### Batch 19 → QA-3 (10 scenarios)
- `features/journey/developer-full-journey.feature`

### Batch 20 → QA-1 (5 scenarios)
- `features/journey/full-loan-journey.feature`

### Batch 21 → QA-4 (10 scenarios)
- `features/journey/loan-application-journey.feature`

### Batch 22 → QA-1 (11 scenarios)
- `features/journey/security-boundaries.feature`

### Batch 23 → QA-3 (10 scenarios)
- `features/monitoring/metrics-audit.feature`
- `features/notification/notification-channels.feature`

### Batch 24 → QA-2 (11 scenarios)
- `features/notification/notification.feature`
- `features/reporting/report-execution.feature`

### Batch 25 → QA-4 (12 scenarios)
- `features/rules/01-process-logic/rule-obj-activity.feature`
- `features/rules/01-process-logic/rule-obj-flow.feature`

### Batch 26 → QA-1 (10 scenarios)
- `features/rules/01-process-logic/rule-obj-flowaction.feature`
- `features/rules/02-ui-constellation/rule-html-harness.feature`

### Batch 27 → QA-3 (9 scenarios)
- `features/rules/02-ui-constellation/rule-html-property.feature`
- `features/rules/02-ui-constellation/rule-html-section.feature`

### Batch 28 → QA-2 (10 scenarios)
- `features/rules/02-ui-constellation/rule-navigation.feature`
- `features/rules/02-ui-constellation/rule-obj-harness.feature`
- `features/rules/02-ui-constellation/rule-obj-section.feature`

### Batch 29 → QA-4 (9 scenarios)
- `features/rules/02-ui-constellation/rule-ui-component.feature`
- `features/rules/02-ui-constellation/rule-ui-control.feature`
- `features/rules/02-ui-constellation/rule-ui-portal.feature`

### Batch 30 → QA-1 (7 scenarios)
- `features/rules/02-ui-constellation/rule-ui-theme.feature`
- `features/rules/02-ui-constellation/rule-uitemplate.feature`

### Batch 31 → QA-3 (10 scenarios)
- `features/rules/03-core-data-model/rule-declare-pages.feature`
- `features/rules/03-core-data-model/rule-obj-class.feature`

### Batch 32 → QA-2 (9 scenarios)
- `features/rules/03-core-data-model/rule-obj-property.feature`
- `features/rules/04-decision-logic/rule-decision-decisiontree.feature`

### Batch 33 → QA-4 (9 scenarios)
- `features/rules/04-decision-logic/rule-declare-decisiontable.feature`
- `features/rules/04-decision-logic/rule-declare-decisiontree.feature`

### Batch 34 → QA-1 (12 scenarios)
- `features/rules/04-decision-logic/rule-declare-expressions.feature`
- `features/rules/04-decision-logic/rule-declare-when.feature`
- `features/rules/04-decision-logic/rule-obj-mapvalue.feature`

### Batch 35 → QA-3 (10 scenarios)
- `features/rules/04-decision-logic/rule-obj-validate.feature`
- `features/rules/04-decision-logic/rule-obj-when.feature`

### Batch 36 → QA-2 (12 scenarios)
- `features/rules/05-integration-connectors/rule-connect-cassandra.feature`
- `features/rules/05-integration-connectors/rule-connect-cmis.feature`
- `features/rules/05-integration-connectors/rule-connect-dotnet.feature`

### Batch 37 → QA-4 (12 scenarios)
- `features/rules/05-integration-connectors/rule-connect-ejb.feature`
- `features/rules/05-integration-connectors/rule-connect-file.feature`
- `features/rules/05-integration-connectors/rule-connect-hbase.feature`

### Batch 38 → QA-1 (12 scenarios)
- `features/rules/05-integration-connectors/rule-connect-http.feature`
- `features/rules/05-integration-connectors/rule-connect-java.feature`
- `features/rules/05-integration-connectors/rule-connect-jms.feature`

### Batch 39 → QA-3 (12 scenarios)
- `features/rules/05-integration-connectors/rule-connect-kafka.feature`
- `features/rules/05-integration-connectors/rule-connect-mq.feature`
- `features/rules/05-integration-connectors/rule-connect-odata.feature`

### Batch 40 → QA-2 (9 scenarios)
- `features/rules/05-integration-connectors/rule-connect-rest.feature`
- `features/rules/05-integration-connectors/rule-connect-sap.feature`

### Batch 41 → QA-4 (12 scenarios)
- `features/rules/05-integration-connectors/rule-connect-soap.feature`
- `features/rules/05-integration-connectors/rule-connect-sql.feature`
- `features/rules/06-integration-services/rule-service-ejb.feature`

### Batch 42 → QA-1 (12 scenarios)
- `features/rules/06-integration-services/rule-service-email.feature`
- `features/rules/06-integration-services/rule-service-file.feature`
- `features/rules/06-integration-services/rule-service-http.feature`

### Batch 43 → QA-3 (12 scenarios)
- `features/rules/06-integration-services/rule-service-java.feature`
- `features/rules/06-integration-services/rule-service-jms.feature`
- `features/rules/06-integration-services/rule-service-mq.feature`

### Batch 44 → QA-2 (12 scenarios)
- `features/rules/06-integration-services/rule-service-rest.feature`
- `features/rules/06-integration-services/rule-service-soap.feature`
- `features/rules/07-integration-mapping/rule-map-json.feature`

### Batch 45 → QA-4 (12 scenarios)
- `features/rules/07-integration-mapping/rule-map-structured.feature`
- `features/rules/07-integration-mapping/rule-map-xml.feature`
- `features/rules/07-integration-mapping/rule-parse-delimited.feature`

### Batch 46 → QA-1 (12 scenarios)
- `features/rules/07-integration-mapping/rule-parse-excel.feature`
- `features/rules/07-integration-mapping/rule-parse-json.feature`
- `features/rules/07-integration-mapping/rule-parse-structured.feature`

### Batch 47 → QA-3 (12 scenarios)
- `features/rules/07-integration-mapping/rule-parse-xml.feature`
- `features/rules/08-background/rule-async-jobscheduler.feature`
- `features/rules/08-background/rule-async-queueprocessor.feature`

### Batch 48 → QA-2 (12 scenarios)
- `features/rules/09-security-rbac/rule-access-attribute.feature`
- `features/rules/09-security-rbac/rule-access-deny-obj.feature`
- `features/rules/09-security-rbac/rule-access-policy.feature`

### Batch 49 → QA-4 (12 scenarios)
- `features/rules/09-security-rbac/rule-access-privilege.feature`
- `features/rules/09-security-rbac/rule-access-role-name.feature`
- `features/rules/09-security-rbac/rule-access-role-obj.feature`

### Batch 50 → QA-1 (12 scenarios)
- `features/rules/09-security-rbac/rule-access-setting.feature`
- `features/rules/09-security-rbac/rule-access-when.feature`
- `features/rules/10-security-sso/rule-security-kek.feature`

### Batch 51 → QA-3 (12 scenarios)
- `features/rules/10-security-sso/rule-security-oauthprovider.feature`
- `features/rules/10-security-sso/rule-security-oidcprofile.feature`
- `features/rules/10-security-sso/rule-security-samlauthprofile.feature`

### Batch 52 → QA-2 (12 scenarios)
- `features/rules/11-reporting/rule-obj-report-definition.feature`
- `features/rules/12-ai-agentic/rule-agentic-copilot.feature`
- `features/rules/12-ai-agentic/rule-decision-adaptivemodel.feature`

### Batch 53 → QA-4 (12 scenarios)
- `features/rules/12-ai-agentic/rule-decision-contactpolicy.feature`
- `features/rules/12-ai-agentic/rule-decision-context.feature`
- `features/rules/12-ai-agentic/rule-decision-predictivemodel.feature`
- `features/rules/12-ai-agentic/rule-decision-scorecard.feature`

### Batch 54 → QA-1 (11 scenarios)
- `features/rules/12-ai-agentic/rule-decision-strategy.feature`
- `features/rules/12-ai-agentic/rule-decision-textanalyzer.feature`
- `features/rules/13-case-management/rule-obj-attachresource.feature`

### Batch 55 → QA-3 (11 scenarios)
- `features/rules/13-case-management/rule-obj-casetype.feature`
- `features/rules/13-case-management/rule-obj-cover.feature`

### Batch 56 → QA-2 (12 scenarios)
- `features/rules/13-case-management/rule-obj-folder.feature`
- `features/rules/13-case-management/rule-obj-servicelevelagreement.feature`
- `features/rules/13-case-management/rule-obj-sladefinition.feature`

### Batch 57 → QA-4 (12 scenarios)
- `features/rules/13-case-management/rule-obj-ticket.feature`
- `features/rules/13-case-management/rule-obj-worklink.feature`
- `features/rules/14-declarative/rule-declare-casematch.feature`

### Batch 58 → QA-1 (11 scenarios)
- `features/rules/14-declarative/rule-declare-collection.feature`
- `features/rules/14-declarative/rule-declare-index.feature`
- `features/rules/14-declarative/rule-declare-onchange.feature`

### Batch 59 → QA-3 (10 scenarios)
- `features/rules/14-declarative/rule-declare-trigger.feature`
- `features/rules/14-declarative/rule-obj-datatransform.feature`

### Batch 60 → QA-2 (12 scenarios)
- `features/rules/15-organization/rule-admin-patch.feature`
- `features/rules/15-organization/rule-admin-product.feature`
- `features/rules/15-organization/rule-application.feature`

### Batch 61 → QA-4 (12 scenarios)
- `features/rules/15-organization/rule-deployment-pipeline.feature`
- `features/rules/15-organization/rule-deployment-profile.feature`
- `features/rules/15-organization/rule-organization.feature`
- `features/rules/15-organization/rule-orgdivision.feature`

### Batch 62 → QA-1 (11 scenarios)
- `features/rules/15-organization/rule-orgunit.feature`
- `features/rules/15-organization/rule-ruleset-name.feature`
- `features/rules/15-organization/rule-ruleset-version.feature`

### Batch 63 → QA-3 (12 scenarios)
- `features/rules/15-organization/rule-ruleset.feature`
- `features/rules/16-ux-localization/rule-html-paragraph.feature`
- `features/rules/16-ux-localization/rule-message.feature`

### Batch 64 → QA-2 (11 scenarios)
- `features/rules/16-ux-localization/rule-obj-activitytype.feature`
- `features/rules/16-ux-localization/rule-obj-fieldvalue.feature`
- `features/rules/17-file-assets/rule-file-binary.feature`

### Batch 65 → QA-4 (11 scenarios)
- `features/rules/17-file-assets/rule-file-text.feature`
- `features/rules/18-routing/rule-obj-skill.feature`
- `features/rules/18-routing/rule-obj-workbasket.feature`

### Batch 66 → QA-1 (10 scenarios)
- `features/rules/18-routing/rule-router-tocaseworker.feature`
- `features/rules/18-routing/rule-router-toreportingmanager.feature`
- `features/rules/18-routing/rule-router-toskilledgroup.feature`

### Batch 67 → QA-3 (11 scenarios)
- `features/rules/18-routing/rule-router-toworkbasket.feature`
- `features/rules/18-routing/rule-router-toworklist.feature`
- `features/rules/19-notification/rule-obj-corr.feature`

### Batch 68 → QA-2 (12 scenarios)
- `features/rules/20-circumstance/rule-circumstance-definition.feature`
- `features/rules/20-circumstance/rule-circumstance-template.feature`
- `features/rules/20-circumstance/rule-circumstance.feature`

### Batch 69 → QA-1 (12 scenarios)
- `features/rules/21-admin/rule-admin-agent.feature`
- `features/rules/21-admin/rule-admin-agilestudio.feature`
- `features/rules/21-admin/rule-admin-authprofile.feature`
- `features/rules/21-admin/rule-admin-cert.feature`

### Batch 70 → QA-4 (12 scenarios)
- `features/rules/21-admin/rule-admin-db-name.feature`
- `features/rules/21-admin/rule-admin-db-table.feature`
- `features/rules/21-admin/rule-admin-dictionary.feature`
- `features/rules/21-admin/rule-admin-email-account.feature`

### Batch 71 → QA-3 (10 scenarios)
- `features/rules/21-admin/rule-admin-feature.feature`
- `features/rules/21-admin/rule-admin-jms-transport.feature`
- `features/rules/21-admin/rule-admin-jndi-server.feature`

### Batch 72 → QA-2 (12 scenarios)
- `features/rules/21-admin/rule-admin-mq-message.feature`
- `features/rules/21-admin/rule-admin-mq-server.feature`
- `features/rules/21-admin/rule-admin-purgearchive.feature`
- `features/rules/21-admin/rule-admin-release.feature`

### Batch 73 → QA-1 (12 scenarios)
- `features/rules/21-admin/rule-admin-requestorpool.feature`
- `features/rules/21-admin/rule-admin-requestortype.feature`
- `features/rules/21-admin/rule-admin-security-dictionary.feature`
- `features/rules/21-admin/rule-admin-service-package.feature`

### Batch 74 → QA-3 (10 scenarios)
- `features/rules/21-admin/rule-admin-system-node.feature`
- `features/rules/21-admin/rule-admin-system-settings.feature`
- `features/rules/21-admin/rule-admin-system.feature`

### Batch 75 → QA-4 (6 scenarios)
- `features/rules/21-admin/rule-ruletest-case.feature`
- `features/rules/21-admin/rule-ruletest-suite.feature`

### Batch 76 → QA-4 (8 scenarios)
- `features/security/abac-accessgroup.feature`

### Batch 77 → QA-2 (7 scenarios)
- `features/security/jwt-validation.feature`
- `features/security/portal-enforcement.feature`

### Batch 78 → QA-3 (10 scenarios)
- `features/security/rbac.feature`
- `features/security/tenant-isolation.feature`

### Batch 79 → QA-1 (7 scenarios)
- `features/shell/navigation.feature`

### Batch 80 → QA-2 (6 scenarios)
- `features/sla/sla-escalation.feature`

### Batch 81 → QA-4 (12 scenarios)
- `features/sla/sla-management.feature`
- `features/sla/sla_dashboard.feature`

### Batch 82 → QA-1 (12 scenarios)
- `features/ui/case-type-designer-interactions.feature`
- `features/ui/case-type-designer.feature`
- `features/ui/flow-designer-interactions.feature`

### Batch 83 → QA-2 (12 scenarios)
- `features/ui/flow-designer.feature`
- `features/ui/operator-full-journey.feature`
- `features/ui/operator-portal.feature`
- `features/ui/operator-worklist-caseworker.feature`

### Batch 84 → QA-3 (10 scenarios)
- `features/workflow/flow-advanced.feature`

### Batch 85 → QA-4 (11 scenarios)
- `features/workflow/flow-execution.feature`
- `features/workflow/workflow_management.feature`
