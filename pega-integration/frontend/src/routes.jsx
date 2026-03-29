import { lazy } from 'react'
import React from 'react'

const ConnectorListPage   = lazy(() => import('./pages/ConnectorListPage'))
const ConnectorWizardPage = lazy(() => import('./pages/ConnectorWizardPage'))
const ConnectorDetailPage = lazy(() => import('./pages/ConnectorDetailPage'))
const ConnectorTestPage   = lazy(() => import('./pages/ConnectorTestPage'))
const ExecutionLogPage    = lazy(() => import('./pages/ExecutionLogPage'))

export const routes = [
  { path: '/studio/integration',              element: <ConnectorListPage /> },
  { path: '/studio/integration/new',          element: <ConnectorWizardPage /> },
  { path: '/studio/integration/executions',   element: <ExecutionLogPage /> },
  { path: '/studio/integration/:id',          element: <ConnectorDetailPage /> },
  { path: '/studio/integration/:id/test',     element: <ConnectorTestPage /> },
]

export const navItems = [
  { label: 'Integration', path: '/studio/integration', icon: '🔗' },
  { label: 'Execution Log', path: '/studio/integration/executions', icon: '📋' },
]
