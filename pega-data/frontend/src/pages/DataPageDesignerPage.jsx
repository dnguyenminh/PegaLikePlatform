import { useState } from 'react'

const STRUCTURES = ['PAGE', 'PAGE_LIST']
const SCOPES = ['THREAD', 'REQUESTOR', 'NODE']
const REFRESH_STRATEGIES = ['RELOAD_IF_OLDER_THAN', 'RELOAD_ONCE', 'MANUAL']
const DATA_SOURCES = ['REST_CONNECTOR', 'ACTIVITY', 'REPORT_DEFINITION']

const S = {
  page: { padding: '2rem', background: '#0f172a', minHeight: '100vh' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '0.75rem' },
  title: { color: '#f1f5f9', fontWeight: 800, fontSize: '1.5rem', margin: 0 },
  btn: { padding: '0.5rem 1rem', background: '#6366f1', border: 'none', borderRadius: '0.5rem', color: '#fff', fontWeight: 600, cursor: 'pointer', fontSize: '0.85rem' },
  form: { background: '#1e293b', border: '1px solid #334155', borderRadius: '0.75rem', padding: '1.5rem' },
  grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' },
  field: { display: 'flex', flexDirection: 'column', gap: '0.3rem' },
  label: { color: '#94a3b8', fontSize: '0.8rem', fontWeight: 600 },
  input: { padding: '0.5rem 0.75rem', background: '#0f172a', border: '1px solid #334155', borderRadius: '0.5rem', color: '#f1f5f9', fontSize: '0.9rem' },
  select: { padding: '0.5rem 0.75rem', background: '#0f172a', border: '1px solid #334155', borderRadius: '0.5rem', color: '#f1f5f9', fontSize: '0.9rem' },
  section: { color: '#64748b', fontWeight: 700, fontSize: '0.85rem', marginTop: '1.5rem', marginBottom: '0.75rem', borderBottom: '1px solid #334155', paddingBottom: '0.4rem' },
  full: { gridColumn: '1 / -1' },
}

export default function DataPageDesignerPage() {
  const [form, setForm] = useState({
    name: 'D_OperatorList',
    objectClass: 'Data-Admin-Operator-ID',
    structure: 'PAGE_LIST',
    scope: 'NODE',
    refreshStrategy: 'RELOAD_ONCE',
    refreshInterval: 3600,
    dataSource: 'REPORT_DEFINITION',
    dataSourceRef: '',
    description: '',
  })

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  return (
    <div style={S.page}>
      <div style={S.header}>
        <h1 style={S.title}>📄 Data Page Designer</h1>
        <button style={S.btn} data-testid="save-button">💾 Save</button>
      </div>

      <div style={S.form} data-testid="data-page-designer-form">
        <div style={S.section}>General</div>
        <div style={S.grid}>
          <div style={S.field}>
            <label style={S.label}>Page Name</label>
            <input style={S.input} value={form.name} onChange={set('name')} aria-label="Page name" data-testid="data-page-name-input" />
          </div>
          <div style={S.field}>
            <label style={S.label}>Object Class</label>
            <input style={S.input} value={form.objectClass} onChange={set('objectClass')} placeholder="e.g. Data-Admin-Operator-ID" aria-label="Object class" />
          </div>
          <div style={S.field}>
            <label style={S.label}>Structure</label>
            <select style={S.select} value={form.structure} onChange={set('structure')} aria-label="Structure" data-testid="data-page-structure-select">
              {STRUCTURES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div style={S.field}>
            <label style={S.label}>Scope</label>
            <select style={S.select} value={form.scope} onChange={set('scope')} aria-label="Scope" data-testid="data-page-scope-select">
              {SCOPES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        </div>

        <div style={S.section}>Refresh Strategy</div>
        <div style={S.grid}>
          <div style={S.field}>
            <label style={S.label}>Strategy</label>
            <select style={S.select} value={form.refreshStrategy} onChange={set('refreshStrategy')} aria-label="Refresh strategy">
              {REFRESH_STRATEGIES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          {form.refreshStrategy === 'RELOAD_IF_OLDER_THAN' && (
            <div style={S.field}>
              <label style={S.label}>Interval (seconds)</label>
              <input style={S.input} type="number" value={form.refreshInterval} onChange={set('refreshInterval')} aria-label="Refresh interval" />
            </div>
          )}
        </div>

        <div style={S.section}>Data Source</div>
        <div style={S.grid}>
          <div style={S.field}>
            <label style={S.label}>Source Type</label>
            <select style={S.select} value={form.dataSource} onChange={set('dataSource')} aria-label="Data source type" data-testid="data-source-select">
              {DATA_SOURCES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div style={S.field}>
            <label style={S.label}>Source Reference</label>
            <input style={S.input} value={form.dataSourceRef} onChange={set('dataSourceRef')} placeholder="Connector / Activity / Report name" aria-label="Source reference" />
          </div>
          <div style={{ ...S.field, ...S.full }}>
            <label style={S.label}>Description</label>
            <input style={S.input} value={form.description} onChange={set('description')} placeholder="Optional description" aria-label="Description" />
          </div>
        </div>
      </div>

      <div style={{ marginTop: '1rem', color: '#64748b', fontSize: '0.8rem' }}>
        Data Page: {form.name} · {form.structure} · Scope: {form.scope} · Refresh: {form.refreshStrategy}
      </div>
    </div>
  )
}
