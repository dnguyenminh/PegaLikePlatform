import { useState, useMemo } from 'react'
import { NavLink, useNavigate, useLocation } from 'react-router-dom'
import { useAuthStore } from '../stores/authStore'
import { useManifest } from '../core/ManifestContext'
import { TopBar } from './TopBar'
import { Breadcrumb } from './Breadcrumb'
import { TabBar } from './TabBar'

/** Group nav items by module category for sidebar sections */
const NAV_GROUPS = {
  STUDIO: [
    { label: 'Build', keys: ['case', 'workflow', 'data', 'ui'] },
    { label: 'Decide', keys: ['decision'] },
    { label: 'Connect', keys: ['integration'] },
    { label: 'Operate', keys: ['sla', 'security', 'notification'] },
    { label: 'Analyze', keys: ['reporting'] },
    { label: 'AI', keys: ['agentic'] },
    { label: 'Admin', keys: ['devops'] },
  ],
  OPERATOR: [
    { label: 'Work', keys: ['case', 'workflow'] },
    { label: 'Reports', keys: ['reporting'] },
  ],
}

const S = {
  root: {
    display: 'flex', height: '100vh', background: 'var(--bg-base, #0f172a)',
    color: 'var(--text-primary, #f1f5f9)', fontFamily: 'var(--font-family, Inter, system-ui, sans-serif)',
  },
  sidebar: (w) => ({
    width: w, background: 'var(--bg-elevated, #0a0f1e)', borderRight: '1px solid var(--border, #1e293b)',
    display: 'flex', flexDirection: 'column', transition: 'width 0.2s',
    flexShrink: 0, overflow: 'hidden',
  }),
  logo: {
    padding: '1.25rem 1rem', borderBottom: '1px solid var(--border, #1e293b)',
    display: 'flex', alignItems: 'center', gap: '0.75rem', minHeight: '3.5rem',
  },
  nav: { flex: 1, padding: '0.5rem 0', overflowY: 'auto' },
  groupLabel: {
    color: 'var(--text-muted, #64748b)', fontSize: '0.6rem', fontWeight: 700,
    textTransform: 'uppercase', letterSpacing: '0.08em',
    padding: '0.75rem 1rem 0.25rem', userSelect: 'none',
  },
  navLink: (active) => ({
    display: 'flex', alignItems: 'center', gap: '0.75rem',
    padding: '0.5rem 1rem', textDecoration: 'none',
    color: active ? 'var(--accent, #6366f1)' : 'var(--text-secondary, #94a3b8)',
    background: active ? 'var(--bg-active, rgba(99,102,241,0.1))' : 'transparent',
    borderRight: active ? '3px solid var(--accent, #6366f1)' : '3px solid transparent',
    fontSize: '0.82rem', fontWeight: active ? 600 : 400,
    transition: 'all 0.15s', whiteSpace: 'nowrap',
  }),
  sidebarFooter: {
    padding: '0.75rem 1rem', borderTop: '1px solid var(--border, #1e293b)',
    fontSize: '0.7rem', color: 'var(--text-muted, #475569)',
  },
  main: { flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' },
  content: { flex: 1, overflowY: 'auto', background: 'var(--bg-base, #0f172a)' },
}

/**
 * AppShell — Main layout with Sidebar, TopBar, Breadcrumb, TabBar, Content.
 */
export function AppShell({ children, portalType }) {
  const [collapsed, setCollapsed] = useState(false)
  const { defaultPortal } = useAuthStore()
  const manifest = useManifest()
  const location = useLocation()

  // Collect all nav items from manifest modules for this portal
  const allNavItems = useMemo(() => {
    return (manifest?.modules || [])
      .filter((m) => m.portalType === portalType)
      .flatMap((m) => (m.navItems || []).map((item) => ({ ...item, moduleId: m.moduleId })))
  }, [manifest, portalType])

  // Group nav items by category
  const groups = NAV_GROUPS[portalType] || NAV_GROUPS.STUDIO
  const groupedNav = useMemo(() => {
    const used = new Set()
    const result = groups.map((g) => {
      const items = allNavItems.filter((item) => g.keys.some((k) => item.moduleId?.includes(k)))
      items.forEach((i) => used.add(i.path))
      return { ...g, items }
    }).filter((g) => g.items.length > 0)
    // Ungrouped items
    const ungrouped = allNavItems.filter((i) => !used.has(i.path))
    if (ungrouped.length) result.push({ label: 'Other', items: ungrouped })
    return result
  }, [allNavItems, groups])

  const sidebarWidth = collapsed ? '3.5rem' : '14rem'
  const basePath = defaultPortal === 'STUDIO' ? '/studio' : '/portal'

  return (
    <div style={S.root}>
      {/* Sidebar */}
      <aside style={S.sidebar(sidebarWidth)} aria-label="Main navigation">
        <div style={S.logo}>
          <span style={{ fontSize: '1.4rem', flexShrink: 0 }}>⚡</span>
          {!collapsed && (
            <span style={{
              fontWeight: 800, fontSize: '0.95rem',
              background: 'linear-gradient(135deg,#6366f1,#8b5cf6)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}>
              BPM Platform
            </span>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            style={{
              marginLeft: 'auto', background: 'none', border: 'none',
              color: '#64748b', cursor: 'pointer', fontSize: '0.9rem', flexShrink: 0,
            }}
            title={collapsed ? 'Expand' : 'Collapse'}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? '→' : '←'}
          </button>
        </div>

        <nav style={S.nav}>
          {/* Dashboard link */}
          <NavLink to={basePath} end style={({ isActive }) => S.navLink(isActive)}>
            <span style={{ fontSize: '1rem', flexShrink: 0 }}>🏠</span>
            {!collapsed && <span>Dashboard</span>}
          </NavLink>

          {/* Grouped nav items */}
          {groupedNav.map((group) => (
            <div key={group.label}>
              {!collapsed && <div style={S.groupLabel}>{group.label}</div>}
              {group.items.map((item) => (
                <NavLink key={item.path} to={item.path} style={({ isActive }) => S.navLink(isActive)}>
                  <span style={{ fontSize: '1rem', flexShrink: 0 }}>{item.icon}</span>
                  {!collapsed && <span>{item.label}</span>}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>

        {!collapsed && (
          <div style={S.sidebarFooter}>
            {portalType === 'STUDIO' ? 'Dev Studio' : 'Operator Portal'}
          </div>
        )}
      </aside>

      {/* Main area */}
      <div style={S.main}>
        <TopBar portalType={portalType} />
        <Breadcrumb />
        <TabBar />
        <main style={S.content}>{children}</main>
      </div>
    </div>
  )
}
