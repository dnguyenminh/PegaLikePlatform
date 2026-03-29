import React, { useState } from 'react'

/**
 * Visual horizontal pipeline editor for Case Type lifecycle stages.
 * Mirrors Pega App Studio's stage flow visualization:
 *   [Create] → [Review] → [Approve] → [Resolve ✓]
 *
 * Each stage is a card showing its steps. Users can add/remove/reorder stages and steps.
 */

const STAGE_TYPES = {
  PRIMARY: { label: 'Primary', color: '#6366f1', bg: '#6366f120' },
  ALTERNATE: { label: 'Alternate', color: '#f59e0b', bg: '#f59e0b20' },
  RESOLUTION: { label: 'Resolution', color: '#ef4444', bg: '#ef444420' },
}

const STEP_TYPES = [
  { value: 'COLLECT_INFORMATION', label: '📋 Collect Information', icon: '📋' },
  { value: 'APPROVAL', label: '✅ Approve/Reject', icon: '✅' },
  { value: 'SEND_NOTIFICATION', label: '📧 Send Notification', icon: '📧' },
  { value: 'AUTOMATION', label: '⚡ Automation', icon: '⚡' },
  { value: 'SUBPROCESS', label: '🔄 Create child case', icon: '🔄' },
  { value: 'CUSTOM', label: '🔧 Custom action', icon: '🔧' },
]

