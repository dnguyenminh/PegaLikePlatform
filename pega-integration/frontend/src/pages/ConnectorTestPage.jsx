import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { integrationApi } from '../api/integrationApi'

const S = {
  page: { padding: '2rem', background: '#0f172a', minHeight: '100vh' },
  title: { color: '#f1f5f9', fontWeight: 800, fontSize: '1.5rem', margin: '0 0 1.5rem' },
  grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' },
  box: { background: '#1e293b', border: '1px solid #334155', borderRadius: '0.75rem', padding: '1.25rem' },
  label: { color: '#64748b', fontSize: '0.8rem', marginBottom: '0.5rem' },
  textarea: { width: '100%', minHeight: '200px', background: '#0f172a', border: '1px solid #334155', borderRadius: '0.5rem', color: '#f1f5f9', padding: '0.75rem', fontFamily: 'monospace', fontSize: '0.85rem', boxSizing: 'border-box', resize: 'vertical' },
  input: { width: '100%', padding: '0.5rem 0.75rem', background: '#0f172a', border: '1px solid #334155', borderRadius: '0.5rem', color: '#f1f5f9', fontSize: '0.9rem', boxSizing: 'border-box', marginBottom: '0.75rem' },
  btn: { padding: '0.5rem 1.25rem', background: '#6366f1', border: 'none', borderRadius: '0.5rem', color: '#fff', fontWeight: 700, cursor: 'pointer', marginTop: '0.75rem' },
  pre: { color: '#a5f3fc', fontFamily: 'monospace', fontSize: '0.85rem', whiteSpace: 'pre-wrap', margin: 0, minHeight: '200px' },
  err: { color: '#f87171' },
  success: { color: '#22c55e', fontSize: '0.8rem', marginBottom: '0.5rem' },
}

export default function ConnectorTestPage() {
  const { id } = useParams()
  const [method, setMethod] = useState('GET')
  const [body, setBody] = useState('{}')
  const [response, setResponse] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleTest = () => {
    setLoading(true)
    setError(null)
    integrationApi.test(id)
      .then((r) => setResponse(r.data))
      .catch((e) => { setError(e.message); setResponse(null) })
      .finally(() => setLoading(false))
  }

  const handleInvoke = () => {
    setLoading(true)
    setError(null)
    try {
      const data = JSON.parse(body)
      integrationApi.invoke(id, method, data)
        .then((r) => setResponse(r.data))
        .catch((e) => { setError(e.message); setResponse(null) })
        .finally(() => setLoading(false))
    } catch (e) {
      setError('JSON không hợp lệ')
      setLoading(false)
    }
  }

  return (
    <div style={S.page}>
      <h1 style={S.title}>🧪 Test Connector — {id}</h1>
      <div style={{ marginBottom: '1rem', display: 'flex', gap: '0.75rem' }}>
        <button style={S.btn} onClick={handleTest} disabled={loading}>Ping / Test Connection</button>
      </div>
      <div style={S.grid}>
        <div style={S.box}>
          <div style={S.label}>Method</div>
          <input style={S.input} value={method} onChange={(e) => setMethod(e.target.value)} placeholder="GET, POST, ..." />
          <div style={S.label}>Request Body (JSON)</div>
          <textarea style={S.textarea} value={body} onChange={(e) => setBody(e.target.value)} />
          <button style={S.btn} onClick={handleInvoke} disabled={loading}>
            {loading ? 'Đang gọi...' : '▶ Invoke'}
          </button>
          {error && <p style={S.err}>{error}</p>}
        </div>
        <div style={S.box}>
          <div style={S.label}>Response</div>
          <pre style={S.pre}>{response ? JSON.stringify(response, null, 2) : '// Chưa có response'}</pre>
        </div>
      </div>
    </div>
  )
}
