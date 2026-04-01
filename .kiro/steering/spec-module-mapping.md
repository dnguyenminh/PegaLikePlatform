# Spec → Module Mapping (AI Cost Optimization)

> This file maps each rule type to its spec file and Gradle module, enabling agents to load only the relevant context for any given task.

## How to Use

When implementing or modifying a rule type:
1. Find the rule type in the table below
2. Load ONLY the corresponding spec file (`.kiro/specs/rules/<file>`)
3. Work within the specified Gradle module and Java packages
4. Reference the steering convention file for module-wide patterns

**Do NOT load design.md (4440 lines) — use the targeted spec file instead.**

## Sub-Module Architecture

5 large modules have been split into Gradle sub-projects for smaller review scope and reduced context window:

```
pega-workflow/          → aggregator (frontend stays here)
  ├── flow/             → FlowDefinition, FlowInstance, FlowShape, WorkflowEngine, controllers, UI
  └── activity/         → ActivityDefinition, ActivityExecutionService

pega-decision/          → aggregator (frontend stays here)
  ├── table/            → DecisionTable, BusinessRulesEngine, DecisionService, controllers, UI
  ├── tree/             → DecisionTreeDefinition
  ├── when/             → WhenRuleContent, ChainingStrategy, WhenRuleDefinition
  └── expression/       → ExpressionContent, MapValueContent (depends on when/)

pega-data/              → aggregator (frontend stays here)
  ├── model/            → PropertyRule, ClassDefinitionEntity, PropertyDefinitionEntity, DataModelService, UI
  ├── transform/        → DataTransformAction, DataTransformService, SourceType
  ├── page/             → DataPageDefinition, DataPageService, DataEngine (depends on model/)
  └── trigger/          → DeclarativeRuleService, CaseMatchService

pega-integration/       → aggregator (frontend stays here)
  ├── connector/        → ConnectorDefinition, all connectors, IntegrationEngine, UI (depends on mapping/)
  ├── service/          → ServiceRestDefinition, ServiceRestService
  └── mapping/          → DataMapper, MappingParsingService, parse definitions

pega-security/          → aggregator (frontend stays here)
  ├── access/           → RBAC/ABAC domain, SecurityEngine, SecurityPipelineFilter, controllers, UI
  └── auth/             → JWT, OAuth, OIDC, SAML, AuthController, filters (depends on access/)
```

Modules kept as-is: `pega-core`, `pega-case`, `pega-sla`, `pega-ui`, `pega-reporting`, `pega-notification`, `pega-agentic`, `pega-devops`, `pega-app`, `pega-e2e`

## Rule Type → Spec File → Module Mapping

