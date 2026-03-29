import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const SAMPLE_PRIVILEGES = [
  { name: 'CanOverrideSLA', description: 'Allow overriding SLA deadlines', granted: true },
  { name: 'CanDeleteCase', description: 'Allow permanent case deletion', granted: false },
  { name: 'CanExportData', description: 'Allow bulk data export', granted: true },
  { name: 'CanManageRulesets', description: 'Allow ruleset version management', granted: false },
]

const S = {
  page: { padding: '2rem', background: '#0f172a', minHeight: '100vh' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' },
  title: { color: '#f1f5f9', fontWeight: 800, fontSize: '1.5rem', margin: 0 },
  btn: { padding: '0.5rem 1.25rem', background: '#6366f1', border: 'none', borderRadius: '0.5rem', color: '#fff', fontWeight: 700, cursor: 'pointer' },
  btnSecondary: { padding: '0.5rem 1.25rem', background: '#334155', border: 'none', borderRadius: '0.5rem', color: '#f1f5f9', fontWeight: 600, cursor: 'pointer' },
  card: { background: '#1e293b', border: '1px solid #334155', borderRadius: '0.75rem', padding: '1rem 1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' },
  name: { color: '#f1f5f9', fontWeight: 600 },
  desc: { color: '#64748b', fontSize: '0.8rem', marginTop: '0.2rem' },
  toggle: { width: '44px', height: '24px', borderRadius: '12px', border: 'none', cursor: 'pointer', position: 'relative', transition: 'background 0.2s' },
  toggleOn: { background: '#22c55e' },
  toggleOff: { background: '#334155' },
  toggleKnob: { width: '18px', height: '18px', borderRadius: '50%', background: '#fff', position: 'absolute', top: '3px', transition: 'left 0.2s' },
}

export default function PrivilegeEditorPage() {
  const navigate = useNavigate()
  const [privileges, setPrivileges] = useState(SAMPLE_PRIVILEGES)

  const togglePrivilege = (index) => {
    setPrivileges((prev) => prev.map((p, i) => i === index ? { ...p, granted: !p.granted } : p))
  }

  return (
    <div style={S.page}>
      <div style={S.header}>
        <h1 style={S.title}>🔑 Privilege Tokens</h1>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button style={S.btnSecondary} onClick={() => navigate('/studio/security')}>Back</button>
          <button style={S.btn}>💾 Save</button>
        </div>
      </div>

      {privileges.map((p, i) => (
        <div key={p.name} style={S.card}>
          <div>
            <div style={S.name}>{p.name}</div>
            <div style={S.desc}>{p.description}</div>
          </div>
          <button
            style={{ ...S.toggle, ...(p.granted ? S.toggleOn : S.toggleOff) }}
            onClick={() => togglePrivilege(i)}
            aria-label={`Toggle ${p.name}`}
          >
            <div style={{ ...S.toggleKnob, left: p.granted ? '22px' : '3px' }} />
          </button>
        </div>
      ))}
    </div>
  )
}
