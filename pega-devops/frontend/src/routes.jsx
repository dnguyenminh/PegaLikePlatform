import React, { lazy } from 'react'

const RulesetListPage = lazy(() => import('./pages/RulesetListPage'))
const RAPExportPage = lazy(() => import('./pages/RAPExportPage'))
const GuardrailPage = lazy(() => import('./pages/GuardrailPage'))

export const routes = [
  { path: '/', element: <RulesetListPage /> },
  { path: '/export', element: <RAPExportPage /> },
  { path: '/guardrails', element: <GuardrailPage /> },
]

export const navItems = [
  { label: 'DevOps', path: '/studio/devops', icon: '🚀' },
]
