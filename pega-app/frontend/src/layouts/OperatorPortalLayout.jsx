import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const api = axios.create({ baseURL: '/api/v1' })
api.interceptors.request.use((config) => {
  try {
    const auth = JSON.parse(localStorage.getItem('bpm-auth-storage') || '{}')
    const token = auth?.state?.accessToken
    if (token) config.headers.Authorization = `Bearer ${token}`
  } catch (_) {}
  return config
})

export const OPERATOR_NAV = [
  { label: 'My Worklist', icon: '📋', path: '/portal/worklist' },
  { label: 'My Cases', icon: '📁', path: '/portal/cases' },
  { label: 'Quick Actions', icon: '⚡', path: '/portal/actions' },
  { label: 'Dashboard', icon: '📊', path: '/portal/dashboard' },
]

export default function OperatorPortalLayout({ children }) {
  const [activeTab, setActiveTab] = useState('worklist')

  return (
    <div style={S.root}>
      <div style={S.tabs}>
        {[
          { key: 'worklist', label: '📋 My Worklist' },
          { key: 'cases', label: '📁 My Cases' },
          { key: 'actions', label: '⚡ Quick Actions' },
          { key: 'dashboard', label: '📊 Manager Dashboard' },
        ].map((t) => (
          <button key={t.key} style={S.tab(activeTab === t.key)} onClick={() => setActiveTab(t.key)}>
            {t.label}
          </button>
        ))}
      </div>
      <div style={S.content}>
        {activeTab === 'worklist' && <WorklistView />}
        {activeTab === 'cases' && <CasesView />}
        {activeTab === 'actions' && <QuickActionsView />}
        {activeTab === 'dashboard' && <ManagerDashboard />}
      </div>
      {children}
    </div>
  )
}

