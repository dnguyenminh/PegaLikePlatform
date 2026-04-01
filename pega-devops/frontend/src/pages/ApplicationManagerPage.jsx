import { useState, useEffect } from 'react'

export default function ApplicationManagerPage() {
  const [apps, setApps] = useState([])
  const [loading, setLoading] = useState(true)
  const [showCreate, setShowCreate] = useState(false)
  const [form, setForm] = useState({ appName: '', appVersion: '01.01.01', builtOnApplication: '', description: '' })
  const [selected, setSelected] = useState(null)

  const fetchApps = () => {
    setLoading(true)
    fetch('/api/v1/rules?ruleType=Rule-Application').then(r => r.json())
      .then(d => setApps(Array.isArray(d) ? d : []))
      .catch(() => setApps([]))
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchApps() }, [])

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleCreate = () => {
    if (!form.appName) return
    fetch('/api/v1/rules', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ruleType: 'Rule-Application',
        ruleName: form.appName,
        content: {
          applicationName: form.appName,
          applicationVersion: form.appVersion,
          builtOnApplication: form.builtOnApplication || null,
          description: form.description,
        },
      }),
    }).then(() => { setShowCreate(false); setForm({ appName: '', appVersion: '01.01.01', builtOnApplication: '', description: '' }); fetchApps() })
  }

  const detail = selected ? apps.find(a => (a.ruleName || a.applicationName) === selected) : null
  const content = detail?.content || {}

  return (
    <div data-testid="application-manager-page" style={{ padding: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2 style={{ margin: 0, color: '#f1f5f9', fontSize: '1.1rem' }}>🏗️ Application Manager</h2>
        <button data-testid="create-app-button" onClick={() => setShowCreate(!showCreate)} style={S.btnPri}>
          + Create Application
        </button>
      </div>

      {showCreate && (
        <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: '0.5rem', padding: '1rem', marginBottom: '1rem' }}>
          <div style={S.field}>
            <label style={S.label}>Application Name</label>
            <input data-testid="app-name-input" style={S.input} value={form.appName}
              onChange={e => set('appName', e.target.value)} placeholder="e.g. FeCredit-Loan" />
          </div>
          <div style={S.field}>
            <label style={S.label}>Version</label>
            <input data-testid="app-version-input" style={S.input} value={form.appVersion}
              onChange={e => set('appVersion', e.target.value)} />
          </div>
          <div style={S.field}>
            <label style={S.label}>Built-On Application</label>
            <select data-testid="built-on-select" style={S.input} value={form.builtOnApplication}
              onChange={e => set('builtOnApplication', e.target.value)}>
              <option value="">— None —</option>
              {apps.map((a, i) => (
                <option key={i} value={a.ruleName || a.applicationName}>
                  {a.ruleName || a.applicationName}
                </option>
              ))}
            </select>
          </div>
          <div style={S.field}>
            <label style={S.label}>Description</label>
            <input style={S.input} value={form.description}
              onChange={e => set('description', e.target.value)} placeholder="Description" />
          </div>
          <button data-testid="save-button" onClick={handleCreate} style={S.btnPri}>Save</button>
        </div>
      )}

      {loading ? <div style={{ color: '#64748b' }}>Loading...</div> : (
        <table data-testid="app-table" style={S.table}>
          <thead><tr>{['Application', 'Version', 'Built-On', 'Status'].map(h => <th key={h} style={S.th}>{h}</th>)}</tr></thead>
          <tbody>
            {apps.length === 0 ? (
              <tr><td colSpan={4} style={{ ...S.td, textAlign: 'center', color: '#64748b' }}>No applications</td></tr>
            ) : apps.map((a, i) => {
              const name = a.ruleName || a.applicationName || a.content?.applicationName
              const c = a.content || {}
              return (
                <tr key={i} style={{ ...S.tr, cursor: 'pointer', background: selected === name ? '#1e293b' : 'transparent' }}
                  onClick={() => setSelected(name)}>
                  <td style={S.td}>{name}</td>
                  <td style={S.td}>{c.applicationVersion || a.version || '—'}</td>
                  <td style={S.td}>{c.builtOnApplication || '—'}</td>
                  <td style={S.td}>
                    <span style={{ color: (a.status || c.status) === 'ACTIVE' ? '#4ade80' : '#60a5fa' }}>
                      {a.status || c.status || 'DRAFT'}
                    </span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      )}

      {detail && (
        <div style={{ marginTop: '1.5rem' }}>
          <h3 style={{ color: '#f1f5f9', fontSize: '0.95rem', marginBottom: '0.75rem' }}>
            📋 <span style={{ color: '#6366f1' }}>{selected}</span> Details
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <h4 style={{ color: '#94a3b8', fontSize: '0.78rem', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Rulesets</h4>
              {(content.applicationRulesets || []).length === 0
                ? <div style={{ color: '#475569', fontSize: '0.8rem' }}>No rulesets configured</div>
                : (content.applicationRulesets || []).map((rs, i) => (
                  <div key={i} style={{ color: '#e2e8f0', fontSize: '0.8rem', padding: '0.25rem 0' }}>
                    📦 {rs.rulesetName || rs} {rs.rulesetVersion ? `(${rs.rulesetVersion})` : ''}
                  </div>
                ))}
            </div>
            <div>
              <h4 style={{ color: '#94a3b8', fontSize: '0.78rem', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Case Types</h4>
              {(content.caseTypeIds || []).length === 0
                ? <div style={{ color: '#475569', fontSize: '0.8rem' }}>No case types</div>
                : (content.caseTypeIds || []).map((ct, i) => (
                  <div key={i} style={{ color: '#e2e8f0', fontSize: '0.8rem', padding: '0.25rem 0' }}>💼 {ct}</div>
                ))}
            </div>
          </div>
          {content.description && (
            <div style={{ marginTop: '0.75rem', color: '#94a3b8', fontSize: '0.8rem' }}>{content.description}</div>
          )}
        </div>
      )}
    </div>
  )
}

const S = {
  field: { marginBottom: '0.75rem' },
  label: { display: 'block', fontSize: '0.75rem', color: '#94a3b8', marginBottom: '0.25rem', fontWeight: 600 },
  input: { width: '100%', padding: '0.45rem 0.6rem', background: '#0f172a', border: '1px solid #334155', borderRadius: '0.375rem', color: '#e2e8f0', fontSize: '0.82rem' },
  btnPri: { padding: '0.45rem 1rem', background: '#6366f1', border: 'none', borderRadius: '0.375rem', color: '#fff', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600 },
  table: { width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' },
  th: { textAlign: 'left', padding: '0.5rem 0.75rem', color: '#64748b', borderBottom: '1px solid #334155', fontSize: '0.72rem', textTransform: 'uppercase' },
  tr: { borderBottom: '1px solid #1e293b' },
  td: { padding: '0.6rem 0.75rem', color: '#e2e8f0' },
}
