import { useState, useEffect } from 'react'
import axios from 'axios'

/**
 * Admin Console nav sections — E4.1
 */
export const ADMIN_NAV = [
  { label: 'Dashboard', icon: '📊', path: '/studio/admin' },
  { label: 'Tenant Management', icon: '🏢', path: '/studio/admin/tenants' },
  { label: 'Requestor Management', icon: '👤', path: '/studio/admin/requestors' },
  { label: 'Job Scheduler', icon: '⏰', path: '/studio/admin/jobs' },
  { label: 'Queue Processors', icon: '📬', path: '/studio/admin/queues' },
  { label: 'Database', icon: '🗄️', path: '/studio/admin/database' },
  { label: 'System Settings', icon: '⚙️', path: '/studio/admin/settings' },
  { label: 'Feature Toggles', icon: '🔀', path: '/studio/admin/features' },
  { label: 'Auth Profiles', icon: '🔐', path: '/studio/admin/auth' },
  { label: 'Import/Export', icon: '📦', path: '/studio/admin/import-export' },
  { label: 'Logs', icon: '📜', path: '/studio/admin/logs' },
  { label: 'Patches', icon: '🩹', path: '/studio/admin/patches' },
]

/** System health metrics — E4.2 */
const HEALTH_METRICS = [
  { label: 'CPU Usage', value: '34%', icon: '🖥️', color: '#22c55e', bar: 34 },
  { label: 'Memory', value: '2.1 / 4 GB', icon: '💾', color: '#3b82f6', bar: 52 },
  { label: 'DB Connections', value: '18 / 50', icon: '🗄️', color: '#f59e0b', bar: 36 },
  { label: 'Active Virtual Threads', value: '127', icon: '🧵', color: '#8b5cf6', bar: 25 },
]

/**
 * AdminConsoleLayout — Dashboard with system health cards + admin section navigation.
 *
 * Requirements: C13.1-C13.4, E4.1-E4.8
 */
