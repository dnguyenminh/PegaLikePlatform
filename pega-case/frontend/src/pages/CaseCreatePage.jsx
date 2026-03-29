import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { casesApi } from '../api/casesApi'
import StageFlowEditor from '../components/StageFlowEditor'

/**
 * Case Type Designer — mirrors Pega App Studio's Case Type creation UX.
 *
 * Layout:
 *   Top: Header with case type name
 *   Tabs: Settings | Workflow (Lifecycle) | Data Model | Process & SLA
 *   Content: Tab-specific forms
 *   Footer: Save/Cancel actions
 */

const DEFAULT_STAGES = [
  { name: 'Create', type: 'PRIMARY', steps: [{ name: 'Collect information', type: 'COLLECT_INFORMATION', assignTo: '' }], entryCondition: '', transitionType: 'auto' },
  { name: 'Review', type: 'PRIMARY', steps: [{ name: 'Review details', type: 'APPROVAL', assignTo: 'Manager' }], entryCondition: '', transitionType: 'auto' },
  { name: 'Resolve', type: 'RESOLUTION', steps: [{ name: 'Confirm resolution', type: 'COLLECT_INFORMATION', assignTo: '' }], entryCondition: '', transitionType: 'auto' },
]

const TABS = [
  { key: 'settings', label: '⚙️ Settings', desc: 'Identity & configuration' },
  { key: 'workflow', label: '🔄 Workflow', desc: 'Stages & Steps' },
  { key: 'datamodel', label: '📊 Data Model', desc: 'Properties & classes' },
  { key: 'process', label: '⏱ Process & SLA', desc: 'SLA & automation' },
]

