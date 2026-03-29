import { useState, useCallback } from 'react'
import { useParams } from 'react-router-dom'
import { decisionApi } from '../api/decisionApi'

const C = {
  bg: '#0f172a', surface: '#1e293b', border: '#334155',
  text: '#f1f5f9', muted: '#94a3b8', dim: '#64748b',
  accent: '#6366f1', danger: '#ef4444', success: '#22c55e',
  condBg: '#1e3a5f', leafBg: '#1a3a2a', condBorder: '#3b82f6', leafBorder: '#22c55e',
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
  treeWrap: { background: C.surface, border: `1px solid ${C.border}`, borderRadius: '0.75rem', padding: '1.5rem', overflow: 'auto' },
  condNode: { background: C.condBg, border: `2px solid ${C.condBorder}`, borderRadius: '0.75rem', padding: '0.75rem 1rem', marginBottom: '0.5rem', position: 'relative' },
  leafNode: { background: C.leafBg, border: `2px solid ${C.leafBorder}`, borderRadius: '0.75rem', padding: '0.75rem 1rem', marginBottom: '0.5rem' },
  branchWrap: { marginLeft: '2rem', paddingLeft: '1rem', borderLeft: `2px solid ${C.border}` },
  branchLabel: { color: C.muted, fontSize: '0.75rem', fontWeight: 600, marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.3rem' },
  nodeHeader: { display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' },
  nodeIcon: { fontSize: '1rem' },
  nodeType: { fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' },
  evalPanel: { background: C.surface, border: `1px solid ${C.border}`, borderRadius: '0.75rem', padding: '1rem', marginTop: '1rem' },
  textarea: { width: '100%', minHeight: '80px', background: C.bg, border: `1px solid ${C.border}`, borderRadius: '0.4rem', color: C.text, padding: '0.6rem', fontFamily: 'monospace', fontSize: '0.82rem', boxSizing: 'border-box', outline: 'none' },
  pre: { color: '#a5f3fc', fontFamily: 'monospace', fontSize: '0.82rem', whiteSpace: 'pre-wrap', margin: '0.5rem 0 0' },
  err: { color: C.danger, fontSize: '0.85rem', marginTop: '0.5rem' },
}

const OPERATORS = ['==', '!=', '>', '<', '>=', '<=', 'contains', 'in']

function makeId() { return Math.random().toString(36).slice(2, 8) }

function createLeaf(result = '') { return { id: makeId(), type: 'leaf', result } }
function createCondition(property = '', operator = '==', value = '') {
  return { id: makeId(), type: 'condition', property, operator, value, trueBranch: createLeaf('true'), falseBranch: createLeaf('false') }
}

/* ── Recursive tree node component ──────────────────────── */
function TreeNode({ node, onUpdate, onDelete, depth = 0 }) {
  if (node.type === 'leaf') {
    return (
      <div style={S.leafNode}>
        <div style={S.nodeHeader}>
          <span style={S.nodeIcon}>🍃</span>
          <span style={{ ...S.nodeType, color: C.success }}>Result</span>
          {onDelete && <button style={{ ...S.btn, ...S.btnD, ...S.btnSm, marginLeft: 'auto' }} onClick={onDelete}>✕</button>}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{ color: C.dim, fontSize: '0.8rem' }}>Return:</span>
          <input style={{ ...S.input, flex: 1 }} value={node.result} placeholder="result value" onChange={(e) => onUpdate({ ...node, result: e.target.value })} />
          <button style={{ ...S.btn, ...S.btnS, ...S.btnSm }} onClick={() => onUpdate(createCondition())}>↳ Add Branch</button>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div style={S.condNode}>
        <div style={S.nodeHeader}>
          <span style={S.nodeIcon}>🔀</span>
          <span style={{ ...S.nodeType, color: C.condBorder }}>Condition</span>
          {onDelete && <button style={{ ...S.btn, ...S.btnD, ...S.btnSm, marginLeft: 'auto' }} onClick={onDelete}>✕</button>}
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <input style={{ ...S.input, flex: 1 }} value={node.property} placeholder="property" onChange={(e) => onUpdate({ ...node, property: e.target.value })} />
          <select style={S.select} value={node.operator} onChange={(e) => onUpdate({ ...node, operator: e.target.value })}>
            {OPERATORS.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
          <input style={{ ...S.input, flex: 1 }} value={node.value} placeholder="value" onChange={(e) => onUpdate({ ...node, value: e.target.value })} />
        </div>
      </div>
      <div style={S.branchWrap}>
        <div style={S.branchLabel}><span style={{ color: C.success }}>✓</span> TRUE</div>
        <TreeNode node={node.trueBranch} onUpdate={(n) => onUpdate({ ...node, trueBranch: n })} onDelete={node.trueBranch.type === 'condition' ? () => onUpdate({ ...node, trueBranch: createLeaf() }) : null} depth={depth + 1} />
        <div style={{ ...S.branchLabel, marginTop: '0.5rem' }}><span style={{ color: C.danger }}>✗</span> FALSE</div>
        <TreeNode node={node.falseBranch} onUpdate={(n) => onUpdate({ ...node, falseBranch: n })} onDelete={node.falseBranch.type === 'condition' ? () => onUpdate({ ...node, falseBranch: createLeaf() }) : null} depth={depth + 1} />
      </div>
    </div>
  )
}

export default function DecisionTreePage() {
  const { id } = useParams()
  const [treeName, setTreeName] = useState(id === 'new' ? '' : id)
  const [rootNode, setRootNode] = useState(createCondition())
  const [showEval, setShowEval] = useState(false)
  const [evalInput, setEvalInput] = useState('{}')
  const [evalResult, setEvalResult] = useState(null)
  const [evalError, setEvalError] = useState(null)
  const [evalLoading, setEvalLoading] = useState(false)
  const [saving, setSaving] = useState(false)

  const buildPayload = useCallback(() => {
    function serialize(node) {
      if (node.type === 'leaf') return { type: 'leaf', result: node.result }
      return { type: 'condition', property: node.property, operator: node.operator, value: node.value, trueBranch: serialize(node.trueBranch), falseBranch: serialize(node.falseBranch) }
    }
    return { name: treeName, ruleType: 'Rule-Declare-DecisionTree', rootNode: serialize(rootNode) }
  }, [treeName, rootNode])

  const handleSave = async () => { setSaving(true); try { await decisionApi.saveDecisionTree(buildPayload()) } catch {} setSaving(false) }
  const handleEval = () => {
    setEvalLoading(true); setEvalError(null)
    try { const d = JSON.parse(evalInput); decisionApi.evaluateTree(treeName || id, d).then(r => setEvalResult(r.data)).catch(e => setEvalError(e.message)).finally(() => setEvalLoading(false)) }
    catch { setEvalError('JSON không hợp lệ'); setEvalLoading(false) }
  }

  return (
    <div style={S.page}>
      <div style={S.header}>
        <h1 style={S.title}>🌳 Decision Tree Designer {treeName && <span style={{ color: C.muted, fontWeight: 400, fontSize: '1rem' }}>— {treeName}</span>}</h1>
        <div style={S.toolbar}>
          <button style={{ ...S.btn, ...S.btnS }} onClick={() => setShowEval(!showEval)}>{showEval ? '✕ Close Test' : '▶ Test'}</button>
          <button style={{ ...S.btn, ...S.btnP }} onClick={handleSave} disabled={saving}>{saving ? 'Saving...' : '💾 Save'}</button>
        </div>
      </div>

      <div style={S.metaBar}>
        <div style={S.metaGroup}><span style={S.metaLabel}>Tree Name</span><input style={S.input} value={treeName} onChange={e => setTreeName(e.target.value)} placeholder="MyDecisionTree" /></div>
      </div>

      <div style={S.treeWrap}>
        <TreeNode node={rootNode} onUpdate={setRootNode} />
      </div>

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
