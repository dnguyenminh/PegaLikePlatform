import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { casesApi } from '../api/casesApi'

export default function SkilledGroupRouterPage() {
  const { id } = useParams()
  const [form, setForm] = useState({ requiredSkills: [], minimumRating: 3, fallbackWorkbasket: '' })
  const [skillInput, setSkillInput] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (id) casesApi.get(`/routers/skilled-group/${id}`).then(r => setForm(r.data)).catch(() => {})
  }, [id])

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))
  const addSkill = () => {
    if (skillInput.trim()) {
      set('requiredSkills', [...form.requiredSkills, skillInput.trim()])
      setSkillInput('')
    }
  }
  const removeSkill = (i) => set('requiredSkills', form.requiredSkills.filter((_, idx) => idx !== i))

  const handleSave = async () => {
    setSaving(true)
    try { await casesApi.post('/routers/skilled-group', form) } catch (_) {}
    setSaving(false)
  }

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: '#0f172a' }}>
      <header style={hdr}>
        <h1 style={h1}>Skilled Group Router</h1>
        <button data-testid="save-button" onClick={handleSave} disabled={saving} style={saveBtn}>
          {saving ? 'Saving...' : 'Save'}
        </button>
      </header>
      <div data-testid="skilled-router-form" style={{ flex: 1, overflowY: 'auto', padding: '1.5rem', maxWidth: '48rem' }}>
        <label style={lbl}>Required Skills</label>
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
          <input style={{ ...inp, flex: 1, marginBottom: 0 }} value={skillInput} onChange={e => setSkillInput(e.target.value)} placeholder="Add skill..." onKeyDown={e => e.key === 'Enter' && addSkill()} />
          <button data-testid="add-skill-button" onClick={addSkill} style={addBtn}>+ Add</button>
        </div>
        <div data-testid="required-skills-list">
          {form.requiredSkills.map((s, i) => (
            <span key={i} style={tag}>{s} <span onClick={() => removeSkill(i)} style={{ cursor: 'pointer', marginLeft: '0.5rem' }}>✕</span></span>
          ))}
        </div>

        <label style={lbl}>Minimum Rating</label>
        <input style={inp} type="number" value={form.minimumRating} onChange={e => set('minimumRating', +e.target.value)} />

        <label style={lbl}>Fallback Workbasket</label>
        <input style={inp} value={form.fallbackWorkbasket} onChange={e => set('fallbackWorkbasket', e.target.value)} placeholder="e.g. GeneralQueue" />
      </div>
    </div>
  )
}

const hdr = { padding: '1rem 1.5rem', borderBottom: '1px solid #1e293b', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }
const h1 = { color: '#f1f5f9', fontWeight: 800, fontSize: '1.25rem', margin: 0 }
const saveBtn = { padding: '0.5rem 1.25rem', background: '#6366f1', border: 'none', borderRadius: '0.5rem', color: '#fff', fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer' }
const lbl = { color: '#94a3b8', fontSize: '0.75rem', display: 'block', marginBottom: '0.3rem', fontWeight: 600, marginTop: '1rem' }
const inp = { width: '100%', padding: '0.55rem 0.65rem', boxSizing: 'border-box', background: '#0f172a', border: '1px solid #334155', borderRadius: '0.375rem', color: '#f1f5f9', fontSize: '0.85rem', outline: 'none', marginBottom: '0.25rem' }
const addBtn = { padding: '0.5rem 1rem', background: '#1e293b', border: '1px solid #334155', borderRadius: '0.375rem', color: '#94a3b8', cursor: 'pointer', fontSize: '0.8rem', whiteSpace: 'nowrap' }
const tag = { display: 'inline-flex', alignItems: 'center', padding: '0.25rem 0.75rem', background: '#1e293b', border: '1px solid #334155', borderRadius: '1rem', color: '#e2e8f0', fontSize: '0.8rem', marginRight: '0.5rem', marginBottom: '0.5rem' }
