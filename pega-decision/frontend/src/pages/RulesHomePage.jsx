import { useNavigate } from 'react-router-dom'

const CARDS = [
  { title: 'Decision Tables', icon: '📊', desc: 'Bảng quyết định dạng điều kiện/hành động', path: '/studio/decisions/tables/new' },
  { title: 'Decision Trees',  icon: '🌳', desc: 'Cây quyết định phân nhánh',               path: '/studio/decisions/trees/new' },
  { title: 'When Rules',      icon: '❓', desc: 'Điều kiện boolean đơn giản',               path: '/studio/decisions/when/new' },
]

const S = {
  page: { padding: '2rem', background: '#0f172a', minHeight: '100vh' },
  title: { color: '#f1f5f9', fontWeight: 800, fontSize: '1.5rem', margin: '0 0 1.5rem' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1rem' },
  card: { background: '#1e293b', border: '1px solid #334155', borderRadius: '0.75rem', padding: '1.5rem', cursor: 'pointer', transition: 'border-color 0.2s' },
  icon: { fontSize: '2rem', marginBottom: '0.75rem' },
  name: { color: '#f1f5f9', fontWeight: 700, marginBottom: '0.4rem' },
  desc: { color: '#64748b', fontSize: '0.85rem' },
}

export default function RulesHomePage() {
  const navigate = useNavigate()
  return (
    <div style={S.page}>
      <h1 style={S.title}>⚖️ Business Rules</h1>
      <div style={S.grid}>
        {CARDS.map((c) => (
          <div
            key={c.title}
            style={S.card}
            onClick={() => navigate(c.path)}
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = '#6366f1')}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = '#334155')}
          >
            <div style={S.icon}>{c.icon}</div>
            <div style={S.name}>{c.title}</div>
            <div style={S.desc}>{c.desc}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
