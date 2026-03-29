import { useNavigate } from 'react-router-dom'

const S = {
  page: { padding: '2rem', background: '#0f172a', minHeight: '100vh' },
  title: { color: '#f1f5f9', fontWeight: 800, fontSize: '1.5rem', margin: '0 0 0.5rem' },
  sub: { color: '#64748b', fontSize: '0.9rem', marginBottom: '2rem' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' },
  card: {
    background: '#1e293b', border: '1px solid #334155', borderRadius: '0.75rem',
    padding: '1.5rem', cursor: 'pointer', transition: 'border-color 0.2s',
  },
  cardIcon: { fontSize: '2rem', marginBottom: '0.75rem' },
  cardTitle: { color: '#f1f5f9', fontWeight: 700, fontSize: '1rem', marginBottom: '0.35rem' },
  cardDesc: { color: '#64748b', fontSize: '0.85rem', lineHeight: 1.5 },
}

const cards = [
  { icon: '🔄', title: 'Data Transforms', desc: 'Design data mapping with Set, Append, Remove, Apply-DataTransform actions.', path: '/transforms' },
  { icon: '📄', title: 'Data Pages', desc: 'Configure data pages with scope, refresh strategy, and data sources.', path: '/pages' },
  { icon: '🗄️', title: 'Class Inventory', desc: 'Browse class hierarchy, properties, rules, and inheritance chains.', path: '/classes' },
]

export default function DataHomePage() {
  const navigate = useNavigate()

  return (
    <div style={S.page}>
      <h1 style={S.title}>📦 Data Model</h1>
      <p style={S.sub}>Manage data transforms, data pages, and class definitions.</p>
      <div style={S.grid}>
        {cards.map((c) => (
          <div
            key={c.path}
            style={S.card}
            onClick={() => navigate(c.path)}
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = '#6366f1')}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = '#334155')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && navigate(c.path)}
          >
            <div style={S.cardIcon}>{c.icon}</div>
            <div style={S.cardTitle}>{c.title}</div>
            <div style={S.cardDesc}>{c.desc}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
