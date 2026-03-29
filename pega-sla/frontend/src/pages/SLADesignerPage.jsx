import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

const MILESTONES = [
  { key: 'goal', label: 'Goal', icon: '🎯', desc: 'First escalation — notify assignee or increase urgency' },
  { key: 'deadline', label: 'Deadline', icon: '⏰', desc: 'Critical threshold — reassign or escalate to manager' },
  { key: 'passedDeadline', label: 'Passed Deadline', icon: '🚨', desc: 'Repeating escalation after deadline breach' },
]

const S = {
  page: { padding: '2rem', background: '#0f172a', minHeight: '100vh' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' },
  title: { color: '#f1f5f9', fontWeight: 800, fontSize: '1.5rem', margin: 0 },
  btn: { padding: '0.5rem 1.25rem', background: '#6366f1', border: 'none', borderRadius: '0.5rem', color: '#fff', fontWeight: 700, cursor: 'pointer' },
  btnSecondary: { padding: '0.5rem 1.25rem', background: '#334155', border: 'none', borderRadius: '0.5rem', color: '#f1f5f9', fontWeight: 600, cursor: 'pointer' },
  timeline: { display: 'flex', gap: '1.5rem', marginBottom: '2rem', position: 'relative' },
  milestone: { flex: 1, background: '#1e293b', border: '1px solid #334155', borderRadius: '0.75rem', padding: '1.25rem', position: 'relative' },
  milestoneActive: { borderColor: '#6366f1' },
  milestoneIcon: { fontSize: '1.5rem', marginBottom: '0.5rem' },
  milestoneLabel: { color: '#f1f5f9', fontWeight: 700, marginBottom: '0.25rem' },
  milestoneDesc: { color: '#64748b', fontSize: '0.8rem', marginBottom: '1rem' },
  connector: { position: 'absolute', top: '50%', right: '-1rem', width: '1.5rem', height: '2px', background: '#334155' },
  box: { background: '#1e293b', border: '1px solid #334155', borderRadius: '0.75rem', padding: '1.25rem', marginBottom: '1rem' },
  label: { color: '#94a3b8', fontSize: '0.8rem', marginBottom: '0.5rem' },
  input: { width: '100%', padding: '0.5rem 0.75rem', background: '#0f172a', border: '1px solid #334155', borderRadius: '0.5rem', color: '#f1f5f9', fontSize: '0.9rem', boxSizing: 'border-box', marginBottom: '0.75rem' },
  select: { width: '100%', padding: '0.5rem 0.75rem', background: '#0f172a', border: '1px solid #334155', borderRadius: '0.5rem', color: '#f1f5f9', fontSize: '0.9rem', boxSizing: 'border-box', marginBottom: '0.75rem' },
  sectionTitle: { color: '#94a3b8', fontWeight: 700, fontSize: '0.9rem', marginBottom: '1rem' },
  grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' },
}

export default function SLADesignerPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [activeMilestone, setActiveMilestone] = useState('goal')
  const [config, setConfig] = useState({
    goal: { interval: '4', unit: 'hours', action: 'NOTIFY', urgencyIncrease: 0 },
    deadline: { interval: '8', unit: 'hours', action: 'REASSIGN', urgencyIncrease: 10 },
    passedDeadline: { interval: '2', unit: 'hours', action: 'ESCALATE', repeatEnabled: true },
  })

  const updateField = (milestone, field, value) => {
    setConfig((prev) => ({ ...prev, [milestone]: { ...prev[milestone], [field]: value } }))
  }

  const active = config[activeMilestone]

  return (
    <div style={S.page}>
      <div style={S.header}>
        <h1 style={S.title}>⏱ SLA Designer — {id === 'new' ? 'New SLA' : id}</h1>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button style={S.btnSecondary} onClick={() => navigate('/studio/sla')}>Cancel</button>
          <button style={S.btn}>💾 Save</button>
        </div>
      </div>

      <div style={S.timeline}>
        {MILESTONES.map((m, i) => (
          <div key={m.key} style={{ ...S.milestone, ...(activeMilestone === m.key ? S.milestoneActive : {}), cursor: 'pointer' }} onClick={() => setActiveMilestone(m.key)}>
            <div style={S.milestoneIcon}>{m.icon}</div>
            <div style={S.milestoneLabel}>{m.label}</div>
            <div style={S.milestoneDesc}>{m.desc}</div>
            {i < MILESTONES.length - 1 && <div style={S.connector} />}
          </div>
        ))}
      </div>

      <div style={S.box}>
        <div style={S.sectionTitle}>{MILESTONES.find((m) => m.key === activeMilestone)?.label} Configuration</div>
        <div style={S.grid}>
          <div>
            <div style={S.label}>Interval</div>
            <input style={S.input} type="number" value={active.interval} onChange={(e) => updateField(activeMilestone, 'interval', e.target.value)} />
          </div>
          <div>
            <div style={S.label}>Unit</div>
            <select style={S.select} value={active.unit} onChange={(e) => updateField(activeMilestone, 'unit', e.target.value)}>
              <option value="minutes">Minutes</option>
              <option value="hours">Hours</option>
              <option value="days">Days</option>
            </select>
          </div>
          <div>
            <div style={S.label}>Action</div>
            <select style={S.select} value={active.action} onChange={(e) => updateField(activeMilestone, 'action', e.target.value)}>
              <option value="NOTIFY">Notify</option>
              <option value="REASSIGN">Reassign</option>
              <option value="ESCALATE">Escalate</option>
            </select>
          </div>
          <div>
            <div style={S.label}>Urgency Increase</div>
            <input style={S.input} type="number" value={active.urgencyIncrease} onChange={(e) => updateField(activeMilestone, 'urgencyIncrease', Number(e.target.value))} />
          </div>
        </div>
        {activeMilestone === 'passedDeadline' && (
          <div style={{ marginTop: '0.5rem' }}>
            <label style={{ color: '#94a3b8', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <input type="checkbox" checked={active.repeatEnabled} onChange={(e) => updateField('passedDeadline', 'repeatEnabled', e.target.checked)} />
              Repeat escalation at this interval
            </label>
          </div>
        )}
      </div>
    </div>
  )
}
