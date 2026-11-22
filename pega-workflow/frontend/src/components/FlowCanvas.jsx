import { useState, useRef, useCallback, useEffect } from 'react'
import { ALL_SHAPES } from './ShapePalette'

const GRID = 20
const MIN_W = 100
const MIN_H = 48
const DEF_W = 140
const DEF_H = 56
const PORT_R = 5
const ARROW_SIZE = 10

const snap = (v) => Math.round(v / GRID) * GRID

function shapeColor(type) { return ALL_SHAPES.find(s => s.type === type)?.color || '#64748b' }
function shapeIcon(type) { return ALL_SHAPES.find(s => s.type === type)?.icon || '?' }

/* ── Port positions: 12 ports around shape (3 per side) ── */
function getPorts(shape) {
  const w = shape.w || DEF_W, h = shape.h || DEF_H
  return [
    // Top: left, center, right
    { key: 'top-l', x: shape.x + w * 0.25, y: shape.y },
    { key: 'top-c', x: shape.x + w * 0.5,  y: shape.y },
    { key: 'top-r', x: shape.x + w * 0.75, y: shape.y },
    // Right: top, center, bottom
    { key: 'right-t', x: shape.x + w, y: shape.y + h * 0.25 },
    { key: 'right-c', x: shape.x + w, y: shape.y + h * 0.5 },
    { key: 'right-b', x: shape.x + w, y: shape.y + h * 0.75 },
    // Bottom: left, center, right
    { key: 'bottom-l', x: shape.x + w * 0.25, y: shape.y + h },
    { key: 'bottom-c', x: shape.x + w * 0.5,  y: shape.y + h },
    { key: 'bottom-r', x: shape.x + w * 0.75, y: shape.y + h },
    // Left: top, center, bottom
    { key: 'left-t', x: shape.x, y: shape.y + h * 0.25 },
    { key: 'left-c', x: shape.x, y: shape.y + h * 0.5 },
    { key: 'left-b', x: shape.x, y: shape.y + h * 0.75 },
  ]
}

/* ── Find nearest port to a point ── */
function nearestPort(shape, px, py) {
  const ports = getPorts(shape)
  let best = ports[0], bestD = Infinity
  for (const p of ports) {
    const d = (p.x - px) ** 2 + (p.y - py) ** 2
    if (d < bestD) { bestD = d; best = p }
  }
  return best
}

/* ── Connector endpoint: shape port or free point ── */
function resolveEndpoint(shapes, shapeId, portKey, freeX, freeY, otherX, otherY) {
  const shape = shapes.find(s => s.id === shapeId)
  if (!shape) return { x: freeX ?? 0, y: freeY ?? 0 }
  if (portKey) {
    const port = getPorts(shape).find(p => p.key === portKey)
    if (port) return port
  }
  // No port key — snap to nearest port toward the other endpoint
  if (otherX != null && otherY != null) {
    return nearestPort(shape, otherX, otherY)
  }
  const w = shape.w || DEF_W, h = shape.h || DEF_H
  return { x: shape.x + w, y: shape.y + h / 2 }
}

/* ── Cubic bezier path with arrowhead ── */
function connectorPath(x1, y1, x2, y2) {
  const dx = Math.abs(x2 - x1), dy = Math.abs(y2 - y1)
  const cx = Math.max(dx, dy) * 0.4
  // Determine dominant direction for control points
  if (Math.abs(x2 - x1) > Math.abs(y2 - y1)) {
    return `M ${x1} ${y1} C ${x1 + cx} ${y1}, ${x2 - cx} ${y2}, ${x2} ${y2}`
  }
  return `M ${x1} ${y1} C ${x1} ${y1 + cx}, ${x2} ${y2 - cx}, ${x2} ${y2}`
}

/* ── Arrow angle at endpoint ── */
function arrowAngle(x1, y1, x2, y2) {
  return Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI
}

