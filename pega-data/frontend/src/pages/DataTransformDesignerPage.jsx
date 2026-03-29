import { useState, useCallback } from 'react'

const ACTION_TYPES = ['Set', 'Append', 'Remove', 'Apply-DataTransform']

const SAMPLE_PROPERTIES = [
  '.pyWorkPage.pyStatusWork', '.pyWorkPage.pyLabel', '.pyWorkPage.pyID',
  '.pyWorkPage.pxUrgencyWork', '.pyWorkPage.pxCreateDateTime',
  '.Customer.FirstName', '.Customer.LastName', '.Customer.Email',
  '.Customer.Address.Street', '.Customer.Address.City',
  '.Loan.Amount', '.Loan.Term', '.Loan.InterestRate',
]

const emptyRow = () => ({ id: crypto.randomUUID(), action: 'Set', target: '', source: '', comment: '' })

const S = {
  page: { padding: '2rem', background: '#0f172a', minHeight: '100vh' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '0.75rem' },
  title: { color: '#f1f5f9', fontWeight: 800, fontSize: '1.5rem', margin: 0 },
  actions: { display: 'flex', gap: '0.5rem' },
  btn: { padding: '0.5rem 1rem', background: '#6366f1', border: 'none', borderRadius: '0.5rem', color: '#fff', fontWeight: 600, cursor: 'pointer', fontSize: '0.85rem' },
  btnSec: { padding: '0.5rem 1rem', background: '#334155', border: 'none', borderRadius: '0.5rem', color: '#f1f5f9', fontWeight: 600, cursor: 'pointer', fontSize: '0.85rem' },
  nameInput: { padding: '0.5rem 0.75rem', background: '#1e293b', border: '1px solid #334155', borderRadius: '0.5rem', color: '#f1f5f9', fontSize: '0.9rem', width: '300px', marginBottom: '1rem' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { textAlign: 'left', padding: '0.6rem 0.75rem', color: '#64748b', fontSize: '0.8rem', fontWeight: 600, borderBottom: '1px solid #334155', background: '#1e293b' },
  td: { padding: '0.4rem 0.5rem', borderBottom: '1px solid #1e293b' },
  select: { padding: '0.4rem 0.5rem', background: '#0f172a', border: '1px solid #334155', borderRadius: '0.375rem', color: '#f1f5f9', fontSize: '0.85rem', width: '100%' },
  input: { padding: '0.4rem 0.5rem', background: '#0f172a', border: '1px solid #334155', borderRadius: '0.375rem', color: '#f1f5f9', fontSize: '0.85rem', width: '100%', boxSizing: 'border-box' },
  delBtn: { background: 'none', border: 'none', color: '#f87171', cursor: 'pointer', fontSize: '1rem', padding: '0.25rem' },
  wrap: { background: '#1e293b', border: '1px solid #334155', borderRadius: '0.75rem', overflow: 'hidden' },
  acWrap: { position: 'relative' },
  acList: {
    position: 'absolute', top: '100%', left: 0, right: 0, zIndex: 10,
    background: '#1e293b', border: '1px solid #334155', borderRadius: '0 0 0.5rem 0.5rem',
    maxHeight: '160px', overflowY: 'auto',
  },
  acItem: { padding: '0.35rem 0.6rem', color: '#f1f5f9', fontSize: '0.8rem', cursor: 'pointer' },
  acItemHover: { background: '#334155' },
}

function PropertyAutoComplete({ value, onChange, placeholder }) {
  const [open, setOpen] = useState(false)
  const [hover, setHover] = useState(-1)

  const filtered = value
    ? SAMPLE_PROPERTIES.filter((p) => p.toLowerCase().includes(value.toLowerCase())).slice(0, 8)
    : []

  const pick = (v) => { onChange(v); setOpen(false) }

  return (
    <div style={S.acWrap}>
      <input
        style={S.input}
        value={value}
        placeholder={placeholder}
        onChange={(e) => { onChange(e.target.value); setOpen(true) }}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        aria-label={placeholder}
      />
      {open && filtered.length > 0 && (
        <div style={S.acList} role="listbox">
          {filtered.map((p, i) => (
            <div
              key={p}
              role="option"
              aria-selected={i === hover}
              style={{ ...S.acItem, ...(i === hover ? S.acItemHover : {}) }}
              onMouseEnter={() => setHover(i)}
              onMouseDown={() => pick(p)}
            >
              {p}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default function DataTransformDesignerPage() {
  const [name, setName] = useState('xformNewCase')
  const [rows, setRows] = useState([emptyRow(), emptyRow()])

  const addRow = () => setRows((r) => [...r, emptyRow()])
  const removeRow = (id) => setRows((r) => r.filter((x) => x.id !== id))
  const updateRow = useCallback((id, field, val) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, [field]: val } : r)))
  }, [])

  return (
    <div style={S.page}>
      <div style={S.header}>
        <h1 style={S.title}>🔄 Data Transform Designer</h1>
        <div style={S.actions}>
          <button style={S.btnSec} onClick={addRow}>+ Add Action</button>
          <button style={S.btn}>💾 Save</button>
        </div>
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <label style={{ color: '#64748b', fontSize: '0.8rem', display: 'block', marginBottom: '0.3rem' }}>Transform Name</label>
        <input style={S.nameInput} value={name} onChange={(e) => setName(e.target.value)} aria-label="Transform name" />
      </div>

      <div style={S.wrap}>
        <table style={S.table}>
          <thead>
            <tr>
              <th style={{ ...S.th, width: '40px' }}>#</th>
              <th style={{ ...S.th, width: '160px' }}>Action</th>
              <th style={S.th}>Target Property</th>
              <th style={S.th}>Source / Value</th>
              <th style={{ ...S.th, width: '180px' }}>Comment</th>
              <th style={{ ...S.th, width: '40px' }}></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, idx) => (
              <tr key={row.id}>
                <td style={{ ...S.td, color: '#64748b', textAlign: 'center', fontSize: '0.8rem' }}>{idx + 1}</td>
                <td style={S.td}>
                  <select
                    style={S.select}
                    value={row.action}
                    onChange={(e) => updateRow(row.id, 'action', e.target.value)}
                    aria-label="Action type"
                  >
                    {ACTION_TYPES.map((a) => <option key={a} value={a}>{a}</option>)}
                  </select>
                </td>
                <td style={S.td}>
                  <PropertyAutoComplete
                    value={row.target}
                    onChange={(v) => updateRow(row.id, 'target', v)}
                    placeholder=".Target.Property"
                  />
                </td>
                <td style={S.td}>
                  {row.action === 'Apply-DataTransform' ? (
                    <input
                      style={S.input}
                      value={row.source}
                      onChange={(e) => updateRow(row.id, 'source', e.target.value)}
                      placeholder="DataTransform name"
                      aria-label="Data transform name"
                    />
                  ) : (
                    <PropertyAutoComplete
                      value={row.source}
                      onChange={(v) => updateRow(row.id, 'source', v)}
                      placeholder={row.action === 'Remove' ? '(n/a)' : '.Source.Property or "literal"'}
                    />
                  )}
                </td>
                <td style={S.td}>
                  <input
                    style={S.input}
                    value={row.comment}
                    onChange={(e) => updateRow(row.id, 'comment', e.target.value)}
                    placeholder="Note"
                    aria-label="Comment"
                  />
                </td>
                <td style={S.td}>
                  <button style={S.delBtn} onClick={() => removeRow(row.id)} title="Remove" aria-label="Remove row">✕</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: '1rem', color: '#64748b', fontSize: '0.8rem' }}>
        {rows.length} action(s) · Actions: Set, Append, Remove, Apply-DataTransform
      </div>
    </div>
  )
}
