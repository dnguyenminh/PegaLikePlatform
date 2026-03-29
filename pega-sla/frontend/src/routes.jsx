import { lazy } from 'react'
import React from 'react'

const SLAListPage     = lazy(() => import('./pages/SLAListPage'))
const SLADesignerPage = lazy(() => import('./pages/SLADesignerPage'))

export const routes = [
  { path: '/studio/sla',     element: <SLAListPage /> },
  { path: '/studio/sla/:id', element: <SLADesignerPage /> },
]

export const navItems = [
  { label: 'SLA', path: '/studio/sla', icon: '⏱' },
]
