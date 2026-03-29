/**
 * Playwright script để capture screenshots của BPM Platform
 * Chạy: node capture-screenshots.js
 */
const { chromium } = require('C:\\Users\\ASUS\\scoop\\persist\\nodejs24\\bin\\node_modules\\@playwright\\mcp\\node_modules\\playwright');
const path = require('path');

const BASE_URL = 'http://localhost:8080';
const OUT = path.join(__dirname, 'docs', 'screenshots');

async function run() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();

  // Helper: wait for React to render meaningful content
  async function waitForRender(selector) {
    await page.waitForFunction(() => {
      const root = document.querySelector('#root');
      return root && root.innerHTML.length > 200;
    }, { timeout: 12000 }).catch(() => {});
    if (selector) {
      await page.waitForSelector(selector, { timeout: 8000 }).catch(() => {});
    }
    await page.waitForTimeout(2000);
  }

  // Helper: navigate via React Router (client-side) without full page reload
  async function navigateTo(routePath) {
    await page.evaluate((p) => {
      window.history.pushState({}, '', p);
      window.dispatchEvent(new PopStateEvent('popstate'));
    }, routePath);
    await page.waitForTimeout(3000);
  }

  // ── 1. Login page ──────────────────────────────────────────────────────
  console.log('1. Login page...');
  await page.goto(BASE_URL + '/', { waitUntil: 'domcontentloaded', timeout: 30000 });
  await waitForRender('input[type="password"]');
  await page.screenshot({ path: path.join(OUT, '01-login.png') });
  console.log('   ✓ 01-login.png');

  // ── Login via form ─────────────────────────────────────────────────────
  const userInput = page.locator('input').first();
  const passInput = page.locator('input[type="password"]').first();
  const submitBtn = page.locator('button[type="submit"], button').last();

  await userInput.fill('admin');
  await passInput.fill('password123');
  await submitBtn.click();
  await page.waitForTimeout(4000);

  // ── 2. Portal / Dashboard after login ─────────────────────────────────
  console.log('2. Portal home...');
  await page.screenshot({ path: path.join(OUT, '02-portal-home.png') });
  console.log('   ✓ 02-portal-home.png');

  // ── 3. Worklist ────────────────────────────────────────────────────────
  console.log('3. Worklist...');
  await navigateTo('/portal/worklist');
  await page.screenshot({ path: path.join(OUT, '03-worklist.png') });
  console.log('   ✓ 03-worklist.png');

  // ── 4. Cases ───────────────────────────────────────────────────────────
  console.log('4. Cases...');
  await navigateTo('/portal/cases');
  await page.screenshot({ path: path.join(OUT, '04-cases.png') });
  console.log('   ✓ 04-cases.png');

  // ── 5. SLA Dashboard ───────────────────────────────────────────────────
  console.log('5. SLA Dashboard...');
  await navigateTo('/portal/sla-dashboard');
  await page.screenshot({ path: path.join(OUT, '05-sla-dashboard.png') });
  console.log('   ✓ 05-sla-dashboard.png');

  // ── 6. Flow Designer (Studio) ──────────────────────────────────────────
  console.log('6. Flow Designer...');
  await navigateTo('/studio/flow-designer');
  await page.waitForTimeout(3000);
  await page.screenshot({ path: path.join(OUT, '06-flow-designer.png') });
  console.log('   ✓ 06-flow-designer.png');

  // ── 7. Decision Table ──────────────────────────────────────────────────
  console.log('7. Decision Table...');
  await navigateTo('/studio/decision-table');
  await page.waitForTimeout(2000);
  await page.screenshot({ path: path.join(OUT, '07-decision-table.png') });
  console.log('   ✓ 07-decision-table.png');

  // ── 8. Security Designer ───────────────────────────────────────────────
  console.log('8. Security Designer...');
  await navigateTo('/studio/security-designer');
  await page.waitForTimeout(2000);
  await page.screenshot({ path: path.join(OUT, '08-security-designer.png') });
  console.log('   ✓ 08-security-designer.png');

  await browser.close();
  console.log('\nDone! Screenshots saved to docs/screenshots/');
}

run().catch(err => {
  console.error('Error:', err.message);
  process.exit(1);
});
