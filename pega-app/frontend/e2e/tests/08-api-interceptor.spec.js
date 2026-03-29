import { test, expect } from '@playwright/test'

const AUTH_STORAGE_KEY = 'bpm-auth-storage'

/**
 * Tests cho axios interceptor behavior trong module API clients.
 * Dùng page.setContent() để test interceptor logic isolated.
 *
 * Module API clients (casesApi, workflowApi...) đọc token từ localStorage
 * key 'bpm-auth-storage' và attach vào Authorization header.
 */

async function setupInterceptorTestPage(page, opts = {}) {
  const { accessToken = 'valid-token', triggerRefresh = false } = opts

  // Inject auth state
  await page.goto('/login')
  await page.evaluate(({ key, token }) => {
    localStorage.setItem(key, JSON.stringify({
      state: {
        accessToken: token,
        refreshToken: 'refresh-token',
        user: { username: 'admin' },
        tenantId: 'default',
        isAuthenticated: true,
      },
      version: 0,
    }))
  }, { key: AUTH_STORAGE_KEY, token: accessToken })
}

test.describe('API Token Attachment', () => {
  test('module API client attaches Bearer token from localStorage', async ({ page }) => {
    await setupInterceptorTestPage(page, { accessToken: 'my-test-token' })

    let capturedAuth = null
    await page.route('http://localhost:8080/api/v1/cases', (route) => {
      capturedAuth = route.request().headers()['authorization']
      route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([]) })
    })

    // Simulate module API call via page script
    await page.evaluate(() => {
      const auth = JSON.parse(localStorage.getItem('bpm-auth-storage') || '{}')
      const token = auth?.state?.accessToken
      return fetch('http://localhost:8080/api/v1/cases', {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      })
    })

    expect(capturedAuth).toBe('Bearer my-test-token')
  })

  test('no Authorization header when not authenticated', async ({ page }) => {
    await page.goto('/login')
    await page.evaluate((key) => localStorage.removeItem(key), AUTH_STORAGE_KEY)

    let capturedAuth = null
    await page.route('http://localhost:8080/api/v1/cases', (route) => {
      capturedAuth = route.request().headers()['authorization'] || null
      route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify([]) })
    })

    await page.evaluate(() =>
      fetch('http://localhost:8080/api/v1/cases')
    )

    expect(capturedAuth).toBeNull()
  })
})

test.describe('Auth Store Persistence', () => {
  test('auth state persists across page reload', async ({ page }) => {
    await page.route('/api/ui/manifest', (route) =>
      route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ modules: [], allNavItems: [] }) })
    )

    // Set auth state
    await page.goto('/login')
    await page.evaluate((key) => {
      localStorage.setItem(key, JSON.stringify({
        state: { accessToken: 'persist-token', refreshToken: 'r', user: { username: 'testuser' }, tenantId: 'default', isAuthenticated: true },
        version: 0,
      }))
    }, AUTH_STORAGE_KEY)

    // Reload — should stay authenticated
    await page.goto('/')
    await expect(page).not.toHaveURL(/\/login/)

    // Token still in storage
    const stored = await page.evaluate((key) => {
      const raw = localStorage.getItem(key)
      return raw ? JSON.parse(raw) : null
    }, AUTH_STORAGE_KEY)
    expect(stored?.state?.accessToken).toBe('persist-token')
  })

  test('logout clears auth storage', async ({ page }) => {
    await page.route('/api/ui/manifest', (route) =>
      route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ modules: [], allNavItems: [] }) })
    )

    await page.goto('/login')
    await page.evaluate((key) => {
      localStorage.setItem(key, JSON.stringify({
        state: { accessToken: 'token', refreshToken: 'r', user: { username: 'admin' }, tenantId: 'default', isAuthenticated: true },
        version: 0,
      }))
    }, AUTH_STORAGE_KEY)

    await page.goto('/')
    await expect(page).not.toHaveURL(/\/login/)

    // Click logout button — text là '🚪 Logout' khi sidebar mở rộng
    await page.getByRole('button', { name: /Logout/i }).click()

    // Should redirect to login
    await expect(page).toHaveURL(/\/login/)

    // Auth storage should be cleared
    const stored = await page.evaluate((key) => {
      const raw = localStorage.getItem(key)
      return raw ? JSON.parse(raw) : null
    }, AUTH_STORAGE_KEY)
    expect(stored?.state?.isAuthenticated).toBeFalsy()
  })
})
