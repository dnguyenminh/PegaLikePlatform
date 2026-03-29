import { useEffect, useState } from 'react'
import { slaApi } from '../api/slaApi'

const STATUS_COLOR = { MET: '#22c55e', BREACHED: '#ef4444', AT_RISK: '#f59e0b', RUNNING: '#6366f1' }

const S = {
  page: { padding: '2rem', background: '#0f172a', minHeight: '100vh' },
  title: { color: '#f1f5f9', fontWeight: 800, fontSize: '1.5rem', margin: '0 0 1.5rem' },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '1rem', marginBottom: '2rem' },
  statCard: { background: '#1e293b', border: '1px solid #334155', borderRadius: '0.75rem', padding: '1.25rem', textAlign: 'center' },
  statNum: { fontSize: '2rem', fontWeight: 800, marginBottom: '0.25rem' },
  statLabel: { color: '#64748b', fontSize: '0.8rem' },
  card: { background: '#1e293b', border: '1px solid #334155', borderRadius: '0.75rem', padding: '1rem 1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' },
  name: { color: '#f1f5f9', fontWeight: 600 },
  meta: { color: '#64748b', fontSize: '0.8rem', marginTop: '0.2rem' },
  muted: { color: '#64748b' },
  err: { color: '#f87171' },
}

export default function SLADashboardPage() {
  const [instances, setInstances] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    slaApi.listInstances()
      .then((r) => setInstances(r.data?.content || r.data || []))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  const stats = {
    total: instances.length,
    met: instances.filter((i) => i.status === 'MET').length,
    breached: instances.filter((i) => i.status === 'BREACHED').length,
    atRisk: instances.filter((i) => i.status === 'AT_RISK').length,
  }

  return (
    <div style={S.page}>
      <h1 style={S.title}>⏱️ SLA Dashboard</h1>
      <div style={S.statsGrid}>
        {[['Total', stats.total, '#f1f5f9'], ['Met', stats.met, '#22c55e'], ['Breached', stats.breached, '#ef4444'], ['At Risk', stats.atRisk, '#f59e0b']].map(([label, num, color]) => (
          <div key={label} style={S.statCard}>
            <div style={{ ...S.statNum, color }}>{num}</div>
            <div style={S.statLabel}>{label}</div>
          </div>
        ))}
      </div>
      {loading && <p style={S.muted}>Đang tải...</p>}
      {error && <p style={S.err}>Lỗi: {error}</p>}
      <div>
        {instances.map((inst) => (
          <div key={inst.id} style={S.card}>
            <div>
              <div style={S.name}>{inst.id}</div>
              <div style={S.meta}>{inst.definitionId || inst.slaName} · {inst.caseId || '—'}</div>
            </div>
            <span style={{ padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 700, background: `${STATUS_COLOR[inst.status] || '#64748b'}20`, color: STATUS_COLOR[inst.status] || '#64748b' }}>
              {inst.status}
            </span>
          </div>
        ))}
        {!loading && instances.length === 0 && <p style={S.muted}>Chưa có SLA instance nào.</p>}
      </div>
    </div>
  )
}