export default function CaseCreatePage() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('settings')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const [form, setForm] = useState({
    name: '',
    label: '',
    appName: '',
    rulesetName: '',
    rulesetVersion: '01-01-01',
    casePrefix: 'C-',
    category: '',
    description: '',
    iconUrl: '📋',
    // Data Model
    dataClass: '',
    primaryFields: '',
    defaultValues: '',
    // Process & SLA
    startingProcess: 'pyStartCase',
    slaGoalHours: '',
    slaDeadlineHours: '',
    slaPassedHours: '',
    urgencyInitial: '10',
  })

  const [stages, setStages] = useState(DEFAULT_STAGES)

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  const handleSubmit = async () => {
    setLoading(true)
    setError(null)
    try {
      const payload = {
        ...form,
        stagesJson: JSON.stringify(stages),
      }
      const { data } = await casesApi.createType(payload)
      navigate(`../${data.id}`)
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to create case type')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: '#0f172a' }}>
      {/* ── Top Header ── */}
      <div style={{
        padding: '1rem 1.5rem', borderBottom: '1px solid #1e293b',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        background: '#0f172a',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button onClick={() => navigate('..')} style={{
            background: 'none', border: 'none', color: '#6366f1', cursor: 'pointer',
            fontSize: '0.85rem', padding: '0.25rem 0',
          }}>← Case Types</button>
          <div style={{ width: '1px', height: '1.5rem', background: '#334155' }} />
          <div>
            <h1 style={{ color: '#f1f5f9', fontWeight: 800, fontSize: '1.25rem', margin: 0 }}>
              {form.label || 'New Case Type'}
            </h1>
            <p style={{ color: '#64748b', fontSize: '0.7rem', margin: '0.15rem 0 0', fontFamily: 'monospace' }}>
              {form.name || 'Work-ClassName'}
            </p>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button onClick={() => navigate('..')} style={{
            padding: '0.5rem 1rem', background: 'transparent', border: '1px solid #334155',
            borderRadius: '0.5rem', color: '#94a3b8', cursor: 'pointer', fontSize: '0.8rem',
          }}>Cancel</button>
          <button onClick={handleSubmit} disabled={loading} style={{
            padding: '0.5rem 1.25rem', background: '#6366f1', border: 'none',
            borderRadius: '0.5rem', color: '#fff', fontWeight: 700, fontSize: '0.8rem',
            cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.7 : 1,
          }}>
            {loading ? 'Saving...' : '💾 Save Case Type'}
          </button>
        </div>
      </div>

      {/* ── Tab Bar ── */}
      <div style={{
        display: 'flex', borderBottom: '1px solid #1e293b',
        background: '#0f172a', padding: '0 1.5rem',
      }}>
        {TABS.map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            style={{
              padding: '0.75rem 1.25rem', border: 'none', background: 'transparent',
              color: activeTab === tab.key ? '#6366f1' : '#64748b',
              fontWeight: activeTab === tab.key ? 700 : 500,
              fontSize: '0.85rem', cursor: 'pointer',
              borderBottom: activeTab === tab.key ? '2px solid #6366f1' : '2px solid transparent',
              transition: 'all 0.15s',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ── Tab Content ── */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem' }}>
        {error && (
          <div style={{
            padding: '0.75rem 1rem', background: '#ef444420', border: '1px solid #ef4444',
            borderRadius: '0.5rem', color: '#fca5a5', fontSize: '0.85rem', marginBottom: '1rem',
          }}>❌ {error}</div>
        )}

        {activeTab === 'settings' && <SettingsTab form={form} set={set} />}
        {activeTab === 'workflow' && <WorkflowTab stages={stages} onStagesChange={setStages} />}
        {activeTab === 'datamodel' && <DataModelTab form={form} set={set} />}
        {activeTab === 'process' && <ProcessTab form={form} set={set} />}
      </div>
    </div>
  )
}

/* ════════════════════════════════════════════════════════════════
 *  TAB 1: Settings (Identity & Application)
 * ════════════════════════════════════════════════════════════════ */
function SettingsTab({ form, set }) {
  return (
    <div style={{ maxWidth: '56rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <Section title="Identity" icon="🏷">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <Field label="Class Name *" placeholder="Work-LoanApplication" value={form.name} onChange={set('name')} required hint="Pega-style class name (e.g., Work-MyApp)" />
          <Field label="Display Label *" placeholder="Loan Application" value={form.label} onChange={set('label')} required hint="Human-readable case type name" />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginTop: '1rem' }}>
          <Field label="Case Prefix" placeholder="C-" value={form.casePrefix} onChange={set('casePrefix')} hint="Prefix for generated case IDs" />
          <Field label="Category" placeholder="Financial Services" value={form.category} onChange={set('category')} hint="Business category grouping" />
          <Field label="Icon" placeholder="📋" value={form.iconUrl} onChange={set('iconUrl')} hint="Emoji or icon identifier" />
        </div>
      </Section>

      <Section title="Application & Ruleset" icon="📦">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
          <Field label="Application Name *" placeholder="FECredit" value={form.appName} onChange={set('appName')} required />
          <Field label="Ruleset Name *" placeholder="FECreditRS" value={form.rulesetName} onChange={set('rulesetName')} required />
          <Field label="Ruleset Version *" placeholder="01-01-01" value={form.rulesetVersion} onChange={set('rulesetVersion')} required />
        </div>
      </Section>

      <Section title="Description" icon="📝">
        <textarea
          value={form.description} onChange={set('description')} rows={4}
          style={{ ...inputStyle, resize: 'vertical', fontFamily: 'inherit' }}
          placeholder="Describe the purpose and business context of this case type..."
        />
      </Section>
    </div>
  )
}

/* ════════════════════════════════════════════════════════════════
 *  TAB 2: Workflow (Lifecycle — Stages & Steps)
 * ════════════════════════════════════════════════════════════════ */
function WorkflowTab({ stages, onStagesChange }) {
  return (
    <div>
      <div style={{ marginBottom: '1rem' }}>
        <h2 style={{ color: '#f1f5f9', fontWeight: 700, fontSize: '1.1rem', margin: '0 0 0.25rem' }}>
          📐 Case Life Cycle
        </h2>
        <p style={{ color: '#64748b', fontSize: '0.8rem', margin: 0 }}>
          Define the stages your case follows from creation to resolution. Click a stage to configure its steps.
        </p>
      </div>
      <StageFlowEditor stages={stages} onChange={onStagesChange} />
      <div style={{
        marginTop: '1.5rem', padding: '1rem', background: '#1e293b',
        borderRadius: '0.5rem', border: '1px solid #334155',
      }}>
        <div style={{ color: '#94a3b8', fontSize: '0.75rem', lineHeight: 1.6 }}>
          <strong style={{ color: '#f1f5f9' }}>💡 Tips:</strong><br />
          • Click a stage card to expand and edit its steps<br />
          • Use the <strong style={{ color: '#6366f1' }}>+</strong> buttons between stages to insert new ones<br />
          • The last stage should be set as <strong style={{ color: '#ef4444' }}>Resolution</strong> type to close the case<br />
          • Step types: 📋 Collect Info, ✅ Approve/Reject, 📧 Notification, ⚡ Automation
        </div>
      </div>
    </div>
  )
}

/* ════════════════════════════════════════════════════════════════
 *  TAB 3: Data Model
 * ════════════════════════════════════════════════════════════════ */
function DataModelTab({ form, set }) {
  return (
    <div style={{ maxWidth: '56rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <Section title="Data Class" icon="🗂">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <Field label="Data Class *" placeholder="Data-LoanApplication" value={form.dataClass} onChange={set('dataClass')} required hint="The data class associated with this case type" />
          <Field label="Primary Fields" placeholder="CustomerName, LoanAmount, Status" value={form.primaryFields} onChange={set('primaryFields')} hint="Comma-separated key properties to display" />
        </div>
      </Section>

      <Section title="Default Values" icon="📋">
        <p style={{ color: '#64748b', fontSize: '0.8rem', margin: '0 0 0.75rem' }}>
          Define initial field values when a new case is created (JSON format)
        </p>
        <textarea
          value={form.defaultValues} onChange={set('defaultValues')} rows={5}
          style={{ ...inputStyle, resize: 'vertical', fontFamily: 'monospace', fontSize: '0.8rem' }}
          placeholder={'{\n  "Status": "New",\n  "Priority": "Medium",\n  "Urgency": 10\n}'}
        />
      </Section>
    </div>
  )
}

/* ════════════════════════════════════════════════════════════════
 *  TAB 4: Process & SLA
 * ════════════════════════════════════════════════════════════════ */
function ProcessTab({ form, set }) {
  return (
    <div style={{ maxWidth: '56rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <Section title="Starting Process" icon="▶️">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <Field label="Starting Flow" placeholder="pyStartCase" value={form.startingProcess} onChange={set('startingProcess')} hint="Flow definition to execute when a case is created" />
          <Field label="Initial Urgency" placeholder="10" value={form.urgencyInitial} onChange={set('urgencyInitial')} type="number" hint="1 (low) to 100 (critical)" />
        </div>
      </Section>

      <Section title="Service Level Agreement (SLA)" icon="⏱">
        <p style={{ color: '#64748b', fontSize: '0.8rem', margin: '0 0 0.75rem' }}>
          Configure time-based escalation rules for this case type
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
          <SlaField label="🟢 Goal" sublabel="Desired completion time" value={form.slaGoalHours} onChange={set('slaGoalHours')} color="#22c55e" />
          <SlaField label="🟡 Deadline" sublabel="Maximum allowed time" value={form.slaDeadlineHours} onChange={set('slaDeadlineHours')} color="#f59e0b" />
          <SlaField label="🔴 Passed Deadline" sublabel="Escalation threshold" value={form.slaPassedHours} onChange={set('slaPassedHours')} color="#ef4444" />
        </div>
      </Section>

      <Section title="Status Mapping" icon="🔀">
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.5rem',
        }}>
          {['New', 'Open', 'Pending-Approval', 'Resolved-Completed', 'Resolved-Withdrawn'].map(s => (
            <div key={s} style={{
              padding: '0.5rem 0.75rem', background: '#1e293b', borderRadius: '0.375rem',
              border: '1px solid #334155', color: '#e2e8f0', fontSize: '0.8rem',
              display: 'flex', alignItems: 'center', gap: '0.5rem',
            }}>
              <span style={{
                width: '0.5rem', height: '0.5rem', borderRadius: '50%',
                background: s.startsWith('Resolved') ? '#22c55e' : s === 'New' ? '#6366f1' : '#f59e0b',
              }} />
              {s}
            </div>
          ))}
        </div>
      </Section>
    </div>
  )
}

/* ════════════════════════════════════════════════════════════════
 *  Shared UI Components
 * ════════════════════════════════════════════════════════════════ */
function Section({ title, icon, children }) {
  return (
    <div style={{
      background: '#1e293b', border: '1px solid #334155', borderRadius: '0.75rem',
      padding: '1.25rem',
    }}>
      <h3 style={{
        color: '#f1f5f9', fontWeight: 700, fontSize: '0.95rem',
        margin: '0 0 1rem', display: 'flex', gap: '0.5rem', alignItems: 'center',
      }}>
        <span>{icon}</span> {title}
      </h3>
      {children}
    </div>
  )
}

function Field({ label, hint, ...props }) {
  return (
    <div>
      <label style={labelStyle}>{label}</label>
      <input style={inputStyle} {...props} />
      {hint && <p style={{ color: '#475569', fontSize: '0.65rem', margin: '0.2rem 0 0' }}>{hint}</p>}
    </div>
  )
}

function SlaField({ label, sublabel, value, onChange, color }) {
  return (
    <div style={{
      padding: '1rem', background: '#0f172a', borderRadius: '0.5rem',
      border: `1px solid ${color}33`, textAlign: 'center',
    }}>
      <div style={{ fontSize: '1rem', fontWeight: 700, color, marginBottom: '0.25rem' }}>{label}</div>
      <div style={{ color: '#64748b', fontSize: '0.7rem', marginBottom: '0.75rem' }}>{sublabel}</div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
        <input
          type="number" value={value} onChange={onChange}
          placeholder="—"
          style={{ ...inputStyle, width: '5rem', textAlign: 'center', padding: '0.4rem' }}
        />
        <span style={{ color: '#94a3b8', fontSize: '0.8rem' }}>hours</span>
      </div>
    </div>
  )
}

const inputStyle = {
  width: '100%', padding: '0.55rem 0.65rem', boxSizing: 'border-box',
  background: '#0f172a', border: '1px solid #334155', borderRadius: '0.375rem',
  color: '#f1f5f9', fontSize: '0.85rem', outline: 'none',
}

const labelStyle = {
  color: '#94a3b8', fontSize: '0.75rem', display: 'block',
  marginBottom: '0.3rem', fontWeight: 600,
}