function WorklistView() {
  const navigate = useNavigate()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const operatorId = getOperatorId()
    api.get(`/worklist`, { params: { operatorId } })
      .then(r => setItems(Array.isArray(r.data) ? r.data : []))
      .catch(e => setError(e.response?.data?.detail || e.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <LoadingState text="Loading worklist..." />
  if (error) return <ErrorState text={error} />

  return (
    <div>
      <h2 style={S.sectionTitle}>My Worklist</h2>
      {items.length === 0 ? (
        <EmptyState text="No assignments in your worklist." />
      ) : (
        <table style={S.table}>
          <thead>
            <tr>
              {['Case ID', 'Status', 'Work Queue', 'Urgency', 'Created'].map(h => (
                <th key={h} style={S.th}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id || item.caseInstanceId} style={S.tr}
                  onClick={() => navigate(`/portal/case/${item.caseInstanceId}`)}
                  role="button" tabIndex={0}>
                <td style={{ ...S.td, color: '#6366f1', cursor: 'pointer' }}>
                  {item.caseInstanceId}
                </td>
                <td style={S.td}><StatusBadge status={item.status} /></td>
                <td style={S.td}>{item.workQueue || '—'}</td>
                <td style={S.td}>{item.urgency || 10}</td>
                <td style={S.td}>{item.createdAt ? new Date(item.createdAt).toLocaleDateString() : '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

function CasesView() {
  const navigate = useNavigate()
  const [cases, setCases] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    api.get('/cases/search', { params: { jsonKey: 'status', jsonValue: 'Open' } })
      .then(r => setCases(Array.isArray(r.data) ? r.data : []))
      .catch(e => setError(e.response?.data?.detail || e.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <LoadingState text="Loading cases..." />
  if (error) return <ErrorState text={error} />

  return (
    <div>
      <h2 style={S.sectionTitle}>My Cases</h2>
      {cases.length === 0 ? (
        <EmptyState text="No cases found." />
      ) : (
        <table style={S.table}>
          <thead>
            <tr>
              {['Case ID', 'Status', 'Stage', 'Urgency', 'Created'].map(h => (
                <th key={h} style={S.th}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {cases.map((c) => (
              <tr key={c.caseId} style={S.tr}
                  onClick={() => navigate(`/portal/case/${c.caseId}`)}
                  role="button" tabIndex={0}>
                <td style={{ ...S.td, color: '#6366f1', cursor: 'pointer' }}>{c.caseId}</td>
                <td style={S.td}><StatusBadge status={c.status} /></td>
                <td style={S.td}>{c.currentStage || '—'}</td>
                <td style={S.td}>{c.urgency || 10}</td>
                <td style={S.td}>{c.createdAt ? new Date(c.createdAt).toLocaleDateString() : '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

function QuickActionsView() {
  const navigate = useNavigate()
  const [caseTypes, setCaseTypes] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/rules', { params: { ruleType: 'Rule-Obj-CaseType', size: 50 } })
      .then(r => {
        const content = r.data?.content || r.data || []
        setCaseTypes(Array.isArray(content) ? content : [])
      })
      .catch(() => setCaseTypes([]))
      .finally(() => setLoading(false))
  }, [])

  const handleCreate = async (ct) => {
    try {
      const res = await api.post('/cases', {
        caseType: ct.name || ct.caseTypeName,
        initialData: {},
        operatorId: getOperatorId(),
      })
      navigate(`/portal/case/${res.data.caseId}`)
    } catch (e) {
      alert('Failed to create case: ' + (e.response?.data?.detail || e.message))
    }
  }

  if (loading) return <LoadingState text="Loading case types..." />

  return (
    <div>
      <h2 style={S.sectionTitle}>Quick Actions — Create New Case</h2>
      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
        {caseTypes.length === 0 ? (
          <EmptyState text="No case types available." />
        ) : caseTypes.map((ct, i) => (
          <button key={i} style={S.actionCard} onClick={() => handleCreate(ct)}>
            <span style={{ fontSize: '1.5rem' }}>📋</span>
            <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>{ct.name || ct.caseTypeName || 'Case'}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

function ManagerDashboard() {
  const [stats, setStats] = useState({ worklist: 0, slaCompliance: '—', caseVolume: 0, overdue: 0 })

  useEffect(() => {
    Promise.all([
      api.get('/worklist', { params: { operatorId: getOperatorId() } }).then(r => (r.data || []).length).catch(() => 0),
      api.get('/sla/dashboard').then(r => {
        const d = r.data || {}
        const total = (d.active || 0) + (d.breached || 0)
        return total > 0 ? Math.round(((d.active || 0) / total) * 100) + '%' : '100%'
      }).catch(() => '—'),
    ]).then(([wl, sla]) => {
      setStats(prev => ({ ...prev, worklist: wl, slaCompliance: sla }))
    })
  }, [])

  return (
    <div>
      <h2 style={S.sectionTitle}>Manager Dashboard</h2>
      <div style={S.dashGrid}>
        <DashCard title="Team Worklist" value={stats.worklist} subtitle="open assignments" icon="👥" />
        <DashCard title="SLA Compliance" value={stats.slaCompliance} subtitle="within deadline" icon="⏱️" color="#22c55e" />
        <DashCard title="Case Volume" value={stats.caseVolume} subtitle="this week" icon="📈" />
        <DashCard title="Overdue" value={stats.overdue} subtitle="past deadline" icon="🚨" color="#ef4444" />
      </div>
    </div>
  )
}

/* --- Shared components --- */

function StatusBadge({ status = '' }) {
  const bg = status.startsWith('Resolved') ? '#14532d' : status.startsWith('Pending') ? '#78350f' : '#1e3a5f'
  const fg = status.startsWith('Resolved') ? '#4ade80' : status.startsWith('Pending') ? '#fbbf24' : '#60a5fa'
  return <span style={{ padding: '0.15rem 0.4rem', borderRadius: '0.75rem', fontSize: '0.65rem', background: bg, color: fg }}>{status}</span>
}

function DashCard({ title, value, subtitle, icon, color = '#6366f1' }) {
  return (
    <div style={S.card}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{ fontSize: '0.72rem', color: '#64748b', marginBottom: '0.25rem' }}>{title}</div>
          <div style={{ fontSize: '1.5rem', fontWeight: 800, color }}>{value}</div>
          <div style={{ fontSize: '0.68rem', color: '#475569', marginTop: '0.1rem' }}>{subtitle}</div>
        </div>
        <span style={{ fontSize: '1.5rem' }}>{icon}</span>
      </div>
    </div>
  )
}

function LoadingState({ text }) {
  return <div style={{ color: '#64748b', padding: '2rem', textAlign: 'center', fontSize: '0.85rem' }}>⏳ {text}</div>
}
function ErrorState({ text }) {
  return <div style={{ color: '#f87171', padding: '2rem', textAlign: 'center', fontSize: '0.85rem' }}>❌ {text}</div>
}
function EmptyState({ text }) {
  return <div style={{ color: '#64748b', padding: '2rem', textAlign: 'center', fontSize: '0.85rem' }}>{text}</div>
}

function getOperatorId() {
  try {
    const auth = JSON.parse(localStorage.getItem('bpm-auth-storage') || '{}')
    return auth?.state?.operatorId || auth?.state?.user?.operatorId || 'admin'
  } catch { return 'admin' }
}

const S = {
  root: { display: 'flex', flexDirection: 'column', height: '100%' },
  tabs: { display: 'flex', borderBottom: '1px solid #1e293b', flexShrink: 0, padding: '0 1rem', background: '#0a0f1e' },
  tab: (active) => ({
    padding: '0.6rem 1rem', background: 'none', border: 'none',
    color: active ? '#e2e8f0' : '#64748b', cursor: 'pointer',
    fontSize: '0.8rem', fontWeight: active ? 600 : 400,
    borderBottom: active ? '2px solid #6366f1' : '2px solid transparent',
  }),
  content: { flex: 1, overflowY: 'auto', padding: '1.25rem' },
  sectionTitle: { fontSize: '1.1rem', fontWeight: 700, color: '#f1f5f9', marginBottom: '1rem', marginTop: 0 },
  table: { width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' },
  th: { textAlign: 'left', padding: '0.5rem 0.75rem', color: '#64748b', borderBottom: '1px solid #334155', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.04em', fontWeight: 600 },
  tr: { borderBottom: '1px solid #1e293b', cursor: 'pointer' },
  td: { padding: '0.6rem 0.75rem', color: '#e2e8f0' },
  actionCard: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', padding: '1.25rem 1.5rem', background: '#1e293b', border: '1px solid #334155', borderRadius: '0.75rem', cursor: 'pointer', color: '#e2e8f0', minWidth: '8rem' },
  dashGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(14rem, 1fr))', gap: '1rem' },
  card: { background: '#1e293b', border: '1px solid #334155', borderRadius: '0.75rem', padding: '1rem' },
}
