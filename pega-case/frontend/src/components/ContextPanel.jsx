import React from 'react'

/**
 * Context Panel — Right Side Drawer for configuring Stage/Process/Step.
 * Slides out when clicking any element in the Workflow Tab.
 * Shows: Routing, SLA, Validation, View configuration.
 * Matches Pega Constellation §8.1 Context Panel.
 */

const STEP_TYPES = [
  { value: 'COLLECT_INFORMATION', label: '📋 Collect Information' },
  { value: 'APPROVAL', label: '✅ Approve/Reject' },
  { value: 'SEND_NOTIFICATION', label: '📧 Send Notification' },
  { value: 'AUTOMATION', label: '⚙️ Automation' },
  { value: 'SUBPROCESS', label: '🔄 Sub-process' },
  { value: 'CUSTOM', label: '🔧 Custom' },
]

export default function ContextPanel({ type, data, onUpdate, onClose, onOpenProcess }) {
  return (
    <div style={{
      width: '320px', flex: '0 0 320px', background: '#1e293b', borderLeft: '1px solid #334155',
      display: 'flex', flexDirection: 'column', overflow: 'hidden',
    }}>
      {/* Header */}
      <div style={{ padding: '0.75rem 1rem', borderBottom: '1px solid #334155', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ color: '#94a3b8', fontSize: '0.65rem', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.05em' }}>
            {type === 'stage' ? 'Stage' : type === 'process' ? 'Process' : 'Step'} Configuration
          </div>
          <div style={{ color: '#f1f5f9', fontWeight: 700, fontSize: '0.9rem', marginTop: '0.15rem' }}>{data.name}</div>
        </div>
        <button onClick={onClose} style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', fontSize: '1rem' }}>✕</button>
      </div>

      {/* Content */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '1rem' }}>
        {type === 'stage' && <StageConfig data={data} onUpdate={onUpdate} />}
        {type === 'process' && <ProcessConfig data={data} onUpdate={onUpdate} onOpenProcess={onOpenProcess} />}
        {type === 'step' && <StepConfig data={data} />}
      </div>
    </div>
  )
}

function StageConfig({ data, onUpdate }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      <PanelField label="Stage Name" value={data.name} onChange={(v) => onUpdate({ name: v })} />
      <PanelSelect label="Transition Type" value={data.transitionType || 'auto'} onChange={(v) => onUpdate({ transitionType: v })} options={[
        { value: 'auto', label: 'Auto-advance' },
        { value: 'manual', label: 'Wait for user action' },
        { value: 'conditional', label: 'Condition-based' },
      ]} />
      {data.transitionType === 'conditional' && (
        <PanelField label="Entry Condition" value={data.entryCondition || ''} onChange={(v) => onUpdate({ entryCondition: v })} placeholder=".Status = 'Approved'" />
      )}
      <PanelSection title="Routing">
        <p style={hintStyle}>Configure default routing for all steps in this stage.</p>
        <PanelField label="Default Assign To" value={data.defaultAssignTo || ''} onChange={(v) => onUpdate({ defaultAssignTo: v })} placeholder="Operator or Work Queue" />
      </PanelSection>
      <PanelSection title="SLA Override">
        <PanelField label="Goal (hours)" value={data.slaGoal || ''} onChange={(v) => onUpdate({ slaGoal: v })} type="number" />
        <PanelField label="Deadline (hours)" value={data.slaDeadline || ''} onChange={(v) => onUpdate({ slaDeadline: v })} type="number" />
      </PanelSection>
    </div>
  )
}

