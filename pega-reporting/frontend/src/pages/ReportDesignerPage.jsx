import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

const TABS = ['Columns', 'Filters', 'Sorting', 'Summaries', 'Preview']
const SUMMARY_FNS = ['COUNT', 'SUM', 'AVG', 'MIN', 'MAX']

const S = {
  page: { padding: '2rem', background: '#0f172a', minHeight: '100vh' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' },
  title: { color: '#f1f5f9', fontWeight: 800, fontSize: '1.5rem', margin: 0 },
  btn: { padding: '0.5rem 1.25rem', background: '#6366f1', border: 'none', borderRadius: '0.5rem', color: '#fff', fontWeight: 700, cursor: 'pointer' },
  btnSecondary: { padding: '0.5rem 1.25rem', background: '#334155', border: 'none', borderRadius: '0.5rem', color: '#f1f5f9', fontWeight: 600, cursor: 'pointer' },
  tabs: { display: 'flex', gap: '0.25rem', marginBottom: '1.5rem', borderBottom: '1px solid #334155', paddingBottom: '0' },
  tab: { padding: '0.5rem 1rem', cursor: 'pointer', fontSize: '0.9rem', fontWeight: 600, borderBottom: '2px solid transparent', marginBottom: '-1px' },
  tabActive: { color: '#6366f1', borderBottomColor: '#6366f1' },
  tabInactive: { color: '#64748b' },
  box: { background: '#1e293b', border: '1px solid #334155', borderRadius: '0.75rem', padding: '1.25rem', marginBottom: '1rem' },
  label: { color: '#94a3b8', fontSize: '0.8rem', marginBottom: '0.5rem' },
  input: { width: '100%', padding: '0.5rem 0.75rem', background: '#0f172a', border: '1px solid #334155', borderRadius: '0.5rem', color: '#f1f5f9', fontSize: '0.9rem', boxSizing: 'border-box', marginBottom: '0.75rem' },
  select: { padding: '0.5rem 0.75rem', background: '#0f172a', border: '1px solid #334155', borderRadius: '0.5rem', color: '#f1f5f9', fontSize: '0.9rem', marginBottom: '0.75rem' },
  row: { display: 'flex', gap: '0.75rem', alignItems: 'center', padding: '0.5rem 0', borderBottom: '1px solid #334155' },
  colName: { color: '#f1f5f9', fontWeight: 600, flex: 1 },
  muted: { color: '#64748b', fontSize: '0.85rem' },
  previewTable: { width: '100%', borderCollapse: 'collapse' },
  th: { padding: '0.5rem 0.75rem', textAlign: 'left', color: '#94a3b8', fontSize: '0.8rem', fontWeight: 700, borderBottom: '1px solid #334155' },
  td: { padding: '0.5rem 0.75rem', color: '#f1f5f9', fontSize: '0.85rem', borderBottom: '1px solid #334155' },
}

const SAMPLE_COLUMNS = [
  { name: 'caseId', type: 'String', visible: true },
  { name: 'status', type: 'String', visible: true },
  { name: 'createdAt', type: 'DateTime', visible: true },
  { name: 'assignedTo', type: 'String', visible: false },
  { name: 'urgency', type: 'Integer', visible: true },
]

export default function ReportDesignerPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('Columns')
  const [columns, setColumns] = useState(SAMPLE_COLUMNS)
  const [filters, setFilters] = useState([{ field: 'status', operator: '=', value: 'Open' }])
  const [sorting, setSorting] = useState([{ field: 'createdAt', direction: 'DESC' }])
  const [summaries, setSummaries] = useState([{ field: 'urgency', fn: 'AVG' }])

  const toggleColumn = (i) => {
    setColumns((prev) => prev.map((c, idx) => idx === i ? { ...c, visible: !c.visible } : c))
  }

  return (
    <div style={S.page}>
      <div style={S.header}>
        <h1 style={S.title}>📊 Report Designer — {id === 'new' ? 'New Report' : id}</h1>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button style={S.btnSecondary} onClick={() => navigate('/studio/reports')}>Cancel</button>
          <button style={S.btn}>💾 Save</button>
        </div>
      </div>

      <div style={S.tabs}>
        {TABS.map((t) => (
          <div key={t} style={{ ...S.tab, ...(activeTab === t ? S.tabActive : S.tabInactive) }} onClick={() => setActiveTab(t)}>{t}</div>
        ))}
      </div>

      {activeTab === 'Columns' && (
        <div style={S.box}>
          {columns.map((c, i) => (
            <div key={c.name} style={S.row}>
              <input type="checkbox" checked={c.visible} onChange={() => toggleColumn(i)} />
              <span style={S.colName}>{c.name}</span>
              <span style={S.muted}>{c.type}</span>
            </div>
          ))}
          <button style={{ ...S.btn, marginTop: '0.75rem', fontSize: '0.85rem' }}>+ Add Column</button>
        </div>
      )}

      {activeTab === 'Filters' && (
        <div style={S.box}>
          {filters.map((f, i) => (
            <div key={i} style={{ ...S.row, gap: '0.5rem' }}>
              <input style={{ ...S.input, flex: 1, marginBottom: 0 }} value={f.field} readOnly />
              <select style={S.select} value={f.operator} onChange={() => {}}>
                {['=', '!=', '>', '<', 'LIKE', 'IN'].map((op) => <option key={op} value={op}>{op}</option>)}
              </select>
              <input style={{ ...S.input, flex: 1, marginBottom: 0 }} value={f.value} readOnly />
            </div>
          ))}
          <button style={{ ...S.btn, marginTop: '0.75rem', fontSize: '0.85rem' }}>+ Add Filter</button>
        </div>
      )}

      {activeTab === 'Sorting' && (
        <div style={S.box}>
          {sorting.map((s, i) => (
            <div key={i} style={{ ...S.row, gap: '0.5rem' }}>
              <span style={S.colName}>{s.field}</span>
              <select style={S.select} value={s.direction} onChange={() => {}}>
                <option value="ASC">ASC</option>
                <option value="DESC">DESC</option>
              </select>
            </div>
          ))}
          <button style={{ ...S.btn, marginTop: '0.75rem', fontSize: '0.85rem' }}>+ Add Sort</button>
        </div>
      )}

      {activeTab === 'Summaries' && (
        <div style={S.box}>
          {summaries.map((s, i) => (
            <div key={i} style={{ ...S.row, gap: '0.5rem' }}>
              <span style={S.colName}>{s.field}</span>
              <select style={S.select} value={s.fn} onChange={() => {}}>
                {SUMMARY_FNS.map((fn) => <option key={fn} value={fn}>{fn}</option>)}
              </select>
            </div>
          ))}
          <button style={{ ...S.btn, marginTop: '0.75rem', fontSize: '0.85rem' }}>+ Add Summary</button>
        </div>
      )}

      {activeTab === 'Preview' && (
        <div style={S.box}>
          <table style={S.previewTable}>
            <thead>
              <tr>{columns.filter((c) => c.visible).map((c) => <th key={c.name} style={S.th}>{c.name}</th>)}</tr>
            </thead>
            <tbody>
              <tr>{columns.filter((c) => c.visible).map((c) => <td key={c.name} style={S.td}>—</td>)}</tr>
              <tr><td colSpan={columns.filter((c) => c.visible).length} style={{ ...S.td, textAlign: 'center', color: '#64748b' }}>Run report to see data</td></tr>
            </tbody>
          </table>
          <button style={{ ...S.btn, marginTop: '1rem' }}>▶ Run Report</button>
        </div>
      )}
    </div>
  )
}
