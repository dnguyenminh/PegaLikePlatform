import React from 'react'

/**
 * Workflow Tab — Life Cycle Canvas (Kanban horizontal layout).
 * Stages as columns, Processes stacked vertically, Steps as action-icon cards.
 * Matches Pega Constellation §8.1 Workflow Tab design.
 */

const STEP_ICONS = {
  COLLECT_INFORMATION: { icon: '📋', label: 'Collect Info', color: '#6366f1' },
  APPROVAL:           { icon: '✅', label: 'Approval', color: '#22c55e' },
  SEND_NOTIFICATION:  { icon: '📧', label: 'Notification', color: '#f59e0b' },
  AUTOMATION:         { icon: '⚙️', label: 'Automation', color: '#06b6d4' },
  SUBPROCESS:         { icon: '🔄', label: 'Sub-process', color: '#a855f7' },
  CUSTOM:             { icon: '🔧', label: 'Custom', color: '#64748b' },
}

let _idCounter = 100

function genId(prefix) {
  return `${prefix}${++_idCounter}`
}

export default function WorkflowTab({ stages, onChange, onSelect, onOpenProcess }) {

  const addStage = () => {
    const newStage = {
      id: genId('s'), name: `Stage ${stages.length + 1}`, transitionType: 'auto',
      processes: [{ id: genId('p'), name: 'Default Process', executionMode: 'sequential', steps: [] }],
    }
    onChange([...stages, newStage])
  }

  const addStep = (stageIdx, processIdx) => {
    const updated = stages.map((s, si) => {
      if (si !== stageIdx) return s
      return {
        ...s,
        processes: s.processes.map((p, pi) => {
          if (pi !== processIdx) return p
          return { ...p, steps: [...p.steps, { id: genId('st'), name: `Step ${p.steps.length + 1}`, type: 'COLLECT_INFORMATION' }] }
        }),
      }
    })
    onChange(updated)
  }

  const addProcess = (stageIdx) => {
    const updated = stages.map((s, i) => {
      if (i !== stageIdx) return s
      return { ...s, processes: [...s.processes, { id: genId('p'), name: `Process ${s.processes.length + 1}`, executionMode: 'sequential', steps: [] }] }
    })
    onChange(updated)
  }

  return (
    <div>
      <div style={{ marginBottom: '1rem' }}>
        <h2 style={{ color: '#f1f5f9', fontWeight: 700, fontSize: '1.1rem', margin: '0 0 0.25rem' }}>Case Life Cycle</h2>
        <p style={{ color: '#64748b', fontSize: '0.8rem', margin: 0 }}>Click any Stage, Process, or Step to configure it in the side panel.</p>
      </div>

      {/* Kanban horizontal canvas */}
      <div style={{ display: 'flex', gap: '1rem', overflowX: 'auto', padding: '0.5rem 0', alignItems: 'flex-start' }}>
        {stages.map((stage, si) => (
          <div key={stage.id} style={{ minWidth: '260px', maxWidth: '320px', flex: '0 0 auto' }}>
            {/* Stage header */}
            <div
              onClick={() => onSelect('stage', stage, { stageIdx: si })}
              style={{
                background: '#1e293b', border: '1px solid #334155', borderRadius: '0.75rem 0.75rem 0 0',
                padding: '0.75rem 1rem', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                borderTop: `3px solid ${si === stages.length - 1 ? '#ef4444' : '#6366f1'}`,
              }}
            >
              <div>
                <div style={{ color: '#f1f5f9', fontWeight: 700, fontSize: '0.9rem' }}>{stage.name}</div>
                <div style={{ color: '#64748b', fontSize: '0.65rem', marginTop: '0.15rem' }}>
                  {stage.transitionType === 'auto' ? 'Auto-advance' : stage.transitionType === 'manual' ? 'Manual' : 'Conditional'}
                </div>
              </div>
              <span style={{ color: '#64748b', cursor: 'pointer', fontSize: '1rem' }}>⋯</span>
            </div>

            {/* Processes (stacked vertically) */}
            <div style={{ background: '#0f172a', border: '1px solid #334155', borderTop: 'none', borderRadius: '0 0 0.75rem 0.75rem', padding: '0.75rem' }}>
              {stage.processes.map((process, pi) => (
                <div key={process.id} style={{ marginBottom: pi < stage.processes.length - 1 ? '0.75rem' : 0 }}>
                  {/* Process header — click name to open Flow Designer */}
                  <div
                    onClick={() => onSelect('process', process, { stageIdx: si, processIdx: pi })}
                    style={{
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                      padding: '0.4rem 0.5rem', background: '#1e293b', borderRadius: '0.375rem',
                      cursor: 'pointer', marginBottom: '0.5rem',
                    }}
                  >
                    <span
                      onClick={(e) => { e.stopPropagation(); onOpenProcess && onOpenProcess(process) }}
                      style={{ color: '#818cf8', fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer', textDecoration: 'underline', textDecorationStyle: 'dotted', textUnderlineOffset: '2px' }}
                      title="Open in Flow Designer to add/edit Steps"
                    >{process.name}</span>
                    <span style={{ color: '#475569', fontSize: '0.6rem' }}>{process.executionMode}</span>
                  </div>

                  {/* Steps as cards */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                    {process.steps.map((step, sti) => {
                      const meta = STEP_ICONS[step.type] || STEP_ICONS.CUSTOM
                      return (
                        <div
                          key={step.id}
                          onClick={(e) => { e.stopPropagation(); onSelect('step', step, { stageIdx: si, processIdx: pi, stepIdx: sti }) }}
                          style={{
                            display: 'flex', alignItems: 'center', gap: '0.5rem',
                            padding: '0.5rem 0.6rem', background: '#1e293b', border: '1px solid #334155',
                            borderRadius: '0.375rem', cursor: 'pointer', borderLeft: `3px solid ${meta.color}`,
                          }}
                        >
                          <span style={{ fontSize: '0.9rem' }}>{meta.icon}</span>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ color: '#e2e8f0', fontSize: '0.8rem', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{step.name}</div>
                            <div style={{ color: '#64748b', fontSize: '0.6rem' }}>{meta.label}</div>
                          </div>
                        </div>
                      )
                    })}
                  </div>

                  {/* Steps are read-only overview — edit in Flow Designer */}
                  {process.steps.length === 0 && (
                    <div style={{ padding: '0.5rem', color: '#475569', fontSize: '0.7rem', fontStyle: 'italic', textAlign: 'center' }}>
                      No steps — <span onClick={(e) => { e.stopPropagation(); onOpenProcess && onOpenProcess(process) }} style={{ color: '#818cf8', cursor: 'pointer', textDecoration: 'underline' }}>open Flow Designer</span> to add
                    </div>
                  )}
                </div>
              ))}

              {/* + Add process */}
              <button
                onClick={() => addProcess(si)}
                style={{
                  width: '100%', marginTop: '0.5rem', padding: '0.3rem', background: 'transparent',
                  border: '1px dashed #475569', borderRadius: '0.375rem', color: '#94a3b8',
                  fontSize: '0.7rem', cursor: 'pointer',
                }}
              >+ Add process</button>
            </div>
          </div>
        ))}

        {/* + Add stage */}
        <div
          onClick={addStage}
          style={{
            minWidth: '120px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            padding: '2rem 1rem', border: '2px dashed #334155', borderRadius: '0.75rem',
            cursor: 'pointer', color: '#6366f1', fontSize: '0.85rem', fontWeight: 600, alignSelf: 'stretch',
          }}
        >
          <span style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>+</span>
          Add stage
        </div>
      </div>
    </div>
  )
}
