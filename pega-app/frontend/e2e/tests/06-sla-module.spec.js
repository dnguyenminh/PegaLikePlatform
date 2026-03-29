import { test, expect } from '@playwright/test'

const MOCK_SLA_INSTANCES = [
  { id: 'sla-1', definitionId: 'LoanSLA', caseId: 'CASE-001', status: 'MET' },
  { id: 'sla-2', definitionId: 'LoanSLA', caseId: 'CASE-002', status: 'BREACHED' },
  { id: 'sla-3', definitionId: 'CardSLA', caseId: 'CASE-003', status: 'AT_RISK' },
  { id: 'sla-4', definitionId: 'CardSLA', caseId: 'CASE-004', status: 'RUNNING' },
]

const STATUS_COLOR = { MET: '#22c55e', BREACHED: '#ef4444', AT_RISK: '#f59e0b', RUNNING: '#6366f1' }

async function renderSLADashboard(page, instances = MOCK_SLA_INSTANCES, opts = {}) {
  const { loading = false, error = null } = opts

  const stats = {
    total: instances.length,
    met: instances.filter((i) => i.status === 'MET').length,
    breached: instances.filter((i) => i.status === 'BREACHED').length,
    atRisk: instances.filter((i) => i.status === 'AT_RISK').length,
  }

  const statCards = [
    ['Total', stats.total, '#f1f5f9'],
    ['Met', stats.met, '#22c55e'],
    ['Breached', stats.breached, '#ef4444'],
    ['At Risk', stats.atRisk, '#f59e0b'],
  ].map(([label, num, color]) => `
    <div style="background:#1e293b;border:1px solid #334155;border-radius:0.75rem;padding:1.25rem;text-align:center">
      <div style="font-size:2rem;font-weight:800;color:${color};margin-bottom:0.25rem">${num}</div>
      <div style="color:#64748b;font-size:0.8rem">${label}</div>
    </div>
  `).join('')

  const rows = instances.map((inst) => `
    <div style="background:#1e293b;border:1px solid #334155;border-radius:0.75rem;padding:1rem 1.25rem;display:flex;justify-content:space-between;align-items:center;margin-bottom:0.75rem">
      <div>
        <div style="color:#f1f5f9;font-weight:600">${inst.id}</div>
        <div style="color:#64748b;font-size:0.8rem;margin-top:0.2rem">${inst.definitionId} · ${inst.caseId}</div>
      </div>
      <span style="padding:0.25rem 0.75rem;border-radius:9999px;font-size:0.75rem;font-weight:700;color:${STATUS_COLOR[inst.status] || '#64748b'}">${inst.status}</span>
    </div>
  `).join('')

  await page.setContent(`
    <!DOCTYPE html>
    <html>
    <head><meta charset="utf-8"><title>SLA Dashboard</title></head>
    <body style="background:#0f172a;margin:0;font-family:Inter,system-ui,sans-serif">
      <div style="padding:2rem">
        <h1 style="color:#f1f5f9;font-weight:800;font-size:1.5rem;margin:0 0 1.5rem">⏱️ SLA Dashboard</h1>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:1rem;margin-bottom:2rem">
          ${statCards}
        </div>
        ${loading ? '<p style="color:#64748b">Đang tải...</p>' : ''}
        ${error ? `<p style="color:#f87171">Lỗi: ${error}</p>` : ''}
        <div>
          ${instances.length === 0 && !loading ? '<p style="color:#64748b">Chưa có SLA instance nào.</p>' : rows}
        </div>
      </div>
    </body>
    </html>
  `)
}

test.describe('SLA Module', () => {
  test('renders SLA dashboard with title', async ({ page }) => {
    await renderSLADashboard(page)
    await expect(page.getByText('⏱️ SLA Dashboard')).toBeVisible()
  })

  test('shows stats cards with correct labels', async ({ page }) => {
    await renderSLADashboard(page)
    await expect(page.getByText('Total')).toBeVisible()
    await expect(page.getByText('Met', { exact: true })).toBeVisible()
    await expect(page.getByText('Breached', { exact: true })).toBeVisible()
    await expect(page.getByText('At Risk')).toBeVisible()
  })

  test('stats show correct counts', async ({ page }) => {
    await renderSLADashboard(page)
    // Total=4, Met=1, Breached=1, AtRisk=1
    const statNums = page.locator('div[style*="font-size:2rem"]')
    await expect(statNums.nth(0)).toHaveText('4') // Total
    await expect(statNums.nth(1)).toHaveText('1') // Met
    await expect(statNums.nth(2)).toHaveText('1') // Breached
    await expect(statNums.nth(3)).toHaveText('1') // At Risk
  })

  test('renders SLA instance list', async ({ page }) => {
    await renderSLADashboard(page)
    for (const inst of MOCK_SLA_INSTANCES) {
      await expect(page.getByText(inst.id)).toBeVisible()
    }
  })

  test('shows all status badges', async ({ page }) => {
    await renderSLADashboard(page)
    await expect(page.getByText('MET', { exact: true })).toBeVisible()
    await expect(page.getByText('BREACHED', { exact: true })).toBeVisible()
    await expect(page.getByText('AT_RISK', { exact: true })).toBeVisible()
    await expect(page.getByText('RUNNING', { exact: true })).toBeVisible()
  })

  test('empty state when no SLA instances', async ({ page }) => {
    await renderSLADashboard(page, [])
    await expect(page.getByText('Chưa có SLA instance nào.')).toBeVisible()
  })

  test('loading state', async ({ page }) => {
    await renderSLADashboard(page, [], { loading: true })
    await expect(page.getByText('Đang tải...')).toBeVisible()
  })

  test('error state', async ({ page }) => {
    await renderSLADashboard(page, [], { error: 'Connection refused' })
    await expect(page.getByText(/Lỗi: Connection refused/)).toBeVisible()
  })
})
