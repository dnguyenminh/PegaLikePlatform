import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

const PERMISSIONS = ['read', 'write', 'delete', 'executeActivities', 'executeReports']
const SAMPLE_CLASSES = ['FeCredit-LoanApp-Work', 'FeCredit-CreditCard-Work', 'FeCredit-Insurance-Work', 'Data-Portal', 'Rule-Obj-Flow']

const S = {
  page: { padding: '2rem', background: '#0f172a', minHeight: '100vh' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' },
  title: { color: '#f1f5f9', fontWeight: 800, fontSize: '1.5rem', margin: 0 },
  btn: { padding: '0.5rem 1.25rem', background: '#6366f1', border: 'none', borderRadius: '0.5rem', color: '#fff', fontWeight: 700, cursor: 'pointer' },
  btnSecondary: { padding: '0.5rem 1.25rem', background: '#334155', border: 'none', borderRadius: '0.5rem', color: '#f1f5f9', fontWeight: 600, cursor: 'pointer' },
  table: { width: '100%', borderCollapse: 'collapse', background: '#1e293b', borderRadius: '0.75rem', overflow: 'hidden' },
  th: { padding: '0.75rem 1rem', textAlign: 'left', color: '#94a3b8', fontSize: '0.8rem', fontWeight: 700, borderBottom: '1px solid #334155', background: '#1e293b' },
  td: { padding: '0.5rem 1rem', borderBottom: '1px solid #334155' },
  className: { color: '#f1f5f9', fontWeight: 600, fontSize: '0.9rem' },
  select: { background: '#0f172a', border: '1px solid #334155', borderRadius: '0.4rem', color: '#f1f5f9', padding: '0.25rem 0.5rem', fontSize: '0.85rem', width: '60px', textAlign: 'center' },
}

export default function AccessRoleEditorPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [matrix, setMatrix] = useState(
    SAMPLE_CLASSES.reduce((acc, cls) => {
      acc[cls] = PERMISSIONS.reduce((p, perm) => { p[perm] = 0; return p }, {})
      return acc
    }, {})
  )

  const updatePerm = (cls, perm, val) => {
    setMatrix((prev) => ({ ...prev, [cls]: { ...prev[cls], [perm]: Number(val) } }))
  }

  return (
    <div style={S.page}>
      <div style={S.header}>
        <h1 style={S.title}>🛡️ Access Role — {id === 'list' ? 'All Roles' : id}</h1>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button style={S.btnSecondary} onClick={() => navigate('/studio/security')}>Back</button>
          <button style={S.btn}>💾 Save</button>
        </div>
      </div>

      <table style={S.table}>
        <thead>
          <tr>
            <th style={S.th}>Class</th>
            {PERMISSIONS.map((p) => (
              <th key={p} style={{ ...S.th, textAlign: 'center' }}>{p}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Object.entries(matrix).map(([cls, perms]) => (
            <tr key={cls}>
              <td style={S.td}><span style={S.className}>{cls}</span></td>
              {PERMISSIONS.map((perm) => (
                <td key={perm} style={{ ...S.td, textAlign: 'center' }}>
                  <select style={S.select} value={perms[perm]} onChange={(e) => updatePerm(cls, perm, e.target.value)}>
                    {[0, 1, 2, 3, 4, 5].map((v) => <option key={v} value={v}>{v}</option>)}
                  </select>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p style={{ color: '#64748b', fontSize: '0.8rem', marginTop: '0.75rem' }}>0 = denied, 1-5 = access level (higher = more access)</p>
    </div>
  )
}
