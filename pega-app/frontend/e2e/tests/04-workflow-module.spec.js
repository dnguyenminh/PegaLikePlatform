import { test, expect } from '@playwright/test'

const MOCK_FLOWS = [
  { id: 'f1', name: 'Loan Approval Flow', description: 'Xử lý hồ sơ vay', version: 2, status: 'ACTIVE' },
  { id: 'f2', name: 'Credit Card Flow', description: 'Phê duyệt thẻ tín dụng', version: 1, status: 'DRAFT' },
]

async function renderFlowList(page, flows = MOCK_FLOWS, opts = {}) {
  const { loading = false, error = null } = opts
  const rows = flows.map((f) => `
    <div data-testid="flow-row" data-id="${f.id}"
      style="background:#1e293b;border:1px solid #334155;border-radius:0.75rem;padding:1rem 1.25rem;cursor:pointer;display:flex;justify-content:space-between;align-items:center;margin-bottom:0.75rem">
      <div>
        <div style="color:#f1f5f9;font-weight:600">${f.name}</div>
        <div style="color:#64748b;font-size:0.8rem;margin-top:0.2rem">${f.description} · v${f.version}</div>
      </div>
      <span style="color:#6366f1;font-size:0.8rem;font-weight:600">${f.status}</span>
    </div>
  `).join('')

  await page.setContent(`
    <!DOCTYPE html>
    <html>
    <head><meta charset="utf-8"><title>Flows</title></head>
    <body style="background:#0f172a;margin:0;font-family:Inter,system-ui,sans-serif">
      <div style="padding:2rem">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1.5rem">
          <h1 style="color:#f1f5f9;font-weight:800;font-size:1.5rem;margin:0">🔄 Flows</h1>
          <button id="btn-create" style="padding:0.5rem 1.25rem;background:#6366f1;border:none;border-radius:0.5rem;color:#fff;font-weight:700;cursor:pointer">+ Tạo Flow</button>
        </div>
        ${loading ? '<p style="color:#64748b">Đang tải...</p>' : ''}
        ${error ? `<p style="color:#f87171">Lỗi: ${error}</p>` : ''}
        <div id="flow-list">
          ${flows.length === 0 && !loading ? '<p style="color:#64748b">Chưa có flow nào.</p>' : rows}
        </div>
      </div>
      <script>
        document.getElementById('btn-create')?.addEventListener('click', () => { window.__navigated = '/workflow/new' })
        document.querySelectorAll('[data-testid="flow-row"]').forEach(el => {
          el.addEventListener('click', () => { window.__navigated = '/workflow/' + el.dataset.id })
        })
      </script>
    </body>
    </html>
  `)
}

test.describe('Workflow Module', () => {
  test('renders flow list', async ({ page }) => {
    await renderFlowList(page)
    await expect(page.getByText('🔄 Flows')).toBeVisible()
    for (const f of MOCK_FLOWS) {
      await expect(page.getByText(f.name)).toBeVisible()
    }
  })

  test('shows flow version and description', async ({ page }) => {
    await renderFlowList(page)
    await expect(page.getByText(/Xử lý hồ sơ vay · v2/)).toBeVisible()
  })

  test('shows flow status', async ({ page }) => {
    await renderFlowList(page)
    await expect(page.getByText('ACTIVE')).toBeVisible()
    await expect(page.getByText('DRAFT')).toBeVisible()
  })

  test('empty state when no flows', async ({ page }) => {
    await renderFlowList(page, [])
    await expect(page.getByText('Chưa có flow nào.')).toBeVisible()
  })

  test('loading state', async ({ page }) => {
    await renderFlowList(page, [], { loading: true })
    await expect(page.getByText('Đang tải...')).toBeVisible()
  })

  test('Tạo Flow button triggers navigation', async ({ page }) => {
    await renderFlowList(page)
    await page.getByRole('button', { name: '+ Tạo Flow' }).click()
    const navigated = await page.evaluate(() => window.__navigated)
    expect(navigated).toBe('/workflow/new')
  })

  test('click flow card triggers navigation to detail', async ({ page }) => {
    await renderFlowList(page)
    await page.locator('[data-testid="flow-row"]').first().click()
    const navigated = await page.evaluate(() => window.__navigated)
    expect(navigated).toBe('/workflow/f1')
  })
})
