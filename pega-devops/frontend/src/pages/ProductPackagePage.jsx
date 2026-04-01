import { useState, useEffect, useCallback } from 'react'

const API = '/api/v1'

export default function ProductPackagePage() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ productName: '', productVersion: '01.01.01', applications: '', includeDataTypes: false, includeOperators: false })
  const [saving, setSaving] = useState(false)

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const loadProducts = useCallback(async () => {
    setLoading(true)
    try {
      const res = await fetch(`${API}/rules?ruleType=Rule-Admin-Product`)
      setProducts(res.ok ? await res.json() : [])
    } catch { setProducts([]) }
    finally { setLoading(false) }
  }, [])

  useEffect(() => { loadProducts() }, [loadProducts])

  const handleSave = async () => {
    if (!form.productName.trim()) return
    setSaving(true)
    try {
      await fetch(`${API}/rules`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ruleType: 'Rule-Admin-Product',
          content: {
            productName: form.productName,
            productVersion: form.productVersion,
            applications: form.applications.split(',').map(s => s.trim()).filter(Boolean),
            includeDataTypes: form.includeDataTypes,
            includeOperators: form.includeOperators,
          },
        }),
      })
      setShowForm(false)
      setForm({ productName: '', productVersion: '01.01.01', applications: '', includeDataTypes: false, includeOperators: false })
      loadProducts()
    } finally { setSaving(false) }
  }

  const handleExport = async (name) => {
    const res = await fetch(`${API}/devops/rap/export?ruleset=${encodeURIComponent(name)}`)
    if (!res.ok) return alert('Export failed')
    const blob = await res.blob()
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `${name}.zip`
    a.click()
    URL.revokeObjectURL(a.href)
  }

  const handleImport = async () => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = '.zip'
    input.onchange = async () => {
      const file = input.files?.[0]
      if (!file) return
      const fd = new FormData()
      fd.append('file', file)
      const res = await fetch(`${API}/devops/rap/import`, { method: 'POST', body: fd })
      alert(res.ok ? 'Import successful' : 'Import failed')
      loadProducts()
    }
    input.click()
  }

  return (
    <div data-testid="product-package-page" style={{ padding: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2 style={{ margin: 0, color: '#f1f5f9', fontSize: '1.1rem' }}>📦 Product Packages (RAP)</h2>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button data-testid="import-rap-button" onClick={handleImport} style={S.btnSec}>📥 Import RAP</button>
          <button data-testid="create-product-button" onClick={() => setShowForm(v => !v)} style={S.btnPri}>+ New Product</button>
        </div>
      </div>

      {showForm && (
        <div style={S.formCard}>
          <div style={S.field}>
            <label style={S.label}>Product Name</label>
            <input data-testid="product-name-input" style={S.input} value={form.productName} onChange={e => set('productName', e.target.value)} placeholder="e.g. MyApp" />
          </div>
          <div style={S.field}>
            <label style={S.label}>Version</label>
            <input style={S.input} value={form.productVersion} onChange={e => set('productVersion', e.target.value)} />
          </div>
          <div style={S.field}>
            <label style={S.label}>Applications (comma-separated)</label>
            <input style={S.input} value={form.applications} onChange={e => set('applications', e.target.value)} placeholder="e.g. LoanApp, OnboardingApp" />
          </div>
          <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '0.75rem' }}>
            <label style={{ ...S.label, display: 'flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer' }}>
              <input type="checkbox" checked={form.includeDataTypes} onChange={e => set('includeDataTypes', e.target.checked)} /> Include Data Types
            </label>
            <label style={{ ...S.label, display: 'flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer' }}>
              <input type="checkbox" checked={form.includeOperators} onChange={e => set('includeOperators', e.target.checked)} /> Include Operators
            </label>
          </div>
          <button data-testid="save-button" onClick={handleSave} disabled={saving} style={S.btnPri}>{saving ? 'Saving...' : '💾 Save Product'}</button>
        </div>
      )}

      {loading ? <div style={{ color: '#64748b' }}>Loading...</div> : (
        <table data-testid="product-table" style={S.table}>
          <thead><tr>{['Product Name', 'Version', 'Applications', 'Actions'].map(h => <th key={h} style={S.th}>{h}</th>)}</tr></thead>
          <tbody>
            {products.length === 0 ? (
              <tr><td colSpan={4} style={{ ...S.td, textAlign: 'center', color: '#64748b' }}>No products found</td></tr>
            ) : products.map((p, i) => (
              <tr key={i} style={S.tr}>
                <td style={S.td}>{p.content?.productName ?? p.ruleName ?? '—'}</td>
                <td style={S.td}>{p.content?.productVersion ?? '—'}</td>
                <td style={S.td}>{(p.content?.applications ?? []).join(', ') || '—'}</td>
                <td style={S.td}>
                  <button data-testid="export-rap-button" onClick={() => handleExport(p.content?.productName ?? p.ruleName)} style={S.link}>📤 Export</button>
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
