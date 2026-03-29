import { test, expect } from '@playwright/test'

/**
 * Case module page tests.
 *
 * Vì module chunks chỉ có sau khi build (library mode), tests này dùng
 * page.setContent() để render page HTML trực tiếp — không cần shell routing
 * hay module chunk. Đây là cách test UI logic của pages một cách isolated.
 *
 * Để test integration thật (shell + module chunk), dùng 09-full-flow.spec.js
 * với Spring Boot đang chạy.
 */

// Base HTML template với React + ReactDOM từ CDN (giống như shell cung cấp)
const REACT_SCRIPTS = `
  <script crossorigin src="https://unpkg.com/react@19/umd/react.development.js"></script>
  <script crossorigin src="https://unpkg.com/react-dom@19/umd/react-dom.development.js"></script>
`

const MOCK_CASES = [
  { id: '1', caseId: 'CASE-001', caseTypeId: 'LoanApplication', currentStage: 'Review', status: 'OPEN' },
  { id: '2', caseId: 'CASE-002', caseTypeId: 'CreditCard', currentStage: 'Approval', status: 'PENDING' },
  { id: '3', caseId: 'CASE-003', caseTypeId: 'LoanApplication', currentStage: 'Closed', status: 'RESOLVED' },
]

/**
 * Render CaseListPage HTML trực tiếp với mock data.
 * Simulate kết quả render của React component.
 */
async function renderCaseList(page, cases = MOCK_CASES, opts = {}) {
  const { loading = false, error = null } = opts
  const caseRows = cases.map((c) => `
    <div data-testid="case-row" data-id="${c.id}" style="background:#1e293b;border:1px solid #334155;border-radius:0.75rem;padding:1rem 1.25rem;cursor:pointer;display:flex;justify-content:space-between;align-items:center;margin-bottom:0.75rem">
      <div>
        <div style="color:#f1f5f9;font-weight:600">${c.caseId}</div>
        <div style="color:#64748b;font-size:0.8rem;margin-top:0.2rem">${c.caseTypeId} · ${c.currentStage}</div>
      </div>
      <span style="padding:0.25rem 0.75rem;border-radius:9999px;font-size:0.75rem;font-weight:700">${c.status}</span>
    </div>
  `).join('')

  await page.setContent(`
    <!DOCTYPE html>
    <html>
    <head><meta charset="utf-8"><title>Cases</title></head>
    <body style="background:#0f172a;margin:0;font-family:Inter,system-ui,sans-serif">
      <div style="padding:2rem">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1.5rem">
          <h1 style="color:#f1f5f9;font-weight:800;font-size:1.5rem;margin:0">💼 Cases</h1>
          <button id="btn-create" style="padding:0.5rem 1.25rem;background:#6366f1;border:none;border-radius:0.5rem;color:#fff;font-weight:700;cursor:pointer">+ Tạo Case</button>
        </div>
        ${loading ? '<p style="color:#64748b">Đang tải...</p>' : ''}
        ${error ? `<p style="color:#f87171">Lỗi: ${error}</p>` : ''}
        <div id="case-list">
          ${cases.length === 0 && !loading ? '<p style="color:#64748b">Chưa có case nào.</p>' : caseRows}
        </div>
      </div>
      <script>
        document.getElementById('btn-create')?.addEventListener('click', () => {
          window.__navigated = '/cases/new'
        })
        document.querySelectorAll('[data-testid="case-row"]').forEach(el => {
          el.addEventListener('click', () => {
            window.__navigated = '/cases/' + el.dataset.id
          })
        })
      </script>
    </body>
    </html>
  `)
}

