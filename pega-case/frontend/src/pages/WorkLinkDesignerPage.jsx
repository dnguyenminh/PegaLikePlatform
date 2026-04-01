import React, { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'

const LINK_TYPES = ['PARENT_CHILD', 'SIBLING', 'REFERENCE']
const EMPTY = { linkType: 'PARENT_CHILD', sourceCaseType: '', targetCaseType: '', description: '' }

export default function WorkLinkDesignerPage() {
  const [params] = useSearchParams()
  const [form, setForm] = useState(EMPTY)
  const [ruleId, setRuleId] = useState(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    const name = params.get('name')
    if (!name) return
    fetch(`/api/v1/rules?ruleType=Rule-Obj-WorkLink&name=${encodeURIComponent(name)}`)
      .then(r => r.ok ? r.json() : null)
      .then(d => { if (d) { setRuleId(d.id); setForm({ linkType: d.linkType || 'PARENT_CHILD', sourceCaseType: d.sourceCaseType || '', targetCaseType: d.targetCaseType || '', description: d.description || '' }) } })
      .catch(() => {})
  }, [params])

  const handleSave = async () => {
    setSaving(true)
    try {
      const payload = { ruleType: 'Rule-Obj-WorkLink', ...form }
      const url = ruleId ? `/api/v1/rules/${ruleId}` : '/api/v1/rules'
      const res = await fetch(url, { method: ruleId ? 'PUT' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      if (res.ok && !ruleId) { const d = await res.json(); setRuleId(d.id) }
    } finally { setSaving(false) }
  }

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }))

  return (
    <div data-testid="worklink-designer-form" className="max-w-2xl mx-auto p-6">
      <h1 className="text-xl font-bold text-slate-100 mb-6">🔗 Work Link Designer</h1>
      <div className="space-y-4">
        <div>
          <label className="block text-sm text-slate-400 mb-1">Link Type</label>
          <select data-testid="link-type-select" value={form.linkType} onChange={set('linkType')} className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded text-slate-100 focus:border-indigo-500 outline-none">
            {LINK_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm text-slate-400 mb-1">Source Case Type</label>
          <input value={form.sourceCaseType} onChange={set('sourceCaseType')} className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded text-slate-100 focus:border-indigo-500 outline-none" />
        </div>
        <div>
          <label className="block text-sm text-slate-400 mb-1">Target Case Type</label>
          <input value={form.targetCaseType} onChange={set('targetCaseType')} className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded text-slate-100 focus:border-indigo-500 outline-none" />
        </div>
        <div>
          <label className="block text-sm text-slate-400 mb-1">Description</label>
          <textarea value={form.description} onChange={set('description')} rows={3} className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded text-slate-100 focus:border-indigo-500 outline-none resize-none" />
        </div>
        <button data-testid="save-button" onClick={handleSave} disabled={saving} className="px-6 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded disabled:opacity-50">
          {saving ? 'Saving…' : '💾 Save'}
        </button>
      </div>
    </div>
  )
}
