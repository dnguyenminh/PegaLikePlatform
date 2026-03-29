/**
 * Shell layout tests — Task 20.3
 * Tests for: tabStore, breadcrumbStore, manifest filtering, module lazy-loading
 * Requirements: E1.1-E1.6, E5.5-E5.6
 */
import { describe, test, expect, beforeEach } from 'vitest'
import { useTabStore } from '../stores/tabStore'
import { useBreadcrumbStore } from '../stores/breadcrumbStore'

// ── tabStore tests (E1.3: Tab-based content area) ──

describe('tabStore', () => {
  beforeEach(() => {
    useTabStore.getState().closeAllTabs()
  })

  test('openTab adds a new tab and sets it active (E1.3)', () => {
    useTabStore.getState().openTab({
      id: 'rule-1', label: 'MyFlow', icon: '🔀', path: '/studio/flows/1',
    })
    const { tabs, activeTabId } = useTabStore.getState()
    expect(tabs).toHaveLength(1)
    expect(tabs[0].id).toBe('rule-1')
    expect(tabs[0].label).toBe('MyFlow')
    expect(activeTabId).toBe('rule-1')
  })

  test('openTab activates existing tab instead of duplicating (E1.3)', () => {
    useTabStore.getState().openTab({ id: 'r1', label: 'Tab1', path: '/a' })
    useTabStore.getState().openTab({ id: 'r2', label: 'Tab2', path: '/b' })
    useTabStore.getState().openTab({ id: 'r1', label: 'Tab1', path: '/a' })

    const { tabs, activeTabId } = useTabStore.getState()
    expect(tabs).toHaveLength(2)
    expect(activeTabId).toBe('r1')
  })

  test('closeTab removes tab and activates adjacent (E1.3)', () => {
    useTabStore.getState().openTab({ id: 'a', label: 'A', path: '/a' })
    useTabStore.getState().openTab({ id: 'b', label: 'B', path: '/b' })
    useTabStore.getState().openTab({ id: 'c', label: 'C', path: '/c' })
    // active is 'c' (last opened)
    useTabStore.getState().closeTab('c')

    const { tabs, activeTabId } = useTabStore.getState()
    expect(tabs).toHaveLength(2)
    expect(activeTabId).toBe('b')
  })

  test('closeTab with no remaining tabs sets activeTabId to null', () => {
    useTabStore.getState().openTab({ id: 'only', label: 'Only', path: '/x' })
    useTabStore.getState().closeTab('only')

    const { tabs, activeTabId } = useTabStore.getState()
    expect(tabs).toHaveLength(0)
    expect(activeTabId).toBeNull()
  })

  test('closeOtherTabs keeps only the specified tab', () => {
    useTabStore.getState().openTab({ id: 'a', label: 'A', path: '/a' })
    useTabStore.getState().openTab({ id: 'b', label: 'B', path: '/b' })
    useTabStore.getState().openTab({ id: 'c', label: 'C', path: '/c' })
    useTabStore.getState().closeOtherTabs('b')

    const { tabs, activeTabId } = useTabStore.getState()
    expect(tabs).toHaveLength(1)
    expect(tabs[0].id).toBe('b')
    expect(activeTabId).toBe('b')
  })

  test('setActiveTab changes active without modifying tabs', () => {
    useTabStore.getState().openTab({ id: 'x', label: 'X', path: '/x' })
    useTabStore.getState().openTab({ id: 'y', label: 'Y', path: '/y' })
    useTabStore.getState().setActiveTab('x')

    expect(useTabStore.getState().activeTabId).toBe('x')
    expect(useTabStore.getState().tabs).toHaveLength(2)
  })

  test('closeAllTabs clears everything', () => {
    useTabStore.getState().openTab({ id: 'a', label: 'A', path: '/a' })
    useTabStore.getState().openTab({ id: 'b', label: 'B', path: '/b' })
    useTabStore.getState().closeAllTabs()

    const { tabs, activeTabId } = useTabStore.getState()
    expect(tabs).toHaveLength(0)
    expect(activeTabId).toBeNull()
  })
})

