import { useState, useRef, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../stores/authStore'
import { useNotificationStore } from '../stores/notificationStore'
import { useI18n } from '../i18n/I18nProvider'

const RULE_TYPES = [
  { label: 'Case Type', icon: '📋', path: '/rules/new?type=Rule-Obj-CaseType' },
  { label: 'Flow', icon: '🔀', path: '/rules/new?type=Rule-Obj-Flow' },
  { label: 'Decision Table', icon: '📊', path: '/rules/new?type=Rule-Declare-DecisionTable' },
  { label: 'Data Transform', icon: '🔄', path: '/rules/new?type=Rule-Declare-Expressions' },
  { label: 'Section', icon: '🖼️', path: '/rules/new?type=Rule-HTML-Section' },
  { label: 'When Rule', icon: '❓', path: '/rules/new?type=Rule-Obj-When' },
  { label: 'Activity', icon: '⚡', path: '/rules/new?type=Rule-Obj-Activity' },
  { label: 'Connector', icon: '🔗', path: '/rules/new?type=Rule-Connect-REST' },
]

/**
 * TopBar — Search, Create dropdown, Notifications, User Menu (E1.2)
 */
export function TopBar({ portalType }) {
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState(null)
  const [showCreate, setShowCreate] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)
  const createRef = useRef(null)
  const userRef = useRef(null)
  const searchRef = useRef(null)
  const searchTimer = useRef(null)
  const navigate = useNavigate()

  const { operatorId, defaultPortal, logout, switchPortal, canSwitchPortal } = useAuthStore()
  const { unreadCount } = useNotificationStore()
  const { locale, setLocale, availableLocales } = useI18n()

  useEffect(() => {
    const handler = (e) => {
      if (createRef.current && !createRef.current.contains(e.target)) setShowCreate(false)
      if (userRef.current && !userRef.current.contains(e.target)) setShowUserMenu(false)
      if (searchRef.current && !searchRef.current.contains(e.target)) setSearchResults(null)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  // Debounced search
  const handleSearchInput = useCallback((value) => {
    setSearchQuery(value)
    if (searchTimer.current) clearTimeout(searchTimer.current)
    if (!value.trim()) { setSearchResults(null); return }
    searchTimer.current = setTimeout(async () => {
      try {
        const token = useAuthStore.getState().accessToken
        const headers = token ? { Authorization: `Bearer ${token}` } : {}
        const res = await fetch(`/api/v1/rules?search=${encodeURIComponent(value.trim())}&size=8`, { headers })
        if (res.ok) {
          const data = await res.json()
          setSearchResults(data.content || data || [])
        }
      } catch {
        setSearchResults([])
      }
    }, 300)
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      setSearchResults(null)
      const base = defaultPortal === 'STUDIO' ? '/studio' : '/portal'
      navigate(`${base}/search?q=${encodeURIComponent(searchQuery.trim())}`)
    }
  }

  const handleSearchResultClick = (rule) => {
    setSearchResults(null)
    setSearchQuery('')
    const base = defaultPortal === 'STUDIO' ? '/studio' : '/portal'
    navigate(`${base}/rules/${rule.id}`)
  }

  const handleCreate = (item) => {
    setShowCreate(false)
    const base = defaultPortal === 'STUDIO' ? '/studio' : '/portal'
    navigate(`${base}${item.path}`)
  }

  const handleSwitchPortal = () => {
    setShowUserMenu(false)
    const next = switchPortal()
    navigate(next === 'STUDIO' ? '/studio' : '/portal')
  }

  const handleLogout = () => {
    setShowUserMenu(false)
    logout()
    navigate('/login')
  }

  return (
    <header style={styles.topbar}>
      {/* Search */}
      <div ref={searchRef} style={{ position: 'relative', flex: '0 1 24rem' }}>
        <form onSubmit={handleSearch} style={styles.searchForm}>
          <span style={styles.searchIcon}>🔍</span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => handleSearchInput(e.target.value)}
            placeholder="Search rules, classes, cases..."
            style={styles.searchInput}
            aria-label="Search rules"
          />
          {searchQuery && (
            <button type="button" onClick={() => { setSearchQuery(''); setSearchResults(null) }}
              style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', fontSize: '0.9rem', padding: '0 0.25rem' }}>✕</button>
          )}
        </form>
        {/* Search results dropdown */}
        {searchResults !== null && (
          <div style={styles.searchDropdown}>
            {searchResults.length === 0 ? (
              <div style={{ padding: '0.75rem', color: '#64748b', fontSize: '0.8rem' }}>No results found</div>
            ) : (
              searchResults.map((rule) => (
                <button key={rule.id} onClick={() => handleSearchResultClick(rule)} style={styles.searchResultItem}>
                  <span style={{ fontSize: '0.8rem' }}>{rule.ruleType === 'Rule-Obj-Flow' ? '🔀' : rule.ruleType === 'Rule-Obj-CaseType' ? '📋' : '📜'}</span>
                  <div style={{ flex: 1, overflow: 'hidden' }}>
                    <div style={{ color: '#e2e8f0', fontSize: '0.8rem', fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{rule.name}</div>
                    <div style={{ color: '#64748b', fontSize: '0.7rem' }}>{rule.ruleType} · {rule.appliesTo || ''}</div>
                  </div>
                </button>
              ))
            )}
          </div>
        )}
      </div>

      <div style={styles.actions}>
        {/* Create dropdown */}
        {portalType === 'STUDIO' && (
          <div ref={createRef} style={styles.relative}>
            <button onClick={() => setShowCreate(!showCreate)} style={styles.createBtn} aria-label="Create new rule" aria-expanded={showCreate}>
              ＋ Create
            </button>
            {showCreate && (
              <div style={styles.dropdown} role="menu">
                {RULE_TYPES.map((item) => (
                  <button key={item.label} onClick={() => handleCreate(item)} style={styles.dropdownItem} role="menuitem">
                    <span>{item.icon}</span><span>{item.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Locale Switcher */}
        <select value={locale} onChange={(e) => setLocale(e.target.value)}
          style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: '0.375rem', color: '#e2e8f0', padding: '0.3rem 0.4rem', fontSize: '0.72rem', cursor: 'pointer' }}
          aria-label="Language">
          {availableLocales.map((l) => (
            <option key={l} value={l}>{l === 'en-US' ? 'EN' : l === 'vi-VN' ? 'VI' : l}</option>
          ))}
        </select>

        {/* Notifications */}
        <button style={styles.iconBtn} aria-label="Notifications">
          🔔{unreadCount > 0 && <span style={styles.badge}>{unreadCount}</span>}
        </button>

        {/* User Menu */}
        <div ref={userRef} style={styles.relative}>
          <button onClick={() => setShowUserMenu(!showUserMenu)} style={styles.userBtn} aria-label="User menu" aria-expanded={showUserMenu}>
            <div style={styles.avatar}>{(operatorId || 'U')[0].toUpperCase()}</div>
            <span style={styles.userName}>{operatorId || 'User'}</span>
            <span style={{ fontSize: '0.6rem', color: '#64748b' }}>▼</span>
          </button>
          {showUserMenu && (
            <div style={{ ...styles.dropdown, right: 0, left: 'auto', minWidth: '12rem' }} role="menu">
              <div style={styles.menuHeader}>
                <div style={{ fontWeight: 600, fontSize: '0.85rem' }}>{operatorId}</div>
                <div style={{ fontSize: '0.7rem', color: '#64748b' }}>{defaultPortal} Portal</div>
              </div>
              {canSwitchPortal() && (
                <button onClick={handleSwitchPortal} style={styles.dropdownItem} role="menuitem">
                  <span>🔄</span><span>Switch to {defaultPortal === 'STUDIO' ? 'Operator' : 'Studio'}</span>
                </button>
              )}
              <button onClick={handleLogout} style={{ ...styles.dropdownItem, color: '#f87171' }} role="menuitem">
                <span>🚪</span><span>Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

const styles = {
  topbar: {
    height: '3.5rem', background: 'var(--bg-elevated, #0a0f1e)', borderBottom: '1px solid var(--border, #1e293b)',
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '0 1rem', gap: '1rem', flexShrink: 0,
  },
  searchForm: {
    display: 'flex', alignItems: 'center', background: 'var(--bg-surface, #1e293b)',
    borderRadius: '0.5rem', padding: '0 0.75rem',
    border: '1px solid var(--border-light, #334155)', transition: 'border-color 0.15s',
  },
  searchIcon: { fontSize: '0.85rem', flexShrink: 0 },
  searchInput: {
    background: 'transparent', border: 'none', outline: 'none',
    color: '#e2e8f0', padding: '0.5rem', fontSize: '0.8rem',
    width: '100%', fontFamily: 'inherit',
  },
  searchDropdown: {
    position: 'absolute', top: '100%', left: 0, right: 0, marginTop: '0.25rem',
    background: '#1e293b', border: '1px solid #334155', borderRadius: '0.5rem',
    boxShadow: '0 8px 24px rgba(0,0,0,0.4)', zIndex: 200, maxHeight: '20rem', overflowY: 'auto',
  },
  searchResultItem: {
    display: 'flex', alignItems: 'center', gap: '0.6rem',
    width: '100%', padding: '0.5rem 0.75rem', background: 'none',
    border: 'none', cursor: 'pointer', textAlign: 'left',
    borderBottom: '1px solid #334155',
  },
  actions: { display: 'flex', alignItems: 'center', gap: '0.5rem' },
  relative: { position: 'relative' },
  createBtn: {
    display: 'flex', alignItems: 'center', gap: '0.35rem',
    padding: '0.4rem 0.75rem', background: 'var(--accent, #6366f1)', border: 'none',
    borderRadius: '0.375rem', color: '#fff', cursor: 'pointer',
    fontSize: '0.8rem', fontWeight: 600, whiteSpace: 'nowrap',
  },
  iconBtn: {
    position: 'relative', background: 'none', border: 'none',
    color: '#94a3b8', cursor: 'pointer', fontSize: '1.1rem', padding: '0.35rem',
  },
  badge: {
    position: 'absolute', top: '-2px', right: '-4px',
    background: '#ef4444', color: '#fff', borderRadius: '50%',
    width: '0.9rem', height: '0.9rem', fontSize: '0.55rem',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  },
  userBtn: {
    display: 'flex', alignItems: 'center', gap: '0.5rem',
    background: 'none', border: '1px solid #1e293b', borderRadius: '0.5rem',
    padding: '0.3rem 0.6rem', color: '#e2e8f0', cursor: 'pointer',
  },
  avatar: {
    width: '1.5rem', height: '1.5rem', borderRadius: '50%',
    background: '#6366f1', display: 'flex', alignItems: 'center',
    justifyContent: 'center', fontSize: '0.65rem', fontWeight: 700, flexShrink: 0,
  },
  userName: { fontSize: '0.8rem', maxWidth: '8rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
  dropdown: {
    position: 'absolute', top: '100%', left: 0, marginTop: '0.35rem',
    background: '#1e293b', border: '1px solid #334155', borderRadius: '0.5rem',
    boxShadow: '0 8px 24px rgba(0,0,0,0.4)', zIndex: 100,
    minWidth: '14rem', padding: '0.25rem 0',
  },
  dropdownItem: {
    display: 'flex', alignItems: 'center', gap: '0.6rem',
    width: '100%', padding: '0.5rem 0.75rem', background: 'none',
    border: 'none', color: '#e2e8f0', cursor: 'pointer',
    fontSize: '0.8rem', textAlign: 'left',
  },
  menuHeader: {
    padding: '0.6rem 0.75rem', borderBottom: '1px solid #334155', marginBottom: '0.25rem',
  },
}
