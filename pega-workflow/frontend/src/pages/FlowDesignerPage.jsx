import { useEffect, useState, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { workflowApi } from '../api/workflowApi'
import ShapePalette from '../components/ShapePalette'
import FlowCanvas from '../components/FlowCanvas'
import PropertiesPanel from '../components/PropertiesPanel'

const S = {
  page: { display: 'flex', flexDirection: 'column', height: '100%', background: '#0f172a' },
  header: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    padding: '0.5rem 1rem', background: '#1e293b', borderBottom: '1px solid #334155',
  },
  titleArea: { display: 'flex', alignItems: 'center', gap: '0.75rem' },
  title: { color: '#f1f5f9', fontWeight: 700, fontSize: '1.1rem', margin: 0 },
  meta: { color: '#64748b', fontSize: '0.75rem' },
  actions: { display: 'flex', gap: '0.5rem' },
  btn: {
    padding: '0.4rem 1rem', border: 'none', borderRadius: '0.375rem',
    fontWeight: 600, fontSize: '0.8rem', cursor: 'pointer',
  },
  saveBtn: { background: '#6366f1', color: '#fff' },
  backBtn: { background: '#334155', color: '#94a3b8' },
  body: { display: 'flex', flex: 1, overflow: 'hidden' },
  err: { color: '#f87171', padding: '2rem' },
  loading: { color: '#94a3b8', padding: '2rem' },
  saved: { color: '#22c55e', fontSize: '0.75rem', fontWeight: 600 },
  errCount: { color: '#f87171', fontSize: '0.75rem', fontWeight: 600 },
}

/** Validate flow graph */
function validateFlow(shapes, connectors) {
  const errors = []
  const starts = shapes.filter((s) => s.type === 'Start')
  const ends = shapes.filter((s) => s.type === 'End')
  if (starts.length === 0) errors.push({ shapeId: null, message: 'Flow must have exactly 1 Start shape' })
  if (starts.length > 1) starts.forEach((s) => errors.push({ shapeId: s.id, message: 'Only 1 Start shape allowed' }))
  if (ends.length === 0) errors.push({ shapeId: null, message: 'Flow must have at least 1 End shape' })
  const NON_CONNECTABLE = new Set(['Annotation', 'Swimlane'])
  shapes.forEach((s) => {
    if (s.type !== 'Start' && s.type !== 'Annotation' && s.type !== 'Swimlane' && !connectors.some((c) => c.toShapeId === s.id))
      errors.push({ shapeId: s.id, message: `${s.name || s.type} has no incoming connector` })
    if (s.type !== 'End' && s.type !== 'Annotation' && s.type !== 'Swimlane' && !connectors.some((c) => c.fromShapeId === s.id))
      errors.push({ shapeId: s.id, message: `${s.name || s.type} has no outgoing connector` })
  })
  return errors
}

/** Convert to Rule-Obj-Flow JSON payload */
function toFlowPayload(flowName, shapes, connectors, flowActions) {
  const SYSTEM_KEYS = new Set(['id', 'type', 'name', 'x', 'y', 'icon', 'color', 'label'])
  const clean = (obj) => {
    const out = {}
    Object.entries(obj).forEach(([k, v]) => { if (v !== undefined && v !== '' && v !== null) out[k] = v })
    return out
  }
  return {
    ruleType: 'Rule-Obj-Flow',
    name: flowName,
    shapes: shapes.map((s) => {
      const base = { id: s.id, type: s.type, name: s.name, x: s.x, y: s.y }
      Object.keys(s).forEach((k) => { if (!SYSTEM_KEYS.has(k) && s[k] !== undefined && s[k] !== '') base[k] = s[k] })
      return base
    }),
    connectors: connectors.map((c) => clean({
      id: c.id, fromShapeId: c.fromShapeId, toShapeId: c.toShapeId,
      label: c.label, whenRule: c.whenRule, condition: c.condition,
      flowActionName: c.flowActionName, likelihood: c.likelihood,
      conditionType: c.conditionType, isDefault: c.isDefault || undefined,
    })),
    ...(flowActions?.length ? { flowActions } : {}),
    ...(flowParameters?.length ? { parameters: flowParameters } : {}),
  }
}

