import { useState, useEffect, useCallback } from 'react'

const API = '/api/v1'

export default function PatchManagerPage() {
  const [patches, setPatches] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ patchName: '', description: '', includedRules: [], ruleInput: '' })
  const [saving, setSaving] = useState(false)

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const loadPatches = useCallback(async () => {
    setLoading(true)
    try {
      const res = await fetch(`${API}/rules?ruleType=Rule-Admin-Patch`)
      setPatches(res.ok ? await res.json() : [])
    } catch { setPatches([]) }
    finally { setLoading(false) }
  }, [])

  useEffect(() => { loadPatches() }, [loadPatches])

  const addRule = () => {
    const rule = form.ruleInput.trim()
    if (rule && !form.includedRules.includes(rule)) {
      set('includedRules', [...form.includedRules, rule])
      set('ruleInput', '')
    }
  }

  const removeRule = (rule) => set('includedRules', form.includedRules.filter(r => r !== rule))

  const handleSave = async () => {
    if (!form.patchName.trim()) return
    setSaving(true)
    try {
      await fetch(`${API}/rules`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ruleType: 'Rule-Admin-Patch',
          content: {
            patchName: form.patchName,
            description: form.description,
            includedRules: form.includedRules,
          },
        }),
      })
      setShowForm(false)
      setForm({ patchName: '', description: '', includedRules: [], ruleInput: '' })
      loadPatches()
    } finally { setSaving(false) }
  }

  const handleApply = async (patch) => {
    if (!confirm(`Apply patch "${patch.content?.patchName ?? patch.ruleName}"?`)) return
    await fetch(`${API}/rules`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ruleType: 'Rule-Admin-Patch', action: 'apply', ruleId: patch.id }),
    })
    alert('Patch applied')
    loadPatches()
  }

  return (
    <div data-testid="patch-manager-page" style={{ padding: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2 style={{ margin: 0, color: '#f1f5f9', fontSize: '1.1rem' }}>🩹 Patch Manager</h2>
        <button data-testid="create-patch-button" onClick={() => setShowForm(v => !v)} style={S.btnPri}>+ New Patch</button>
      </div>

      {showForm && (
        <div style={S.formCard}>
          <div style={S.field}>
            <label style={S.label}>Patch Name</label>
            <input data-testid="patch-name-input" style={S.input} value={form.patchName} onChange={e => set('patchName', e.target.value)} placeholder="e.g. PATCH-2025-06" />
          </div>
          <div style={S.field}>
            <label style={S.label}>Description</label>
            <input style={S.input} value={form.description} onChange={e => set('description', e.target.value)} placeholder="Patch description" />
          </div>
          <div style={S.field}>
            <label style={S.label}>Included Rules</label>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input style={{ ...S.input, flex: 1 }} value={form.ruleInput} onChange={e => set('ruleInput', e.target.value)} onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addRule())} placeholder="Rule name → press Enter or Add" />
              <button data-testid="add-rule-button" onClick={addRule} style={S.btnSec}>Add</button>
            </div>
            <ul data-testid="included-rules-list" style={{ listStyle: 'none', padding: 0, margin: '0.5rem 0 0' }}>
              {form.includedRules.map(rule => (
                <li key={rule} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.3rem 0.5rem', background: '#0f172a', borderRadius: '0.25rem', marginBottom: '0.25rem', fontSize: '0.78rem', color: '#e2e8f0' }}>
                  {rule}
                  <button onClick={() => removeRule(rule)} style={{ background: 'none', border: 'none', color: '#f87171', cursor: 'pointer', fontSize: '0.75rem' }}>✕</button>
                </li>
              ))}
            </ul>
          </div>
          <button data-testid="save-button" onClick={handleSave} disabled={saving} style={S.btnPri}>{saving ? 'Saving...' : '💾 Save Patch'}</button>
        </div>
      )}

      {loading ? <div style={{ color: '#64748b' }}>Loading...</div> : (
        <table data-testid="patch-table" style={S.table}>
          <thead><tr>{['Patch Name', 'Description', 'Rules', 'Actions'].map(h => <th key={h} style={S.th}>{h}</th>)}</tr></thead>
          <tbody>
            {patches.length === 0 ? (
              <tr><td colSpan={4} style={{ ...S.td, textAlign: 'center', color: '#64748b' }}>No patches found</td></tr>
            ) : patches.map((p, i) => (
              <tr key={i} style={S.tr}>
                <td style={S.td}>{p.content?.patchName ?? p.ruleName ?? '—'}</td>
                <td style={S.td}>{p.content?.description ?? '—'}</td>
                <td style={S.td}>{(p.content?.includedRules ?? []).length} rules</td>
                <td style={S.td}>
                  <button data-testid="apply-patch-button" onClick={() => handleApply(p)} style={S.link}>⚡ Apply</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

const S = {
  table: { width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' },
  th: { textAlign: 'left', padding: '0.5rem 0.75rem', color: '#64748b', borderBottom: '1px solid #334155', fontSize: '0.72rem', textTransform: 'uppercase' },
  tr: { borderBottom: '1px solid #1e293b' },
  td: { padding: '0.6rem 0.75rem', color: '#e2e8f0' },
  formCard: { background: '#1e293b', border: '1px solid #334155', borderRadius: '0.5rem', padding: '1rem', marginBottom: '1rem' },
  field: { marginBottom: '0.75rem' },
  label: { display: 'block', fontSize: '0.75rem', color: '#94a3b8', marginBottom: '0.25rem', fontWeight: 600 },
  input: { width: '100%', padding: '0.45rem 0.6rem', background: '#0f172a', border: '1px solid #334155', borderRadius: '0.375rem', color: '#e2e8f0', fontSize: '0.82rem' },
  btnPri: { padding: '0.45rem 1rem', background: '#6366f1', border: 'none', borderRadius: '0.375rem', color: '#fff', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600 },
  btnSec: { padding: '0.45rem 1rem', background: 'transparent', border: '1px solid #475569', borderRadius: '0.375rem', color: '#e2e8f0', cursor: 'pointer', fontSize: '0.8rem' },
  link: { background: 'none', border: 'none', color: '#6366f1', cursor: 'pointer', fontSize: '0.75rem' },
}
