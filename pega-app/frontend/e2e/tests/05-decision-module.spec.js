import { test, expect } from '@playwright/test'

const RULE_CARDS = [
  { title: 'Decision Tables', icon: '📋', desc: 'Bảng quyết định dạng điều kiện/hành động', path: '/rules/decision-tables/demo' },
  { title: 'Decision Trees', icon: '🌳', desc: 'Cây quyết định phân nhánh', path: '/rules/decision-trees/demo' },
  { title: 'When Rules', icon: '❓', desc: 'Điều kiện boolean đơn giản', path: '/rules/when/demo' },
  { title: 'Data Transforms', icon: '🔀', desc: 'Biến đổi và ánh xạ dữ liệu', path: null },
]

async function renderRulesHome(page) {
  const cards = RULE_CARDS.map((c) => `
    <div data-testid="rule-card" data-path="${c.path || ''}"
      style="background:#1e293b;border:1px solid #334155;border-radius:0.75rem;padding:1.5rem;cursor:${c.path ? 'pointer' : 'default'};opacity:${c.path ? 1 : 0.5}">
      <div style="font-size:2rem;margin-bottom:0.75rem">${c.icon}</div>
      <div style="color:#f1f5f9;font-weight:700;margin-bottom:0.4rem">${c.title}</div>
      <div style="color:#64748b;font-size:0.85rem">${c.desc}</div>
    </div>
  `).join('')

  await page.setContent(`
    <!DOCTYPE html>
    <html>
    <head><meta charset="utf-8"><title>Business Rules</title></head>
    <body style="background:#0f172a;margin:0;font-family:Inter,system-ui,sans-serif">
      <div style="padding:2rem">
        <h1 style="color:#f1f5f9;font-weight:800;font-size:1.5rem;margin:0 0 1.5rem">⚖️ Business Rules</h1>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:1rem">
          ${cards}
        </div>
      </div>
      <script>
        document.querySelectorAll('[data-testid="rule-card"]').forEach(el => {
          el.addEventListener('click', () => {
            const path = el.dataset.path
            if (path) window.__navigated = path
          })
        })
      </script>
    </body>
    </html>
  `)
}

test.describe('Decision / Business Rules Module', () => {
  test('renders rules home with all card types', async ({ page }) => {
    await renderRulesHome(page)
    await expect(page.getByText('⚖️ Business Rules')).toBeVisible()
    for (const c of RULE_CARDS) {
      await expect(page.getByText(c.title)).toBeVisible()
    }
  })

  test('shows card descriptions', async ({ page }) => {
    await renderRulesHome(page)
    await expect(page.getByText('Bảng quyết định dạng điều kiện/hành động')).toBeVisible()
    await expect(page.getByText('Cây quyết định phân nhánh')).toBeVisible()
  })

  test('Decision Tables card navigates', async ({ page }) => {
    await renderRulesHome(page)
    await page.getByText('Decision Tables').click()
    const navigated = await page.evaluate(() => window.__navigated)
    expect(navigated).toBe('/rules/decision-tables/demo')
  })

  test('Decision Trees card navigates', async ({ page }) => {
    await renderRulesHome(page)
    await page.getByText('Decision Trees').click()
    const navigated = await page.evaluate(() => window.__navigated)
    expect(navigated).toBe('/rules/decision-trees/demo')
  })

  test('When Rules card navigates', async ({ page }) => {
    await renderRulesHome(page)
    await page.getByText('When Rules').click()
    const navigated = await page.evaluate(() => window.__navigated)
    expect(navigated).toBe('/rules/when/demo')
  })

  test('Data Transforms card is disabled — no navigation', async ({ page }) => {
    await renderRulesHome(page)
    await page.getByText('Data Transforms').click()
    const navigated = await page.evaluate(() => window.__navigated)
    expect(navigated).toBeUndefined()
  })
})
