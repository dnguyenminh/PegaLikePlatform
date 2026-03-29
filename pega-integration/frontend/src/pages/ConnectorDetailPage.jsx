import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { integrationApi } from '../api/integrationApi'

const S = {
  page: { padding: '2rem', background: '#0f172a', minHeight: '100vh' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' },
  title: { color: '#f1f5f9', fontWeight: 800, fontSize: '1.5rem', margin: 0 },
  btn: { padding: '0.5rem 1.25rem', background: '#6366f1', border: 'none', borderRadius: '0.5rem', color: '#fff', fontWeight: 700, cursor: 'pointer' },
  box: { background: '#1e293b', border: '1px solid #334155', borderRadius: '0.75rem', padding: '1.25rem', marginBottom: '1rem' },
  sectionTitle: { color: '#94a3b8', fontWeight: 700, fontSize: '0.9rem', marginBottom: '1rem' },
  grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' },
  fieldLabel: { color: '#64748b', fontSize: '0.75rem' },
  fieldValue: { color: '#f1f5f9', fontWeight: 600 },
  pre: { color: '#a5f3fc', fontFamily: 'monospace', fontSize: '0.85rem', whiteSpace: 'pre-wrap', margin: 0 },
  muted: { color: '#64748b' },
  err: { color: '#f87171' },
}

export default function ConnectorDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [connector, setConnector] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    integrationApi.get(id)
      .then((r) => setConnector(r.data))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [id])

  return (
    <div style={S.page}>
      <div style={S.header}>
        <h1 style={S.title}>🔌 {connector?.name || id}</h1>
        <button style={S.btn} onClick={() => navigate(`/studio/integration/${id}/test`)}>🧪 Test</button>
      </div>
      {loading && <p style={S.muted}>Đang tải...</p>}
      {error && <p style={S.err}>Lỗi: {error}</p>}
      {connector && (
        <>
          <div style={S.box}>
            <div style={S.sectionTitle}>Thông tin Connector</div>
            <div style={S.grid}>
              {[['ID', connector.id], ['Tên', connector.name], ['Loại', connector.type], ['URL', connector.url || '—'], ['Timeout', connector.timeout ? `${connector.timeout}ms` : '—'], ['Trạng thái', connector.status || 'ACTIVE']].map(([k, v]) => (
                <div key={k}>
                  <div style={S.fieldLabel}>{k}</div>
                  <div style={S.fieldValue}>{v}</div>
                </div>
              ))}
            </div>
          </div>
          {connector.config && (
            <div style={S.box}>
              <div style={S.sectionTitle}>Config</div>
              <pre style={S.pre}>{JSON.stringify(connector.config, null, 2)}</pre>
            </div>
          )}
        </>
      )}
    </div>
  )
}