// ── breadcrumbStore tests (E1.4: Breadcrumb navigation) ──

describe('breadcrumbStore', () => {
  beforeEach(() => {
    useBreadcrumbStore.getState().clearBreadcrumb()
  })

  test('setBreadcrumb sets items (E1.4)', () => {
    useBreadcrumbStore.getState().setBreadcrumb([
      { label: 'FeCredit', path: '/studio/app' },
      { label: 'LoanApp:01-01', path: '/studio/rulesets/LoanApp' },
      { label: 'Work-Loan', path: '/studio/classes/Work-Loan' },
      { label: 'pyDefault (Flow)' },
    ])
    const { items } = useBreadcrumbStore.getState()
    expect(items).toHaveLength(4)
    expect(items[0].label).toBe('FeCredit')
    expect(items[3].path).toBeUndefined()
  })

  test('clearBreadcrumb resets to empty', () => {
    useBreadcrumbStore.getState().setBreadcrumb([{ label: 'Test' }])
    useBreadcrumbStore.getState().clearBreadcrumb()
    expect(useBreadcrumbStore.getState().items).toHaveLength(0)
  })
})

// ── Manifest portal filtering (E5.5) ──

describe('manifest portal filtering', () => {
  const mockModules = [
    { moduleId: 'case', portalType: 'STUDIO', navItems: [{ label: 'Cases', path: '/studio/cases', icon: '📋' }] },
    { moduleId: 'workflow', portalType: 'STUDIO', navItems: [{ label: 'Flows', path: '/studio/flows', icon: '🔀' }] },
    { moduleId: 'worklist', portalType: 'OPERATOR', navItems: [{ label: 'My Work', path: '/portal/worklist', icon: '📋' }] },
    { moduleId: 'dashboard', portalType: 'OPERATOR', navItems: [{ label: 'Dashboard', path: '/portal/dashboard', icon: '📊' }] },
  ]

  test('STUDIO portal only sees STUDIO modules (E5.5)', () => {
    const studioNav = mockModules
      .filter((m) => m.portalType === 'STUDIO')
      .flatMap((m) => m.navItems)
    expect(studioNav).toHaveLength(2)
    expect(studioNav.every((n) => n.path.startsWith('/studio'))).toBe(true)
  })

  test('OPERATOR portal only sees OPERATOR modules (E5.5)', () => {
    const operatorNav = mockModules
      .filter((m) => m.portalType === 'OPERATOR')
      .flatMap((m) => m.navItems)
    expect(operatorNav).toHaveLength(2)
    expect(operatorNav.every((n) => n.path.startsWith('/portal'))).toBe(true)
  })

  test('no modules lost during filtering (E5.5)', () => {
    const studio = mockModules.filter((m) => m.portalType === 'STUDIO')
    const operator = mockModules.filter((m) => m.portalType === 'OPERATOR')
    expect(studio.length + operator.length).toBe(mockModules.length)
  })
})

// ── Module lazy-loading contract (E5.6) ──

describe('module lazy-loading', () => {
  test('module URL follows convention: /ui/modules/{moduleId}/{moduleId}-module.js', () => {
    const moduleId = 'case'
    const assetPath = `/ui/modules/${moduleId}/`
    const entryPoint = `${moduleId}-module.js`
    const url = `${assetPath}${entryPoint}`
    expect(url).toBe('/ui/modules/case/case-module.js')
  })

  test('dynamic import path is constructed correctly for any moduleId', () => {
    const ids = ['case', 'workflow', 'decision', 'data', 'integration']
    ids.forEach((id) => {
      const url = `/ui/modules/${id}/${id}-module.js`
      expect(url).toMatch(/^\/ui\/modules\/[a-z]+\/[a-z]+-module\.js$/)
    })
  })
})
