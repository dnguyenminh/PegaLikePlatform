import { useState, useEffect } from 'react'

export default function RulesetManagerPage() {
  const [rulesets, setRulesets] = useState([])
  const [loading, setLoading] = useState(true)
  const [showCreate, setShowCreate] = useState(false)
  const [form, setForm] = useState({ name: '', description: '' })
  const [selected, setSelected] = useState(null)
  const [versions, setVersions] = useState([])
  const [versionsLoading, setVersionsLoading] = useState(false)

  const fetchRulesets = () => {
    setLoading(true)
    fetch('/api/v1/rulesets').then(r => r.json())
      .then(d => setRulesets(Array.isArray(d) ? d : []))
      .catch(() => setRulesets([]))
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchRulesets() }, [])

  const handleCreate = () => {
    if (!form.name) return
    fetch('/api/v1/rulesets', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    }).then(() => { setShowCreate(false); setForm({ name: '', description: '' }); fetchRulesets() })
  }

  const selectRuleset = (name) => {
    setSelected(name)
    setVersionsLoading(true)
    fetch(`/api/v1/rulesets/${name}/versions`).then(r => r.json())
      .then(d => setVersions(Array.isArray(d) ? d : []))
      .catch(() => setVersions([]))
      .finally(() => setVersionsLoading(false))
  }

  const lockVersion = (name, version) => {
    fetch(`/api/v1/rulesets/${name}/versions/${version}/lock`, { method: 'POST' })
      .then(() => selectRuleset(name))
  }

  const unlockVersion = (name, version) => {
    fetch(`/api/v1/rulesets/${name}/versions/${version}/unlock`, { method: 'POST' })
      .then(() => selectRuleset(name))
  }

  return (
    <div data-testid="ruleset-manager-page" style={{ padding: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2 style={{ margin: 0, color: '#f1f5f9', fontSize: '1.1rem' }}>📦 Ruleset Manager</h2>
        <button data-testid="create-ruleset-button" onClick={() => setShowCreate(!showCreate)} style={S.btnPri}>
          + Create Ruleset
        </button>
      </div>

      {showCreate && (
        <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: '0.5rem', padding: '1rem', marginBottom: '1rem' }}>
          <div style={S.field}>
            <label style={S.label}>Ruleset Name</label>
            <input data-testid="ruleset-name-input" style={S.input} value={form.name}
              onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="e.g. MyApp" />
          </div>
          <div style={S.field}>
            <label style={S.label}>Description</label>
            <input style={S.input} value={form.description}
              onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="Description" />
          </div>
          <button data-testid="save-button" onClick={handleCreate} style={S.btnPri}>Save</button>
        </div>
      )}

      {loading ? <div style={{ color: '#64748b' }}>Loading...</div> : (
        <table data-testid="ruleset-table" style={S.table}>
          <thead><tr>{['Name', 'Version', 'Status', 'Description'].map(h => <th key={h} style={S.th}>{h}</th>)}</tr></thead>
          <tbody>
            {rulesets.length === 0 ? (
              <tr><td colSpan={4} style={{ ...S.td, textAlign: 'center', color: '#64748b' }}>No rulesets</td></tr>
            ) : rulesets.map((r, i) => (
              <tr key={i} style={{ ...S.tr, cursor: 'pointer', background: selected === (r.name || r.rulesetName) ? '#1e293b' : 'transparent' }}
                onClick={() => selectRuleset(r.name || r.rulesetName)}>
                <td style={S.td}>{r.name || r.rulesetName}</td>
                <td style={S.td}>{r.version || r.rulesetVersion}</td>
                <td style={S.td}>
                  <span style={{ color: r.status === 'AVAILABLE' ? '#4ade80' : r.status === 'LOCKED' ? '#fbbf24' : '#60a5fa' }}>
                    {r.status}
                  </span>
                </td>
                <td style={S.td}>{r.description || ''}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {selected && (
        <div style={{ marginTop: '1.5rem' }}>
          <h3 style={{ color: '#f1f5f9', fontSize: '0.95rem', marginBottom: '0.75rem' }}>
            Versions of <span style={{ color: '#6366f1' }}>{selected}</span>
          </h3>
          {versionsLoading ? <div style={{ color: '#64748b' }}>Loading versions...</div> : (
            <table data-testid="ruleset-versions-table" style={S.table}>
              <thead><tr>{['Version', 'Status', 'Created', 'Actions'].map(h => <th key={h} style={S.th}>{h}</th>)}</tr></thead>
              <tbody>
                {versions.length === 0 ? (
                  <tr><td colSpan={4} style={{ ...S.td, textAlign: 'center', color: '#64748b' }}>No versions</td></tr>
                ) : versions.map((v, i) => (
                  <tr key={i} style={S.tr}>
                    <td style={S.td}>{v.version}</td>
                    <td style={S.td}>
                      <span style={{ color: v.status === 'AVAILABLE' ? '#4ade80' : v.status === 'LOCKED' ? '#fbbf24' : '#60a5fa' }}>
                        {v.status}
                      </span>
                    </td>
                    <td style={S.td}>{v.createdAt || v.created || '—'}</td>
                    <td style={S.td}>
                      {v.status === 'OPEN' && (
                        <button data-testid="lock-button" onClick={e => { e.stopPropagation(); lockVersion(selected, v.version) }} style={S.link}>
                          🔒 Lock
                        </button>
                      )}
                      {v.status === 'LOCKED' && (
                        <button onClick={e => { e.stopPropagation(); unlockVersion(selected, v.version) }} style={S.link}>
                          🔓 Unlock
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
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
  link: { background: 'none', border: 'none', color: '#6366f1', cursor: 'pointer', fontSize: '0.75rem' },
  table: { width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' },
  th: { textAlign: 'left', padding: '0.5rem 0.75rem', color: '#64748b', borderBottom: '1px solid #334155', fontSize: '0.72rem', textTransform: 'uppercase' },
  tr: { borderBottom: '1px solid #1e293b' },
  td: { padding: '0.6rem 0.75rem', color: '#e2e8f0' },
}
