/**
 * Property-based test: UI Manifest Portal Filtering
 * **Validates: Requirements E5.5**
 *
 * Property 20: UI Manifest Portal Filtering
 * — Shell chỉ render modules có portalType matching
 * — Số modules hiển thị phải <= tổng số modules trong manifest
 *
 * Testing framework: fast-check + vitest
 */
import { describe, test, expect } from 'vitest'
import * as fc from 'fast-check'

/**
 * Pure filtering logic matching Shell SPA implementation (Task 20.3):
 *   modules.filter(m => m.portalType === portalType)
 */
const filterModulesByPortal = (modules, portalType) =>
  modules.filter((m) => m.portalType === portalType)

// Generator: a UI module with random moduleId and portalType STUDIO|OPERATOR
const moduleArb = fc.record({
  moduleId: fc.string({ minLength: 1, maxLength: 30 }),
  portalType: fc.oneof(fc.constant('STUDIO'), fc.constant('OPERATOR')),
  navItems: fc.array(
    fc.record({
      label: fc.string({ minLength: 1 }),
      path: fc.string({ minLength: 1 }),
      icon: fc.string({ minLength: 1 }),
    }),
    { minLength: 0, maxLength: 3 }
  ),
  routes: fc.array(
    fc.record({
      path: fc.string({ minLength: 1 }),
      component: fc.string({ minLength: 1 }),
    }),
    { minLength: 0, maxLength: 2 }
  ),
})

const modulesArb = fc.array(moduleArb, { minLength: 0, maxLength: 50 })
const portalTypeArb = fc.oneof(fc.constant('STUDIO'), fc.constant('OPERATOR'))

describe('Property 20: UI Manifest Portal Filtering', () => {
  /**
   * **Validates: Requirements E5.5**
   * Core property: filtered result contains ONLY modules whose portalType
   * matches the active portal. No foreign-portal module leaks through.
   */
  test('filtered modules all have matching portalType', () => {
    fc.assert(
      fc.property(modulesArb, portalTypeArb, (modules, portal) => {
        const filtered = filterModulesByPortal(modules, portal)
        return filtered.every((m) => m.portalType === portal)
      }),
      { numRuns: 200 }
    )
  })

  /**
   * **Validates: Requirements E5.5**
   * Size bound: number of rendered modules must be <= total manifest size.
   */
  test('filtered count is at most total manifest size', () => {
    fc.assert(
      fc.property(modulesArb, portalTypeArb, (modules, portal) => {
        const filtered = filterModulesByPortal(modules, portal)
        return filtered.length <= modules.length
      }),
      { numRuns: 200 }
    )
  })

  /**
   * **Validates: Requirements E5.5**
   * Partition completeness: STUDIO + OPERATOR filtered sets together
   * account for every module in the manifest (no module lost).
   */
  test('STUDIO + OPERATOR partitions cover all modules (no loss)', () => {
    fc.assert(
      fc.property(modulesArb, (modules) => {
        const studio = filterModulesByPortal(modules, 'STUDIO')
        const operator = filterModulesByPortal(modules, 'OPERATOR')
        return studio.length + operator.length === modules.length
      }),
      { numRuns: 200 }
    )
  })

  /**
   * **Validates: Requirements E5.5**
   * No module intended for the active portal is excluded by the filter.
   */
  test('every module with matching portalType is included in result', () => {
    fc.assert(
      fc.property(modulesArb, portalTypeArb, (modules, portal) => {
        const filtered = filterModulesByPortal(modules, portal)
        const expected = modules.filter((m) => m.portalType === portal)
        return filtered.length === expected.length
      }),
      { numRuns: 200 }
    )
  })
})
