import React, { Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import { routes } from './routes'

/**
 * Root component of the Case module.
 * Shell mounts this into ContentArea when user navigates to /studio/cases/*.
 */
export default function CaseApp() {
  return (
    <Suspense fallback={<div style={{ padding: '2rem', color: '#94a3b8' }}>Loading Cases...</div>}>
      <Routes>
        {routes.map((r) => (
          <Route key={r.path} path={r.path} element={r.element} />
        ))}
      </Routes>
    </Suspense>
  )
}
