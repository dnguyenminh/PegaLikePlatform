import React, { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'

const EMPTY = { folderName: '', description: '', caseTypeRefs: [] }

export default function FolderDesignerPage() {
  const [params] = useSearchParams()
  const [form, setForm] = useState(EMPTY)
  const [ruleId, setRuleId] = useState(null)
  const [saving, setSaving] = useState(false)
  const [newRef, setNewRef] = useState('')

  useEffect(() => {
    const name = params.get('name')
    if (!name) return
    fetch(`/api/v1/rules?ruleType=Rule-Obj-Folder&name=${encodeURIComponent(name)}`)
      .then(r => r.ok ? r.json() : null)
      .then(d => { if (d) { setRuleId(d.id); setForm({ folderName: d.folderName || '', description: d.description || '', caseTypeRefs: d.caseTypeRefs || [] }) } })
      .catch(() => {})
  }, [params])

  const handleSave = async () => {
    setSaving(true)
    try {
      const payload = { ruleType: 'Rule-Obj-Folder', ...form }
      const url = ruleId ? `/api/v1/rules/${ruleId}` : '/api/v1/rules'
      const res = await fetch(url, { method: ruleId ? 'PUT' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      if (res.ok && !ruleId) { const d = await res.json(); setRuleId(d.id) }
    } finally { setSaving(false) }
  }

  const addRef = () => { if (newRef.trim()) { setForm(f => ({ ...f, caseTypeRefs: [...f.caseTypeRefs, newRef.trim()] })); setNewRef('') } }
  const removeRef = (i) => setForm(f => ({ ...f, caseTypeRefs: f.caseTypeRefs.filter((_, idx) => idx !== i) }))

  return (
    <div data-testid="folder-designer-form" className="max-w-2xl mx-auto p-6">
      <h1 className="text-xl font-bold text-slate-100 mb-6">📁 Folder Designer</h1>
      <div className="space-y-4">
        <div>
          <label className="block text-sm text-slate-400 mb-1">Folder Name</label>
          <input data-testid="folder-name-input" value={form.folderName} onChange={e => setForm(f => ({ ...f, folderName: e.target.value }))} className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded text-slate-100 focus:border-indigo-500 outline-none" />
        </div>
        <div>
          <label className="block text-sm text-slate-400 mb-1">Description</label>
          <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} rows={3} className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded text-slate-100 focus:border-indigo-500 outline-none resize-none" />
        </div>
        <div>
          <label className="block text-sm text-slate-400 mb-1">Case Type References</label>
          <div className="flex gap-2 mb-2">
            <input value={newRef} onChange={e => setNewRef(e.target.value)} onKeyDown={e => e.key === 'Enter' && addRef()} placeholder="e.g. Work-Loan" className="flex-1 px-3 py-2 bg-slate-800 border border-slate-700 rounded text-slate-100 focus:border-indigo-500 outline-none" />
            <button onClick={addRef} className="px-3 py-2 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded text-sm">+ Add</button>
          </div>
          <div className="space-y-1">
            {form.caseTypeRefs.map((ref, i) => (
              <div key={i} className="flex items-center justify-between px-3 py-1.5 bg-slate-800 rounded border border-slate-700">
                <span className="text-sm text-slate-300">{ref}</span>
                <button onClick={() => removeRef(i)} className="text-red-400 hover:text-red-300 text-sm">✕</button>
              </div>
            ))}
          </div>
        </div>
        <button data-testid="save-button" onClick={handleSave} disabled={saving} className="px-6 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded disabled:opacity-50">
          {saving ? 'Saving…' : '💾 Save'}
        </button>
      </div>
    </div>
  )
}
