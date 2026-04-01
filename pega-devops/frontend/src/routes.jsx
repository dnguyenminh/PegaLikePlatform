import React, { lazy } from 'react'

const RulesetListPage = lazy(() => import('./pages/RulesetListPage'))
const RAPExportPage = lazy(() => import('./pages/RAPExportPage'))
const GuardrailPage = lazy(() => import('./pages/GuardrailPage'))
const RulesetManagerPage = lazy(() => import('./pages/RulesetManagerPage'))
const ApplicationManagerPage = lazy(() => import('./pages/ApplicationManagerPage'))
const ProductPackagePage = lazy(() => import('./pages/ProductPackagePage'))
const PatchManagerPage = lazy(() => import('./pages/PatchManagerPage'))
const ValidationRuleDesigner = lazy(() => import('./pages/ValidationRuleDesigner'))

export const routes = [
  { path: '/', element: <RulesetListPage /> },
  { path: '/export', element: <RAPExportPage /> },
  { path: '/guardrails', element: <GuardrailPage /> },
  { path: '/rulesets', element: <RulesetManagerPage /> },
  { path: '/applications', element: <ApplicationManagerPage /> },
  { path: '/products', element: <ProductPackagePage /> },
  { path: '/patches', element: <PatchManagerPage /> },
  { path: '/validation/:className/:ruleName', element: <ValidationRuleDesigner /> },
]

export const navItems = [
  { label: 'DevOps', path: '/studio/devops', icon: '🚀' },
  { label: 'Ruleset Manager', path: '/studio/devops/rulesets', icon: '📦' },
  { label: 'Applications', path: '/studio/devops/applications', icon: '🏗️' },
  { label: 'Product Packages', path: '/studio/devops/products', icon: '📋' },
  { label: 'Patch Manager', path: '/studio/devops/patches', icon: '🩹' },
  { label: 'Validation Rules', path: '/studio/devops/validation', icon: '✅' },
]
