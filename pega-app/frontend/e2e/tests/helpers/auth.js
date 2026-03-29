/**
 * Auth helpers — dùng chung cho tất cả E2E tests.
 * Credentials đọc từ env vars để không hardcode vào test.
 */

export const TEST_USER = {
  username: process.env.E2E_USERNAME || 'admin',
  password: process.env.E2E_PASSWORD || 'admin123',
}

// Zustand persist key — phải khớp với authStore.js: { name: 'bpm-auth-storage' }
const AUTH_STORAGE_KEY = 'bpm-auth-storage'

/**
 * Đăng nhập qua UI và chờ redirect về dashboard.
 */
export async function loginViaUI(page) {
  await page.goto('/login')
  await page.getByPlaceholder('Username').fill(TEST_USER.username)
  await page.getByPlaceholder('Password').fill(TEST_USER.password)
  await page.getByRole('button', { name: 'Đăng nhập' }).click()
  await page.waitForURL((url) => !url.pathname.includes('/login'), { timeout: 10_000 })
}

/**
 * Inject auth state trực tiếp vào Zustand persist storage.
 * Nhanh hơn loginViaUI — không cần round-trip API.
 *
 * Zustand persist lưu format: { state: {...}, version: 0 }
 */
export async function loginViaAPI(page, _request) {
  // Bước 1: Mở trang trắng để có thể access localStorage
  await page.goto('/login')

  // Bước 2: Inject auth state vào localStorage với đúng key
  await page.evaluate(
    ({ key, user }) => {
      const authState = {
        state: {
          accessToken: 'e2e-test-token',
          refreshToken: 'e2e-test-refresh',
          user: { username: user.username, roles: ['ADMIN'], id: 'test-user-id' },
          tenantId: 'default',
          isAuthenticated: true,
        },
        version: 0,
      }
      localStorage.setItem(key, JSON.stringify(authState))
    },
    { key: AUTH_STORAGE_KEY, user: TEST_USER }
  )

  // Bước 3: Navigate về root — ProtectedRoute sẽ đọc từ localStorage và cho qua
  await page.goto('/')

  // Bước 4: Chờ app không còn ở /login (tức là auth đã được nhận)
  await page.waitForURL((url) => !url.pathname.includes('/login'), { timeout: 8_000 })
}
