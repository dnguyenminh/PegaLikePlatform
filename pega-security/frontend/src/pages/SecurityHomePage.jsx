import { useNavigate } from 'react-router-dom'

const CARDS = [
  { title: 'Access Roles', icon: '🛡️', desc: 'Manage roles and permissions matrix', path: '/studio/security/roles/list' },
  { title: 'Privileges', icon: '🔑', desc: 'Define privilege tokens for special actions', path: '/studio/security/privileges' },
]

const S = {
  page: { padding: '2rem', background: '#0f172a', minHeight: '100vh' },
  title: { color: '#f1f5f9', fontWeight: 800, fontSize: '1.5rem', margin: '0 0 1.5rem' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1rem' },
  card: { background: '#1e293b', border: '1px solid #334155', borderRadius: '0.75rem', padding: '1.5rem', cursor: 'pointer' },
  icon: { fontSize: '2rem', marginBottom: '0.75rem' },
  name: { color: '#f1f5f9', fontWeight: 700, marginBottom: '0.4rem' },
  desc: { color: '#64748b', fontSize: '0.85rem' },
}

export default function SecurityHomePage() {
  const navigate = useNavigate()
  return (
    <div style={S.page}>
      <h1 style={S.title}>🔒 Security Designer</h1>
      <div style={S.grid}>
        {CARDS.map((c) => (
          <div key={c.title} style={S.card} onClick={() => navigate(c.path)}>
            <div style={S.icon}>{c.icon}</div>
            <div style={S.name}>{c.title}</div>
            <div style={S.desc}>{c.desc}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