| Rule Type | Spec File | Gradle Module | Java Package | Steering Convention |
|-----------|-----------|---------------|--------------|---------------------|
| `Rule-Obj-Class` | `rule-obj-class.md` | `pega-core` | `vn.com.fecredit.bpm.core.domain`, `.service`, `.circumstance` | `project-conventions.md` |
| `Rule-Obj-CaseType` | `rule-obj-casetype.md` | `pega-case` | `vn.com.fecredit.bpm.case_.domain`, `.service` | `case-type-conventions.md` |
| `Rule-Obj-Flow` | `rule-obj-flow.md` | `pega-workflow:flow` | `vn.com.fecredit.bpm.workflow.domain`, `.engine`, `.service` | `workflow-conventions.md` |
| `Rule-Obj-FlowAction` | `rule-obj-flowaction.md` | `pega-workflow:flow` | `vn.com.fecredit.bpm.workflow.domain` | `workflow-conventions.md` |
| `Rule-Obj-Activity` | `rule-obj-activity.md` | `pega-workflow:activity` | `vn.com.fecredit.bpm.workflow.domain`, `.service` | `workflow-conventions.md` |
| `Rule-Declare-DecisionTable` | `rule-declare-decisiontable.md` | `pega-decision:table` | `vn.com.fecredit.bpm.decision.domain`, `.engine`, `.service` | `decision-conventions.md` |
| `Rule-Declare-DecisionTree` | `rule-declare-decisiontree.md` | `pega-decision:tree` | `vn.com.fecredit.bpm.decision.domain.rules` | `decision-conventions.md` |
| `Rule-Obj-When` | `rule-obj-when.md` | `pega-decision:when` | `vn.com.fecredit.bpm.decision.domain`, `.domain.rules` | `decision-conventions.md` |
| `Rule-Declare-Expression` | `rule-declare-expression.md` | `pega-decision:expression` | `vn.com.fecredit.bpm.decision.domain` | `decision-conventions.md` |
| `Rule-Declare-MapValue` | `rule-declare-mapvalue.md` | `pega-decision:expression` | `vn.com.fecredit.bpm.decision.domain` | `decision-conventions.md` |
| `Rule-Declare-Constraint` | `rule-declare-constraint.md` | `pega-decision:table` | `vn.com.fecredit.bpm.decision.domain`, `.engine` | `decision-conventions.md` |
| `Rule-Declare-Strategy` | `rule-declare-strategy.md` | `pega-decision:table` | `vn.com.fecredit.bpm.decision.domain`, `.engine` | `decision-conventions.md` |
| `Rule-Obj-Property` | `rule-obj-property.md` | `pega-data:model` | `vn.com.fecredit.bpm.data.domain`, `.service` | `data-model-conventions.md` |
| `Rule-Declare-Pages` | `rule-declare-pages.md` | `pega-data:page` | `vn.com.fecredit.bpm.data.domain.data`, `.engine`, `.service` | `data-model-conventions.md` |
| `Rule-Obj-DataTransform` | `rule-declare-datatransform.md` | `pega-data:transform` | `vn.com.fecredit.bpm.data.service` | `data-model-conventions.md` |
| `Rule-Declare-Trigger` | `rule-declare-triggers.md` | `pega-data:trigger` | `vn.com.fecredit.bpm.data.service` | `data-model-conventions.md` |
| `Rule-Declare-OnChange` | `rule-declare-triggers.md` | `pega-data:trigger` | `vn.com.fecredit.bpm.data.service` | `data-model-conventions.md` |
| `Rule-Declare-Index` | `rule-declare-triggers.md` | `pega-data:trigger` | `vn.com.fecredit.bpm.data.service` | `data-model-conventions.md` |
| `Rule-Obj-CaseMatch` | `rule-declare-triggers.md` | `pega-data:trigger` | `vn.com.fecredit.bpm.data.service` | `data-model-conventions.md` |
| `Rule-Connect-REST` | `rule-connect-rest.md` | `pega-integration:connector` | `vn.com.fecredit.bpm.integration.engine.connector`, `.service` | `integration-conventions.md` |
| `Rule-Connect-SQL` | `rule-connect-sql.md` | `pega-integration:connector` | `vn.com.fecredit.bpm.integration.engine.connector` | `integration-conventions.md` |
| `Rule-Connect-Kafka` | `rule-connect-kafka.md` | `pega-integration:connector` | `vn.com.fecredit.bpm.integration.engine.connector` | `integration-conventions.md` |
| `Rule-Service-REST` | `rule-connect-service.md` | `pega-integration:service` | `vn.com.fecredit.bpm.integration.domain.integration`, `.service` | `integration-conventions.md` |
| `Rule-Map-*` / `Rule-Parse-*` | `rule-obj-mapping.md` | `pega-integration:mapping` | `vn.com.fecredit.bpm.integration.domain.mapping` | `integration-conventions.md` |
| `Rule-Access-Role` | `rule-access-role.md` | `pega-security:access` | `vn.com.fecredit.bpm.security.domain`, `.service` | `security-conventions.md` |
| `Rule-Access-Policy` | `rule-access-policy.md` | `pega-security:access` | `vn.com.fecredit.bpm.security.domain`, `.engine` | `security-conventions.md` |
| `Rule-Obj-SLA` | `rule-obj-sla.md` | `pega-sla` | `vn.com.fecredit.bpm.sla` | `sla-conventions.md` |
| `Rule-HTML-Section` | `rule-html-section.md` | `pega-ui` | `vn.com.fecredit.bpm.ui` | `ui-view-conventions.md` |
| `Rule-HTML-Harness` | `rule-html-harness.md` | `pega-ui` | `vn.com.fecredit.bpm.ui` | `ui-view-conventions.md` |
| `Rule-UI-Theme` / `Control` / `Nav` | `rule-ui-theme-control-nav.md` | `pega-ui` | `vn.com.fecredit.bpm.ui` | `ui-view-conventions.md` |
| `Rule-Obj-Correspondence` | `rule-obj-correspondence.md` | `pega-notification` | `vn.com.fecredit.bpm.notification` | `notification-conventions.md` |
| `Rule-Obj-Report` | `rule-obj-report.md` | `pega-reporting` | `vn.com.fecredit.bpm.reporting` | `reporting-conventions.md` |
| `Rule-Agentic-*` | `rule-agentic.md` | `pega-agentic` | `vn.com.fecredit.bpm.agentic` | `agentic-conventions.md` |
| `Rule-Obj-Assignment` | `rule-obj-assignment.md` | `pega-case` | `vn.com.fecredit.bpm.case_.domain` | `case-type-conventions.md` |
| `Rule-Obj-Organization` | `rule-obj-organization.md` | `pega-security:access` | `vn.com.fecredit.bpm.security` | `security-conventions.md` |
| `Rule-Obj-Ruleset` / `Product` / `Patch` | `rule-obj-devops.md` | `pega-devops` | `vn.com.fecredit.bpm.devops` | `project-conventions.md` |
| Multi-Tenancy / Clipboard / Events | `cross-cutting-platform.md` | `pega-core` | `vn.com.fecredit.bpm.core.tenant`, `.core.clipboard`, `.event` | `project-conventions.md` |

