import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { templateApi } from '../api/notificationApi'

const CHANNELS = ['EMAIL', 'SMS', 'IN_APP']

export default function TemplateEditorPage() {
  const { id } = useParams()
  const nav = useNavigate()
  const isNew = !id || id === 'new'
  const [form, setForm] = useState({ name: '', channel: 'EMAIL', subjectTemplate: '', bodyTemplate: '' })
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!isNew) templateApi.get(id).then(setForm).catch(() => nav('/'))
  }, [id])

  const handleSave = async () => {
    setSaving(true)
    try {
      if (isNew) await templateApi.create(form)
      else await templateApi.update(id, form)
      nav('/')
    } finally { setSaving(false) }
  }

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  return (
    <div style={{ padding: '1.5rem', maxWidth: '48rem' }}>
      <h2 style={{ color: '#f1f5f9', fontSize: '1.1rem', marginTop: 0 }}>
        {isNew ? '➕ New Template' : '✏️ Edit Template'}
      </h2>
      <div style={S.field}>
        <label style={S.label}>Name</label>
        <input style={S.input} value={form.name} onChange={e => set('name', e.target.value)} placeholder="e.g. sla-warning" />
      </div>
      <div style={S.field}>
        <label style={S.label}>Channel</label>
        <select style={S.input} value={form.channel} onChange={e => set('channel', e.target.value)}>
          {CHANNELS.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      {form.channel !== 'SMS' && (
        <div style={S.field}>
          <label style={S.label}>Subject</label>
          <input style={S.input} value={form.subjectTemplate || ''} onChange={e => set('subjectTemplate', e.target.value)} placeholder="e.g. SLA Warning for ${caseId}" />
        </div>
      )}
      <div style={S.field}>
        <label style={S.label}>Body Template</label>
        <textarea style={{ ...S.input, minHeight: '10rem', fontFamily: 'monospace', fontSize: '0.78rem' }}
          value={form.bodyTemplate} onChange={e => set('bodyTemplate', e.target.value)}
          placeholder="Use ${variable} for placeholders" />
      </div>
      <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
        <button onClick={handleSave} disabled={saving} style={S.btnPri}>{saving ? 'Saving...' : 'Save'}</button>
        <button onClick={() => nav('/')} style={S.btnSec}>Cancel</button>
      </div>
    </div>
  )
}

const S = {
  field: { marginBottom: '0.75rem' },
  label: { display: 'block', fontSize: '0.75rem', color: '#94a3b8', marginBottom: '0.25rem', fontWeight: 600 },
  input: { width: '100%', padding: '0.45rem 0.6rem', background: '#1e293b', border: '1px solid #334155', borderRadius: '0.375rem', color: '#e2e8f0', fontSize: '0.82rem' },
  btnPri: { padding: '0.45rem 1rem', background: '#6366f1', border: 'none', borderRadius: '0.375rem', color: '#fff', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600 },
  btnSec: { padding: '0.45rem 1rem', background: 'transparent', border: '1px solid #475569', borderRadius: '0.375rem', color: '#e2e8f0', cursor: 'pointer', fontSize: '0.8rem' },
}
