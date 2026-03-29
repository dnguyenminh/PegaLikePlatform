import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../stores/authStore'
import { useManifest } from '../core/ManifestContext'

export default function DashboardPage() {
  const { user } = useAuthStore()
  const manifest = useManifest()
  const navigate = useNavigate()

  const modules = manifest?.modules || []

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ color: '#f1f5f9', fontWeight: 800, fontSize: '1.75rem', margin: 0 }}>
          Xin chào, {user?.username || 'User'} 👋
        </h1>
        <p style={{ color: '#64748b', marginTop: '0.25rem' }}>
          {modules.length} modules đang hoạt động
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
        {modules.map((mod) => (
          <div
            key={mod.moduleId}
            onClick={() => navigate(mod.navItems?.[0]?.path || `/${mod.moduleId}`)}
            style={{
              background: '#1e293b', border: '1px solid #334155', borderRadius: '0.75rem',
              padding: '1.5rem', cursor: 'pointer', transition: 'border-color 0.15s',
            }}
            onMouseEnter={(e) => e.currentTarget.style.borderColor = '#6366f1'}
            onMouseLeave={(e) => e.currentTarget.style.borderColor = '#334155'}
          >
            <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>{mod.icon}</div>
            <div style={{ color: '#f1f5f9', fontWeight: 700, fontSize: '0.95rem' }}>{mod.displayName}</div>
            <div style={{ color: '#64748b', fontSize: '0.75rem', marginTop: '0.25rem' }}>
              {mod.navItems?.length || 0} menu items
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