## Sub-Module Dependency Graph

```
pega-workflow:flow       → pega-core
pega-workflow:activity   → pega-core

pega-decision:table      → pega-core, :tree, :when, :expression
pega-decision:tree       → pega-core
pega-decision:when       → pega-core
pega-decision:expression → pega-core, :when

pega-data:model          → pega-core
pega-data:transform      → pega-core
pega-data:page           → pega-core, :model
pega-data:trigger        → pega-core

pega-integration:connector → pega-core, :mapping
pega-integration:service   → pega-core
pega-integration:mapping   → pega-core

pega-security:access     → pega-core
pega-security:auth       → pega-core, :access
```

## Agent → Module Responsibility

| Agent | Primary Modules | Spec Files |
|-------|----------------|------------|
| `pega-lsa` | All (architecture) | All spec files (read-only for review) |
| `fullstack-dev` | All (implementation) | Load per-task spec file only |
| `qa-expert` | `pega-e2e` | Load spec file for feature under test |
| `frontend-designer` | `pega-*/frontend/` | `rule-html-section.md`, `rule-html-harness.md`, `rule-ui-theme-control-nav.md` |

## Sub-Module File Counts

| Sub-Module | Main Files | Test Files | Total |
|------------|-----------|------------|-------|
| `pega-workflow:flow` | 25 | 12 | 37 |
| `pega-workflow:activity` | 3 | 2 | 5 |
| `pega-decision:table` | 15 | 6 | 21 |
| `pega-decision:tree` | 2 | 0 | 2 |
| `pega-decision:when` | 4 | 1 | 5 |
| `pega-decision:expression` | 2 | 0 | 2 |
| `pega-data:model` | 11 | 8 | 19 |
| `pega-data:transform` | 5 | 2 | 7 |
| `pega-data:page` | 12 | 6 | 18 |
| `pega-data:trigger` | 10 | 3 | 13 |
| `pega-integration:connector` | 16 | 8 | 24 |
| `pega-integration:service` | 5 | 2 | 7 |
| `pega-integration:mapping` | 7 | 4 | 11 |
| `pega-security:access` | 22 | 12 | 34 |
| `pega-security:auth` | 18 | 9 | 27 |

## Token Cost Comparison

| Approach | Tokens per task |
|----------|----------------|
| Load full design.md | ~35,000 tokens |
| Load targeted spec file | ~1,500-3,000 tokens |
| **Savings** | **~90%** |


## Command Pattern & Tracer Mapping

| Component | Spec File | Module | Package |
|-----------|-----------|--------|---------|
| `RuleCommand` (13 records) | `command-pattern-design.md` | `pega-core` | `vn.com.fecredit.bpm.core.command` |
| `RuleCommandExecutorImpl` | `command-pattern-design.md` | `pega-app` | `vn.com.fecredit.bpm.app.command` |
| `RuleTracer` | `cross-cutting-platform.md` | `pega-core` | `vn.com.fecredit.bpm.core.tracer` |
| `RuleTracerController` | `cross-cutting-platform.md` | `pega-core` | `vn.com.fecredit.bpm.core.tracer` |
