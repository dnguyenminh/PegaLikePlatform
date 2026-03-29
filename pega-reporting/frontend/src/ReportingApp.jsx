import { Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import { routes } from './routes'

export default function ReportingApp() {
  return (
    <Suspense fallback={<div style={{ padding: '2rem', color: '#94a3b8' }}>Đang tải Reports...</div>}>
      <Routes>
        {routes.map((r) => (
          <Route key={r.path} path={r.path.replace('/studio/reports', '')} element={r.element} />
        ))}
      </Routes>
    </Suspense>
  )
}
