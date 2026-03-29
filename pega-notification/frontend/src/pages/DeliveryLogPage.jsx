import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { logApi } from '../api/notificationApi'

export default function DeliveryLogPage() {
  const [logs, setLogs] = useState([])
  const [loading, setLoading] = useState(true)
  const nav = useNavigate()

  useEffect(() => {
    logApi.list().then(setLogs).catch(() => setLogs([])).finally(() => setLoading(false))
  }, [])

  return (
    <div style={{ padding: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2 style={{ margin: 0, color: '#f1f5f9', fontSize: '1.1rem' }}>📋 Delivery Log</h2>
        <button onClick={() => nav('/')} style={S.btnSec}>← Templates</button>
      </div>
      {loading ? <div style={{ color: '#64748b' }}>Loading...</div> : (
        <table style={S.table}>
          <thead>
            <tr>{['Recipient', 'Channel', 'Subject', 'Status', 'Sent At'].map(h => <th key={h} style={S.th}>{h}</th>)}</tr>
          </thead>
          <tbody>
            {logs.length === 0 ? (
              <tr><td colSpan={5} style={{ ...S.td, textAlign: 'center', color: '#64748b' }}>No delivery logs</td></tr>
            ) : logs.map(l => (
              <tr key={l.id} style={S.tr}>
                <td style={S.td}>{l.recipient}</td>
                <td style={S.td}>{l.channel}</td>
                <td style={S.td}>{l.subject || '—'}</td>
                <td style={S.td}>
                  <span style={{ color: l.status === 'SENT' ? '#4ade80' : l.status === 'FAILED' ? '#f87171' : '#fbbf24' }}>
                    {l.status}
                  </span>
                </td>
                <td style={S.td}>{l.sentAt ? new Date(l.sentAt).toLocaleString() : '—'}</td>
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
  btnSec: { padding: '0.4rem 0.8rem', background: 'transparent', border: '1px solid #475569', borderRadius: '0.375rem', color: '#e2e8f0', cursor: 'pointer', fontSize: '0.78rem' },
}
