import { useState, useCallback } from 'react'
import { useParams } from 'react-router-dom'
import { decisionApi } from '../api/decisionApi'

const C = {
  bg: '#0f172a', surface: '#1e293b', border: '#334155',
  text: '#f1f5f9', muted: '#94a3b8', dim: '#64748b',
  accent: '#6366f1', danger: '#ef4444', warn: '#f59e0b',
}

const S = {
  page: { padding: '1.5rem 2rem', background: C.bg, minHeight: '100vh', color: C.text },
  header: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' },
  title: { fontWeight: 800, fontSize: '1.4rem', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' },
  toolbar: { display: 'flex', gap: '0.5rem' },
  btn: { padding: '0.45rem 1rem', border: 'none', borderRadius: '0.5rem', fontWeight: 600, cursor: 'pointer', fontSize: '0.85rem' },
  btnP: { background: C.accent, color: '#fff' },
  btnS: { background: C.surface, color: C.muted, border: `1px solid ${C.border}` },
  btnD: { background: 'transparent', color: C.danger, border: `1px solid ${C.danger}`, padding: '0.2rem 0.4rem', fontSize: '0.78rem' },
  metaBar: { display: 'flex', gap: '1.5rem', marginBottom: '1.25rem', flexWrap: 'wrap', alignItems: 'center' },
  metaGroup: { display: 'flex', flexDirection: 'column', gap: '0.25rem' },
  metaLabel: { color: C.dim, fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' },
  select: { background: C.surface, border: `1px solid ${C.border}`, borderRadius: '0.4rem', color: C.text, padding: '0.4rem 0.6rem', fontSize: '0.85rem', outline: 'none' },
  input: { background: C.surface, border: `1px solid ${C.border}`, borderRadius: '0.4rem', color: C.text, padding: '0.4rem 0.6rem', fontSize: '0.85rem', outline: 'none', minWidth: '120px' },
  tableWrap: { background: C.surface, border: `1px solid ${C.border}`, borderRadius: '0.75rem', overflow: 'auto' },
  table: { width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' },
  th: { padding: '0.6rem 0.75rem', textAlign: 'left', borderBottom: `2px solid ${C.border}`, color: C.dim, fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.04em', whiteSpace: 'nowrap' },
  thCond: { background: '#1a2744' },
  thRes: { background: '#1a3a2a' },
  td: { padding: '0.5rem 0.75rem', borderBottom: `1px solid ${C.border}` },
  tdInput: { background: 'transparent', border: '1px solid transparent', color: C.text, padding: '0.35rem 0.5rem', width: '100%', fontSize: '0.85rem', borderRadius: '0.3rem', outline: 'none', boxSizing: 'border-box' },
  rowNum: { color: C.dim, fontSize: '0.75rem', width: '2rem', textAlign: 'center' },
  addBar: { padding: '0.75rem', textAlign: 'center' },
  defaultBox: { background: C.surface, border: `1px solid ${C.border}`, borderRadius: '0.75rem', padding: '1rem', marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' },
  evalPanel: { background: C.surface, border: `1px solid ${C.border}`, borderRadius: '0.75rem', padding: '1rem', marginTop: '1rem' },
  textarea: { width: '100%', minHeight: '80px', background: C.bg, border: `1px solid ${C.border}`, borderRadius: '0.4rem', color: C.text, padding: '0.6rem', fontFamily: 'monospace', fontSize: '0.82rem', boxSizing: 'border-box', outline: 'none' },
  pre: { color: '#a5f3fc', fontFamily: 'monospace', fontSize: '0.82rem', whiteSpace: 'pre-wrap', margin: '0.5rem 0 0' },
  err: { color: C.danger, fontSize: '0.85rem', marginTop: '0.5rem' },
  badge: { display: 'inline-block', padding: '0.15rem 0.5rem', borderRadius: '0.3rem', fontSize: '0.7rem', fontWeight: 700 },
}

const STRATEGIES = ['FIRST_HIT', 'ALL_HITS', 'WEIGHTED']
const OPERATORS = ['==', '!=', '>', '<', '>=', '<=', 'contains', 'startsWith', 'in']

function makeId() { return Math.random().toString(36).slice(2, 8) }
function initCond() { return { id: makeId(), property: '', operator: '==' } }
function initRes() { return { id: makeId(), property: '' } }
function initRow(cc, rc) {
  return { id: makeId(), conditions: Array.from({ length: cc }, () => ({ value: '' })), results: Array.from({ length: rc }, () => ({ value: '' })) }
}

export default function DecisionTablePage() {
  const { id } = useParams()
  const [tableName, setTableName] = useState(id === 'new' ? '' : id)
  const [strategy, setStrategy] = useState('FIRST_HIT')
  const [defaultReturn, setDefaultReturn] = useState('')
  const [condCols, setCondCols] = useState([initCond()])
  const [resCols, setResCols] = useState([initRes()])
  const [rows, setRows] = useState([initRow(1, 1)])
  const [evalInput, setEvalInput] = useState('{}')
  const [evalResult, setEvalResult] = useState(null)
  const [evalError, setEvalError] = useState(null)
  const [evalLoading, setEvalLoading] = useState(false)
  const [showEval, setShowEval] = useState(false)
  const [saving, setSaving] = useState(false)

  const addCondCol = () => { setCondCols(p => [...p, initCond()]); setRows(p => p.map(r => ({ ...r, conditions: [...r.conditions, { value: '' }] }))) }
  const addResCol = () => { setResCols(p => [...p, initRes()]); setRows(p => p.map(r => ({ ...r, results: [...r.results, { value: '' }] }))) }
  const rmCondCol = (i) => { if (condCols.length <= 1) return; setCondCols(p => p.filter((_, j) => j !== i)); setRows(p => p.map(r => ({ ...r, conditions: r.conditions.filter((_, j) => j !== i) }))) }
  const rmResCol = (i) => { if (resCols.length <= 1) return; setResCols(p => p.filter((_, j) => j !== i)); setRows(p => p.map(r => ({ ...r, results: r.results.filter((_, j) => j !== i) }))) }
  const addRow = () => setRows(p => [...p, initRow(condCols.length, resCols.length)])
  const rmRow = (i) => { if (rows.length > 1) setRows(p => p.filter((_, j) => j !== i)) }
  const updateCell = (ri, type, ci, val) => setRows(p => p.map((r, i) => { if (i !== ri) return r; const a = [...r[type]]; a[ci] = { ...a[ci], value: val }; return { ...r, [type]: a } }))

  const buildPayload = useCallback(() => ({
    name: tableName, ruleType: 'Rule-Declare-DecisionTable', evaluationStrategy: strategy,
    defaultReturn: defaultReturn || null,
    conditions: condCols.map(c => ({ property: c.property, operator: c.operator })),
    results: resCols.map(r => ({ property: r.property })),
    rows: rows.map(r => ({ conditions: r.conditions.map((c, ci) => ({ ...condCols[ci], value: c.value })), results: r.results.map((res, ri) => ({ property: resCols[ri].property, value: res.value })) })),
  }), [tableName, strategy, defaultReturn, condCols, resCols, rows])

  const handleSave = async () => { setSaving(true); try { await decisionApi.saveDecisionTable(buildPayload()) } catch {} setSaving(false) }
  const handleEval = () => {
    setEvalLoading(true); setEvalError(null)
    try { const d = JSON.parse(evalInput); decisionApi.evaluateTable(tableName || id, d).then(r => setEvalResult(r.data)).catch(e => setEvalError(e.message)).finally(() => setEvalLoading(false)) }
    catch { setEvalError('JSON không hợp lệ'); setEvalLoading(false) }
  }

  const stratBadge = strategy === 'FIRST_HIT' ? { bg: '#312e81', fg: '#a5b4fc' } : strategy === 'ALL_HITS' ? { bg: '#14532d', fg: '#86efac' } : { bg: '#78350f', fg: '#fcd34d' }

  return (
    <div style={S.page}>
      <div style={S.header}>
        <h1 style={S.title}>📊 Decision Table Designer {tableName && <span style={{ color: C.muted, fontWeight: 400, fontSize: '1rem' }}>— {tableName}</span>}</h1>
        <div style={S.toolbar}>
          <button style={{ ...S.btn, ...S.btnS }} onClick={() => setShowEval(!showEval)}>{showEval ? '✕ Close Test' : '▶ Test'}</button>
          <button style={{ ...S.btn, ...S.btnP }} onClick={handleSave} disabled={saving}>{saving ? 'Saving...' : '💾 Save'}</button>
        </div>
      </div>

      <div style={S.metaBar}>
        <div style={S.metaGroup}><span style={S.metaLabel}>Table Name</span><input style={S.input} value={tableName} onChange={e => setTableName(e.target.value)} placeholder="MyDecisionTable" /></div>
        <div style={S.metaGroup}><span style={S.metaLabel}>Evaluation Strategy</span>
          <select style={S.select} value={strategy} onChange={e => setStrategy(e.target.value)}>{STRATEGIES.map(s => <option key={s} value={s}>{s.replace(/_/g, ' ')}</option>)}</select>
        </div>
        <div style={S.metaGroup}><span style={S.metaLabel}>Default Return</span><input style={S.input} value={defaultReturn} onChange={e => setDefaultReturn(e.target.value)} placeholder="(none)" /></div>
        <div style={{ marginLeft: 'auto' }}><span style={{ ...S.badge, background: stratBadge.bg, color: stratBadge.fg }}>{strategy.replace(/_/g, ' ')}</span></div>
      </div>

      <div style={S.tableWrap}>
        <table style={S.table}>
          <thead><tr>
            <th style={{ ...S.th, width: '2rem' }}>#</th>
            {condCols.map((col, ci) => (
              <th key={col.id} style={{ ...S.th, ...S.thCond, minWidth: '180px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <span style={{ color: '#60a5fa' }}>IF</span>
                  <input style={{ ...S.input, flex: 1, fontSize: '0.75rem', padding: '0.2rem 0.4rem' }} value={col.property} placeholder="property" onChange={e => setCondCols(p => p.map((c, i) => i === ci ? { ...c, property: e.target.value } : c))} />
                  <select style={{ ...S.select, fontSize: '0.72rem', padding: '0.2rem' }} value={col.operator} onChange={e => setCondCols(p => p.map((c, i) => i === ci ? { ...c, operator: e.target.value } : c))}>{OPERATORS.map(o => <option key={o} value={o}>{o}</option>)}</select>
                  {condCols.length > 1 && <button style={S.btnD} onClick={() => rmCondCol(ci)}>✕</button>}
                </div>
              </th>
            ))}
            <th style={{ ...S.th, ...S.thCond, width: '2.5rem', textAlign: 'center', cursor: 'pointer' }} onClick={addCondCol}><span style={{ color: '#60a5fa', fontSize: '1rem' }}>+</span></th>
            {resCols.map((col, ri) => (
              <th key={col.id} style={{ ...S.th, ...S.thRes, minWidth: '150px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <span style={{ color: '#4ade80' }}>THEN</span>
                  <input style={{ ...S.input, flex: 1, fontSize: '0.75rem', padding: '0.2rem 0.4rem' }} value={col.property} placeholder="result" onChange={e => setResCols(p => p.map((c, i) => i === ri ? { ...c, property: e.target.value } : c))} />
                  {resCols.length > 1 && <button style={S.btnD} onClick={() => rmResCol(ri)}>✕</button>}
                </div>
              </th>
            ))}
            <th style={{ ...S.th, ...S.thRes, width: '2.5rem', textAlign: 'center', cursor: 'pointer' }} onClick={addResCol}><span style={{ color: '#4ade80', fontSize: '1rem' }}>+</span></th>
            <th style={{ ...S.th, width: '2.5rem' }}></th>
          </tr></thead>
          <tbody>
            {rows.map((row, ri) => (
              <tr key={row.id} style={{ background: ri % 2 ? 'rgba(255,255,255,0.02)' : 'transparent' }}>
                <td style={{ ...S.td, ...S.rowNum }}>{ri + 1}</td>
                {row.conditions.map((cell, ci) => <td key={ci} style={S.td}><input style={S.tdInput} value={cell.value} placeholder="value" onChange={e => updateCell(ri, 'conditions', ci, e.target.value)} /></td>)}
                <td style={S.td}></td>
                {row.results.map((cell, rci) => <td key={rci} style={S.td}><input style={S.tdInput} value={cell.value} placeholder="value" onChange={e => updateCell(ri, 'results', rci, e.target.value)} /></td>)}
                <td style={S.td}></td>
                <td style={S.td}>{rows.length > 1 && <button style={S.btnD} onClick={() => rmRow(ri)}>✕</button>}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div style={S.addBar}><button style={{ ...S.btn, ...S.btnS }} onClick={addRow}>+ Add Row</button></div>
      </div>

      {defaultReturn && <div style={S.defaultBox}><span style={{ color: C.dim, fontWeight: 600, fontSize: '0.8rem' }}>OTHERWISE →</span><span style={{ color: C.warn, fontWeight: 700 }}>{defaultReturn}</span></div>}

      {showEval && (
        <div style={S.evalPanel}>
          <div style={{ ...S.metaLabel, marginBottom: '0.5rem' }}>Test Input (JSON)</div>
          <textarea style={S.textarea} value={evalInput} onChange={e => setEvalInput(e.target.value)} />
          <button style={{ ...S.btn, ...S.btnP, marginTop: '0.5rem' }} onClick={handleEval} disabled={evalLoading}>{evalLoading ? 'Evaluating...' : '▶ Evaluate'}</button>
          {evalError && <p style={S.err}>{evalError}</p>}
          {evalResult && <pre style={S.pre}>{JSON.stringify(evalResult, null, 2)}</pre>}
        </div>
      )}
    </div>
  )
}
