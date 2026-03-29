import { lazy } from 'react'

const RulesHomePage          = lazy(() => import('./pages/RulesHomePage'))
const DecisionTableListPage  = lazy(() => import('./pages/DecisionTableListPage'))
const DecisionTablePage      = lazy(() => import('./pages/DecisionTablePage'))
const DecisionTreeListPage   = lazy(() => import('./pages/DecisionTreeListPage'))
const DecisionTreePage       = lazy(() => import('./pages/DecisionTreePage'))
const WhenRuleListPage       = lazy(() => import('./pages/WhenRuleListPage'))
const WhenRulePage           = lazy(() => import('./pages/WhenRulePage'))

export const routes = [
  { path: '/studio/decisions',              element: <RulesHomePage /> },
  { path: '/studio/decisions/tables',       element: <DecisionTableListPage /> },
  { path: '/studio/decisions/tables/:id',   element: <DecisionTablePage /> },
  { path: '/studio/decisions/trees',        element: <DecisionTreeListPage /> },
  { path: '/studio/decisions/trees/:id',    element: <DecisionTreePage /> },
  { path: '/studio/decisions/when',         element: <WhenRuleListPage /> },
  { path: '/studio/decisions/when/:id',     element: <WhenRulePage /> },
]

export const navItems = [
  { label: 'Decision Tables', path: '/studio/decisions/tables', icon: '📊' },
  { label: 'Decision Trees',  path: '/studio/decisions/trees',  icon: '🌳' },
  { label: 'When Rules',      path: '/studio/decisions/when',   icon: '❓' },
]
