import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { slaApi } from '../api/slaApi'

const STATUS_COLOR = { ACTIVE: '#22c55e', PAUSED: '#f59e0b', COMPLETED: '#6366f1', BREACHED: '#ef4444' }

const S = {
  page: { padding: '2rem', background: '#0f172a', minHeight: '100vh' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' },
  title: { color: '#f1f5f9', fontWeight: 800, fontSize: '1.5rem', margin: 0 },
  btn: { padding: '0.5rem 1.25rem', background: '#6366f1', border: 'none', borderRadius: '0.5rem', color: '#fff', fontWeight: 700, cursor: 'pointer' },
  card: { background: '#1e293b', border: '1px solid #334155', borderRadius: '0.75rem', padding: '1rem 1.25rem', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' },
  name: { color: '#f1f5f9', fontWeight: 600 },
  meta: { color: '#64748b', fontSize: '0.8rem', marginTop: '0.2rem' },
  muted: { color: '#64748b' },
  err: { color: '#f87171' },
}

export default function SLAListPage() {
  const [defs, setDefs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    slaApi.listDefinitions()
      .then((r) => setDefs(r.data?.content || r.data || []))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div style={S.page}>
      <div style={S.header}>
        <h1 style={S.title}>⏱ SLA Definitions</h1>
        <button style={S.btn}>+ New SLA</button>
      </div>
      {loading && <p style={S.muted}>Đang tải...</p>}
      {error && <p style={S.err}>Lỗi: {error}</p>}
      <div>
        {defs.map((d) => (
          <div key={d.id} style={S.card} onClick={() => navigate(`/studio/sla/${d.id}`)}>
            <div>
              <div style={S.name}>{d.name || d.id}</div>
              <div style={S.meta}>Goal: {d.goalInterval || '—'} · Deadline: {d.deadlineInterval || '—'}</div>
            </div>
            <span style={{ padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 700, background: `${STATUS_COLOR[d.status] || '#64748b'}20`, color: STATUS_COLOR[d.status] || '#64748b' }}>
              {d.status || 'ACTIVE'}
            </span>
          </div>
        ))}
        {!loading && defs.length === 0 && <p style={S.muted}>Chưa có SLA definition nào.</p>}
      </div>
    </div>
  )
}
