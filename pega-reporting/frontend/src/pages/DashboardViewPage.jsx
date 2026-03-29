import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { reportingApi } from '../api/reportingApi'

const S = {
  page: { padding: '2rem', background: '#0f172a', minHeight: '100vh' },
  title: { color: '#f1f5f9', fontWeight: 800, fontSize: '1.5rem', margin: '0 0 1.5rem' },
  kpiGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '1rem', marginBottom: '2rem' },
  kpiCard: { background: '#1e293b', border: '1px solid #334155', borderRadius: '0.75rem', padding: '1.25rem' },
  kpiLabel: { color: '#64748b', fontSize: '0.8rem', marginBottom: '0.4rem' },
  kpiValue: { color: '#f1f5f9', fontWeight: 800, fontSize: '1.75rem' },
  kpiChange: { fontSize: '0.8rem', marginTop: '0.25rem' },
  chartsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1rem' },
  chartCard: { background: '#1e293b', border: '1px solid #334155', borderRadius: '0.75rem', padding: '1.25rem' },
  chartTitle: { color: '#94a3b8', fontWeight: 700, fontSize: '0.9rem', marginBottom: '1rem' },
  chartPlaceholder: { height: '160px', background: '#0f172a', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#334155', fontSize: '0.85rem' },
  muted: { color: '#64748b' },
  err: { color: '#f87171' },
}

const DEFAULT_KPIS = [
  { label: 'Total Cases', value: '—', change: null },
  { label: 'Open Cases', value: '—', change: null },
  { label: 'SLA Met %', value: '—', change: null },
  { label: 'Avg Resolution', value: '—', change: null },
]

export default function DashboardViewPage() {
  const { id } = useParams()
  const [dashboard, setDashboard] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    reportingApi.getDashboard(id)
      .then((r) => setDashboard(r.data))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [id])

  const kpis = dashboard?.kpis || DEFAULT_KPIS
  const charts = dashboard?.charts || [
    { title: 'Cases by Status', type: 'bar' },
    { title: 'SLA Trend', type: 'line' },
    { title: 'Cases by Type', type: 'pie' },
    { title: 'Resolution Time', type: 'histogram' },
  ]

  return (
    <div style={S.page}>
      <h1 style={S.title}>📊 {dashboard?.name || id}</h1>
      {loading && <p style={S.muted}>Đang tải dashboard...</p>}
      {error && <p style={S.err}>Lỗi: {error}</p>}
      <div style={S.kpiGrid}>
        {kpis.map((kpi, i) => (
          <div key={i} style={S.kpiCard}>
            <div style={S.kpiLabel}>{kpi.label}</div>
            <div style={S.kpiValue}>{kpi.value}</div>
            {kpi.change !== null && kpi.change !== undefined && (
              <div style={{ ...S.kpiChange, color: kpi.change >= 0 ? '#22c55e' : '#ef4444' }}>
                {kpi.change >= 0 ? '▲' : '▼'} {Math.abs(kpi.change)}%
              </div>
            )}
          </div>
        ))}
      </div>
      <div style={S.chartsGrid}>
        {charts.map((chart, i) => (
          <div key={i} style={S.chartCard}>
            <div style={S.chartTitle}>{chart.title}</div>
            <div style={S.chartPlaceholder}>[ {chart.type} chart ]</div>
          </div>
        ))}
      </div>
    </div>
  )
}