function ProcessConfig({ data, onUpdate, onOpenProcess }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      <PanelField label="Process Name" value={data.name} onChange={(v) => onUpdate({ name: v })} />
      <PanelSelect label="Execution Mode" value={data.executionMode || 'sequential'} onChange={(v) => onUpdate({ executionMode: v })} options={[
        { value: 'sequential', label: 'Sequential' },
        { value: 'parallel', label: 'Parallel' },
      ]} />
      <PanelSection title="Flow Reference">
        <PanelField label="Flow Name" value={data.flowName || ''} onChange={(v) => onUpdate({ flowName: v })} placeholder="pyStartCase" />
      </PanelSection>
      <button
        onClick={() => onOpenProcess && onOpenProcess(data)}
        style={{
          width: '100%', padding: '0.6rem', background: '#6366f1', border: 'none', borderRadius: '0.375rem',
          color: '#fff', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer', marginTop: '0.25rem',
        }}
      >🔀 Open in Flow Designer</button>
      <p style={hintStyle}>Add, remove, and configure Steps in the Flow Designer.</p>
    </div>
  )
}

function StepConfig({ data }) {
  const stepType = STEP_TYPES.find(t => t.value === data.type) || STEP_TYPES[5]
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      <p style={{ ...hintStyle, margin: '0 0 0.5rem', color: '#f59e0b', fontSize: '0.7rem' }}>
        ⚠ Steps are read-only here. Open the Process in Flow Designer to edit.
      </p>
      <ReadOnlyField label="Step Name" value={data.name} />
      <ReadOnlyField label="Step Type" value={stepType.label} />
      {data.assignTo && <ReadOnlyField label="Assign To" value={data.assignTo} />}
      {data.view && <ReadOnlyField label="View / Section" value={data.view} />}
      {data.validation && <ReadOnlyField label="When Condition" value={data.validation} />}
      {(data.slaGoal || data.slaDeadline) && (
        <PanelSection title="SLA">
          {data.slaGoal && <ReadOnlyField label="Goal (hours)" value={data.slaGoal} />}
          {data.slaDeadline && <ReadOnlyField label="Deadline (hours)" value={data.slaDeadline} />}
        </PanelSection>
      )}
    </div>
  )
}

/* ── Shared panel components ── */

function PanelSection({ title, children }) {
  return (
    <div style={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '0.5rem', padding: '0.75rem' }}>
      <div style={{ color: '#94a3b8', fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.5rem', letterSpacing: '0.03em' }}>{title}</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>{children}</div>
    </div>
  )
}

function PanelField({ label, value, onChange, placeholder, type = 'text' }) {
  return (
    <div>
      <label style={{ color: '#94a3b8', fontSize: '0.7rem', display: 'block', marginBottom: '0.2rem', fontWeight: 600 }}>{label}</label>
      <input
        type={type} value={value || ''} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
        style={{ width: '100%', padding: '0.4rem 0.5rem', boxSizing: 'border-box', background: '#1e293b', border: '1px solid #334155', borderRadius: '0.25rem', color: '#f1f5f9', fontSize: '0.8rem', outline: 'none' }}
      />
    </div>
  )
}

function PanelSelect({ label, value, onChange, options }) {
  return (
    <div>
      <label style={{ color: '#94a3b8', fontSize: '0.7rem', display: 'block', marginBottom: '0.2rem', fontWeight: 600 }}>{label}</label>
      <select
        value={value} onChange={(e) => onChange(e.target.value)}
        style={{ width: '100%', padding: '0.4rem 0.5rem', boxSizing: 'border-box', background: '#1e293b', border: '1px solid #334155', borderRadius: '0.25rem', color: '#f1f5f9', fontSize: '0.8rem', outline: 'none', cursor: 'pointer' }}
      >
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  )
}

const hintStyle = { color: '#475569', fontSize: '0.7rem', margin: '0 0 0.35rem' }

function ReadOnlyField({ label, value }) {
  return (
    <div>
      <label style={{ color: '#94a3b8', fontSize: '0.7rem', display: 'block', marginBottom: '0.2rem', fontWeight: 600 }}>{label}</label>
      <div style={{ padding: '0.4rem 0.5rem', background: '#0f172a', border: '1px solid #334155', borderRadius: '0.25rem', color: '#cbd5e1', fontSize: '0.8rem' }}>{value || '—'}</div>
    </div>
  )
}
