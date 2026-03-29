/**
 * Mock manifest response — dùng khi chạy E2E mà không cần Spring Boot.
 * Intercept /api/ui/manifest và trả về manifest tĩnh.
 */
export const MOCK_MANIFEST = {
  modules: [
    {
      moduleId: 'case',
      displayName: 'Case Management',
      icon: '💼',
      order: 1,
      assetPath: '/ui/modules/case/',
      entryPoint: 'case-module.js',
      navItems: [{ label: 'Cases', path: '/cases', icon: '💼' }],
      routes: [{ path: '/cases/*', component: 'CaseApp' }],
    },
    {
      moduleId: 'workflow',
      displayName: 'Workflow',
      icon: '🔄',
      order: 2,
      assetPath: '/ui/modules/workflow/',
      entryPoint: 'workflow-module.js',
      navItems: [{ label: 'Flows', path: '/workflow', icon: '🔄' }],
      routes: [{ path: '/workflow/*', component: 'WorkflowApp' }],
    },
    {
      moduleId: 'decision',
      displayName: 'Business Rules',
      icon: '⚖️',
      order: 3,
      assetPath: '/ui/modules/decision/',
      entryPoint: 'decision-module.js',
      navItems: [{ label: 'Rules', path: '/rules', icon: '⚖️' }],
      routes: [{ path: '/rules/*', component: 'DecisionApp' }],
    },
    {
      moduleId: 'sla',
      displayName: 'SLA Management',
      icon: '⏱️',
      order: 6,
      assetPath: '/ui/modules/sla/',
      entryPoint: 'sla-module.js',
      navItems: [{ label: 'SLA', path: '/sla', icon: '⏱️' }],
      routes: [{ path: '/sla/*', component: 'SLAApp' }],
    },
  ],
  allNavItems: [
    { label: 'Cases', path: '/cases', icon: '💼' },
    { label: 'Flows', path: '/workflow', icon: '🔄' },
    { label: 'Rules', path: '/rules', icon: '⚖️' },
    { label: 'SLA', path: '/sla', icon: '⏱️' },
  ],
}

/**
 * Setup route intercept cho manifest API.
 * Gọi trong beforeEach hoặc test setup.
 */
export async function mockManifest(page) {
  await page.route('/api/ui/manifest', (route) => {
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(MOCK_MANIFEST),
    })
  })
}
