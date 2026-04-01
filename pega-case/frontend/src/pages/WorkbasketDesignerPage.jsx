import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { casesApi } from '../api/casesApi'

const ROUTING_STRATEGIES = ['ROUND_ROBIN', 'LEAST_BUSY', 'SKILL_BASED']

export default function WorkbasketDesignerPage() {
  const { id } = useParams()
  const [form, setForm] = useState({ queueName: '', description: '', memberRoles: [], routingStrategy: 'ROUND_ROBIN', maxItems: 100 })
  const [roleInput, setRoleInput] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (id) casesApi.get(`/workbaskets/${id}`).then(r => setForm(r.data)).catch(() => {})
  }, [id])

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))
  const addRole = () => { if (roleInput.trim()) { set('memberRoles', [...form.memberRoles, roleInput.trim()]); setRoleInput('') } }
  const removeRole = (i) => set('memberRoles', form.memberRoles.filter((_, idx) => idx !== i))

  const handleSave = async () => {
    setSaving(true)
    try { await casesApi.post('/workbaskets', form) } catch (_) {}
    setSaving(false)
  }

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: '#0f172a' }}>
      <header style={{ padding: '1rem 1.5rem', borderBottom: '1px solid #1e293b', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ color: '#f1f5f9', fontWeight: 800, fontSize: '1.25rem', margin: 0 }}>Workbasket Designer</h1>
        <button data-testid="save-button" onClick={handleSave} disabled={saving} style={{ padding: '0.5rem 1.25rem', background: '#6366f1', border: 'none', borderRadius: '0.5rem', color: '#fff', fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer' }}>
          {saving ? 'Saving...' : 'Save'}
        </button>
      </header>
      <div data-testid="workbasket-designer-form" style={{ flex: 1, overflowY: 'auto', padding: '1.5rem', maxWidth: '48rem' }}>
        <label style={lbl}>Queue Name</label>
        <input data-testid="queue-name-input" style={inp} value={form.queueName} onChange={e => set('queueName', e.target.value)} placeholder="e.g. LoanProcessing" />

        <label style={lbl}>Description</label>
        <textarea style={{ ...inp, minHeight: '5rem', resize: 'vertical' }} value={form.description} onChange={e => set('description', e.target.value)} />

        <label style={lbl}>Routing Strategy</label>
        <select data-testid="routing-strategy-select" style={inp} value={form.routingStrategy} onChange={e => set('routingStrategy', e.target.value)}>
          {ROUTING_STRATEGIES.map(s => <option key={s} value={s}>{s}</option>)}
        </select>

        <label style={lbl}>Max Items</label>
        <input style={inp} type="number" value={form.maxItems} onChange={e => set('maxItems', +e.target.value)} />

        <label style={lbl}>Member Roles</label>
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
          <input style={{ ...inp, flex: 1, marginBottom: 0 }} value={roleInput} onChange={e => setRoleInput(e.target.value)} placeholder="Add role..." onKeyDown={e => e.key === 'Enter' && addRole()} />
          <button onClick={addRole} style={addBtn}>+ Add</button>
        </div>
        {form.memberRoles.map((r, i) => (
          <div key={i} style={tag}>{r} <span onClick={() => removeRole(i)} style={{ cursor: 'pointer', marginLeft: '0.5rem' }}>✕</span></div>
        ))}
      </div>
    </div>
  )
}

const lbl = { color: '#94a3b8', fontSize: '0.75rem', display: 'block', marginBottom: '0.3rem', fontWeight: 600, marginTop: '1rem' }
const inp = { width: '100%', padding: '0.55rem 0.65rem', boxSizing: 'border-box', background: '#0f172a', border: '1px solid #334155', borderRadius: '0.375rem', color: '#f1f5f9', fontSize: '0.85rem', outline: 'none', marginBottom: '0.25rem' }
const addBtn = { padding: '0.5rem 1rem', background: '#1e293b', border: '1px solid #334155', borderRadius: '0.375rem', color: '#94a3b8', cursor: 'pointer', fontSize: '0.8rem', whiteSpace: 'nowrap' }
const tag = { display: 'inline-flex', alignItems: 'center', padding: '0.25rem 0.75rem', background: '#1e293b', border: '1px solid #334155', borderRadius: '1rem', color: '#e2e8f0', fontSize: '0.8rem', marginRight: '0.5rem', marginBottom: '0.5rem' }