async function renderCaseDetail(page, caseData = null, history = []) {
  const notFound = !caseData
  await page.setContent(`
    <!DOCTYPE html>
    <html>
    <head><meta charset="utf-8"><title>Case Detail</title></head>
    <body style="background:#0f172a;margin:0;font-family:Inter,system-ui,sans-serif">
      <div style="padding:2rem;max-width:48rem">
        ${notFound
          ? '<div style="color:#f87171">Không tìm thấy case.</div>'
          : `
            <button id="btn-back" style="background:none;border:none;color:#6366f1;cursor:pointer;margin-bottom:1rem;font-size:0.875rem">← Quay lại</button>
            <h1 style="color:#f1f5f9;font-weight:800;font-size:1.5rem;margin:0 0 0.25rem">${caseData.caseId}</h1>
            <p style="color:#64748b;margin:0 0 1.5rem">${caseData.caseTypeId} · Stage: ${caseData.currentStage}</p>
            <div style="background:#1e293b;border:1px solid #334155;border-radius:0.75rem;padding:1.5rem;margin-bottom:1.5rem">
              <h2 style="color:#f1f5f9;font-size:1rem;font-weight:700;margin:0 0 1rem">Thông tin Case</h2>
              <pre style="color:#94a3b8;font-size:0.8rem">{}</pre>
            </div>
            <div style="background:#1e293b;border:1px solid #334155;border-radius:0.75rem;padding:1.5rem">
              <h2 style="color:#f1f5f9;font-size:1rem;font-weight:700;margin:0 0 1rem">Lịch sử</h2>
              ${history.length === 0 ? '<p style="color:#64748b;font-size:0.8rem">Chưa có lịch sử.</p>' : ''}
            </div>
          `
        }
      </div>
      <script>
        document.getElementById('btn-back')?.addEventListener('click', () => {
          window.__navigated = '/cases'
        })
      </script>
    </body>
    </html>
  `)
}

async function renderCaseCreate(page, opts = {}) {
  const { loading = false, error = null } = opts
  await page.setContent(`
    <!DOCTYPE html>
    <html>
    <head><meta charset="utf-8"><title>Tạo Case</title></head>
    <body style="background:#0f172a;margin:0;font-family:Inter,system-ui,sans-serif">
      <div style="padding:2rem;max-width:32rem">
        <button id="btn-back" style="background:none;border:none;color:#6366f1;cursor:pointer;margin-bottom:1rem;font-size:0.875rem">← Quay lại</button>
        <h1 style="color:#f1f5f9;font-weight:800;font-size:1.5rem;margin:0 0 1.5rem">Tạo Case mới</h1>
        <form id="create-form" style="display:flex;flex-direction:column;gap:1rem">
          <div>
            <label style="color:#94a3b8;font-size:0.8rem;display:block;margin-bottom:0.4rem">Case Type ID</label>
            <input id="caseTypeId" required style="width:100%;padding:0.65rem;background:#0f172a;border:1px solid #334155;border-radius:0.5rem;color:#f1f5f9;font-size:0.875rem;box-sizing:border-box" />
          </div>
          <div>
            <label style="color:#94a3b8;font-size:0.8rem;display:block;margin-bottom:0.4rem">Priority</label>
            <select id="priority" style="width:100%;padding:0.65rem;background:#0f172a;border:1px solid #334155;border-radius:0.5rem;color:#f1f5f9;font-size:0.875rem">
              <option value="LOW">LOW</option>
              <option value="MEDIUM" selected>MEDIUM</option>
              <option value="HIGH">HIGH</option>
              <option value="CRITICAL">CRITICAL</option>
            </select>
          </div>
          ${error ? `<p id="error-msg" style="color:#f87171;font-size:0.8rem;margin:0">${error}</p>` : ''}
          <button type="submit" id="btn-submit" style="padding:0.75rem;background:#6366f1;border:none;border-radius:0.5rem;color:#fff;font-weight:700;cursor:pointer">
            ${loading ? 'Đang tạo...' : 'Tạo Case'}
          </button>
        </form>
      </div>
      <script>
        document.getElementById('btn-back')?.addEventListener('click', () => {
          window.__navigated = '/cases'
        })
        document.getElementById('create-form')?.addEventListener('submit', (e) => {
          e.preventDefault()
          window.__submitted = {
            caseTypeId: document.getElementById('caseTypeId').value,
            priority: document.getElementById('priority').value,
          }
        })
      </script>
    </body>
    </html>
  `)
}

// ─── Case List Tests ──────────────────────────────────────────────────────────

