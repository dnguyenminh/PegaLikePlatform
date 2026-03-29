import React, { lazy } from 'react'

const CaseTypeListPage    = lazy(() => import('./pages/CaseTypeListPage'))
const CaseTypeDesignerPage = lazy(() => import('./pages/CaseTypeDesignerPage'))

export const routes = [
  { path: '/',           element: <CaseTypeListPage /> },
  { path: '/:id',        element: <CaseTypeDesignerPage /> },
]

export const navItems = [
  { label: 'Case Types', path: '/studio/cases', icon: '💼' },
]
