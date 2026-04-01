import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { devopsApi } from '../api/devopsApi'

export default function RulesetListPage() {
  const [rulesets, setRulesets] = useState([])
  const [loading, setLoading] = useState(true)
  const nav = useNavigate()

  useEffect(() => {
    devopsApi.listRulesets().then(data => setRulesets(Array.isArray(data) ? data : []))
      .catch(() => setRulesets([])).finally(() => setLoading(false))
  }, [])

  const handleLock = async (name, version) => {
    const pw = prompt('Lock password:')
    if (pw) { await devopsApi.lockRuleset(name, version, pw); alert('Locked!') }
  }

  return (
    <div data-testid="ruleset-list-page" style={{ padding: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2 style={{ margin: 0, color: '#f1f5f9', fontSize: '1.1rem' }}>📦 Rulesets</h2>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button onClick={() => nav('export')} style={S.btnSec}>📤 RAP Export</button>
          <button onClick={() => nav('guardrails')} style={S.btnSec}>🛡️ Guardrails</button>
        </div>
      </div>
      {loading ? <div style={{ color: '#64748b' }}>Loading...</div> : (
        <table style={S.table}>
          <thead><tr>{['Name', 'Version', 'Status', 'Actions'].map(h => <th key={h} style={S.th}>{h}</th>)}</tr></thead>
          <tbody>
            {rulesets.length === 0 ? (
              <tr><td colSpan={4} style={{ ...S.td, textAlign: 'center', color: '#64748b' }}>No rulesets found</td></tr>
            ) : rulesets.map((r, i) => (
              <tr key={i} style={S.tr}>
                <td style={S.td}>{r.name || r.rulesetName}</td>
                <td style={S.td}>{r.version || r.rulesetVersion}</td>
                <td style={S.td}>
                  <span style={{ color: r.status === 'AVAILABLE' ? '#4ade80' : r.status === 'LOCKED' ? '#fbbf24' : '#60a5fa' }}>
                    {r.status}
                  </span>
                </td>
                <td style={S.td}>
                  {r.status === 'OPEN' && <button style={S.link} onClick={() => handleLock(r.name || r.rulesetName, r.version || r.rulesetVersion)}>Lock</button>}
                  {r.status === 'LOCKED' && <button style={S.link} onClick={() => devopsApi.makeAvailable(r.name || r.rulesetName, r.version || r.rulesetVersion)}>Make Available</button>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

const S = {
  table: { width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' },
  th: { textAlign: 'left', padding: '0.5rem 0.75rem', color: '#64748b', borderBottom: '1px solid #334155', fontSize: '0.72rem', textTransform: 'uppercase' },
  tr: { borderBottom: '1px solid #1e293b' },
  td: { padding: '0.6rem 0.75rem', color: '#e2e8f0' },
  btnSec: { padding: '0.4rem 0.8rem', background: 'transparent', border: '1px solid #475569', borderRadius: '0.375rem', color: '#e2e8f0', cursor: 'pointer', fontSize: '0.78rem' },
  link: { background: 'none', border: 'none', color: '#6366f1', cursor: 'pointer', fontSize: '0.75rem' },
}