export default function FlowDesignerPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isNew = id === 'new'

  const searchParams = typeof URLSearchParams !== 'undefined' ? new URLSearchParams(typeof window !== 'undefined' ? window.location.search : '') : null
  const processNameFromCase = searchParams?.get('processName') || ''

  const [flowName, setFlowName] = useState(isNew ? (processNameFromCase || 'New Flow') : '')
  const [shapes, setShapes] = useState([])
  const [connectors, setConnectors] = useState([])
  const [flowActions, setFlowActions] = useState([])
  const [flowParameters, setFlowParameters] = useState([]) // Flow input/output parameters
  const [selectedId, setSelectedId] = useState(null)
  const [zoom, setZoom] = useState(1)
  const [loading, setLoading] = useState(!isNew)
  const [error, setError] = useState(null)
  const [saved, setSaved] = useState(false)
  const [validationErrors, setValidationErrors] = useState([])

  // Set breadcrumb
  useEffect(() => {
    const shell = typeof window !== 'undefined' && window.__BPM_SHELL__
    shell?.setBreadcrumb([
      { label: 'Studio', path: '/studio' },
      { label: 'Flows', path: '/studio/flows' },
      { label: flowName || (isNew ? 'New Flow' : id) },
    ])
    return () => shell?.clearBreadcrumb()
  }, [flowName, id, isNew])

  useEffect(() => {
    if (isNew) return
    workflowApi.get(id)
      .then((r) => {
        const data = r.data?.content || r.data
        setFlowName(data?.name || id)
        setShapes(data?.shapes || [])
        setConnectors(data?.connectors || [])
        setFlowActions(data?.flowActions || [])
        setFlowParameters(data?.parameters || [])
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [id, isNew])

  useEffect(() => {
    if (shapes.length > 0) setValidationErrors(validateFlow(shapes, connectors))
    else setValidationErrors([])
  }, [shapes, connectors])

  const handleAddShape = useCallback((shape) => setShapes((prev) => [...prev, shape]), [])
  const handleUpdateShape = useCallback((shapeId, updates) => {
    setShapes((prev) => prev.map((s) => s.id === shapeId ? { ...s, ...updates } : s))
  }, [])
  const handleUpdateShapes = useCallback((newShapes) => setShapes(newShapes), [])
  const handleUpdateConnector = useCallback((connId, updates) => {
    setConnectors((prev) => prev.map((c) => c.id === connId ? { ...c, ...updates } : c))
  }, [])

  const handleDeleteShape = useCallback((shapeOrConnId) => {
    if (shapeOrConnId?.startsWith('conn_')) {
      setConnectors((prev) => prev.filter((c) => c.id !== shapeOrConnId))
      if (selectedId === shapeOrConnId) setSelectedId(null)
      return
    }
    setShapes((prev) => prev.filter((s) => s.id !== shapeOrConnId))
    setConnectors((prev) => prev.filter((c) => c.fromShapeId !== shapeOrConnId && c.toShapeId !== shapeOrConnId))
    if (selectedId === shapeOrConnId) setSelectedId(null)
  }, [selectedId])

  const handleAddConnector = useCallback((conn) => setConnectors((prev) => [...prev, conn]), [])

  const handleSave = async () => {
    const payload = toFlowPayload(flowName, shapes, connectors, flowActions)
    try {
      if (isNew) {
        const r = await workflowApi.create(payload)
        setSaved(true)
        setTimeout(() => setSaved(false), 2000)
        const newId = r.data?.id
        if (newId) navigate(`/studio/flows/${newId}`, { replace: true })
      } else {
        await workflowApi.update(id, payload)
        setSaved(true)
        setTimeout(() => setSaved(false), 2000)
      }
    } catch (e) {
      setError(e.message)
    }
  }

  const selectedShape = shapes.find((s) => s.id === selectedId)
  const selectedConnector = connectors.find((c) => c.id === selectedId)
  const errCount = validationErrors.length

  if (loading) return <div style={S.loading}>Đang tải Flow...</div>
  if (error && !shapes.length) return <div style={S.err}>Lỗi: {error}</div>

  return (
    <div style={S.page}>
      <div style={S.header}>
        <div style={S.titleArea}>
          <span style={{ fontSize: '1.2rem' }}>🔀</span>
          <div>
            <input
              style={{ ...S.title, background: 'transparent', border: 'none', outline: 'none', width: 200 }}
              value={flowName}
              onChange={(e) => setFlowName(e.target.value)}
            />
            <div style={S.meta}>
              {shapes.length} shapes · {connectors.length} connectors
              {errCount > 0 && <span style={S.errCount}> · {errCount} errors</span>}
            </div>
          </div>
          {saved && <span style={S.saved}>✓ Saved</span>}
        </div>
        <div style={S.actions}>
          <button style={{ ...S.btn, ...S.backBtn }} onClick={() => navigate('/studio/flows')}>← Back</button>
          <button style={{ ...S.btn, ...S.saveBtn }} onClick={handleSave}>💾 Save</button>
        </div>
      </div>

      <div style={S.body}>
        <ShapePalette />
        <FlowCanvas
          shapes={shapes}
          connectors={connectors}
          validationErrors={validationErrors}
          selectedId={selectedId}
          onSelectShape={setSelectedId}
          onUpdateShape={handleUpdateShape}
          onUpdateShapes={handleUpdateShapes}
          onAddShape={handleAddShape}
          onAddConnector={handleAddConnector}
          onUpdateConnector={handleUpdateConnector}
          onDeleteShape={handleDeleteShape}
          onDeleteConnector={(connId) => handleDeleteShape(connId)}
          zoom={zoom}
          onZoomChange={setZoom}
        />
        <PropertiesPanel
          shape={selectedShape}
          connector={selectedConnector}
          shapes={shapes}
          validationErrors={validationErrors}
          flowActions={flowActions}
          flowParameters={flowParameters}
          onUpdateShape={handleUpdateShape}
          onUpdateConnector={handleUpdateConnector}
          onDeleteShape={handleDeleteShape}
          onUpdateFlowActions={setFlowActions}
          onUpdateFlowParameters={setFlowParameters}
        />
      </div>
    </div>
  )
}