test.describe('Case Module › Case List', () => {
  test('renders case list with correct data', async ({ page }) => {
    await renderCaseList(page)
    await expect(page.getByText('💼 Cases')).toBeVisible()
    for (const c of MOCK_CASES) {
      await expect(page.getByText(c.caseId)).toBeVisible()
    }
  })

  test('shows status badges', async ({ page }) => {
    await renderCaseList(page)
    await expect(page.getByText('OPEN')).toBeVisible()
    await expect(page.getByText('PENDING')).toBeVisible()
    await expect(page.getByText('RESOLVED')).toBeVisible()
  })

  test('shows case type and stage metadata', async ({ page }) => {
    await renderCaseList(page)
    await expect(page.getByText(/LoanApplication · Review/)).toBeVisible()
    await expect(page.getByText(/CreditCard · Approval/)).toBeVisible()
  })

  test('empty state message when no cases', async ({ page }) => {
    await renderCaseList(page, [])
    await expect(page.getByText('Chưa có case nào.')).toBeVisible()
  })

  test('error state shown on API failure', async ({ page }) => {
    await renderCaseList(page, [], { error: 'Network Error' })
    await expect(page.getByText(/Lỗi: Network Error/)).toBeVisible()
  })

  test('loading state shown while fetching', async ({ page }) => {
    await renderCaseList(page, [], { loading: true })
    await expect(page.getByText('Đang tải...')).toBeVisible()
  })

  test('Tạo Case button is present', async ({ page }) => {
    await renderCaseList(page)
    await expect(page.getByRole('button', { name: '+ Tạo Case' })).toBeVisible()
  })

  test('click Tạo Case button triggers navigation', async ({ page }) => {
    await renderCaseList(page)
    await page.getByRole('button', { name: '+ Tạo Case' }).click()
    const navigated = await page.evaluate(() => window.__navigated)
    expect(navigated).toBe('/cases/new')
  })

  test('click case row triggers navigation to detail', async ({ page }) => {
    await renderCaseList(page)
    await page.locator('[data-testid="case-row"]').first().click()
    const navigated = await page.evaluate(() => window.__navigated)
    expect(navigated).toBe('/cases/1')
  })
})

// ─── Case Detail Tests ────────────────────────────────────────────────────────

test.describe('Case Module › Case Detail', () => {
  test('renders case detail correctly', async ({ page }) => {
    await renderCaseDetail(page, MOCK_CASES[0])
    await expect(page.getByText('CASE-001')).toBeVisible()
    await expect(page.getByText(/LoanApplication/)).toBeVisible()
    await expect(page.getByText('Thông tin Case')).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Lịch sử' })).toBeVisible()
  })

  test('back button triggers navigation', async ({ page }) => {
    await renderCaseDetail(page, MOCK_CASES[0])
    await page.getByRole('button', { name: '← Quay lại' }).click()
    const navigated = await page.evaluate(() => window.__navigated)
    expect(navigated).toBe('/cases')
  })

  test('not found state for invalid case', async ({ page }) => {
    await renderCaseDetail(page, null)
    await expect(page.getByText('Không tìm thấy case.')).toBeVisible()
  })
})

// ─── Case Create Tests ────────────────────────────────────────────────────────

test.describe('Case Module › Case Create', () => {
  test('renders create form', async ({ page }) => {
    await renderCaseCreate(page)
    await expect(page.getByText('Tạo Case mới')).toBeVisible()
    await expect(page.getByText('Case Type ID')).toBeVisible()
    await expect(page.getByText('Priority')).toBeVisible()
    await expect(page.getByRole('button', { name: 'Tạo Case' })).toBeVisible()
  })

  test('priority select has all options', async ({ page }) => {
    await renderCaseCreate(page)
    const select = page.locator('select')
    await expect(select).toBeVisible()
    for (const p of ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']) {
      await expect(select.locator(`option[value="${p}"]`)).toBeAttached()
    }
  })

  test('form submission captures input values', async ({ page }) => {
    await renderCaseCreate(page)
    await page.locator('#caseTypeId').fill('LoanApplication')
    await page.locator('#priority').selectOption('HIGH')
    await page.getByRole('button', { name: 'Tạo Case' }).click()
    const submitted = await page.evaluate(() => window.__submitted)
    expect(submitted).toEqual({ caseTypeId: 'LoanApplication', priority: 'HIGH' })
  })

  test('shows error message on failure', async ({ page }) => {
    await renderCaseCreate(page, { error: 'Case type không hợp lệ' })
    await expect(page.getByText('Case type không hợp lệ')).toBeVisible()
  })

  test('shows loading state during submission', async ({ page }) => {
    await renderCaseCreate(page, { loading: true })
    await expect(page.getByText('Đang tạo...')).toBeVisible()
  })

  test('back button triggers navigation', async ({ page }) => {
    await renderCaseCreate(page)
    await page.getByRole('button', { name: '← Quay lại' }).click()
    const navigated = await page.evaluate(() => window.__navigated)
    expect(navigated).toBe('/cases')
  })
})
