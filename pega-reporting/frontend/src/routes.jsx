import { lazy } from 'react'
import React from 'react'

const ReportListPage     = lazy(() => import('./pages/ReportListPage'))
const ReportDesignerPage = lazy(() => import('./pages/ReportDesignerPage'))

export const routes = [
  { path: '/studio/reports',     element: <ReportListPage /> },
  { path: '/studio/reports/:id', element: <ReportDesignerPage /> },
]

export const navItems = [
  { label: 'Reports', path: '/studio/reports', icon: '📊' },
]
