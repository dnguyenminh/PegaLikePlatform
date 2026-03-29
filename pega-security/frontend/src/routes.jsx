import { lazy } from 'react'
import React from 'react'

const SecurityHomePage    = lazy(() => import('./pages/SecurityHomePage'))
const AccessRoleEditorPage = lazy(() => import('./pages/AccessRoleEditorPage'))
const PrivilegeEditorPage = lazy(() => import('./pages/PrivilegeEditorPage'))

export const routes = [
  { path: '/studio/security',            element: <SecurityHomePage /> },
  { path: '/studio/security/roles/:id',  element: <AccessRoleEditorPage /> },
  { path: '/studio/security/privileges', element: <PrivilegeEditorPage /> },
]

export const navItems = [
  { label: 'Security', path: '/studio/security', icon: '🔒' },
]
