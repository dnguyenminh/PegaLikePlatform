import { useEffect, useState } from 'react'
import { securityApi } from '../api/securityApi'

const S = {
  page: { padding: '2rem', background: '#0f172a', minHeight: '100vh' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' },
  title: { color: '#f1f5f9', fontWeight: 800, fontSize: '1.5rem', margin: 0 },
  btn: { padding: '0.5rem 1.25rem', background: '#6366f1', border: 'none', borderRadius: '0.5rem', color: '#fff', fontWeight: 700, cursor: 'pointer' },
  card: { background: '#1e293b', border: '1px solid #334155', borderRadius: '0.75rem', padding: '1.25rem', marginBottom: '0.75rem' },
  name: { color: '#f1f5f9', fontWeight: 700, marginBottom: '0.4rem' },
  desc: { color: '#64748b', fontSize: '0.85rem', marginBottom: '0.75rem' },
  tags: { display: 'flex', flexWrap: 'wrap', gap: '0.4rem' },
  tag: { padding: '0.2rem 0.6rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 600, background: '#6366f120', color: '#6366f1' },
  muted: { color: '#64748b' },
  err: { color: '#f87171' },
}

export default function AccessGroupPage() {
  const [groups, setGroups] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    securityApi.listAccessGroups()
      .then((r) => setGroups(r.data?.content || r.data || []))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div style={S.page}>
      <div style={S.header}>
        <h1 style={S.title}>🛡️ Access Groups</h1>
        <button style={S.btn}>+ Tạo Access Group</button>
      </div>
      {loading && <p style={S.muted}>Đang tải...</p>}
      {error && <p style={S.err}>Lỗi: {error}</p>}
      <div>
        {groups.map((g) => (
          <div key={g.id} style={S.card}>
            <div style={S.name}>{g.name || g.id}</div>
            <div style={S.desc}>{g.description || 'Không có mô tả'}</div>
            <div style={S.tags}>
              {(g.roles || g.privileges || []).map((r) => (
                <span key={r} style={S.tag}>{r}</span>
              ))}
              {(!g.roles && !g.privileges) && <span style={{ color: '#64748b', fontSize: '0.8rem' }}>Chưa có roles</span>}
            </div>
          </div>
        ))}
        {!loading && groups.length === 0 && <p style={S.muted}>Chưa có access group nào.</p>}
      </div>
    </div>
  )
}
