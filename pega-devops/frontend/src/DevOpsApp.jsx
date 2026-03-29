import React, { Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import { routes } from './routes'

export default function DevOpsApp() {
  return (
    <Suspense fallback={<div style={{ padding: '2rem', color: '#94a3b8' }}>Loading DevOps...</div>}>
      <Routes>
        {routes.map((r) => (
          <Route key={r.path} path={r.path} element={r.element} />
        ))}
      </Routes>
    </Suspense>
  )
}
