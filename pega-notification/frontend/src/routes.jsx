import React, { lazy } from 'react'

const TemplateListPage = lazy(() => import('./pages/TemplateListPage'))
const TemplateEditorPage = lazy(() => import('./pages/TemplateEditorPage'))
const DeliveryLogPage = lazy(() => import('./pages/DeliveryLogPage'))

export const routes = [
  { path: '/', element: <TemplateListPage /> },
  { path: '/new', element: <TemplateEditorPage /> },
  { path: '/:id', element: <TemplateEditorPage /> },
  { path: '/logs', element: <DeliveryLogPage /> },
]

export const navItems = [
  { label: 'Notifications', path: '/studio/notifications', icon: '🔔' },
]
