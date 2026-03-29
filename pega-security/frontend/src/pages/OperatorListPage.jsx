import { useEffect, useState } from 'react'
import { securityApi } from '../api/securityApi'

const ROLE_COLOR = { ADMIN: '#ef4444', MANAGER: '#f59e0b', USER: '#22c55e', READONLY: '#64748b' }

const S = {
  page: { padding: '2rem', background: '#0f172a', minHeight: '100vh' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' },
  title: { color: '#f1f5f9', fontWeight: 800, fontSize: '1.5rem', margin: 0 },
  btn: { padding: '0.5rem 1.25rem', background: '#6366f1', border: 'none', borderRadius: '0.5rem', color: '#fff', fontWeight: 700, cursor: 'pointer' },
  card: { background: '#1e293b', border: '1px solid #334155', borderRadius: '0.75rem', padding: '1rem 1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' },
  avatar: { width: '2.25rem', height: '2.25rem', borderRadius: '50%', background: '#6366f1', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: '0.9rem', marginRight: '0.75rem' },
  name: { color: '#f1f5f9', fontWeight: 600 },
  meta: { color: '#64748b', fontSize: '0.8rem', marginTop: '0.2rem' },
  muted: { color: '#64748b' },
  err: { color: '#f87171' },
}

export default function OperatorListPage() {
  const [operators, setOperators] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    securityApi.listOperators()
      .then((r) => setOperators(r.data?.content || r.data || []))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div style={S.page}>
      <div style={S.header}>
        <h1 style={S.title}>👤 Operators</h1>
        <button style={S.btn}>+ Tạo Operator</button>
      </div>
      {loading && <p style={S.muted}>Đang tải...</p>}
      {error && <p style={S.err}>Lỗi: {error}</p>}
      <div>
        {operators.map((op) => {
          const initials = (op.fullName || op.id || '?').slice(0, 2).toUpperCase()
          const role = op.role || op.accessGroup || 'USER'
          return (
            <div key={op.id} style={S.card}>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <div style={S.avatar}>{initials}</div>
                <div>
                  <div style={S.name}>{op.fullName || op.id}</div>
                  <div style={S.meta}>{op.email || op.operatorId || '—'}</div>
                </div>
              </div>
              <span style={{ padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 700, background: `${ROLE_COLOR[role] || '#64748b'}20`, color: ROLE_COLOR[role] || '#64748b' }}>
                {role}
              </span>
            </div>
          )
        })}
        {!loading && operators.length === 0 && <p style={S.muted}>Chưa có operator nào.</p>}
      </div>
    </div>
  )
}
