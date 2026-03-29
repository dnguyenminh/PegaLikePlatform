import { test, expect } from '@playwright/test'
import { loginViaAPI } from './helpers/auth.js'

const AUTH_STORAGE_KEY = 'bpm-auth-storage'

async function injectAuth(page) {
  await page.evaluate((key) => {
    localStorage.setItem(key, JSON.stringify({
      state: { accessToken: 'test', refreshToken: 'test', user: { username: 'admin' }, tenantId: 'default', isAuthenticated: true },
      version: 0,
    }))
  }, AUTH_STORAGE_KEY)
}

test.describe('Manifest Loading', () => {
  test('shows loading spinner while manifest is fetching', async ({ page }) => {
    let resolve
    await page.route('/api/ui/manifest', async (route) => {
      await new Promise((r) => { resolve = r })
      route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ modules: [], allNavItems: [] }) })
    })

    // Inject auth trước khi navigate
    await page.goto('/login')
    await injectAuth(page)

    // Navigate — manifest sẽ bị hold
    const navPromise = page.goto('/')
    await expect(page.getByText('Đang tải modules...')).toBeVisible({ timeout: 5_000 })
    resolve()
    await navPromise
  })

  test('shows error UI when manifest fails', async ({ page }) => {
    await page.route('/api/ui/manifest', (route) =>
      route.fulfill({ status: 503, body: 'Service Unavailable' })
    )
    await page.goto('/login')
    await injectAuth(page)
    await page.goto('/')
    await expect(page.getByText('Không thể kết nối đến server')).toBeVisible()
    await expect(page.getByRole('button', { name: 'Thử lại' })).toBeVisible()
  })

  test('error message includes status info', async ({ page }) => {
    await page.route('/api/ui/manifest', (route) =>
      route.fulfill({ status: 500, body: 'Internal Server Error' })
    )
    await page.goto('/login')
    await injectAuth(page)
    await page.goto('/')
    await expect(page.getByText(/Manifest fetch failed: 500/)).toBeVisible()
  })

  test('empty manifest shows dashboard with 0 modules', async ({ page }) => {
    await page.route('/api/ui/manifest', (route) =>
      route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ modules: [], allNavItems: [] }) })
    )
    await page.goto('/login')
    await injectAuth(page)
    await page.goto('/')
    await expect(page.getByText(/0 modules đang hoạt động/)).toBeVisible()
  })

  test('manifest with modules shows correct count', async ({ page }) => {
    await page.route('/api/ui/manifest', (route) =>
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          modules: [
            { moduleId: 'case', displayName: 'Case Management', icon: '💼', order: 1, assetPath: '/ui/modules/case/', entryPoint: 'case-module.js', navItems: [{ label: 'Cases', path: '/cases', icon: '💼' }], routes: [] },
            { moduleId: 'workflow', displayName: 'Workflow', icon: '🔄', order: 2, assetPath: '/ui/modules/workflow/', entryPoint: 'workflow-module.js', navItems: [{ label: 'Flows', path: '/workflow', icon: '🔄' }], routes: [] },
          ],
          allNavItems: [
            { label: 'Cases', path: '/cases', icon: '💼' },
            { label: 'Flows', path: '/workflow', icon: '🔄' },
          ],
        }),
      })
    )
    await page.goto('/login')
    await injectAuth(page)
    await page.goto('/')
    await expect(page.getByText(/2 modules đang hoạt động/)).toBeVisible()
    await expect(page.getByText('Case Management')).toBeVisible()
    await expect(page.getByText('Workflow')).toBeVisible()
  })
})