export default function StageFlowEditor({ stages, onChange }) {
  const [expandedStage, setExpandedStage] = useState(null)

  const addStage = (index) => {
    const newStage = {
      name: `Stage ${stages.length + 1}`,
      type: 'PRIMARY',
      steps: [],
      entryCondition: '',
      transitionType: 'auto',
    }
    const updated = [...stages]
    updated.splice(index, 0, newStage)
    onChange(updated)
  }

  const removeStage = (index) => {
    if (stages.length <= 1) return
    onChange(stages.filter((_, i) => i !== index))
  }

  const updateStage = (index, field, value) => {
    const updated = stages.map((s, i) => (i === index ? { ...s, [field]: value } : s))
    onChange(updated)
  }

  const addStep = (stageIndex) => {
    const updated = stages.map((s, i) => {
      if (i !== stageIndex) return s
      return {
        ...s,
        steps: [...s.steps, { name: `Step ${s.steps.length + 1}`, type: 'COLLECT_INFORMATION', flowAction: '', assignTo: '' }],
      }
    })
    onChange(updated)
  }

  const removeStep = (stageIndex, stepIndex) => {
    const updated = stages.map((s, i) => {
      if (i !== stageIndex) return s
      return { ...s, steps: s.steps.filter((_, si) => si !== stepIndex) }
    })
    onChange(updated)
  }

  const updateStep = (stageIndex, stepIndex, field, value) => {
    const updated = stages.map((s, i) => {
      if (i !== stageIndex) return s
      return {
        ...s,
        steps: s.steps.map((step, si) => (si === stepIndex ? { ...step, [field]: value } : step)),
      }
    })
    onChange(updated)
  }

  const moveStage = (fromIdx, direction) => {
    const toIdx = fromIdx + direction
    if (toIdx < 0 || toIdx >= stages.length) return
    const updated = [...stages]
    ;[updated[fromIdx], updated[toIdx]] = [updated[toIdx], updated[fromIdx]]
    onChange(updated)
  }

  return (
    <div>
      {/* ── Visual Pipeline ── */}
      <div style={{
        display: 'flex', alignItems: 'flex-start', gap: '0', overflowX: 'auto',
        padding: '1rem 0.5rem', minHeight: '4rem',
      }}>
        {/* Add stage at beginning */}
        <AddStageButton onClick={() => addStage(0)} />

        {stages.map((stage, idx) => {
          const sType = STAGE_TYPES[stage.type] || STAGE_TYPES.PRIMARY
          const isExpanded = expandedStage === idx
          const isLast = idx === stages.length - 1
          const isResolution = stage.type === 'RESOLUTION'

          return (
            <React.Fragment key={idx}>
              {/* Stage Card */}
              <div
                onClick={() => setExpandedStage(isExpanded ? null : idx)}
                style={{
                  minWidth: '160px', maxWidth: '220px', flex: '0 0 auto',
                  background: '#1e293b',
                  border: `2px solid ${isExpanded ? sType.color : '#334155'}`,
                  borderBottom: isResolution ? `3px solid ${sType.color}` : undefined,
                  borderRadius: '0.75rem',
                  padding: '0.75rem',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                  position: 'relative',
                }}
              >
                {/* Type badge */}
                <div style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  marginBottom: '0.5rem',
                }}>
                  <span style={{
                    fontSize: '0.6rem', fontWeight: 700, textTransform: 'uppercase',
                    color: sType.color, background: sType.bg,
                    padding: '0.15rem 0.4rem', borderRadius: '0.25rem',
                  }}>
                    {sType.label}
                  </span>
                  <span style={{ fontSize: '0.65rem', color: '#64748b' }}>
                    {stage.steps.length} step{stage.steps.length !== 1 ? 's' : ''}
                  </span>
                </div>

                {/* Stage name */}
                <div style={{ color: '#f1f5f9', fontWeight: 700, fontSize: '0.9rem' }}>
                  {isResolution ? '✓ ' : ''}{stage.name}
                </div>

                {/* Step preview (compact) */}
                {stage.steps.length > 0 && (
                  <div style={{ marginTop: '0.5rem', display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                    {stage.steps.slice(0, 3).map((step, si) => {
                      const stepType = STEP_TYPES.find(t => t.value === step.type) || STEP_TYPES[0]
                      return (
                        <div key={si} style={{
                          fontSize: '0.7rem', color: '#94a3b8',
                          padding: '0.2rem 0.4rem', background: '#0f172a',
                          borderRadius: '0.25rem', display: 'flex', gap: '0.3rem', alignItems: 'center',
                        }}>
                          <span>{stepType.icon}</span>
                          <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{step.name}</span>
                        </div>
                      )
                    })}
                    {stage.steps.length > 3 && (
                      <div style={{ fontSize: '0.65rem', color: '#64748b', paddingLeft: '0.4rem' }}>
                        +{stage.steps.length - 3} more
                      </div>
                    )}
                  </div>
                )}

                {/* Reorder buttons */}
                <div style={{
                  position: 'absolute', top: '-0.6rem', right: '0.5rem',
                  display: 'flex', gap: '0.25rem',
                }}>
                  {idx > 0 && (
                    <MiniBtn title="Move left" onClick={(e) => { e.stopPropagation(); moveStage(idx, -1) }}>◀</MiniBtn>
                  )}
                  {!isLast && (
                    <MiniBtn title="Move right" onClick={(e) => { e.stopPropagation(); moveStage(idx, 1) }}>▶</MiniBtn>
                  )}
                </div>
              </div>

              {/* Arrow connector */}
              {!isLast && (
                <div style={{
                  display: 'flex', alignItems: 'center', flex: '0 0 auto',
                  padding: '0 0.1rem', position: 'relative',
                }}>
                  <div style={{ width: '2rem', height: '2px', background: '#475569' }} />
                  <div style={{
                    width: 0, height: 0,
                    borderTop: '5px solid transparent',
                    borderBottom: '5px solid transparent',
                    borderLeft: '6px solid #475569',
                  }} />
                  {/* Add stage between */}
                  <AddStageButton
                    onClick={() => addStage(idx + 1)}
                    style={{ position: 'absolute', top: '-1.5rem', left: '50%', transform: 'translateX(-50%)' }}
                  />
                </div>
              )}
            </React.Fragment>
          )
        })}

        {/* Add stage at end */}
        <AddStageButton onClick={() => addStage(stages.length)} />
      </div>

      {/* ── Expanded Stage Detail Panel ── */}
      {expandedStage !== null && expandedStage < stages.length && (
        <StageDetailPanel
          stage={stages[expandedStage]}
          stageIndex={expandedStage}
          totalStages={stages.length}
          onUpdateStage={(field, value) => updateStage(expandedStage, field, value)}
          onRemoveStage={() => { removeStage(expandedStage); setExpandedStage(null) }}
          onAddStep={() => addStep(expandedStage)}
          onRemoveStep={(si) => removeStep(expandedStage, si)}
          onUpdateStep={(si, field, value) => updateStep(expandedStage, si, field, value)}
          onClose={() => setExpandedStage(null)}
        />
      )}
    </div>
  )
}

