import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { templateApi } from '../api/notificationApi'

export default function TemplateListPage() {
  const [templates, setTemplates] = useState([])
  const [loading, setLoading] = useState(true)
  const nav = useNavigate()

  useEffect(() => {
    templateApi.list().then(setTemplates).catch(() => setTemplates([])).finally(() => setLoading(false))
  }, [])

  const handleDelete = async (id) => {
    await templateApi.delete(id)
    setTemplates(t => t.filter(x => x.id !== id))
  }

  return (
    <div style={{ padding: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2 style={{ margin: 0, color: '#f1f5f9', fontSize: '1.1rem' }}>📧 Notification Templates</h2>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button onClick={() => nav('logs')} style={S.btnSec}>📋 Delivery Log</button>
          <button onClick={() => nav('new')} style={S.btnPri}>+ New Template</button>
        </div>
      </div>
      {loading ? <div style={{ color: '#64748b' }}>Loading...</div> : (
        <table style={S.table}>
          <thead>
            <tr>{['Name', 'Channel', 'Subject', 'Actions'].map(h => <th key={h} style={S.th}>{h}</th>)}</tr>
          </thead>
          <tbody>
            {templates.length === 0 ? (
              <tr><td colSpan={4} style={{ ...S.td, textAlign: 'center', color: '#64748b' }}>No templates yet</td></tr>
            ) : templates.map(t => (
              <tr key={t.id} style={S.tr}>
                <td style={{ ...S.td, color: '#6366f1', cursor: 'pointer' }} onClick={() => nav(`${t.id}`)}>{t.name}</td>
                <td style={S.td}><span style={S.badge(t.channel)}>{t.channel}</span></td>
                <td style={S.td}>{t.subjectTemplate || '—'}</td>
                <td style={S.td}>
                  <button onClick={() => nav(`${t.id}`)} style={S.link}>Edit</button>
                  <button onClick={() => handleDelete(t.id)} style={{ ...S.link, color: '#f87171' }}>Delete</button>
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
  btnPri: { padding: '0.4rem 0.8rem', background: '#6366f1', border: 'none', borderRadius: '0.375rem', color: '#fff', cursor: 'pointer', fontSize: '0.78rem', fontWeight: 600 },
  btnSec: { padding: '0.4rem 0.8rem', background: 'transparent', border: '1px solid #475569', borderRadius: '0.375rem', color: '#e2e8f0', cursor: 'pointer', fontSize: '0.78rem' },
  link: { background: 'none', border: 'none', color: '#6366f1', cursor: 'pointer', fontSize: '0.75rem', marginRight: '0.5rem' },
  badge: (ch) => ({
    padding: '0.1rem 0.4rem', borderRadius: '0.75rem', fontSize: '0.65rem', fontWeight: 600,
    background: ch === 'EMAIL' ? '#1e3a5f' : ch === 'SMS' ? '#3f3f1e' : '#1e3f2e',
    color: ch === 'EMAIL' ? '#60a5fa' : ch === 'SMS' ? '#fbbf24' : '#4ade80',
  }),
}
