import { useState } from 'react'
import { blueprintApi } from '../api/agenticApi'

const INDUSTRIES = ['', 'Banking', 'Insurance', 'Healthcare', 'Telecom', 'Government', 'Other']
const COMPLEXITIES = ['SIMPLE', 'MODERATE', 'COMPLEX']

export default function BlueprintPage() {
  const [desc, setDesc] = useState('')
  const [industry, setIndustry] = useState('')
  const [complexity, setComplexity] = useState('MODERATE')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleGenerate = async () => {
    if (!desc.trim()) return
    setLoading(true)
    try {
      const res = await blueprintApi.generate({ description: desc, industry: industry || null, complexity })
      setResult(res)
    } catch (e) {
      setResult({ error: e.message })
    } finally { setLoading(false) }
  }

  return (
    <div style={{ padding: '1.5rem' }}>
      <h2 style={{ color: '#f1f5f9', fontSize: '1.1rem', marginTop: 0 }}>🧠 GenAI Blueprint Generator</h2>
      <p style={{ color: '#64748b', fontSize: '0.82rem', marginBottom: '1rem' }}>
        Describe your business process in natural language. AI will generate a Case Type blueprint.
      </p>
      <div style={S.field}>
        <label style={S.label}>Business Description</label>
        <textarea style={{ ...S.input, minHeight: '6rem' }} value={desc} onChange={e => setDesc(e.target.value)}
          placeholder="e.g. A loan application process where customers submit documents, undergo credit check, get approval from manager, and receive disbursement..." />
      </div>
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
        <div style={{ flex: 1 }}>
          <label style={S.label}>Industry</label>
          <select style={S.input} value={industry} onChange={e => setIndustry(e.target.value)}>
            {INDUSTRIES.map(i => <option key={i} value={i}>{i || '— Auto-detect —'}</option>)}
          </select>
        </div>
        <div style={{ flex: 1 }}>
          <label style={S.label}>Complexity</label>
          <select style={S.input} value={complexity} onChange={e => setComplexity(e.target.value)}>
            {COMPLEXITIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>
      <button onClick={handleGenerate} disabled={loading || !desc.trim()} style={S.btnPri}>
        {loading ? '⏳ Generating...' : '🚀 Generate Blueprint'}
      </button>

      {result && !result.error && (
        <div style={{ marginTop: '1.5rem' }}>
          <h3 style={{ color: '#f1f5f9', fontSize: '0.95rem' }}>📋 {result.caseTypeName || 'Generated Blueprint'}</h3>
          {result.stages && (
            <div style={{ marginBottom: '1rem' }}>
              <div style={S.subTitle}>Stages</div>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {result.stages.map((s, i) => (
                  <div key={i} style={S.stageChip}>{s.name || s}</div>
                ))}
              </div>
            </div>
          )}
          {result.dataFields && (
            <div>
              <div style={S.subTitle}>Data Fields</div>
              <table style={S.table}>
                <thead><tr>{['Field', 'Type', 'Required'].map(h => <th key={h} style={S.th}>{h}</th>)}</tr></thead>
                <tbody>
                  {result.dataFields.map((f, i) => (
                    <tr key={i} style={S.tr}>
                      <td style={S.td}>{f.name || f.fieldName}</td>
                      <td style={S.td}>{f.type || f.fieldType}</td>
                      <td style={S.td}>{f.required ? '✅' : ''}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
      {result?.error && <div style={{ color: '#f87171', marginTop: '1rem' }}>Error: {result.error}</div>}
    </div>
  )
}

const S = {
  field: { marginBottom: '0.75rem' },
  label: { display: 'block', fontSize: '0.75rem', color: '#94a3b8', marginBottom: '0.25rem', fontWeight: 600 },
  input: { width: '100%', padding: '0.45rem 0.6rem', background: '#1e293b', border: '1px solid #334155', borderRadius: '0.375rem', color: '#e2e8f0', fontSize: '0.82rem', fontFamily: 'inherit' },
  btnPri: { padding: '0.5rem 1.2rem', background: '#6366f1', border: 'none', borderRadius: '0.375rem', color: '#fff', cursor: 'pointer', fontSize: '0.82rem', fontWeight: 600 },
  subTitle: { fontSize: '0.78rem', color: '#94a3b8', fontWeight: 600, marginBottom: '0.5rem', textTransform: 'uppercase' },
  stageChip: { padding: '0.3rem 0.7rem', background: '#1e293b', border: '1px solid #334155', borderRadius: '1rem', color: '#e2e8f0', fontSize: '0.75rem' },
  table: { width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' },
  th: { textAlign: 'left', padding: '0.4rem 0.6rem', color: '#64748b', borderBottom: '1px solid #334155', fontSize: '0.7rem', textTransform: 'uppercase' },
  tr: { borderBottom: '1px solid #1e293b' },
  td: { padding: '0.4rem 0.6rem', color: '#e2e8f0' },
}
