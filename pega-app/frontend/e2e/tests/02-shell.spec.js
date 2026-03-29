import { test, expect } from '@playwright/test'
import { loginViaAPI } from './helpers/auth.js'
import { mockManifest, MOCK_MANIFEST } from './helpers/mock-manifest.js'

test.describe('Shell & Navigation', () => {
  test.beforeEach(async ({ page, request }) => {
    await mockManifest(page)
    await loginViaAPI(page, request)
  })

  test('dashboard shows greeting and module cards', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByText(/Xin chào/)).toBeVisible()
    // Mỗi module trong manifest phải có card
    for (const mod of MOCK_MANIFEST.modules) {
      await expect(page.getByText(mod.displayName)).toBeVisible()
    }
  })

  test('sidebar renders nav items from manifest', async ({ page }) => {
    await page.goto('/')
    // Sidebar nav — dùng role 'link' để tránh match với dashboard cards
    await expect(page.getByRole('link', { name: /Dashboard/ })).toBeVisible()
    for (const item of MOCK_MANIFEST.allNavItems) {
      await expect(page.getByRole('link', { name: new RegExp(item.label) })).toBeVisible()
    }
  })

  test('sidebar collapse/expand toggle', async ({ page }) => {
    await page.goto('/')
    // Sidebar mở rộng — text "BPM Platform" hiển thị
    await expect(page.getByText('BPM Platform')).toBeVisible()
    // Click nút thu gọn (←)
    await page.getByTitle('Thu gọn').click()
    await expect(page.getByText('BPM Platform')).not.toBeVisible()
    // Click mở rộng lại (→)
    await page.getByTitle('Mở rộng').click()
    await expect(page.getByText('BPM Platform')).toBeVisible()
  })

  test('manifest loading error shows retry button', async ({ page }) => {
    // Override manifest mock với lỗi
    await page.route('/api/ui/manifest', (route) =>
      route.fulfill({ status: 500, body: 'Internal Server Error' })
    )
    await page.goto('/')
    await expect(page.getByText('Không thể kết nối đến server')).toBeVisible()
    await expect(page.getByRole('button', { name: 'Thử lại' })).toBeVisible()
  })

  test('navigate to module via dashboard card', async ({ page }) => {
    // Mock module chunk load để không bị lỗi 404
    await page.route('/ui/modules/case/case-module.js', (route) =>
      route.fulfill({ status: 200, contentType: 'application/javascript', body: 'export default function CaseApp() { return null }' })
    )
    await page.goto('/')
    // Click card Case Management
    await page.getByText('Case Management').click()
    await expect(page).toHaveURL(/\/cases/)
  })

  test('navigate via sidebar nav link', async ({ page }) => {
    await page.route('/ui/modules/**', (route) =>
      route.fulfill({ status: 200, contentType: 'application/javascript', body: 'export default function App() { return null }' })
    )
    await page.goto('/')
    await page.getByText('Cases').click()
    await expect(page).toHaveURL(/\/cases/)
  })

  test('unknown route redirects to dashboard', async ({ page }) => {
    await page.goto('/this-route-does-not-exist')
    await expect(page).toHaveURL(/\/$/)
  })
})
