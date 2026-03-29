import React, { lazy } from 'react'

const BlueprintPage = lazy(() => import('./pages/BlueprintPage'))
const AgentListPage = lazy(() => import('./pages/AgentListPage'))
const ExecutionMonitorPage = lazy(() => import('./pages/ExecutionMonitorPage'))

export const routes = [
  { path: '/', element: <AgentListPage /> },
  { path: '/blueprint', element: <BlueprintPage /> },
  { path: '/executions', element: <ExecutionMonitorPage /> },
]

export const navItems = [
  { label: 'Agentic AI', path: '/studio/agentic', icon: '🤖' },
]
