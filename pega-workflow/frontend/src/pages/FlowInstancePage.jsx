import { useEffect, useState } from 'react'
import { workflowApi } from '../api/workflowApi'

const shell = () => typeof window !== 'undefined' && window.__BPM_SHELL__
const STATUS_COLOR = { RUNNING: '#22c55e', COMPLETED: '#6366f1', FAILED: '#ef4444', SUSPENDED: '#f59e0b' }

const S = {
  page: { padding: '2rem', minHeight: '100%' },
  title: { color: 'var(--text-primary, #f1f5f9)', fontWeight: 800, fontSize: '1.5rem', margin: '0 0 1.5rem' },
  card: { background: 'var(--bg-surface, #1e293b)', border: '1px solid var(--border-light, #334155)', borderRadius: '0.75rem', padding: '1rem 1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' },
  name: { color: 'var(--text-primary, #f1f5f9)', fontWeight: 600 },
  meta: { color: 'var(--text-muted, #64748b)', fontSize: '0.8rem', marginTop: '0.2rem' },
  muted: { color: 'var(--text-muted, #64748b)' },
  err: { color: 'var(--error, #f87171)' },
}

export default function FlowInstancePage() {
  const [instances, setInstances] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    shell()?.setBreadcrumb([
      { label: 'Studio', path: '/studio' },
      { label: 'Flows', path: '/studio/flows' },
      { label: 'Instances' },
    ])
    workflowApi.listInstances()
      .then((r) => setInstances(r.data?.content || r.data || []))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
    return () => shell()?.clearBreadcrumb()
  }, [])

  return (
    <div style={S.page}>
      <h1 style={S.title}>🔄 Flow Instances</h1>
      {loading && <p style={S.muted}>Đang tải...</p>}
      {error && <p style={S.err}>Lỗi: {error}</p>}
      <div>
        {instances.map((inst) => (
          <div key={inst.id} style={S.card}>
            <div>
              <div style={S.name}>{inst.id}</div>
              <div style={S.meta}>{inst.flowId || inst.flowName} · {inst.currentStep || 'N/A'}</div>
            </div>
            <span style={{ padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 700, background: `${STATUS_COLOR[inst.status] || '#64748b'}20`, color: STATUS_COLOR[inst.status] || '#64748b' }}>
              {inst.status}
            </span>
          </div>
        ))}
        {!loading && instances.length === 0 && <p style={S.muted}>Chưa có instance nào.</p>}
      </div>
    </div>
  )
}
