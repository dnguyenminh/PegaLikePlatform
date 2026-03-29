import { lazy } from 'react'
import React from 'react'

const DataHomePage              = lazy(() => import('./pages/DataHomePage'))
const DataTransformDesignerPage = lazy(() => import('./pages/DataTransformDesignerPage'))
const DataPageDesignerPage      = lazy(() => import('./pages/DataPageDesignerPage'))
const ClassInventoryPage        = lazy(() => import('./pages/ClassInventoryPage'))

export const routes = [
  { path: '/',            element: <DataHomePage /> },
  { path: '/transforms',  element: <DataTransformDesignerPage /> },
  { path: '/pages',       element: <DataPageDesignerPage /> },
  { path: '/classes',     element: <ClassInventoryPage /> },
]

export const navItems = [
  { label: 'Data', path: '/studio/data', icon: '📦' },
]
