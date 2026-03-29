import { useTabStore } from '../stores/tabStore'
import { useNavigate } from 'react-router-dom'

/**
 * Tab bar — IDE-style tabs for opening multiple rule editors (E1.3).
 */
export function TabBar() {
  const { tabs, activeTabId, setActiveTab, closeTab } = useTabStore()
  const navigate = useNavigate()

  if (tabs.length === 0) return null

  const handleActivate = (tab) => {
    setActiveTab(tab.id)
    if (tab.path) navigate(tab.path)
  }

  const handleClose = (e, tabId) => {
    e.stopPropagation()
    closeTab(tabId)
  }

  const handleContextMenu = (e, tabId) => {
    e.preventDefault()
    useTabStore.getState().closeOtherTabs(tabId)
  }

  return (
    <div style={styles.bar} role="tablist" aria-label="Open editors">
      {tabs.map((tab) => {
        const isActive = tab.id === activeTabId
        return (
          <div
            key={tab.id}
            role="tab"
            aria-selected={isActive}
            tabIndex={isActive ? 0 : -1}
            onClick={() => handleActivate(tab)}
            onContextMenu={(e) => handleContextMenu(e, tab.id)}
            style={{
              ...styles.tab,
              background: isActive ? 'var(--bg-surface, #1e293b)' : 'transparent',
              borderBottom: isActive ? '2px solid var(--accent, #6366f1)' : '2px solid transparent',
              color: isActive ? 'var(--text-primary, #e2e8f0)' : 'var(--text-muted, #64748b)',
            }}
          >
            {tab.icon && <span style={{ fontSize: '0.8rem' }}>{tab.icon}</span>}
            <span style={styles.label}>{tab.label}</span>
            <button
              onClick={(e) => handleClose(e, tab.id)}
              style={styles.closeBtn}
              aria-label={`Close ${tab.label}`}
              tabIndex={-1}
            >
              ×
            </button>
          </div>
        )
      })}
      {/* Close all button */}
      {tabs.length > 1 && (
        <button
          onClick={() => useTabStore.getState().closeAllTabs()}
          style={styles.closeAllBtn}
          title="Close all tabs"
          aria-label="Close all tabs"
        >
          ✕
        </button>
      )}
    </div>
  )
}

const styles = {
  bar: {
    display: 'flex', alignItems: 'stretch', background: 'var(--bg-elevated, #0a0f1e)',
    borderBottom: '1px solid var(--border, #1e293b)', overflowX: 'auto',
    flexShrink: 0, minHeight: '2.25rem', scrollbarWidth: 'thin',
  },
  tab: {
    display: 'flex', alignItems: 'center', gap: '0.4rem',
    padding: '0 0.75rem', cursor: 'pointer', fontSize: '0.78rem',
    whiteSpace: 'nowrap', transition: 'all 0.1s', flexShrink: 0,
    borderRight: '1px solid var(--border, #1e293b)', userSelect: 'none',
    maxWidth: '12rem',
  },
  label: {
    overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
  },
  closeBtn: {
    background: 'none', border: 'none', color: '#64748b',
    cursor: 'pointer', fontSize: '1rem', padding: '0 0.15rem',
    lineHeight: 1, marginLeft: '0.25rem', borderRadius: '0.2rem',
  },
  closeAllBtn: {
    background: 'none', border: 'none', color: '#64748b',
    cursor: 'pointer', fontSize: '0.7rem', padding: '0 0.5rem',
    marginLeft: 'auto', flexShrink: 0,
  },
}
