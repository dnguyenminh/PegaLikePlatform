import React from 'react'

/**
 * Settings Tab — General, SLA, Security/Audit configuration.
 * Matches Pega Constellation §8.1 Settings Tab.
 */

export default function SettingsTab({ settings, caseType, onChange, onCaseTypeChange }) {
  const { general, sla, security } = settings

  const updateGeneral = (field, value) => {
    onChange({ ...settings, general: { ...general, [field]: value } })
  }

  const updateSla = (field, value) => {
    onChange({ ...settings, sla: { ...sla, [field]: value } })
  }

  const updateSecurity = (field, value) => {
    onChange({ ...settings, security: { ...security, [field]: value } })
  }

  return (
    <div style={{ maxWidth: '56rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* General */}
      <Section title="General" icon="🏷">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <Field label="Case Type Name" value={caseType.name} onChange={(v) => onCaseTypeChange({ name: v })} />
          <Field label="Display Label" value={caseType.label} onChange={(v) => onCaseTypeChange({ label: v })} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginTop: '1rem' }}>
          <Field label="Case Prefix" value={general.casePrefix} onChange={(v) => updateGeneral('casePrefix', v)} />
          <Field label="Category" value={general.category} onChange={(v) => updateGeneral('category', v)} />
          <Field label="Starting Process" value={general.startingProcess} onChange={(v) => updateGeneral('startingProcess', v)} />
        </div>
      </Section>

      {/* SLA */}
      <Section title="Service Level Agreement (SLA)" icon="⏱">
        <p style={{ color: '#64748b', fontSize: '0.8rem', margin: '0 0 0.75rem' }}>
          Configure time-based escalation rules for this case type.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
          <SlaCard label="🟢 Goal" sublabel="Desired completion" value={sla.goalHours} onChange={(v) => updateSla('goalHours', v)} color="#22c55e" />
          <SlaCard label="🟡 Deadline" sublabel="Maximum allowed" value={sla.deadlineHours} onChange={(v) => updateSla('deadlineHours', v)} color="#f59e0b" />
          <SlaCard label="🔴 Passed Deadline" sublabel="Escalation threshold" value={sla.passedDeadlineHours} onChange={(v) => updateSla('passedDeadlineHours', v)} color="#ef4444" />
        </div>
      </Section>

      {/* Security / Audit */}
      <Section title="Security & Audit" icon="🔒">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <Toggle label="Enable Audit Trail" description="Log all state changes, data updates, and routing events" checked={security.auditEnabled} onChange={(v) => updateSecurity('auditEnabled', v)} />
          <Toggle label="Enable Case Locking" description="Prevent concurrent edits on the same case instance" checked={security.lockingEnabled} onChange={(v) => updateSecurity('lockingEnabled', v)} />
        </div>
      </Section>
    </div>
  )
}

function Section({ title, icon, children }) {
  return (
    <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: '0.75rem', padding: '1.25rem' }}>
      <h3 style={{ color: '#f1f5f9', fontWeight: 700, fontSize: '0.95rem', margin: '0 0 1rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
        <span>{icon}</span> {title}
      </h3>
      {children}
    </div>
  )
}

function Field({ label, value, onChange, placeholder }) {
  return (
    <div>
      <label style={{ color: '#94a3b8', fontSize: '0.75rem', display: 'block', marginBottom: '0.3rem', fontWeight: 600 }}>{label}</label>
      <input
        value={value || ''} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
        style={{ width: '100%', padding: '0.5rem 0.65rem', boxSizing: 'border-box', background: '#0f172a', border: '1px solid #334155', borderRadius: '0.375rem', color: '#f1f5f9', fontSize: '0.85rem', outline: 'none' }}
      />
    </div>
  )
}

function SlaCard({ label, sublabel, value, onChange, color }) {
  return (
    <div style={{ padding: '1rem', background: '#0f172a', borderRadius: '0.5rem', border: `1px solid ${color}33`, textAlign: 'center' }}>
      <div style={{ fontSize: '1rem', fontWeight: 700, color, marginBottom: '0.25rem' }}>{label}</div>
      <div style={{ color: '#64748b', fontSize: '0.7rem', marginBottom: '0.75rem' }}>{sublabel}</div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
        <input
          type="number" value={value || ''} onChange={(e) => onChange(Number(e.target.value) || '')}
          placeholder="—"
          style={{ width: '5rem', textAlign: 'center', padding: '0.4rem', background: '#1e293b', border: '1px solid #334155', borderRadius: '0.25rem', color: '#f1f5f9', fontSize: '0.85rem', outline: 'none' }}
        />
        <span style={{ color: '#94a3b8', fontSize: '0.8rem' }}>hours</span>
      </div>
    </div>
  )
}

function Toggle({ label, description, checked, onChange }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.6rem 0.75rem', background: '#0f172a', borderRadius: '0.5rem', border: '1px solid #334155' }}>
      <div>
        <div style={{ color: '#e2e8f0', fontSize: '0.85rem', fontWeight: 600 }}>{label}</div>
        <div style={{ color: '#64748b', fontSize: '0.7rem', marginTop: '0.15rem' }}>{description}</div>
      </div>
      <button
        onClick={() => onChange(!checked)}
        style={{
          width: '2.5rem', height: '1.4rem', borderRadius: '0.7rem', border: 'none', cursor: 'pointer',
          background: checked ? '#6366f1' : '#334155', position: 'relative', transition: 'background 0.2s',
        }}
      >
        <span style={{
          position: 'absolute', top: '0.2rem', left: checked ? '1.3rem' : '0.2rem',
          width: '1rem', height: '1rem', borderRadius: '50%', background: '#fff', transition: 'left 0.2s',
        }} />
      </button>
    </div>
  )
}
