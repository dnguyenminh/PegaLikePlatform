import React, { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'

const MATCH_TYPES = ['EXACT', 'FUZZY', 'PHONETIC']
const EMPTY_ROW = { sourceProperty: '', targetProperty: '', matchType: 'EXACT', weight: 1 }
const EMPTY = { sourceCaseType: '', targetCaseType: '', matchCriteria: [{ ...EMPTY_ROW }], overallThreshold: 80 }

export default function CaseMatchDesignerPage() {
  const [params] = useSearchParams()
  const [form, setForm] = useState(EMPTY)
  const [ruleId, setRuleId] = useState(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    const name = params.get('name')
    if (!name) return
    fetch(`/api/v1/rules?ruleType=Rule-Declare-CaseMatch&name=${encodeURIComponent(name)}`)
      .then(r => r.ok ? r.json() : null)
      .then(d => { if (d) { setRuleId(d.id); setForm({ sourceCaseType: d.sourceCaseType || '', targetCaseType: d.targetCaseType || '', matchCriteria: d.matchCriteria?.length ? d.matchCriteria : [{ ...EMPTY_ROW }], overallThreshold: d.overallThreshold ?? 80 }) } })
      .catch(() => {})
  }, [params])

  const handleSave = async () => {
    setSaving(true)
    try {
      const payload = { ruleType: 'Rule-Declare-CaseMatch', ...form }
      const url = ruleId ? `/api/v1/rules/${ruleId}` : '/api/v1/rules'
      const res = await fetch(url, { method: ruleId ? 'PUT' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      if (res.ok && !ruleId) { const d = await res.json(); setRuleId(d.id) }
    } finally { setSaving(false) }
  }

  const updateRow = (i, k, v) => setForm(f => ({ ...f, matchCriteria: f.matchCriteria.map((r, idx) => idx === i ? { ...r, [k]: v } : r) }))
  const addRow = () => setForm(f => ({ ...f, matchCriteria: [...f.matchCriteria, { ...EMPTY_ROW }] }))
  const removeRow = (i) => setForm(f => ({ ...f, matchCriteria: f.matchCriteria.filter((_, idx) => idx !== i) }))

  const inputCls = "px-2 py-1.5 bg-slate-800 border border-slate-700 rounded text-slate-100 text-sm focus:border-indigo-500 outline-none"

  return (
    <div data-testid="casematch-designer-form" className="max-w-4xl mx-auto p-6">
      <h1 className="text-xl font-bold text-slate-100 mb-6">🔍 Case Match Designer</h1>
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-slate-400 mb-1">Source Case Type</label>
            <input value={form.sourceCaseType} onChange={e => setForm(f => ({ ...f, sourceCaseType: e.target.value }))} className={`w-full ${inputCls}`} />
          </div>
          <div>
            <label className="block text-sm text-slate-400 mb-1">Target Case Type</label>
            <input value={form.targetCaseType} onChange={e => setForm(f => ({ ...f, targetCaseType: e.target.value }))} className={`w-full ${inputCls}`} />
          </div>
        </div>

        <div>
          <label className="block text-sm text-slate-400 mb-2">Match Criteria</label>
          <table data-testid="match-criteria-table" className="w-full border-collapse">
            <thead>
              <tr className="text-xs text-slate-500 uppercase">
                <th className="text-left pb-2">Source Property</th>
                <th className="text-left pb-2">Target Property</th>
                <th className="text-left pb-2">Match Type</th>
                <th className="text-left pb-2 w-20">Weight</th>
                <th className="w-10" />
              </tr>
            </thead>
            <tbody className="space-y-1">
              {form.matchCriteria.map((row, i) => (
                <tr key={i} className="align-top">
                  <td className="pr-2 pb-1"><input value={row.sourceProperty} onChange={e => updateRow(i, 'sourceProperty', e.target.value)} className={`w-full ${inputCls}`} /></td>
                  <td className="pr-2 pb-1"><input value={row.targetProperty} onChange={e => updateRow(i, 'targetProperty', e.target.value)} className={`w-full ${inputCls}`} /></td>
                  <td className="pr-2 pb-1">
                    <select value={row.matchType} onChange={e => updateRow(i, 'matchType', e.target.value)} className={`w-full ${inputCls}`}>
                      {MATCH_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </td>
                  <td className="pr-2 pb-1"><input type="number" value={row.weight} onChange={e => updateRow(i, 'weight', +e.target.value)} min={0} className={`w-full ${inputCls}`} /></td>
                  <td className="pb-1"><button onClick={() => removeRow(i)} className="text-red-400 hover:text-red-300 text-sm px-1">✕</button></td>
                </tr>
              ))}
            </tbody>
          </table>
          <button data-testid="add-criteria-button" onClick={addRow} className="mt-2 px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded text-sm">+ Add Criteria</button>
        </div>

        <div>
          <label className="block text-sm text-slate-400 mb-1">Overall Threshold (%)</label>
          <input data-testid="threshold-input" type="number" value={form.overallThreshold} onChange={e => setForm(f => ({ ...f, overallThreshold: +e.target.value }))} min={0} max={100} className={`w-32 ${inputCls}`} />
        </div>

        <button data-testid="save-button" onClick={handleSave} disabled={saving} className="px-6 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded disabled:opacity-50">
          {saving ? 'Saving…' : '💾 Save'}
        </button>
      </div>
    </div>
  )
}
