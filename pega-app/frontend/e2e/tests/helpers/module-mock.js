/**
 * Helper để mock module chunk loading cho shell.
 *
 * Vì module chunks chỉ tồn tại sau khi build (./gradlew buildAllFrontends),
 * trong E2E tests ta mock chunk bằng cách serve nội dung thật từ source.
 *
 * Cách tiếp cận: intercept /ui/modules/<id>/<id>-module.js
 * và trả về một stub component đơn giản để shell không bị lỗi 404.
 *
 * Để test nội dung thật của module pages, dùng mockModuleWithContent()
 * với HTML stub có đủ elements cần test.
 */

/**
 * Mock module chunk với stub component tối giản.
 * Shell sẽ load được nhưng content area chỉ hiển thị placeholder.
 */
export async function mockModuleChunk(page, moduleId) {
  await page.route(`/ui/modules/${moduleId}/${moduleId}-module.js`, (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/javascript',
      body: `
        import React from 'react'
        export default function ${moduleId.charAt(0).toUpperCase() + moduleId.slice(1)}App() {
          return React.createElement('div', { 'data-module': '${moduleId}' }, 'Module ${moduleId} loaded')
        }
        export const routes = []
        export const navItems = []
      `,
    })
  )
}

/**
 * API base URL dùng trong module axios clients.
 * Các module dùng http://localhost:8080/api/v1 (full URL, không phải relative).
 */
export const MODULE_API_BASE = 'http://localhost:8080/api/v1'
