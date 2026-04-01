import { useState, useRef, useCallback } from 'react'
import { ALL_SHAPES } from './ShapePalette'

const GRID_SIZE = 20

function snapToGrid(val) {
  return Math.round(val / GRID_SIZE) * GRID_SIZE
}

function shapeColor(type) {
  return ALL_SHAPES.find((s) => s.type === type)?.color || '#64748b'
}

function shapeIcon(type) {
  return ALL_SHAPES.find((s) => s.type === type)?.icon || '?'
}

const S = {
  canvas: {
    flex: 1, position: 'relative', overflow: 'hidden',
    background: '#0f172a',
    backgroundImage: 'radial-gradient(circle, #1e293b 1px, transparent 1px)',
    backgroundSize: '20px 20px',
  },
  inner: { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' },
  shape: {
    position: 'absolute', width: 120, height: 56,
    borderRadius: '0.5rem', display: 'flex', alignItems: 'center',
    gap: '0.5rem', padding: '0 0.75rem', cursor: 'move', userSelect: 'none',
    transition: 'box-shadow 0.15s',
  },
  shapeIcon: { fontSize: '1.1rem' },
  shapeLabel: { color: '#fff', fontSize: '0.75rem', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
  connector: { position: 'absolute', pointerEvents: 'none', top: 0, left: 0, overflow: 'visible' },
  port: {
    position: 'absolute', width: 10, height: 10, borderRadius: '50%',
    background: '#475569', border: '2px solid #94a3b8', cursor: 'crosshair',
    zIndex: 2,
  },
  toolbar: {
    position: 'absolute', top: 8, right: 8, display: 'flex', gap: '0.25rem', zIndex: 10,
  },
  toolBtn: {
    padding: '0.3rem 0.5rem', background: '#1e293b', border: '1px solid #334155',
    borderRadius: '0.25rem', color: '#94a3b8', fontSize: '0.75rem', cursor: 'pointer',
  },
  validationBadge: {
    position: 'absolute', top: -6, right: -6, width: 16, height: 16,
    borderRadius: '50%', background: '#ef4444', color: '#fff',
    fontSize: '0.6rem', fontWeight: 700, display: 'flex', alignItems: 'center',
    justifyContent: 'center', zIndex: 3,
  },
  dropHint: {
    position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
    color: '#475569', fontSize: '0.9rem', textAlign: 'center', pointerEvents: 'none',
  },
}

/** Simple auto-layout: arrange shapes in a top-down flow */
function autoLayout(shapes, connectors) {
  if (!shapes.length) return shapes
  // Build adjacency from connectors
  const children = {}
  const hasParent = new Set()
  connectors.forEach((c) => {
    if (!children[c.fromShapeId]) children[c.fromShapeId] = []
    children[c.fromShapeId].push(c.toShapeId)
    hasParent.add(c.toShapeId)
  })
  // Find roots (no incoming)
  const roots = shapes.filter((s) => !hasParent.has(s.id)).map((s) => s.id)
  if (roots.length === 0) roots.push(shapes[0].id)

  // BFS to assign levels
  const level = {}
  const queue = [...roots]
  roots.forEach((r) => { level[r] = 0 })
  while (queue.length) {
    const id = queue.shift()
    for (const child of (children[id] || [])) {
      if (level[child] === undefined) {
        level[child] = level[id] + 1
        queue.push(child)
      }
    }
  }
  // Assign positions
  const byLevel = {}
  shapes.forEach((s) => {
    const l = level[s.id] ?? 0
    if (!byLevel[l]) byLevel[l] = []
    byLevel[l].push(s.id)
  })
  const positioned = {}
  Object.entries(byLevel).forEach(([l, ids]) => {
    const lv = Number(l)
    ids.forEach((id, i) => {
      positioned[id] = { x: snapToGrid(60 + i * 180), y: snapToGrid(60 + lv * 120) }
    })
  })
  return shapes.map((s) => positioned[s.id] ? { ...s, ...positioned[s.id] } : s)
}

export default function FlowCanvas({ shapes, connectors, validationErrors, selectedId, onSelectShape, onUpdateShape, onUpdateShapes, onAddShape, onAddConnector, onDeleteShape, zoom, onZoomChange }) {
  const canvasRef = useRef(null)
  const [dragState, setDragState] = useState(null)
  const [connectingFrom, setConnectingFrom] = useState(null)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const [isPanning, setIsPanning] = useState(false)
  const panStart = useRef(null)

  const handleDrop = useCallback((e) => {
    e.preventDefault()
    const raw = e.dataTransfer.getData('application/bpm-shape')
    if (!raw) return
    const shape = JSON.parse(raw)
    const rect = canvasRef.current.getBoundingClientRect()
    const x = snapToGrid((e.clientX - rect.left - pan.x) / zoom)
    const y = snapToGrid((e.clientY - rect.top - pan.y) / zoom)
    onAddShape?.({ ...shape, id: `shape_${Date.now()}`, x, y, name: shape.label })
  }, [onAddShape, pan, zoom])

  const handleDragOver = (e) => e.preventDefault()

  const handleShapeMouseDown = (e, shape) => {
    if (e.button !== 0) return
    e.stopPropagation()
    onSelectShape?.(shape.id)
    const rect = canvasRef.current.getBoundingClientRect()
    setDragState({ id: shape.id, offsetX: e.clientX - rect.left - pan.x - shape.x * zoom, offsetY: e.clientY - rect.top - pan.y - shape.y * zoom })
  }

  const handleMouseMove = (e) => {
    if (dragState) {
      const rect = canvasRef.current.getBoundingClientRect()
      const x = snapToGrid((e.clientX - rect.left - pan.x - dragState.offsetX) / zoom)
      const y = snapToGrid((e.clientY - rect.top - pan.y - dragState.offsetY) / zoom)
      onUpdateShape?.(dragState.id, { x, y })
    }
    if (isPanning && panStart.current) {
      setPan({ x: e.clientX - panStart.current.x, y: e.clientY - panStart.current.y })
    }
  }

  const handleMouseUp = () => {
    if (dragState) setDragState(null)
    if (isPanning) { setIsPanning(false); panStart.current = null }
  }

  const handleCanvasMouseDown = (e) => {
    if (e.button === 1 || (e.button === 0 && e.altKey)) {
      setIsPanning(true)
      panStart.current = { x: e.clientX - pan.x, y: e.clientY - pan.y }
    } else {
      onSelectShape?.(null)
      if (connectingFrom) setConnectingFrom(null)
    }
  }

  // Wheel zoom (Ctrl+scroll or pinch)
  const handleWheel = useCallback((e) => {
    if (!e.ctrlKey && !e.metaKey) return
    e.preventDefault()
    const delta = e.deltaY > 0 ? -0.08 : 0.08
    onZoomChange?.(Math.min(2, Math.max(0.3, zoom + delta)))
  }, [zoom, onZoomChange])

  const handlePortClick = (shapeId) => {
    if (!connectingFrom) {
      setConnectingFrom(shapeId)
    } else if (connectingFrom !== shapeId) {
      onAddConnector?.({ id: `conn_${Date.now()}`, fromShapeId: connectingFrom, toShapeId: shapeId, label: '', condition: '' })
      setConnectingFrom(null)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Escape' && connectingFrom) {
      setConnectingFrom(null)
    } else if ((e.key === 'Delete' || e.key === 'Backspace') && selectedId) {
      onDeleteShape?.(selectedId)
    }
  }

  const handleAutoLayout = () => {
    const laid = autoLayout(shapes, connectors)
    onUpdateShapes?.(laid)
  }

  const errorsForShape = (id) => (validationErrors || []).filter((err) => err.shapeId === id)

  return (
    <div
      ref={canvasRef}
      style={S.canvas}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onMouseDown={handleCanvasMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onWheel={handleWheel}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="application"
      aria-label="Flow Designer Canvas"
    >
      {/* Toolbar */}
      <div style={S.toolbar}>
        <button style={S.toolBtn} onClick={() => onZoomChange?.(Math.min(zoom + 0.1, 2))} title="Zoom In">🔍+</button>
        <button style={S.toolBtn} onClick={() => onZoomChange?.(Math.max(zoom - 0.1, 0.3))} title="Zoom Out">🔍−</button>
        <button style={S.toolBtn} onClick={() => { onZoomChange?.(1); setPan({ x: 0, y: 0 }) }} title="Reset View">⟲</button>
        <button style={S.toolBtn} onClick={handleAutoLayout} title="Auto Layout">⊞</button>
      </div>

      {/* Connecting indicator */}
      {connectingFrom && (
        <div style={{ position: 'absolute', top: 8, left: '50%', transform: 'translateX(-50%)', zIndex: 10, padding: '0.25rem 0.75rem', background: '#6366f1', borderRadius: '0.25rem', color: '#fff', fontSize: '0.7rem', fontWeight: 600 }}>
          Click target shape to connect
        </div>
      )}

      {/* Scaled + panned layer */}
      <div style={{ ...S.inner, transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`, transformOrigin: '0 0' }}>
        {/* Connectors (SVG) */}
        {(connectors || []).map((c) => {
          const from = shapes.find((s) => s.id === c.fromShapeId)
          const to = shapes.find((s) => s.id === c.toShapeId)
          if (!from || !to) return null
          const x1 = from.x + 120, y1 = from.y + 28
          const x2 = to.x, y2 = to.y + 28
          const minX = Math.min(x1, x2) - 20
          const minY = Math.min(y1, y2) - 20
          const maxX = Math.max(x1, x2) + 20
          const maxY = Math.max(y1, y2) + 20
          const w = maxX - minX, h = Math.max(maxY - minY, 1)
          const dx = Math.abs(x2 - x1) * 0.5
          const pathD = `M ${x1 - minX} ${y1 - minY} C ${x1 + dx - minX} ${y1 - minY}, ${x2 - dx - minX} ${y2 - minY}, ${x2 - minX} ${y2 - minY}`
          const isSelected = selectedId === c.id
          return (
            <svg key={c.id} style={{ position: 'absolute', left: minX, top: minY, pointerEvents: 'none', overflow: 'visible' }} width={w} height={h}>
              <defs>
                <marker id={`arrow-${c.id}`} markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                  <polygon points="0 0, 8 3, 0 6" fill={isSelected ? '#60a5fa' : '#94a3b8'} />
                </marker>
              </defs>
              <path d={pathD} stroke="transparent" strokeWidth={12} fill="none" style={{ pointerEvents: 'stroke', cursor: 'pointer' }}
                onClick={(e) => { e.stopPropagation(); onSelectShape?.(c.id) }} />
              <path d={pathD} stroke={isSelected ? '#60a5fa' : '#94a3b8'} strokeWidth={2} fill="none" markerEnd={`url(#arrow-${c.id})`} />
              {c.label && (
                <text x={(x1 + x2) / 2 - minX} y={(y1 + y2) / 2 - minY - 8} fill="#94a3b8" fontSize="10" textAnchor="middle">{c.label}</text>
              )}
              {!c.label && c.flowActionName && (
                <text x={(x1 + x2) / 2 - minX} y={(y1 + y2) / 2 - minY - 8} fill="#60a5fa" fontSize="9" textAnchor="middle" fontStyle="italic">⚡{c.flowActionName}</text>
              )}
            </svg>
          )
        })}

        {/* Shapes */}
        {(shapes || []).map((shape) => {
          const color = shapeColor(shape.type)
          const errors = errorsForShape(shape.id)
          const isSelected = selectedId === shape.id
          const isConnectSource = connectingFrom === shape.id
          return (
            <div
              key={shape.id}
              style={{
                ...S.shape, left: shape.x, top: shape.y,
                background: color + '20',
                border: `2px solid ${isConnectSource ? '#22c55e' : isSelected ? '#fff' : color}`,
                boxShadow: isSelected ? `0 0 0 2px ${color}80` : 'none',
              }}
              onMouseDown={(e) => handleShapeMouseDown(e, shape)}
              role="button"
              aria-label={`${shape.type}: ${shape.name || shape.type}`}
            >
              <span style={S.shapeIcon}>{shapeIcon(shape.type)}</span>
              <span style={S.shapeLabel}>{shape.name || shape.type}</span>
              {shape.type !== 'End' && (
                <div style={{ ...S.port, right: -6, top: '50%', transform: 'translateY(-50%)' }}
                  onClick={(e) => { e.stopPropagation(); handlePortClick(shape.id) }} title="Connect from here" />
              )}
              {shape.type !== 'Start' && (
                <div style={{ ...S.port, left: -6, top: '50%', transform: 'translateY(-50%)' }}
                  onClick={(e) => { e.stopPropagation(); handlePortClick(shape.id) }} title="Connect to here" />
              )}
              {errors.length > 0 && (
                <div style={S.validationBadge} title={errors.map((e) => e.message).join(', ')}>{errors.length}</div>
              )}
            </div>
          )
        })}

        {(!shapes || shapes.length === 0) && (
          <div style={S.dropHint}>
            Kéo Shape từ palette bên trái vào đây<br />để bắt đầu thiết kế Flow
          </div>
        )}
      </div>
    </div>
  )
}
