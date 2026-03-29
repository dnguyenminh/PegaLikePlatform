import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { workflowApi } from '../api/workflowApi'

const shell = () => typeof window !== 'undefined' && window.__BPM_SHELL__

const S = {
  page: { padding: '2rem', minHeight: '100%' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' },
  title: { color: 'var(--text-primary, #f1f5f9)', fontWeight: 800, fontSize: '1.5rem', margin: 0 },
  btn: { padding: '0.5rem 1.25rem', background: 'var(--accent, #6366f1)', border: 'none', borderRadius: '0.5rem', color: '#fff', fontWeight: 700, cursor: 'pointer' },
  card: { background: 'var(--bg-surface, #1e293b)', border: '1px solid var(--border-light, #334155)', borderRadius: '0.75rem', padding: '1rem 1.25rem', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem', transition: 'border-color 0.15s' },
  name: { color: 'var(--text-primary, #f1f5f9)', fontWeight: 600 },
  meta: { color: 'var(--text-muted, #64748b)', fontSize: '0.8rem', marginTop: '0.2rem' },
  muted: { color: 'var(--text-muted, #64748b)' },
  err: { color: 'var(--error, #f87171)' },
}

export default function FlowListPage() {
  const [flows, setFlows] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    shell()?.setBreadcrumb([
      { label: 'Studio', path: '/studio' },
      { label: 'Flows' },
    ])
    workflowApi.list()
      .then((r) => setFlows(r.data?.content || r.data || []))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
    return () => shell()?.clearBreadcrumb()
  }, [])

  const openFlow = (f) => {
    shell()?.openTab({
      id: `flow-${f.id}`,
      label: f.name || f.id,
      icon: '🔀',
      path: `/studio/flows/${f.id}`,
    })
    navigate(`/studio/flows/${f.id}`)
  }

  const createNew = () => {
    shell()?.openTab({
      id: 'flow-new',
      label: 'New Flow',
      icon: '🔀',
      path: '/studio/flows/new',
    })
    navigate('/studio/flows/new')
  }

  return (
    <div style={S.page}>
      <div style={S.header}>
        <h1 style={S.title}>🔄 Flows</h1>
        <button style={S.btn} onClick={createNew}>+ Tạo Flow</button>
      </div>
      {loading && <p style={S.muted}>Đang tải...</p>}
      {error && <p style={S.err}>Lỗi: {error}</p>}
      <div>
        {flows.map((f) => (
          <div key={f.id} style={S.card} onClick={() => openFlow(f)}
            onMouseEnter={(e) => e.currentTarget.style.borderColor = '#6366f1'}
            onMouseLeave={(e) => e.currentTarget.style.borderColor = '#334155'}>
            <div>
              <div style={S.name}>{f.name || f.id}</div>
              <div style={S.meta}>{f.description || 'Flow definition'} · v{f.version || 1}</div>
            </div>
            <span style={{ color: '#6366f1', fontSize: '0.8rem', fontWeight: 600 }}>{f.status || 'ACTIVE'}</span>
          </div>
        ))}
        {!loading && flows.length === 0 && <p style={S.muted}>Chưa có flow nào.</p>}
      </div>
    </div>
  )
}
