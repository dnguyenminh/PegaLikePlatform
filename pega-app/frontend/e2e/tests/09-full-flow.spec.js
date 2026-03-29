import { test, expect } from '@playwright/test'
import { mockManifest } from './helpers/mock-manifest.js'

/**
 * Full E2E flow tests — chạy với backend thật (Spring Boot + Vite dev server).
 * Dùng tag @full để chạy riêng: playwright test --grep @full
 *
 * Các test này KHÔNG mock API — cần server thật đang chạy.
 */

test.describe('Full Flow — Login to Case Creation @full', () => {
  test('complete case lifecycle: login → list → create → view detail', async ({ page }) => {
    await mockManifest(page)

    // 1. Login
    await page.goto('/login')
    await page.getByPlaceholder('Username').fill(process.env.E2E_USERNAME || 'admin')
    await page.getByPlaceholder('Password').fill(process.env.E2E_PASSWORD || 'admin123')
    await page.getByRole('button', { name: 'Đăng nhập' }).click()
    await expect(page).toHaveURL(/\/$/, { timeout: 15_000 })

    // 2. Dashboard hiển thị
    await expect(page.getByText(/Xin chào/)).toBeVisible()

    // 3. Navigate đến Cases
    await page.getByText('Cases').click()
    await expect(page).toHaveURL(/\/cases/)
    await expect(page.getByText('💼 Cases')).toBeVisible()

    // 4. Tạo case mới
    await page.getByRole('button', { name: '+ Tạo Case' }).click()
    await expect(page).toHaveURL(/\/cases\/new/)

    await page.locator('input').fill('E2E-LoanApplication')
    await page.locator('select').selectOption('HIGH')
    await page.getByRole('button', { name: 'Tạo Case' }).click()

    // 5. Redirect về detail page
    await expect(page).toHaveURL(/\/cases\/\w+/, { timeout: 10_000 })
    await expect(page.getByText('Thông tin Case')).toBeVisible()

    // 6. Back về list
    await page.getByRole('button', { name: '← Quay lại' }).click()
    await expect(page).toHaveURL(/\/cases$/)
  })
})

test.describe('Full Flow — Navigation across modules @full', () => {
  test.beforeEach(async ({ page }) => {
    await mockManifest(page)
    // Login trước
    await page.goto('/login')
    await page.getByPlaceholder('Username').fill(process.env.E2E_USERNAME || 'admin')
    await page.getByPlaceholder('Password').fill(process.env.E2E_PASSWORD || 'admin123')
    await page.getByRole('button', { name: 'Đăng nhập' }).click()
    await expect(page).toHaveURL(/\/$/, { timeout: 15_000 })
  })

  test('navigate between all modules via sidebar', async ({ page }) => {
    const navItems = [
      { label: 'Cases', url: /\/cases/ },
      { label: 'Flows', url: /\/workflow/ },
      { label: 'Rules', url: /\/rules/ },
      { label: 'SLA', url: /\/sla/ },
    ]

    for (const item of navItems) {
      await page.getByText(item.label).click()
      await expect(page).toHaveURL(item.url, { timeout: 10_000 })
    }
  })

  test('dashboard link always returns to home', async ({ page }) => {
    await page.getByText('Cases').click()
    await expect(page).toHaveURL(/\/cases/)
    await page.getByText('Dashboard').click()
    await expect(page).toHaveURL(/\/$/)
  })
})
