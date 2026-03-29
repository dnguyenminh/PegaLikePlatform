import React, { useEffect, useState } from 'react'
import { ManifestContext } from './ManifestContext'

/**
 * Fetch UIManifest từ Spring Boot khi app khởi động.
 * Manifest chứa danh sách modules, routes, navItems được
 * tổng hợp từ tất cả UIModule beans trong classpath.
 */
export function ManifestProvider({ children }) {
  const [manifest, setManifest] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    // Zustand persist stores state as JSON under 'bpm-auth-storage'
    let token = null
    try {
      const stored = localStorage.getItem('bpm-auth-storage')
      if (stored) token = JSON.parse(stored)?.state?.accessToken
    } catch (_) {}
    fetch('/api/ui/manifest', {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    })
      .then((r) => {
        if (r.status === 401 || r.status === 403) {
          // Token expired or invalid — clear stale auth and redirect to login
          localStorage.removeItem('bpm-auth-storage')
          window.location.href = '/login'
          return
        }
        if (!r.ok) throw new Error(`Manifest fetch failed: ${r.status}`)
        return r.json()
      })
      .then((data) => data && setManifest(data))
      .catch(setError)
  }, [])

  if (error) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', flexDirection: 'column', gap: '1rem' }}>
        <span style={{ fontSize: '2rem' }}>⚠️</span>
        <p style={{ color: '#f87171' }}>Không thể kết nối đến server</p>
        <p style={{ color: '#64748b', fontSize: '0.8rem' }}>{error.message}</p>
        <button onClick={() => window.location.reload()} style={{ padding: '0.5rem 1rem', background: '#6366f1', border: 'none', borderRadius: '0.5rem', color: '#fff', cursor: 'pointer' }}>
          Thử lại
        </button>
      </div>
    )
  }

  if (!manifest) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', gap: '0.75rem' }}>
        <div style={{ width: '1.5rem', height: '1.5rem', border: '3px solid #6366f1', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
        <span style={{ color: '#64748b' }}>Đang tải modules...</span>
        <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
      </div>
    )
  }

  return (
    <ManifestContext.Provider value={manifest}>
      {children}
    </ManifestContext.Provider>
  )
}
