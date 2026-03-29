import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { devopsApi } from '../api/devopsApi'

export default function RAPExportPage() {
  const nav = useNavigate()
  const [form, setForm] = useState({ productName: '', productVersion: '01.01.01', rulesetNames: '' })
  const [validation, setValidation] = useState(null)
  const [exporting, setExporting] = useState(false)

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const buildDef = () => ({
    productName: form.productName,
    productVersion: form.productVersion,
    rulesetNames: form.rulesetNames.split(',').map(s => s.trim()).filter(Boolean),
  })

  const handleValidate = async () => {
    try { setValidation(await devopsApi.validateRAP(buildDef())) }
    catch (e) { setValidation({ error: e.message }) }
  }

  const handleExport = async () => {
    setExporting(true)
    try {
      const res = await devopsApi.exportRAP(buildDef(), 'admin')
      const url = URL.createObjectURL(res.data)
      const a = document.createElement('a')
      a.href = url; a.download = `${form.productName}-${form.productVersion}.zip`; a.click()
      URL.revokeObjectURL(url)
    } finally { setExporting(false) }
  }

  return (
    <div style={{ padding: '1.5rem', maxWidth: '40rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2 style={{ margin: 0, color: '#f1f5f9', fontSize: '1.1rem' }}>📤 RAP Export</h2>
        <button onClick={() => nav('/')} style={S.btnSec}>← Rulesets</button>
      </div>
      <div style={S.field}>
        <label style={S.label}>Product Name</label>
        <input style={S.input} value={form.productName} onChange={e => set('productName', e.target.value)} placeholder="e.g. MyApp" />
      </div>
      <div style={S.field}>
        <label style={S.label}>Version</label>
        <input style={S.input} value={form.productVersion} onChange={e => set('productVersion', e.target.value)} />
      </div>
      <div style={S.field}>
        <label style={S.label}>Rulesets (comma-separated)</label>
        <input style={S.input} value={form.rulesetNames} onChange={e => set('rulesetNames', e.target.value)} placeholder="e.g. MyApp, MyApp-Int" />
      </div>
      <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
        <button onClick={handleValidate} style={S.btnSec}>🔍 Validate</button>
        <button onClick={handleExport} disabled={exporting} style={S.btnPri}>{exporting ? 'Exporting...' : '📦 Export ZIP'}</button>
      </div>
      {validation && (
        <div style={{ marginTop: '1rem', background: '#1e293b', border: '1px solid #334155', borderRadius: '0.5rem', padding: '0.75rem', fontSize: '0.78rem' }}>
          {validation.error ? <span style={{ color: '#f87171' }}>{validation.error}</span> : (
            <>
              <div style={{ color: '#4ade80' }}>✅ Total Rules: {validation.totalRules}</div>
              <div style={{ color: '#94a3b8', marginTop: '0.25rem' }}>Dependencies: {JSON.stringify(validation.dependencies)}</div>
              <div style={{ color: '#94a3b8', marginTop: '0.25rem' }}>Guardrails: {JSON.stringify(validation.guardrails)}</div>
            </>
          )}
        </div>
      )}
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