/* ── Stage Detail Panel ── */
function StageDetailPanel({ stage, stageIndex, totalStages, onUpdateStage, onRemoveStage, onAddStep, onRemoveStep, onUpdateStep, onClose }) {
  const sType = STAGE_TYPES[stage.type] || STAGE_TYPES.PRIMARY

  return (
    <div style={{
      background: '#0f172a', border: '1px solid #334155', borderRadius: '0.75rem',
      padding: '1.25rem', marginTop: '0.75rem',
    }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <span style={{
            width: '2rem', height: '2rem', borderRadius: '0.5rem',
            background: sType.bg, display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: sType.color, fontWeight: 800, fontSize: '0.8rem',
          }}>
            {stageIndex + 1}
          </span>
          <div>
            <div style={{ color: '#f1f5f9', fontWeight: 700, fontSize: '0.95rem' }}>Stage Configuration</div>
            <div style={{ color: '#64748b', fontSize: '0.7rem' }}>Stage {stageIndex + 1} of {totalStages}</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button onClick={onRemoveStage} style={{
            background: '#ef444420', border: '1px solid #ef4444', borderRadius: '0.375rem',
            color: '#ef4444', padding: '0.3rem 0.6rem', fontSize: '0.75rem', cursor: 'pointer',
          }}>🗑 Remove</button>
          <button onClick={onClose} style={{
            background: '#33415520', border: '1px solid #334155', borderRadius: '0.375rem',
            color: '#94a3b8', padding: '0.3rem 0.6rem', fontSize: '0.75rem', cursor: 'pointer',
          }}>✕ Close</button>
        </div>
      </div>

      {/* Stage fields */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
        <FormField label="Stage Name" value={stage.name} onChange={(v) => onUpdateStage('name', v)} />
        <div>
          <label style={labelStyle}>Stage Type</label>
          <select
            value={stage.type}
            onChange={(e) => onUpdateStage('type', e.target.value)}
            style={{ ...inputStyle, cursor: 'pointer' }}
          >
            {Object.entries(STAGE_TYPES).map(([key, st]) => (
              <option key={key} value={key}>{st.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label style={labelStyle}>Transition</label>
          <select
            value={stage.transitionType || 'auto'}
            onChange={(e) => onUpdateStage('transitionType', e.target.value)}
            style={{ ...inputStyle, cursor: 'pointer' }}
          >
            <option value="auto">Automatically advance</option>
            <option value="manual">Wait for user action</option>
            <option value="conditional">Condition-based</option>
          </select>
        </div>
      </div>

      {stage.transitionType === 'conditional' && (
        <div style={{ marginBottom: '1rem' }}>
          <FormField label="Entry Condition (When expression)" value={stage.entryCondition || ''} onChange={(v) => onUpdateStage('entryCondition', v)} placeholder=".Status = 'Approved'" />
        </div>
      )}

      {/* Steps */}
      <div style={{ borderTop: '1px solid #334155', paddingTop: '1rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
          <div style={{ color: '#f1f5f9', fontWeight: 700, fontSize: '0.85rem' }}>
            📋 Process Steps ({stage.steps.length})
          </div>
          <button onClick={onAddStep} style={{
            background: '#6366f120', border: '1px solid #6366f1', borderRadius: '0.375rem',
            color: '#6366f1', padding: '0.3rem 0.75rem', fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer',
          }}>+ Add Step</button>
        </div>

        {stage.steps.length === 0 && (
          <div style={{
            textAlign: 'center', padding: '1.5rem', color: '#64748b', fontSize: '0.8rem',
            border: '1px dashed #334155', borderRadius: '0.5rem',
          }}>
            No steps defined. Click "+ Add Step" to add a user action or automation.
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {stage.steps.map((step, si) => (
            <StepRow key={si} step={step} index={si}
              onUpdate={(field, value) => onUpdateStep(si, field, value)}
              onRemove={() => onRemoveStep(si)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

/* ── Step Row ── */
function StepRow({ step, index, onUpdate, onRemove }) {
  const stepType = STEP_TYPES.find(t => t.value === step.type) || STEP_TYPES[0]

  return (
    <div style={{
      display: 'grid', gridTemplateColumns: '2rem 1fr 180px 1fr 2rem', gap: '0.5rem',
      alignItems: 'center', padding: '0.5rem 0.75rem',
      background: '#1e293b', borderRadius: '0.5rem', border: '1px solid #334155',
    }}>
      <span style={{ color: '#64748b', fontSize: '0.75rem', fontWeight: 700 }}>{index + 1}</span>
      <input
        value={step.name}
        onChange={(e) => onUpdate('name', e.target.value)}
        placeholder="Step name"
        style={{ ...inputStyle, padding: '0.4rem 0.5rem', fontSize: '0.8rem' }}
      />
      <select
        value={step.type}
        onChange={(e) => onUpdate('type', e.target.value)}
        style={{ ...inputStyle, padding: '0.4rem 0.5rem', fontSize: '0.8rem', cursor: 'pointer' }}
      >
        {STEP_TYPES.map(st => (
          <option key={st.value} value={st.value}>{st.label}</option>
        ))}
      </select>
      <input
        value={step.assignTo || ''}
        onChange={(e) => onUpdate('assignTo', e.target.value)}
        placeholder={step.type === 'AUTOMATION' ? 'Activity name' : 'Assign to (operator/queue)'}
        style={{ ...inputStyle, padding: '0.4rem 0.5rem', fontSize: '0.8rem' }}
      />
      <button onClick={onRemove} title="Remove step" style={{
        background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', fontSize: '0.9rem',
        padding: 0,
      }}>✕</button>
    </div>
  )
}

/* ── Small helpers ── */
function AddStageButton({ onClick, style }) {
  return (
    <button
      onClick={(e) => { e.stopPropagation(); onClick() }}
      title="Add stage"
      style={{
        flex: '0 0 auto', width: '1.5rem', height: '1.5rem',
        borderRadius: '50%', border: '1px dashed #475569',
        background: 'transparent', color: '#6366f1', fontWeight: 800,
        cursor: 'pointer', fontSize: '0.8rem',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        transition: 'all 0.15s', alignSelf: 'center',
        ...style,
      }}
      onMouseEnter={(e) => { e.target.style.background = '#6366f120'; e.target.style.borderColor = '#6366f1' }}
      onMouseLeave={(e) => { e.target.style.background = 'transparent'; e.target.style.borderColor = '#475569' }}
    >+</button>
  )
}

function MiniBtn({ children, ...props }) {
  return (
    <button {...props} style={{
      width: '1.2rem', height: '1.2rem', borderRadius: '50%',
      border: '1px solid #475569', background: '#1e293b', color: '#94a3b8',
      fontSize: '0.55rem', cursor: 'pointer', display: 'flex',
      alignItems: 'center', justifyContent: 'center', padding: 0,
    }}>{children}</button>
  )
}

function FormField({ label, value, onChange, placeholder, type = 'text' }) {
  return (
    <div>
      <label style={labelStyle}>{label}</label>
      <input
        type={type} value={value} onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder} style={inputStyle}
      />
    </div>
  )
}

const inputStyle = {
  width: '100%', padding: '0.5rem 0.65rem', boxSizing: 'border-box',
  background: '#0f172a', border: '1px solid #334155', borderRadius: '0.375rem',
  color: '#f1f5f9', fontSize: '0.8rem', outline: 'none',
}

const labelStyle = {
  color: '#94a3b8', fontSize: '0.75rem', display: 'block',
  marginBottom: '0.3rem', fontWeight: 600,
}
