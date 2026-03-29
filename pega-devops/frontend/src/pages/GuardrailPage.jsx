import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { devopsApi } from '../api/devopsApi'

export default function GuardrailPage() {
  const nav = useNavigate()
  const [ruleset, setRuleset] = useState('')
  const [version, setVersion] = useState('01.01.01')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleCheck = async () => {
    if (!ruleset) return
    setLoading(true)
    try { setResult(await devopsApi.checkGuardrails(ruleset, version)) }
    catch (e) { setResult({ error: e.message }) }
    finally { setLoading(false) }
  }

  return (
    <div style={{ padding: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2 style={{ margin: 0, color: '#f1f5f9', fontSize: '1.1rem' }}>🛡️ Guardrail Check</h2>
        <button onClick={() => nav('/')} style={S.btnSec}>← Rulesets</button>
      </div>
      <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1rem' }}>
        <input style={S.input} value={ruleset} onChange={e => setRuleset(e.target.value)} placeholder="Ruleset name" />
        <input style={{ ...S.input, maxWidth: '8rem' }} value={version} onChange={e => setVersion(e.target.value)} />
        <button onClick={handleCheck} disabled={loading} style={S.btnPri}>{loading ? 'Checking...' : '🔍 Check'}</button>
      </div>
      {result && !result.error && (
        <div>
          <div style={{ marginBottom: '0.5rem', color: '#94a3b8', fontSize: '0.8rem' }}>
            Score: <span style={{ color: (result.score || 0) >= 80 ? '#4ade80' : '#f87171', fontWeight: 700 }}>{result.score || 'N/A'}</span>
          </div>
          {result.violations && result.violations.length > 0 ? (
            <table style={S.table}>
              <thead><tr>{['Severity', 'Rule', 'Message'].map(h => <th key={h} style={S.th}>{h}</th>)}</tr></thead>
              <tbody>
                {result.violations.map((v, i) => (
                  <tr key={i} style={S.tr}>
                    <td style={S.td}>
                      <span style={{ color: v.severity === 'ERROR' ? '#f87171' : v.severity === 'WARNING' ? '#fbbf24' : '#60a5fa' }}>
                        {v.severity}
                      </span>
                    </td>
                    <td style={S.td}>{v.ruleName || v.rule}</td>
                    <td style={S.td}>{v.message}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : <div style={{ color: '#4ade80', fontSize: '0.85rem' }}>✅ No violations found!</div>}
        </div>
      )}
      {result?.error && <div style={{ color: '#f87171' }}>Error: {result.error}</div>}
    </div>
  )
}

const S = {
  input: { flex: 1, padding: '0.45rem 0.6rem', background: '#1e293b', border: '1px solid #334155', borderRadius: '0.375rem', color: '#e2e8f0', fontSize: '0.82rem' },
  btnPri: { padding: '0.45rem 1rem', background: '#6366f1', border: 'none', borderRadius: '0.375rem', color: '#fff', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600, whiteSpace: 'nowrap' },
  btnSec: { padding: '0.4rem 0.8rem', background: 'transparent', border: '1px solid #475569', borderRadius: '0.375rem', color: '#e2e8f0', cursor: 'pointer', fontSize: '0.78rem' },
  table: { width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' },
  th: { textAlign: 'left', padding: '0.5rem 0.75rem', color: '#64748b', borderBottom: '1px solid #334155', fontSize: '0.72rem', textTransform: 'uppercase' },
  tr: { borderBottom: '1px solid #1e293b' },
  td: { padding: '0.6rem 0.75rem', color: '#e2e8f0' },
}
