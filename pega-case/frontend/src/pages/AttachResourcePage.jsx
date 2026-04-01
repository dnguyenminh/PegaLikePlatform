import React, { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'

const EMPTY = { attachmentCategory: '', required: false, allowedMimeTypes: '', maxFileSizeMb: 10 }

export default function AttachResourcePage() {
  const [params] = useSearchParams()
  const [form, setForm] = useState(EMPTY)
  const [ruleId, setRuleId] = useState(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    const name = params.get('name')
    if (!name) return
    fetch(`/api/v1/rules?ruleType=Rule-Obj-AttachResource&name=${encodeURIComponent(name)}`)
      .then(r => r.ok ? r.json() : null)
      .then(d => { if (d) { setRuleId(d.id); setForm({ attachmentCategory: d.attachmentCategory || '', required: !!d.required, allowedMimeTypes: d.allowedMimeTypes || '', maxFileSizeMb: d.maxFileSizeMb ?? 10 }) } })
      .catch(() => {})
  }, [params])

  const handleSave = async () => {
    setSaving(true)
    try {
      const payload = { ruleType: 'Rule-Obj-AttachResource', ...form }
      const url = ruleId ? `/api/v1/rules/${ruleId}` : '/api/v1/rules'
      const res = await fetch(url, { method: ruleId ? 'PUT' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      if (res.ok && !ruleId) { const d = await res.json(); setRuleId(d.id) }
    } finally { setSaving(false) }
  }

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }))

  return (
    <div data-testid="attach-resource-form" className="max-w-2xl mx-auto p-6">
      <h1 className="text-xl font-bold text-slate-100 mb-6">📎 Attach Resource</h1>
      <div className="space-y-4">
        <div>
          <label className="block text-sm text-slate-400 mb-1">Attachment Category</label>
          <input data-testid="category-input" value={form.attachmentCategory} onChange={set('attachmentCategory')} className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded text-slate-100 focus:border-indigo-500 outline-none" />
        </div>
        <div className="flex items-center gap-2">
          <input type="checkbox" checked={form.required} onChange={e => setForm(f => ({ ...f, required: e.target.checked }))} className="accent-indigo-500" />
          <label className="text-sm text-slate-400">Required</label>
        </div>
        <div>
          <label className="block text-sm text-slate-400 mb-1">Allowed MIME Types</label>
          <input value={form.allowedMimeTypes} onChange={set('allowedMimeTypes')} placeholder="e.g. image/png, application/pdf" className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded text-slate-100 focus:border-indigo-500 outline-none" />
        </div>
        <div>
          <label className="block text-sm text-slate-400 mb-1">Max File Size (MB)</label>
          <input type="number" value={form.maxFileSizeMb} onChange={e => setForm(f => ({ ...f, maxFileSizeMb: +e.target.value }))} min={1} className="w-32 px-3 py-2 bg-slate-800 border border-slate-700 rounded text-slate-100 focus:border-indigo-500 outline-none" />
        </div>
        <button data-testid="save-button" onClick={handleSave} disabled={saving} className="px-6 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded disabled:opacity-50">
          {saving ? 'Saving…' : '💾 Save'}
        </button>
      </div>
    </div>
  )
}
