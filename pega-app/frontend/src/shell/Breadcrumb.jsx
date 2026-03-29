import { useNavigate } from 'react-router-dom'
import { useBreadcrumbStore } from '../stores/breadcrumbStore'

/**
 * Breadcrumb navigation (E1.4).
 * Displays: Application → Ruleset → Class → Rule
 */
export function Breadcrumb() {
  const { items } = useBreadcrumbStore()
  const navigate = useNavigate()

  if (!items || items.length === 0) return null

  return (
    <nav aria-label="Breadcrumb" style={styles.nav}>
      {items.map((item, i) => (
        <span key={i} style={styles.item}>
          {i > 0 && <span style={styles.sep}>›</span>}
          {item.path ? (
            <button onClick={() => navigate(item.path)} style={styles.link}>{item.label}</button>
          ) : (
            <span style={styles.current}>{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  )
}

const styles = {
  nav: {
    display: 'flex', alignItems: 'center', padding: '0.4rem 1rem',
    background: 'var(--bg-elevated, #0d1323)', borderBottom: '1px solid var(--border, #1e293b)',
    fontSize: '0.75rem', flexShrink: 0, minHeight: '1.75rem',
    flexWrap: 'wrap', gap: '0.15rem',
  },
  item: { display: 'flex', alignItems: 'center' },
  sep: { margin: '0 0.4rem', color: 'var(--text-disabled, #475569)' },
  link: {
    background: 'none', border: 'none', color: 'var(--accent, #6366f1)',
    cursor: 'pointer', fontSize: '0.75rem', padding: 0,
    textDecoration: 'none', fontFamily: 'inherit',
  },
  current: { color: 'var(--text-secondary, #94a3b8)' },
}