/* ── Auto-layout ── */
function autoLayout(shapes, connectors) {
  if (!shapes.length) return shapes
  const children = {}, hasParent = new Set()
  connectors.forEach(c => {
    if (!children[c.fromShapeId]) children[c.fromShapeId] = []
    children[c.fromShapeId].push(c.toShapeId)
    hasParent.add(c.toShapeId)
  })
  const roots = shapes.filter(s => !hasParent.has(s.id)).map(s => s.id)
  if (!roots.length) roots.push(shapes[0].id)
  const level = {}
  const queue = [...roots]
  roots.forEach(r => { level[r] = 0 })
  while (queue.length) {
    const id = queue.shift()
    for (const ch of (children[id] || [])) {
      if (level[ch] === undefined) { level[ch] = level[id] + 1; queue.push(ch) }
    }
  }
  const byLevel = {}
  shapes.forEach(s => {
    const l = level[s.id] ?? 0
    if (!byLevel[l]) byLevel[l] = []
    byLevel[l].push(s.id)
  })
  const pos = {}
  Object.entries(byLevel).forEach(([l, ids]) => {
    ids.forEach((id, i) => {
      pos[id] = { x: snap(80 + i * 200), y: snap(60 + Number(l) * 130) }
    })
  })
  return shapes.map(s => pos[s.id] ? { ...s, ...pos[s.id] } : s)
}

/* ════════════════════════════════════════════════════════════════════════════ */

