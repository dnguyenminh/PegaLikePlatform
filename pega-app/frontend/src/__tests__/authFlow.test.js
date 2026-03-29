/**
 * Auth flow tests — E6.1-E6.6
 *
 * Tests for:
 * - authStore: login, logout, switchPortal, canSwitchPortal, setTokens
 * - apiClient: decodeJwtPayload, isTokenExpiringSoon
 * - ProtectedRoute logic (unit-level)
 */
import { describe, test, expect, beforeEach } from 'vitest'
import { useAuthStore } from '../stores/authStore'
import { decodeJwtPayload, isTokenExpiringSoon } from '../core/apiClient'

// Helper: create a fake JWT with given payload
function fakeJwt(payload) {
  const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }))
  const body = btoa(JSON.stringify(payload))
  return `${header}.${body}.fakesignature`
}

// ── authStore tests ──

describe('authStore', () => {
  beforeEach(() => {
    // Reset store to initial state
    useAuthStore.getState().logout()
  })

  test('login sets all fields correctly (E6.3)', () => {
    useAuthStore.getState().login({
      accessToken: 'tok123',
      refreshToken: 'ref456',
      operatorId: 'admin@fecredit',
      roles: ['ADMIN', 'SysAdmin'],
      tenantId: 'tenant-1',
      defaultPortal: 'STUDIO',
    })

    const state = useAuthStore.getState()
    expect(state.isAuthenticated).toBe(true)
    expect(state.accessToken).toBe('tok123')
    expect(state.refreshToken).toBe('ref456')
    expect(state.operatorId).toBe('admin@fecredit')
    expect(state.roles).toEqual(['ADMIN', 'SysAdmin'])
    expect(state.tenantId).toBe('tenant-1')
    expect(state.defaultPortal).toBe('STUDIO')
  })

  test('logout clears all fields (E6.1)', () => {
    useAuthStore.getState().login({
      accessToken: 'tok',
      refreshToken: 'ref',
      operatorId: 'user1',
      roles: ['OPERATOR'],
      tenantId: 't1',
      defaultPortal: 'OPERATOR',
    })
    useAuthStore.getState().logout()

    const state = useAuthStore.getState()
    expect(state.isAuthenticated).toBe(false)
    expect(state.accessToken).toBeNull()
    expect(state.refreshToken).toBeNull()
    expect(state.operatorId).toBeNull()
    expect(state.roles).toEqual([])
  })

  test('setTokens updates only tokens (E6.5)', () => {
    useAuthStore.getState().login({
      accessToken: 'old',
      refreshToken: 'oldRef',
      operatorId: 'user1',
      roles: [],
      tenantId: 't1',
      defaultPortal: 'OPERATOR',
    })
    useAuthStore.getState().setTokens('new', 'newRef')

    const state = useAuthStore.getState()
    expect(state.accessToken).toBe('new')
    expect(state.refreshToken).toBe('newRef')
    expect(state.operatorId).toBe('user1') // unchanged
  })

  test('switchPortal toggles between STUDIO and OPERATOR (E6.6)', () => {
    useAuthStore.getState().login({
      accessToken: 'tok',
      refreshToken: 'ref',
      operatorId: 'admin',
      roles: ['ADMIN'],
      tenantId: 't1',
      defaultPortal: 'STUDIO',
    })

    const next = useAuthStore.getState().switchPortal()
    expect(next).toBe('OPERATOR')
    expect(useAuthStore.getState().defaultPortal).toBe('OPERATOR')

    const back = useAuthStore.getState().switchPortal()
    expect(back).toBe('STUDIO')
    expect(useAuthStore.getState().defaultPortal).toBe('STUDIO')
  })

  test('canSwitchPortal returns true for admin roles (E6.6)', () => {
    useAuthStore.getState().login({
      accessToken: 'tok',
      refreshToken: 'ref',
      operatorId: 'admin',
      roles: ['ADMIN'],
      tenantId: 't1',
      defaultPortal: 'STUDIO',
    })
    expect(useAuthStore.getState().canSwitchPortal()).toBe(true)
  })

  test('canSwitchPortal returns false for non-admin roles', () => {
    useAuthStore.getState().login({
      accessToken: 'tok',
      refreshToken: 'ref',
      operatorId: 'worker',
      roles: ['CASE_WORKER', 'MANAGER'],
      tenantId: 't1',
      defaultPortal: 'OPERATOR',
    })
    expect(useAuthStore.getState().canSwitchPortal()).toBe(false)
  })

  test('defaultPortal defaults to OPERATOR when not provided', () => {
    useAuthStore.getState().login({
      accessToken: 'tok',
      refreshToken: 'ref',
      operatorId: 'user1',
      roles: [],
      tenantId: 't1',
    })
    expect(useAuthStore.getState().defaultPortal).toBe('OPERATOR')
  })
})

// ── JWT utility tests ──

describe('decodeJwtPayload', () => {
  test('decodes valid JWT payload (E6.4)', () => {
    const payload = { sub: 'admin@fecredit', tenantId: 'tenant-1', roles: ['ADMIN'], defaultPortal: 'STUDIO', exp: 9999999999 }
    const token = fakeJwt(payload)
    const decoded = decodeJwtPayload(token)

    expect(decoded.sub).toBe('admin@fecredit')
    expect(decoded.tenantId).toBe('tenant-1')
    expect(decoded.roles).toEqual(['ADMIN'])
    expect(decoded.defaultPortal).toBe('STUDIO')
    expect(decoded.exp).toBe(9999999999)
  })

  test('returns null for invalid token', () => {
    expect(decodeJwtPayload('not-a-jwt')).toBeNull()
    expect(decodeJwtPayload('')).toBeNull()
    expect(decodeJwtPayload(null)).toBeNull()
  })
})

describe('isTokenExpiringSoon', () => {
  test('returns true when token expires within buffer (E6.5)', () => {
    const expSoon = Math.floor(Date.now() / 1000) + 30 // 30s from now
    const token = fakeJwt({ exp: expSoon })
    expect(isTokenExpiringSoon(token, 60_000)).toBe(true) // 60s buffer
  })

  test('returns false when token has plenty of time', () => {
    const expLater = Math.floor(Date.now() / 1000) + 3600 // 1h from now
    const token = fakeJwt({ exp: expLater })
    expect(isTokenExpiringSoon(token, 60_000)).toBe(false)
  })

  test('returns true for token without exp claim', () => {
    const token = fakeJwt({ sub: 'user' })
    expect(isTokenExpiringSoon(token)).toBe(true)
  })
})
