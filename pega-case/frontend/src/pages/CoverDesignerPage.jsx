import React, { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'

const EMPTY = { coverName: '', childCaseTypes: [], description: '' }

export default function CoverDesignerPage() {
  const [params] = useSearchParams()
  const [form, setForm] = useState(EMPTY)
  const [ruleId, setRuleId] = useState(null)
  const [saving, setSaving] = useState(false)
  const [newType, setNewType] = useState('')

  useEffect(() => {
    const name = params.get('name')
    if (!name) return
    fetch(`/api/v1/rules?ruleType=Rule-Obj-Cover&name=${encodeURIComponent(name)}`)
      .then(r => r.ok ? r.json() : null)
      .then(d => { if (d) { setRuleId(d.id); setForm({ coverName: d.coverName || '', childCaseTypes: d.childCaseTypes || [], description: d.description || '' }) } })
      .catch(() => {})
  }, [params])

  const handleSave = async () => {
    setSaving(true)
    try {
      const payload = { ruleType: 'Rule-Obj-Cover', ...form }
      const url = ruleId ? `/api/v1/rules/${ruleId}` : '/api/v1/rules'
      const res = await fetch(url, { method: ruleId ? 'PUT' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      if (res.ok && !ruleId) { const d = await res.json(); setRuleId(d.id) }
    } finally { setSaving(false) }
  }

  const addType = () => { if (newType.trim()) { setForm(f => ({ ...f, childCaseTypes: [...f.childCaseTypes, newType.trim()] })); setNewType('') } }
  const removeType = (i) => setForm(f => ({ ...f, childCaseTypes: f.childCaseTypes.filter((_, idx) => idx !== i) }))

  return (
    <div data-testid="cover-designer-form" className="max-w-2xl mx-auto p-6">
      <h1 className="text-xl font-bold text-slate-100 mb-6">📋 Cover Designer</h1>
      <div className="space-y-4">
        <div>
          <label className="block text-sm text-slate-400 mb-1">Cover Name</label>
          <input data-testid="cover-name-input" value={form.coverName} onChange={e => setForm(f => ({ ...f, coverName: e.target.value }))} className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded text-slate-100 focus:border-indigo-500 outline-none" />
        </div>
        <div>
          <label className="block text-sm text-slate-400 mb-1">Child Case Types</label>
          <div className="flex gap-2 mb-2">
            <input value={newType} onChange={e => setNewType(e.target.value)} onKeyDown={e => e.key === 'Enter' && addType()} placeholder="e.g. Work-SubCase" className="flex-1 px-3 py-2 bg-slate-800 border border-slate-700 rounded text-slate-100 focus:border-indigo-500 outline-none" />
            <button onClick={addType} className="px-3 py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded text-sm">+ Add</button>
          </div>
          <div className="space-y-1">
            {form.childCaseTypes.map((t, i) => (
              <div key={i} className="flex items-center justify-between px-3 py-1.5 bg-slate-800 rounded border border-slate-700">
                <span className="text-sm text-slate-300">{t}</span>
                <button onClick={() => removeType(i)} className="text-red-400 hover:text-red-300 text-sm">✕</button>
              </div>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-sm text-slate-400 mb-1">Description</label>
          <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} rows={3} className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded text-slate-100 focus:border-indigo-500 outline-none resize-none" />
        </div>
        <button data-testid="save-button" onClick={handleSave} disabled={saving} className="px-6 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded disabled:opacity-50">
          {saving ? 'Saving…' : '💾 Save'}
        </button>
      </div>
    </div>
  )
}