export default function AdminConsoleLayout({ children }) {
  const [activeSection, setActiveSection] = useState('dashboard')

  return (
    <div style={S.root}>
      {/* Left nav for admin sections — E4.3 */}
      <nav style={S.sideNav} aria-label="Admin sections">
        {ADMIN_NAV.map((item) => (
          <button
            key={item.label}
            style={S.navItem(activeSection === item.label.toLowerCase().replace(/\s+/g, '-'))}
            onClick={() => setActiveSection(item.label.toLowerCase().replace(/\s+/g, '-'))}
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Main content */}
      <div style={S.main}>
        {activeSection === 'dashboard' ? <AdminDashboard /> : (
          <div style={S.sectionContent}>
            <h2 style={S.sectionTitle}>
              {ADMIN_NAV.find((n) => n.label.toLowerCase().replace(/\s+/g, '-') === activeSection)?.icon}{' '}
              {ADMIN_NAV.find((n) => n.label.toLowerCase().replace(/\s+/g, '-') === activeSection)?.label || 'Admin'}
            </h2>
            <p style={{ color: '#64748b', fontSize: '0.85rem' }}>
              Configuration panel — connect to backend API for live data.
            </p>
            {children}
          </div>
        )}
      </div>
    </div>
  )
}

/** System Health Dashboard — E4.2 (fetches from Actuator) */
function AdminDashboard() {
  const [metrics, setMetrics] = useState(HEALTH_METRICS)
  const [statuses, setStatuses] = useState([])

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const [health, mem, cpu, threads] = await Promise.allSettled([
          axios.get('/actuator/health'),
          axios.get('/actuator/metrics/jvm.memory.used'),
          axios.get('/actuator/metrics/process.cpu.usage'),
          axios.get('/actuator/metrics/jvm.threads.live'),
        ])
        const updated = [...HEALTH_METRICS]
        if (cpu.status === 'fulfilled') {
          const val = Math.round((cpu.value.data?.measurements?.[0]?.value || 0) * 100)
          updated[0] = { ...updated[0], value: val + '%', bar: val }
        }
        if (mem.status === 'fulfilled') {
          const bytes = mem.value.data?.measurements?.[0]?.value || 0
          const mb = Math.round(bytes / 1048576)
          updated[1] = { ...updated[1], value: `${mb} MB`, bar: Math.min(mb / 40, 100) }
        }
        if (threads.status === 'fulfilled') {
          const count = threads.value.data?.measurements?.[0]?.value || 0
          updated[3] = { ...updated[3], value: String(count), bar: Math.min(count / 5, 100) }
        }
        setMetrics(updated)

        if (health.status === 'fulfilled') {
          const h = health.value.data
          const components = h.components || {}
          setStatuses([
            { label: 'Spring Boot', status: h.status === 'UP' ? 'Running' : h.status, ok: h.status === 'UP' },
            { label: 'PostgreSQL', status: components.db?.status || 'Unknown', ok: components.db?.status === 'UP' },
            { label: 'Disk Space', status: components.diskSpace?.status || 'Unknown', ok: components.diskSpace?.status === 'UP' },
          ])
        }
      } catch {
        // Keep defaults on error
      }
    }
    fetchMetrics()
    const interval = setInterval(fetchMetrics, 15000)
    return () => clearInterval(interval)
  }, [])

  const displayStatuses = statuses.length > 0 ? statuses : [
    { label: 'Spring Boot', status: 'Running', ok: true },
    { label: 'PostgreSQL', status: 'Connected', ok: true },
    { label: 'Kafka', status: 'Connected', ok: true },
    { label: 'Redis Cache', status: 'Disabled', ok: false },
    { label: 'Job Scheduler', status: '3 active', ok: true },
    { label: 'Queue Processors', status: '2 running', ok: true },
  ]

  return (
    <div style={S.sectionContent}>
      <h2 style={S.sectionTitle}>System Health</h2>
      <div style={S.metricsGrid}>
        {metrics.map((m) => (
          <div key={m.label} style={S.metricCard}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div style={{ fontSize: '0.72rem', color: '#64748b' }}>{m.label}</div>
                <div style={{ fontSize: '1.3rem', fontWeight: 800, color: m.color, marginTop: '0.2rem' }}>{m.value}</div>
              </div>
              <span style={{ fontSize: '1.3rem' }}>{m.icon}</span>
            </div>
            <div style={S.barBg}>
              <div style={{ ...S.barFill, width: `${m.bar}%`, background: m.color }} />
            </div>
          </div>
        ))}
      </div>
      <h3 style={{ ...S.sectionTitle, fontSize: '0.9rem', marginTop: '1.5rem' }}>System Status</h3>
      <div style={S.statusGrid}>
        {displayStatuses.map((s) => (
          <div key={s.label} style={S.statusRow}>
            <span style={{ color: s.ok ? '#22c55e' : '#f59e0b' }}>{s.ok ? '●' : '○'}</span>
            <span style={{ color: '#94a3b8', fontSize: '0.78rem' }}>{s.label}</span>
            <span style={{ marginLeft: 'auto', color: '#64748b', fontSize: '0.72rem' }}>{s.status}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

const S = {
  root: { display: 'flex', height: '100%' },
  sideNav: {
    width: '13rem', background: '#0d1321', borderRight: '1px solid #1e293b',
    overflowY: 'auto', padding: '0.5rem 0', flexShrink: 0,
  },
  navItem: (active) => ({
    display: 'flex', alignItems: 'center', gap: '0.5rem', width: '100%',
    padding: '0.5rem 0.75rem', background: active ? 'rgba(99,102,241,0.1)' : 'transparent',
    border: 'none', color: active ? '#e2e8f0' : '#94a3b8', cursor: 'pointer',
    fontSize: '0.78rem', textAlign: 'left',
    borderRight: active ? '2px solid #6366f1' : '2px solid transparent',
  }),
  main: { flex: 1, overflowY: 'auto' },
  sectionContent: { padding: '1.25rem' },
  sectionTitle: { fontSize: '1.1rem', fontWeight: 700, color: '#f1f5f9', marginBottom: '1rem', marginTop: 0 },
  metricsGrid: {
    display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(14rem, 1fr))', gap: '0.75rem',
  },
  metricCard: {
    background: '#1e293b', border: '1px solid #334155', borderRadius: '0.75rem',
    padding: '1rem',
  },
  barBg: {
    height: '0.3rem', background: '#334155', borderRadius: '0.15rem', marginTop: '0.6rem',
    overflow: 'hidden',
  },
  barFill: { height: '100%', borderRadius: '0.15rem', transition: 'width 0.3s' },
  statusGrid: {
    display: 'flex', flexDirection: 'column', gap: '0.25rem',
  },
  statusRow: {
    display: 'flex', alignItems: 'center', gap: '0.5rem',
    padding: '0.4rem 0.6rem', background: '#1e293b', borderRadius: '0.375rem',
  },
}
