import React, { Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import { routes } from './routes'

export default function StudioApp() {
  return (
    <Suspense fallback={<div style={{ padding: '2rem', color: '#94a3b8' }}>Đang tải Studio...</div>}>
      <Routes>
        {routes.map((r) => (
          <Route key={r.path} path={r.path} element={r.element} />
        ))}
        <Route path="*" element={
          <div style={{ padding: '2rem', color: '#94a3b8' }}>
            <p>Chọn một rule từ danh sách để mở designer.</p>
          </div>
        } />
      </Routes>
    </Suspense>
  )
}
