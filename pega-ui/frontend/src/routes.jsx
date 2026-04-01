import { lazy } from 'react'

const FlowDesigner          = lazy(() => import('./studio/FlowDesigner.jsx'))
const DecisionTableDesigner = lazy(() => import('./studio/DecisionTableDesigner.jsx'))
const ActivityDesigner      = lazy(() => import('./studio/ActivityDesigner.jsx'))
const DataTransformDesigner = lazy(() => import('./studio/DataTransformDesigner.jsx'))
const UISectionDesigner     = lazy(() => import('./studio/UISectionDesigner.jsx'))
const DecisionTreeDesigner  = lazy(() => import('./studio/DecisionTreeDesigner.jsx'))
const SLADesigner           = lazy(() => import('./studio/SLADesigner.jsx'))
const ReportDesigner        = lazy(() => import('./studio/ReportDesigner.jsx'))
const ClassInventory        = lazy(() => import('./studio/ClassInventory.jsx'))
const IntegrationHub        = lazy(() => import('./studio/IntegrationHub.jsx'))
const SecurityDesigner      = lazy(() => import('./studio/SecurityDesigner.jsx'))
const AdminConsole          = lazy(() => import('./studio/AdminConsole.jsx'))
const GenAIBlueprint        = lazy(() => import('./studio/GenAIBlueprint.jsx'))
const PredictiveAnalyticsOps = lazy(() => import('./studio/PredictiveAnalyticsOps.jsx'))
const ExpressionDesigner    = lazy(() => import('./studio/ExpressionDesigner.jsx'))
const WhenRuleDesigner      = lazy(() => import('./studio/WhenRuleDesigner.jsx'))
const HarnessDesigner       = lazy(() => import('./studio/HarnessDesigner.jsx'))
const FlowActionDesigner   = lazy(() => import('./studio/FlowActionDesigner.jsx'))
const CorrespondenceDesigner = lazy(() => import('./studio/CorrespondenceDesigner.jsx'))
const RESTConnectorDesigner = lazy(() => import('./studio/RESTConnectorDesigner.jsx'))
const GenericRuleDesigner   = lazy(() => import('./studio/GenericRuleDesigner.jsx'))

export const routes = [
  { path: '/flow-designer/:className/:ruleName',        element: <FlowDesigner /> },
  { path: '/decision-table/:className/:ruleName',       element: <DecisionTableDesigner /> },
  { path: '/activity-designer/:className/:ruleName',    element: <ActivityDesigner /> },
  { path: '/data-transform/:className/:ruleName',       element: <DataTransformDesigner /> },
  { path: '/ui-section-designer/:className/:ruleName',  element: <UISectionDesigner /> },
  { path: '/decision-tree/:className/:ruleName',        element: <DecisionTreeDesigner /> },
  { path: '/sla-designer/:className/:ruleName',         element: <SLADesigner /> },
  { path: '/report-designer/:className/:ruleName',      element: <ReportDesigner /> },
  { path: '/class-inventory/:className/:ruleName',      element: <ClassInventory /> },
  { path: '/integration-hub/:className/:ruleName',      element: <IntegrationHub /> },
  { path: '/security-designer/:className/:ruleName',    element: <SecurityDesigner /> },
  { path: '/admin-console/:className/:ruleName',        element: <AdminConsole /> },
  { path: '/gen-ai-blueprint/:className/:ruleName',     element: <GenAIBlueprint /> },
  { path: '/predictive-analytics/:className/:ruleName', element: <PredictiveAnalyticsOps /> },
  { path: '/expression-designer/:className/:ruleName',   element: <ExpressionDesigner /> },
  { path: '/when-rule-designer/:className/:ruleName',    element: <WhenRuleDesigner /> },
  { path: '/harness-designer/:className/:ruleName',            element: <HarnessDesigner /> },
  { path: '/flow-action-designer/:className/:ruleName',       element: <FlowActionDesigner /> },
  { path: '/correspondence-designer/:className/:ruleName',    element: <CorrespondenceDesigner /> },
  { path: '/rest-connector-designer/:className/:ruleName',    element: <RESTConnectorDesigner /> },
  { path: '/generic/:ruleType/:className/:ruleName',     element: <GenericRuleDesigner /> },
]

export const navItems = [
  { label: 'Flow Designer',        path: '/studio/flow-designer',        icon: '🔀' },
  { label: 'Decision Table',       path: '/studio/decision-table',       icon: '📊' },
  { label: 'Activity Designer',    path: '/studio/activity-designer',    icon: '⚙️' },
  { label: 'Data Transform',       path: '/studio/data-transform',       icon: '🔄' },
  { label: 'UI Section Designer',  path: '/studio/ui-section-designer',  icon: '🎨' },
  { label: 'Decision Tree',        path: '/studio/decision-tree',        icon: '🌳' },
  { label: 'SLA Designer',         path: '/studio/sla-designer',         icon: '⏱️' },
  { label: 'Report Designer',      path: '/studio/report-designer',      icon: '📈' },
  { label: 'Class Inventory',      path: '/studio/class-inventory',      icon: '🗂️' },
  { label: 'Integration Hub',      path: '/studio/integration-hub',      icon: '🔌' },
  { label: 'Security Designer',    path: '/studio/security-designer',    icon: '🔐' },
  { label: 'Admin Console',        path: '/studio/admin-console',        icon: '🛠️' },
  { label: 'GenAI Blueprint',      path: '/studio/gen-ai-blueprint',     icon: '🤖' },
  { label: 'Predictive Analytics', path: '/studio/predictive-analytics', icon: '🔮' },
  { label: 'Expression Designer', path: '/studio/expression-designer', icon: '📐' },
  { label: 'When Rule Designer', path: '/studio/when-rule-designer', icon: '❓' },
  { label: 'Harness Designer',   path: '/studio/harness-designer',         icon: '🖼️' },
  { label: 'Flow Action Designer', path: '/studio/flow-action-designer',  icon: '▶️' },
  { label: 'Correspondence',      path: '/studio/correspondence-designer', icon: '✉️' },
  { label: 'REST Connector',      path: '/studio/rest-connector-designer', icon: '🌐' },
  { label: 'All Rules (Generic)',  path: '/studio/generic/Rule-Obj-Class/Default/ExampleClass', icon: '🔍' },
]
