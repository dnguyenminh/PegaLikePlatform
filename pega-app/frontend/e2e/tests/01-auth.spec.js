import { test, expect } from '@playwright/test'
import { mockManifest } from './helpers/mock-manifest.js'

test.describe('Authentication', () => {
  test('redirect unauthenticated user to /login', async ({ page }) => {
    await mockManifest(page)
    await page.goto('/')
    await expect(page).toHaveURL(/\/login/)
  })

  test('login page renders correctly', async ({ page }) => {
    await page.goto('/login')
    await expect(page.getByText('BPM Platform')).toBeVisible()
    await expect(page.getByPlaceholder('Username')).toBeVisible()
    await expect(page.getByPlaceholder('Password')).toBeVisible()
    await expect(page.getByRole('button', { name: 'Đăng nhập' })).toBeVisible()
  })

  test('show error on invalid credentials', async ({ page }) => {
    await page.route('/api/v1/auth/login', (route) =>
      route.fulfill({ status: 401, body: JSON.stringify({ message: 'Sai tên đăng nhập hoặc mật khẩu' }) })
    )
    await page.goto('/login')
    await page.getByPlaceholder('Username').fill('wrong')
    await page.getByPlaceholder('Password').fill('wrong')
    await page.getByRole('button', { name: 'Đăng nhập' }).click()
    await expect(page.getByText('Sai tên đăng nhập hoặc mật khẩu')).toBeVisible()
  })

  test('successful login redirects to dashboard', async ({ page }) => {
    await mockManifest(page)
    await page.route('/api/v1/auth/login', (route) =>
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          accessToken: 'test-token',
          refreshToken: 'test-refresh',
          user: { username: 'admin', roles: ['ADMIN'] },
          tenantId: 'default',
        }),
      })
    )
    await page.goto('/login')
    await page.getByPlaceholder('Username').fill('admin')
    await page.getByPlaceholder('Password').fill('admin123')
    await page.getByRole('button', { name: 'Đăng nhập' }).click()
    await expect(page).toHaveURL(/\/$|\/dashboard/)
  })

  test('loading state shown during login', async ({ page }) => {
    // Delay response để kiểm tra loading state
    await page.route('/api/v1/auth/login', async (route) => {
      await new Promise((r) => setTimeout(r, 500))
      route.fulfill({ status: 401, body: JSON.stringify({ message: 'error' }) })
    })
    await page.goto('/login')
    await page.getByPlaceholder('Username').fill('admin')
    await page.getByPlaceholder('Password').fill('admin123')
    await page.getByRole('button', { name: 'Đăng nhập' }).click()
    await expect(page.getByText('Đang đăng nhập...')).toBeVisible()
  })
})
