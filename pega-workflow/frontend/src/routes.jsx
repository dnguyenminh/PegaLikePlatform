import { lazy } from 'react'
import React from 'react'

const FlowListPage     = lazy(() => import('./pages/FlowListPage'))
const FlowDesignerPage = lazy(() => import('./pages/FlowDesignerPage'))
const FlowInstancePage = lazy(() => import('./pages/FlowInstancePage'))

export const routes = [
  { path: '/studio/flows',           element: <FlowListPage /> },
  { path: '/studio/flows/instances', element: <FlowInstancePage /> },
  { path: '/studio/flows/:id',       element: <FlowDesignerPage /> },
]

export const navItems = [
  { label: 'Flows', path: '/studio/flows', icon: '🔀' },
]