export default function FlowCanvas({
  shapes, connectors, validationErrors, selectedId,
  onSelectShape, onUpdateShape, onUpdateShapes, onAddShape,
  onAddConnector, onUpdateConnector, onDeleteShape, onDeleteConnector,
  zoom, onZoomChange,
}) {
  const canvasRef = useRef(null)
  const [drag, setDrag] = useState(null)          // shape drag
  const [resize, setResize] = useState(null)       // shape resize
  const [connDrag, setConnDrag] = useState(null)   // connector endpoint drag
  const [drawing, setDrawing] = useState(null)     // new connector drawing
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const [isPanning, setIsPanning] = useState(false)
  const panStart = useRef(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [hoveredShape, setHoveredShape] = useState(null)
  const [hoveredPort, setHoveredPort] = useState(null) // { shapeId, key }

  /* ── Canvas coords from mouse event ── */
  const canvasCoords = useCallback((e) => {
    const r = canvasRef.current.getBoundingClientRect()
    return { x: (e.clientX - r.left - pan.x) / zoom, y: (e.clientY - r.top - pan.y) / zoom }
  }, [pan, zoom])

  /* ── Drop from palette ── */
  const handleDrop = useCallback((e) => {
    e.preventDefault()
    const raw = e.dataTransfer.getData('application/bpm-shape')
    if (!raw) return
    const shape = JSON.parse(raw)
    const { x, y } = canvasCoords(e)
    onAddShape?.({ ...shape, id: `shape_${Date.now()}`, x: snap(x - DEF_W / 2), y: snap(y - DEF_H / 2), w: DEF_W, h: DEF_H, name: shape.label })
  }, [onAddShape, canvasCoords])

  /* ── Mouse move: handle all drag modes ── */
  const handleMouseMove = useCallback((e) => {
    const { x, y } = canvasCoords(e)
    setMousePos({ x, y })

    if (drag) {
      onUpdateShape?.(drag.id, { x: snap(x - drag.ox), y: snap(y - drag.oy) })
    } else if (resize) {
      const s = shapes.find(sh => sh.id === resize.id)
      if (s) {
        const nw = snap(Math.max(MIN_W, x - s.x))
        const nh = snap(Math.max(MIN_H, y - s.y))
        onUpdateShape?.(resize.id, { w: nw, h: nh })
      }
    } else if (connDrag) {
      // Dragging connector endpoint — find nearest shape port
      const hitShape = shapes.find(s => {
        const w = s.w || DEF_W, h = s.h || DEF_H
        return x >= s.x - 15 && x <= s.x + w + 15 && y >= s.y - 15 && y <= s.y + h + 15
      })
      const hp = hitShape ? nearestPort(hitShape, x, y) : null
      const portDist = hp ? Math.hypot(hp.x - x, hp.y - y) : Infinity
      setHoveredPort(portDist < 25 && hitShape ? { shapeId: hitShape.id, key: hp.key } : null)
      setConnDrag(prev => ({ ...prev, curX: x, curY: y, hoverShape: hitShape?.id || null }))
    } else if (drawing) {
      const hitShape = shapes.find(s => {
        if (s.id === drawing.fromId) return false
        const w = s.w || DEF_W, h = s.h || DEF_H
        return x >= s.x - 15 && x <= s.x + w + 15 && y >= s.y - 15 && y <= s.y + h + 15
      })
      const hp = hitShape ? nearestPort(hitShape, x, y) : null
      const portDist = hp ? Math.hypot(hp.x - x, hp.y - y) : Infinity
      setHoveredPort(portDist < 25 && hitShape ? { shapeId: hitShape.id, key: hp.key } : null)
      setDrawing(prev => ({ ...prev, curX: x, curY: y }))
    } else if (isPanning && panStart.current) {
      setPan({ x: e.clientX - panStart.current.x, y: e.clientY - panStart.current.y })
    }
  }, [drag, resize, connDrag, drawing, isPanning, shapes, canvasCoords, onUpdateShape])

  /* ── Mouse up: finalize all drags ── */
  const handleMouseUp = useCallback((e) => {
    const { x, y } = canvasCoords(e)

    if (connDrag) {
      // Reconnect connector endpoint to new shape or leave detached
      const hitShape = shapes.find(s => {
        const w = s.w || DEF_W, h = s.h || DEF_H
        return x >= s.x - 15 && x <= s.x + w + 15 && y >= s.y - 15 && y <= s.y + h + 15
      })
      const conn = connectors.find(c => c.id === connDrag.connId)
      if (conn) {
        const update = {}
        if (connDrag.end === 'from') {
          if (hitShape && hitShape.id !== conn.toShapeId) {
            const port = nearestPort(hitShape, x, y)
            update.fromShapeId = hitShape.id
            update.fromPort = port.key
            update.fromFreeX = undefined; update.fromFreeY = undefined
          } else {
            // Detached — store free position
            update.fromShapeId = null; update.fromPort = null
            update.fromFreeX = snap(x); update.fromFreeY = snap(y)
          }
        } else {
          if (hitShape && hitShape.id !== conn.fromShapeId) {
            const port = nearestPort(hitShape, x, y)
            update.toShapeId = hitShape.id
            update.toPort = port.key
            update.toFreeX = undefined; update.toFreeY = undefined
          } else {
            update.toShapeId = null; update.toPort = null
            update.toFreeX = snap(x); update.toFreeY = snap(y)
          }
        }
        onUpdateConnector?.(connDrag.connId, update)
      }
      setConnDrag(null)
      setHoveredPort(null)
    }

    if (drawing) {
      const hitShape = shapes.find(s => {
        const w = s.w || DEF_W, h = s.h || DEF_H
        return x >= s.x - 15 && x <= s.x + w + 15 && y >= s.y - 15 && y <= s.y + h + 15
      })
      if (hitShape && hitShape.id !== drawing.fromId) {
        const fromShape = shapes.find(s => s.id === drawing.fromId)
        const toPort = nearestPort(hitShape, x, y)
        const fromPort = nearestPort(fromShape, drawing.startX, drawing.startY)
        onAddConnector?.({
          id: `conn_${Date.now()}`,
          fromShapeId: drawing.fromId, fromPort: fromPort.key,
          toShapeId: hitShape.id, toPort: toPort.key,
          label: '', condition: '',
        })
      }
      setDrawing(null)
      setHoveredPort(null)
    }
    setDrag(null)
    setResize(null)
    if (isPanning) { setIsPanning(false); panStart.current = null }
  }, [connDrag, drawing, shapes, connectors, isPanning, canvasCoords, onAddConnector, onUpdateConnector])

  /* ── Canvas background click ── */
  const handleCanvasMouseDown = (e) => {
    if (e.button === 1 || (e.button === 0 && e.altKey)) {
      setIsPanning(true)
      panStart.current = { x: e.clientX - pan.x, y: e.clientY - pan.y }
    } else {
      onSelectShape?.(null)
    }
  }

  /* ── Wheel zoom ── */
  const handleWheel = useCallback((e) => {
    if (!e.ctrlKey && !e.metaKey) return
    e.preventDefault()
    const d = e.deltaY > 0 ? -0.08 : 0.08
    onZoomChange?.(Math.min(2, Math.max(0.3, zoom + d)))
  }, [zoom, onZoomChange])

  /* ── Keyboard ── */
  const handleKeyDown = (e) => {
    if (e.key === 'Escape') { setDrawing(null); setConnDrag(null); setHoveredPort(null) }
    if ((e.key === 'Delete' || e.key === 'Backspace') && selectedId) {
      // Check if selected is a connector
      if (connectors.find(c => c.id === selectedId)) {
        onDeleteConnector?.(selectedId)
      } else {
        onDeleteShape?.(selectedId)
      }
    }
  }

  const errorsFor = (id) => (validationErrors || []).filter(e => e.shapeId === id)

  /* ── Render connector ── */
  const renderConnector = (c) => {
    // Resolve endpoints — pass other endpoint coords for smart port snapping
    const fromRaw = c.fromShapeId
      ? resolveEndpoint(shapes, c.fromShapeId, c.fromPort, c.fromFreeX, c.fromFreeY)
      : { x: c.fromFreeX ?? 0, y: c.fromFreeY ?? 0 }
    const toRaw = c.toShapeId
      ? resolveEndpoint(shapes, c.toShapeId, c.toPort, c.toFreeX, c.toFreeY)
      : { x: c.toFreeX ?? 0, y: c.toFreeY ?? 0 }
    // Second pass: resolve with knowledge of other endpoint for better port selection
    const fromPt = c.fromShapeId && !c.fromPort
      ? resolveEndpoint(shapes, c.fromShapeId, c.fromPort, c.fromFreeX, c.fromFreeY, toRaw.x, toRaw.y)
      : fromRaw
    const toPt = c.toShapeId && !c.toPort
      ? resolveEndpoint(shapes, c.toShapeId, c.toPort, c.toFreeX, c.toFreeY, fromPt.x, fromPt.y)
      : toRaw

    const isSel = selectedId === c.id
    const color = isSel ? '#60a5fa' : '#94a3b8'
    // Shorten path so curve ends exactly at port, not overshooting into shape
    const angle = arrowAngle(fromPt.x, fromPt.y, toPt.x, toPt.y)
    const rad = angle * Math.PI / 180
    const tipX = toPt.x, tipY = toPt.y
    const endX = toPt.x - Math.cos(rad) * ARROW_SIZE, endY = toPt.y - Math.sin(rad) * ARROW_SIZE
    const pathD = connectorPath(fromPt.x, fromPt.y, endX, endY)
    const midX = (fromPt.x + toPt.x) / 2, midY = (fromPt.y + toPt.y) / 2

    return (
      <g key={c.id}>
        {/* Hit area */}
        <path d={pathD} stroke="transparent" strokeWidth={14} fill="none"
          style={{ cursor: 'pointer' }}
          onClick={(e) => { e.stopPropagation(); onSelectShape?.(c.id) }} />
        {/* Visible line — ends before port, arrow fills the gap */}
        <path d={pathD} stroke={color} strokeWidth={isSel ? 2.5 : 1.8} fill="none"
          strokeDasharray={(!c.fromShapeId || !c.toShapeId) ? '6 3' : 'none'} />
        {/* Arrowhead — tip exactly at port on shape boundary */}
        <polygon
          points={`${-ARROW_SIZE},${-ARROW_SIZE / 2} 0,0 ${-ARROW_SIZE},${ARROW_SIZE / 2}`}
          fill={color}
          transform={`translate(${tipX},${tipY}) rotate(${angle})`}
        />
        {/* Draggable endpoints */}
        <circle cx={fromPt.x} cy={fromPt.y} r={isSel ? 6 : 4}
          fill={isSel ? '#22c55e' : '#475569'} stroke="#fff" strokeWidth={1.5}
          style={{ cursor: 'grab' }}
          onMouseDown={(e) => {
            e.stopPropagation()
            onSelectShape?.(c.id)
            setConnDrag({ connId: c.id, end: 'from', curX: fromPt.x, curY: fromPt.y, hoverShape: null })
          }} />
        <circle cx={toPt.x} cy={toPt.y} r={isSel ? 6 : 4}
          fill={isSel ? '#ef4444' : '#475569'} stroke="#fff" strokeWidth={1.5}
          style={{ cursor: 'grab' }}
          onMouseDown={(e) => {
            e.stopPropagation()
            onSelectShape?.(c.id)
            setConnDrag({ connId: c.id, end: 'to', curX: toPt.x, curY: toPt.y, hoverShape: null })
          }} />
        {/* Label */}
        {c.label && (
          <text x={midX} y={midY - 8} fill="#94a3b8" fontSize="10" textAnchor="middle">{c.label}</text>
        )}
      </g>
    )
  }

  /* ── Render shape ── */
  const renderShape = (shape) => {
    const w = shape.w || DEF_W, h = shape.h || DEF_H
    const color = shapeColor(shape.type)
    const errors = errorsFor(shape.id)
    const isSel = selectedId === shape.id
    const isHovered = hoveredShape === shape.id
    const ports = getPorts(shape)
    const showPorts = isSel || isHovered || drawing

    return (
      <div key={shape.id}>
        {/* Shape body */}
        <div
          style={{
            position: 'absolute', left: shape.x, top: shape.y, width: w, height: h,
            borderRadius: '0.5rem', display: 'flex', alignItems: 'center',
            gap: '0.5rem', padding: '0 0.75rem', cursor: 'move', userSelect: 'none',
            background: color + '20',
            border: `2px solid ${isSel ? '#fff' : color}`,
            boxShadow: isSel ? `0 0 0 2px ${color}80` : 'none',
            transition: 'box-shadow 0.15s',
          }}
          onMouseDown={(e) => {
            if (e.button !== 0) return
            e.stopPropagation()
            onSelectShape?.(shape.id)
            const { x, y } = canvasCoords(e)
            setDrag({ id: shape.id, ox: x - shape.x, oy: y - shape.y })
          }}
          onMouseEnter={() => setHoveredShape(shape.id)}
          onMouseLeave={() => setHoveredShape(null)}
          role="button"
          aria-label={`${shape.type}: ${shape.name || shape.type}`}
        >
          <span style={{ fontSize: '1.1rem' }}>{shapeIcon(shape.type)}</span>
          <span style={{ color: '#fff', fontSize: '0.72rem', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', flex: 1 }}>
            {shape.name || shape.type}
          </span>
          {errors.length > 0 && (
            <div style={{
              position: 'absolute', top: -6, right: -6, width: 16, height: 16,
              borderRadius: '50%', background: '#ef4444', color: '#fff',
              fontSize: '0.6rem', fontWeight: 700, display: 'flex', alignItems: 'center',
              justifyContent: 'center', zIndex: 3,
            }} title={errors.map(e => e.message).join(', ')}>{errors.length}</div>
          )}
        </div>

        {/* Connection ports (12 points, 3 per side) */}
        {showPorts && ports.map(p => {
          const isTarget = hoveredPort && hoveredPort.shapeId === shape.id && hoveredPort.key === p.key
          return (
            <div
              key={p.key}
              style={{
                position: 'absolute', left: p.x - PORT_R, top: p.y - PORT_R,
                width: PORT_R * 2, height: PORT_R * 2, borderRadius: '50%',
                background: isTarget ? '#22c55e' : (drawing || connDrag) ? '#475569' : '#475569',
                border: isTarget ? '2px solid #fff' : '2px solid #94a3b8',
                cursor: 'crosshair', zIndex: 4,
                transform: isTarget ? 'scale(2)' : 'scale(1)',
                transition: 'transform 0.12s, background 0.12s, border 0.12s',
                boxShadow: isTarget ? '0 0 8px #22c55e' : 'none',
              }}
              onMouseDown={(e) => {
                e.stopPropagation()
                setDrawing({ fromId: shape.id, startX: p.x, startY: p.y, curX: p.x, curY: p.y })
              }}
              onMouseUp={(e) => {
                e.stopPropagation()
              }}
            />
          )
        })}

        {/* Resize handle (bottom-right corner) */}
        {isSel && (
          <div
            style={{
              position: 'absolute', left: shape.x + w - 5, top: shape.y + h - 5,
              width: 10, height: 10, cursor: 'nwse-resize', zIndex: 5,
              background: '#60a5fa', borderRadius: 2, border: '1px solid #fff',
            }}
            onMouseDown={(e) => {
              e.stopPropagation()
              setResize({ id: shape.id })
            }}
          />
        )}
      </div>
    )
  }

  return (
    <div
      ref={canvasRef}
      style={{
        flex: 1, position: 'relative', overflow: 'hidden',
        background: '#0f172a',
        backgroundImage: 'radial-gradient(circle, #1e293b 1px, transparent 1px)',
        backgroundSize: '20px 20px',
      }}
      onDrop={handleDrop}
      onDragOver={(e) => e.preventDefault()}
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
      <div style={{ position: 'absolute', top: 8, right: 8, display: 'flex', gap: '0.25rem', zIndex: 10 }}>
        <button style={toolBtn} onClick={() => onZoomChange?.(Math.min(zoom + 0.1, 2))} title="Zoom In">🔍+</button>
        <button style={toolBtn} onClick={() => onZoomChange?.(Math.max(zoom - 0.1, 0.3))} title="Zoom Out">🔍−</button>
        <button style={toolBtn} onClick={() => { onZoomChange?.(1); setPan({ x: 0, y: 0 }) }} title="Reset View">⟲</button>
        <button style={toolBtn} onClick={() => onUpdateShapes?.(autoLayout(shapes, connectors))} title="Auto Layout">⊞</button>
      </div>

      {/* Status indicator */}
      {drawing && (
        <div style={{ position: 'absolute', top: 8, left: '50%', transform: 'translateX(-50%)', zIndex: 10, padding: '0.25rem 0.75rem', background: '#22c55e', borderRadius: '0.25rem', color: '#fff', fontSize: '0.7rem', fontWeight: 600 }}>
          Kéo đến shape đích để kết nối • Esc để hủy
        </div>
      )}
      {connDrag && (
        <div style={{ position: 'absolute', top: 8, left: '50%', transform: 'translateX(-50%)', zIndex: 10, padding: '0.25rem 0.75rem', background: '#6366f1', borderRadius: '0.25rem', color: '#fff', fontSize: '0.7rem', fontWeight: 600 }}>
          Kéo đến shape mới để chuyển kết nối • Thả vào vùng trống để tách rời
        </div>
      )}

      {/* Scaled + panned layer */}
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`, transformOrigin: '0 0' }}>

        {/* SVG layer for connectors */}
        <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', overflow: 'visible', pointerEvents: 'none' }}>
          <g style={{ pointerEvents: 'auto' }}>
            {(connectors || []).map(renderConnector)}

            {/* Drawing preview */}
            {drawing && (
              <g>
                <path
                  d={connectorPath(drawing.startX, drawing.startY, drawing.curX, drawing.curY)}
                  stroke="#22c55e" strokeWidth={2} fill="none" strokeDasharray="6 3"
                  style={{ pointerEvents: 'none' }}
                />
                <polygon
                  points={`0,-4 8,0 0,4`}
                  fill="#22c55e"
                  transform={`translate(${drawing.curX},${drawing.curY}) rotate(${arrowAngle(drawing.startX, drawing.startY, drawing.curX, drawing.curY)})`}
                />
              </g>
            )}

            {/* Connector drag preview */}
            {connDrag && (() => {
              const conn = connectors.find(c => c.id === connDrag.connId)
              if (!conn) return null
              const fixedEnd = connDrag.end === 'from' ? 'to' : 'from'
              const fixedPt = fixedEnd === 'from'
                ? resolveEndpoint(shapes, conn.fromShapeId, conn.fromPort, conn.fromFreeX, conn.fromFreeY)
                : resolveEndpoint(shapes, conn.toShapeId, conn.toPort, conn.toFreeX, conn.toFreeY)
              const dragPt = { x: connDrag.curX, y: connDrag.curY }
              const [p1, p2] = connDrag.end === 'from' ? [dragPt, fixedPt] : [fixedPt, dragPt]
              return (
                <path
                  d={connectorPath(p1.x, p1.y, p2.x, p2.y)}
                  stroke="#6366f1" strokeWidth={2} fill="none" strokeDasharray="4 4"
                  style={{ pointerEvents: 'none' }}
                />
              )
            })()}
          </g>
        </svg>

        {/* Shape layer */}
        {(shapes || []).map(renderShape)}

        {(!shapes || shapes.length === 0) && (
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', color: '#475569', fontSize: '0.9rem', textAlign: 'center', pointerEvents: 'none' }}>
            Kéo Shape từ palette bên trái vào đây<br />để bắt đầu thiết kế Flow
          </div>
        )}
      </div>
    </div>
  )
}

const toolBtn = {
  padding: '0.3rem 0.5rem', background: '#1e293b', border: '1px solid #334155',
  borderRadius: '0.25rem', color: '#94a3b8', fontSize: '0.75rem', cursor: 'pointer',
}
