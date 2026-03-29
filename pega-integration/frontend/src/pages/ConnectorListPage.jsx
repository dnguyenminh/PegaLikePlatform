import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { integrationApi } from '../api/integrationApi'

const TYPE_COLOR = { REST: '#22c55e', SOAP: '#f59e0b', SQL: '#6366f1', Kafka: '#ec4899', File: '#64748b', Email: '#0ea5e9' }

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

export default function ConnectorListPage() {
  const [connectors, setConnectors] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    integrationApi.list()
      .then((r) => setConnectors(r.data?.content || r.data || []))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div style={S.page}>
      <div style={S.header}>
        <h1 style={S.title}>🔌 Connectors</h1>
        <button style={S.btn}>+ Tạo Connector</button>
      </div>
      {loading && <p style={S.muted}>Đang tải...</p>}
      {error && <p style={S.err}>Lỗi: {error}</p>}
      <div>
        {connectors.map((c) => (
          <div key={c.id} style={S.card} onClick={() => navigate(`/studio/integration/${c.id}`)}>
            <div>
              <div style={S.name}>{c.name || c.id}</div>
              <div style={S.meta}>{c.description || c.url || '—'}</div>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <span style={{ padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 700, background: `${TYPE_COLOR[c.type] || '#64748b'}20`, color: TYPE_COLOR[c.type] || '#64748b' }}>
                {c.type || 'REST'}
              </span>
              <button
                style={{ padding: '0.25rem 0.75rem', background: '#334155', border: 'none', borderRadius: '0.4rem', color: '#f1f5f9', cursor: 'pointer', fontSize: '0.8rem' }}
                onClick={(e) => { e.stopPropagation(); navigate(`/studio/integration/${c.id}/test`) }}
              >
                Test
              </button>
            </div>
          </div>
        ))}
        {!loading && connectors.length === 0 && <p style={S.muted}>Chưa có connector nào.</p>}
      </div>
    </div>
  )
}
