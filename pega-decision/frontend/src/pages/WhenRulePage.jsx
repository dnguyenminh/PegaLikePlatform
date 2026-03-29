import { useState, useCallback } from 'react'
import { useParams } from 'react-router-dom'
import { decisionApi } from '../api/decisionApi'

const C = {
  bg: '#0f172a', surface: '#1e293b', border: '#334155',
  text: '#f1f5f9', muted: '#94a3b8', dim: '#64748b',
  accent: '#6366f1', danger: '#ef4444', success: '#22c55e',
  andBg: '#312e81', andFg: '#a5b4fc', orBg: '#78350f', orFg: '#fcd34d',
  condBg: '#1a2744', condBorder: '#3b82f6',
}

const S = {
  page: { padding: '1.5rem 2rem', background: C.bg, minHeight: '100vh', color: C.text },
  header: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' },
  title: { fontWeight: 800, fontSize: '1.4rem', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' },
  toolbar: { display: 'flex', gap: '0.5rem' },
  btn: { padding: '0.45rem 1rem', border: 'none', borderRadius: '0.5rem', fontWeight: 600, cursor: 'pointer', fontSize: '0.85rem' },
  btnP: { background: C.accent, color: '#fff' },
  btnS: { background: C.surface, color: C.muted, border: `1px solid ${C.border}` },
  btnD: { background: 'transparent', color: C.danger, border: `1px solid ${C.danger}`, padding: '0.2rem 0.5rem', fontSize: '0.78rem' },
  btnSm: { padding: '0.25rem 0.6rem', fontSize: '0.78rem' },
  metaBar: { display: 'flex', gap: '1.5rem', marginBottom: '1.25rem', flexWrap: 'wrap', alignItems: 'center' },
  metaGroup: { display: 'flex', flexDirection: 'column', gap: '0.25rem' },
  metaLabel: { color: C.dim, fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' },
  input: { background: C.surface, border: `1px solid ${C.border}`, borderRadius: '0.4rem', color: C.text, padding: '0.4rem 0.6rem', fontSize: '0.85rem', outline: 'none', minWidth: '120px' },
  select: { background: C.surface, border: `1px solid ${C.border}`, borderRadius: '0.4rem', color: C.text, padding: '0.4rem 0.6rem', fontSize: '0.85rem', outline: 'none' },
  section: { background: C.surface, border: `1px solid ${C.border}`, borderRadius: '0.75rem', padding: '1.25rem', marginBottom: '1rem' },
  logicBox: { background: C.bg, border: `1px solid ${C.border}`, borderRadius: '0.5rem', padding: '1rem', fontFamily: 'monospace', fontSize: '1.1rem', color: '#e2e8f0', minHeight: '3rem', display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1rem' },
  logicToken: { display: 'inline-flex', alignItems: 'center', padding: '0.25rem 0.6rem', borderRadius: '0.35rem', fontWeight: 700, fontSize: '0.85rem' },
  condCard: { background: C.condBg, border: `1px solid ${C.condBorder}`, borderRadius: '0.5rem', padding: '0.75rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' },
  condLabel: { background: C.condBorder, color: '#fff', padding: '0.15rem 0.5rem', borderRadius: '0.3rem', fontWeight: 700, fontSize: '0.78rem', minWidth: '1.5rem', textAlign: 'center' },
  evalPanel: { background: C.surface, border: `1px solid ${C.border}`, borderRadius: '0.75rem', padding: '1rem', marginTop: '1rem' },
  textarea: { width: '100%', minHeight: '80px', background: C.bg, border: `1px solid ${C.border}`, borderRadius: '0.4rem', color: C.text, padding: '0.6rem', fontFamily: 'monospace', fontSize: '0.82rem', boxSizing: 'border-box', outline: 'none' },
  pre: { color: '#a5f3fc', fontFamily: 'monospace', fontSize: '0.82rem', whiteSpace: 'pre-wrap', margin: '0.5rem 0 0' },
  err: { color: C.danger, fontSize: '0.85rem', marginTop: '0.5rem' },
  resultTrue: { color: C.success, fontWeight: 700, fontSize: '1.1rem', marginTop: '0.75rem' },
  resultFalse: { color: C.danger, fontWeight: 700, fontSize: '1.1rem', marginTop: '0.75rem' },
}

const OPERATORS = ['==', '!=', '>', '<', '>=', '<=', 'contains', 'startsWith', 'isEmpty', 'isNotEmpty']
const LOGIC_OPS = ['AND', 'OR']
const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'

function makeId() { return Math.random().toString(36).slice(2, 8) }

function buildLogicString(conditions) {
  if (conditions.length === 0) return ''
  return conditions.map((c, i) => {
    const letter = LETTERS[i] || `C${i}`
    return i === 0 ? letter : `${c.logicOp} ${letter}`
  }).join(' ')
}

export default function WhenRulePage() {
  const { id } = useParams()
  const [ruleName, setRuleName] = useState(id === 'new' ? '' : id)
  const [conditions, setConditions] = useState([
    { id: makeId(), label: 'A', property: '', operator: '==', value: '', logicOp: '' },
  ])
  const [showEval, setShowEval] = useState(false)
  const [evalInput, setEvalInput] = useState('{}')
  const [evalResult, setEvalResult] = useState(null)
  const [evalError, setEvalError] = useState(null)
  const [evalLoading, setEvalLoading] = useState(false)
  const [saving, setSaving] = useState(false)

  const logicString = buildLogicString(conditions)

  const addCondition = () => {
    const idx = conditions.length
    const letter = LETTERS[idx] || `C${idx}`
    setConditions(p => [...p, { id: makeId(), label: letter, property: '', operator: '==', value: '', logicOp: 'AND' }])
  }

  const removeCondition = (idx) => {
    if (conditions.length <= 1) return
    setConditions(p => {
      const next = p.filter((_, i) => i !== idx)
      return next.map((c, i) => ({ ...c, label: LETTERS[i] || `C${i}`, logicOp: i === 0 ? '' : c.logicOp || 'AND' }))
    })
  }

  const updateCondition = (idx, field, value) => {
    setConditions(p => p.map((c, i) => i === idx ? { ...c, [field]: value } : c))
  }

  const buildPayload = useCallback(() => ({
    name: ruleName,
    ruleType: 'Rule-Obj-When',
    logicString,
    conditions: Object.fromEntries(conditions.map((c, i) => [
      LETTERS[i] || `C${i}`,
      { property: c.property, operator: c.operator, value: c.value }
    ])),
  }), [ruleName, logicString, conditions])

  const handleSave = async () => { setSaving(true); try { await decisionApi.saveWhenRule(buildPayload()) } catch {} setSaving(false) }

  const handleEval = () => {
    setEvalLoading(true); setEvalError(null)
    try {
      const d = JSON.parse(evalInput)
      decisionApi.evaluateWhen(ruleName || id, d)
        .then(r => setEvalResult(r.data))
        .catch(e => setEvalError(e.message))
        .finally(() => setEvalLoading(false))
    } catch { setEvalError('JSON không hợp lệ'); setEvalLoading(false) }
  }

  /* ── Render logic string tokens ───────────────────────── */
  const renderLogicTokens = () => {
    if (conditions.length === 0) return <span style={{ color: C.dim }}>No conditions</span>
    const tokens = []
    conditions.forEach((c, i) => {
      if (i > 0 && c.logicOp) {
        const isAnd = c.logicOp === 'AND'
        tokens.push(
          <span key={`op-${i}`} style={{ ...S.logicToken, background: isAnd ? C.andBg : C.orBg, color: isAnd ? C.andFg : C.orFg }}>
            {c.logicOp}
          </span>
        )
      }
      const letter = LETTERS[i] || `C${i}`
      tokens.push(
        <span key={`cond-${i}`} style={{ ...S.logicToken, background: C.condBg, color: C.condBorder, border: `1px solid ${C.condBorder}` }}>
          {letter}
        </span>
      )
    })
    return tokens
  }

  return (
    <div style={S.page}>
      <div style={S.header}>
        <h1 style={S.title}>❓ When Rule Editor {ruleName && <span style={{ color: C.muted, fontWeight: 400, fontSize: '1rem' }}>— {ruleName}</span>}</h1>
        <div style={S.toolbar}>
          <button style={{ ...S.btn, ...S.btnS }} onClick={() => setShowEval(!showEval)}>{showEval ? '✕ Close Test' : '▶ Test'}</button>
          <button style={{ ...S.btn, ...S.btnP }} onClick={handleSave} disabled={saving}>{saving ? 'Saving...' : '💾 Save'}</button>
        </div>
      </div>

      <div style={S.metaBar}>
        <div style={S.metaGroup}><span style={S.metaLabel}>Rule Name</span><input style={S.input} value={ruleName} onChange={e => setRuleName(e.target.value)} placeholder="MyWhenRule" /></div>
      </div>

      {/* Logic String Display */}
      <div style={S.section}>
        <div style={{ ...S.metaLabel, marginBottom: '0.75rem' }}>Logic Expression</div>
        <div style={S.logicBox}>{renderLogicTokens()}</div>
        <div style={{ color: C.dim, fontSize: '0.8rem', fontFamily: 'monospace' }}>{logicString || '(empty)'}</div>
      </div>

      {/* Conditions Map */}
      <div style={S.section}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
          <span style={S.metaLabel}>Conditions</span>
          <button style={{ ...S.btn, ...S.btnS, ...S.btnSm }} onClick={addCondition}>+ Add Condition</button>
        </div>
        {conditions.map((cond, idx) => (
          <div key={cond.id} style={S.condCard}>
            <span style={S.condLabel}>{LETTERS[idx] || `C${idx}`}</span>
            {idx > 0 && (
              <select style={{ ...S.select, fontSize: '0.78rem', padding: '0.25rem 0.4rem', fontWeight: 700, color: cond.logicOp === 'AND' ? C.andFg : C.orFg, background: cond.logicOp === 'AND' ? C.andBg : C.orBg, border: 'none' }} value={cond.logicOp} onChange={e => updateCondition(idx, 'logicOp', e.target.value)}>
                {LOGIC_OPS.map(o => <option key={o} value={o}>{o}</option>)}
              </select>
            )}
            <input style={{ ...S.input, flex: 2 }} value={cond.property} placeholder="property path" onChange={e => updateCondition(idx, 'property', e.target.value)} />
            <select style={S.select} value={cond.operator} onChange={e => updateCondition(idx, 'operator', e.target.value)}>
              {OPERATORS.map(o => <option key={o} value={o}>{o}</option>)}
            </select>
            <input style={{ ...S.input, flex: 2 }} value={cond.value} placeholder="compare value" onChange={e => updateCondition(idx, 'value', e.target.value)} />
            {conditions.length > 1 && <button style={S.btnD} onClick={() => removeCondition(idx)}>✕</button>}
          </div>
        ))}
      </div>

      {/* Evaluate Panel */}
      {showEval && (
        <div style={S.evalPanel}>
          <div style={{ ...S.metaLabel, marginBottom: '0.5rem' }}>Test Input (JSON)</div>
          <textarea style={S.textarea} value={evalInput} onChange={e => setEvalInput(e.target.value)} />
          <button style={{ ...S.btn, ...S.btnP, marginTop: '0.5rem' }} onClick={handleEval} disabled={evalLoading}>{evalLoading ? 'Evaluating...' : '▶ Evaluate'}</button>
          {evalError && <p style={S.err}>{evalError}</p>}
          {evalResult !== null && (
            <div style={evalResult?.result === true ? S.resultTrue : S.resultFalse}>
              Result: {String(evalResult?.result ?? evalResult)}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
