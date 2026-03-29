import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function DecisionTreeListPage() {
  const navigate = useNavigate()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('/api/v1/rules?ruleType=Rule-Declare-DecisionTree&size=100')
      .then(r => r.json())
      .then(data => setItems(data?.content || (Array.isArray(data) ? data : [])))
      .catch(e => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div style={S.page}>
      <div style={S.header}>
        <h1 style={S.title}>🌳 Decision Trees</h1>
        <button style={S.btnP} onClick={() => navigate('/studio/decisions/trees/new')}>+ New</button>
      </div>
      {loading && <p style={S.muted}>Loading...</p>}
      {error && <p style={S.err}>Error: {error}</p>}
      {!loading && !error && items.length === 0 && <p style={S.muted}>No decision trees found.</p>}
      {items.length > 0 && (
        <table style={S.table}>
          <thead><tr>{['Name', 'Applies To', 'Version', 'Status'].map(h => <th key={h} style={S.th}>{h}</th>)}</tr></thead>
          <tbody>
            {items.map((r, i) => (
              <tr key={r.id || i} style={S.tr} onClick={() => navigate(`/studio/decisions/trees/${encodeURIComponent(r.name)}`)}>
                <td style={{ ...S.td, color: '#6366f1', fontWeight: 600 }}>{r.name}</td>
                <td style={S.td}>{r.appliesTo || '—'}</td>
                <td style={S.td}>{r.version || '—'}</td>
                <td style={S.td}><span style={{ ...S.badge, background: r.status === 'AVAILABLE' ? '#14532d' : '#1e293b', color: r.status === 'AVAILABLE' ? '#4ade80' : '#94a3b8' }}>{r.status || 'DRAFT'}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

const S = {
  page: { padding: '1.5rem 2rem', background: '#0f172a', minHeight: '100vh', color: '#f1f5f9' },
  header: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' },
  title: { fontWeight: 800, fontSize: '1.4rem', margin: 0 },
  btnP: { padding: '0.45rem 1rem', background: '#6366f1', color: '#fff', border: 'none', borderRadius: '0.5rem', fontWeight: 600, cursor: 'pointer', fontSize: '0.85rem' },
  table: { width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' },
  th: { textAlign: 'left', padding: '0.6rem 0.75rem', color: '#64748b', borderBottom: '2px solid #334155', fontSize: '0.72rem', textTransform: 'uppercase', fontWeight: 700 },
  tr: { borderBottom: '1px solid #1e293b', cursor: 'pointer' },
  td: { padding: '0.6rem 0.75rem', color: '#e2e8f0' },
  badge: { padding: '0.15rem 0.5rem', borderRadius: '0.3rem', fontSize: '0.7rem', fontWeight: 700 },
  muted: { color: '#64748b', fontSize: '0.85rem' },
  err: { color: '#f87171', fontSize: '0.85rem' },
}
