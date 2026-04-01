import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { casesApi } from '../api/casesApi'

export default function SkillDesignerPage() {
  const { id } = useParams()
  const [form, setForm] = useState({ skillName: '', description: '', ratingScaleMin: 1, ratingScaleMax: 5 })
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (id) casesApi.get(`/skills/${id}`).then(r => setForm(r.data)).catch(() => {})
  }, [id])

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSave = async () => {
    setSaving(true)
    try { await casesApi.post('/skills', form) } catch (_) {}
    setSaving(false)
  }

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: '#0f172a' }}>
      <header style={{ padding: '1rem 1.5rem', borderBottom: '1px solid #1e293b', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ color: '#f1f5f9', fontWeight: 800, fontSize: '1.25rem', margin: 0 }}>Skill Designer</h1>
        <button data-testid="save-button" onClick={handleSave} disabled={saving} style={{ padding: '0.5rem 1.25rem', background: '#6366f1', border: 'none', borderRadius: '0.5rem', color: '#fff', fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer' }}>
          {saving ? 'Saving...' : 'Save'}
        </button>
      </header>
      <div data-testid="skill-designer-form" style={{ flex: 1, overflowY: 'auto', padding: '1.5rem', maxWidth: '48rem' }}>
        <label style={lbl}>Skill Name</label>
        <input data-testid="skill-name-input" style={inp} value={form.skillName} onChange={e => set('skillName', e.target.value)} placeholder="e.g. Java Development" />

        <label style={lbl}>Description</label>
        <textarea style={{ ...inp, minHeight: '5rem', resize: 'vertical' }} value={form.description} onChange={e => set('description', e.target.value)} placeholder="Describe this skill..." />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '0.5rem' }}>
          <div>
            <label style={lbl}>Rating Scale Min</label>
            <input style={inp} type="number" value={form.ratingScaleMin} onChange={e => set('ratingScaleMin', +e.target.value)} />
          </div>
          <div>
            <label style={lbl}>Rating Scale Max</label>
            <input style={inp} type="number" value={form.ratingScaleMax} onChange={e => set('ratingScaleMax', +e.target.value)} />
          </div>
        </div>
      </div>
    </div>
  )
}

const lbl = { color: '#94a3b8', fontSize: '0.75rem', display: 'block', marginBottom: '0.3rem', fontWeight: 600, marginTop: '1rem' }
const inp = { width: '100%', padding: '0.55rem 0.65rem', boxSizing: 'border-box', background: '#0f172a', border: '1px solid #334155', borderRadius: '0.375rem', color: '#f1f5f9', fontSize: '0.85rem', outline: 'none', marginBottom: '0.25rem' }
