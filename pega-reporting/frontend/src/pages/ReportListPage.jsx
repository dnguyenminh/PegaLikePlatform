import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { reportingApi } from '../api/reportingApi'

const TYPE_COLOR = { REPORT: '#6366f1', DASHBOARD: '#22c55e', SUMMARY: '#f59e0b' }

const S = {
  page: { padding: '2rem', background: '#0f172a', minHeight: '100vh' },
  title: { color: '#f1f5f9', fontWeight: 800, fontSize: '1.5rem', margin: '0 0 1.5rem' },
  card: { background: '#1e293b', border: '1px solid #334155', borderRadius: '0.75rem', padding: '1rem 1.25rem', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' },
  name: { color: '#f1f5f9', fontWeight: 600 },
  meta: { color: '#64748b', fontSize: '0.8rem', marginTop: '0.2rem' },
  muted: { color: '#64748b' },
  err: { color: '#f87171' },
}

export default function ReportListPage() {
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    reportingApi.listReports()
      .then((r) => setReports(r.data?.content || r.data || []))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  const handleClick = (r) => {
    navigate(`/studio/reports/${r.id}`)
  }

  return (
    <div style={S.page}>
      <h1 style={S.title}>📊 Reports & Dashboards</h1>
      {loading && <p style={S.muted}>Đang tải...</p>}
      {error && <p style={S.err}>Lỗi: {error}</p>}
      <div>
        {reports.map((r) => (
          <div key={r.id} style={S.card} onClick={() => handleClick(r)}>
            <div>
              <div style={S.name}>{r.name || r.id}</div>
              <div style={S.meta}>{r.description || '—'} · {r.lastRun ? new Date(r.lastRun).toLocaleDateString('vi-VN') : 'Chưa chạy'}</div>
            </div>
            <span style={{ padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 700, background: `${TYPE_COLOR[r.type] || '#64748b'}20`, color: TYPE_COLOR[r.type] || '#64748b' }}>
              {r.type || 'REPORT'}
            </span>
          </div>
        ))}
        {!loading && reports.length === 0 && <p style={S.muted}>Chưa có report nào.</p>}
      </div>
    </div>
  )
}
