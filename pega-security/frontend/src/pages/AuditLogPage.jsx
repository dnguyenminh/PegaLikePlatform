import { useEffect, useState } from 'react'
import { securityApi } from '../api/securityApi'

const ACTION_COLOR = { LOGIN: '#22c55e', LOGOUT: '#64748b', CREATE: '#6366f1', UPDATE: '#f59e0b', DELETE: '#ef4444', ACCESS_DENIED: '#ef4444' }

const S = {
  page: { padding: '2rem', background: '#0f172a', minHeight: '100vh' },
  title: { color: '#f1f5f9', fontWeight: 800, fontSize: '1.5rem', margin: '0 0 1.5rem' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { textAlign: 'left', padding: '0.75rem 1rem', color: '#64748b', fontSize: '0.8rem', fontWeight: 600, borderBottom: '1px solid #334155' },
  td: { padding: '0.75rem 1rem', color: '#f1f5f9', borderBottom: '1px solid #1e293b', fontSize: '0.85rem' },
  muted: { color: '#64748b' },
  err: { color: '#f87171' },
}

export default function AuditLogPage() {
  const [logs, setLogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    securityApi.getAuditLog()
      .then((r) => setLogs(r.data?.content || r.data || []))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div style={S.page}>
      <h1 style={S.title}>📜 Audit Log</h1>
      {loading && <p style={S.muted}>Đang tải...</p>}
      {error && <p style={S.err}>Lỗi: {error}</p>}
      <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: '0.75rem', overflow: 'hidden' }}>
        <table style={S.table}>
          <thead>
            <tr>
              <th style={S.th}>Thời gian</th>
              <th style={S.th}>Operator</th>
              <th style={S.th}>Action</th>
              <th style={S.th}>Resource</th>
              <th style={S.th}>IP</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log, i) => (
              <tr key={log.id || i}>
                <td style={{ ...S.td, color: '#64748b', fontFamily: 'monospace', fontSize: '0.8rem' }}>
                  {log.timestamp ? new Date(log.timestamp).toLocaleString('vi-VN') : '—'}
                </td>
                <td style={S.td}>{log.operatorId || log.operator || '—'}</td>
                <td style={S.td}>
                  <span style={{ padding: '0.2rem 0.6rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 700, background: `${ACTION_COLOR[log.action] || '#64748b'}20`, color: ACTION_COLOR[log.action] || '#64748b' }}>
                    {log.action || '—'}
                  </span>
                </td>
                <td style={{ ...S.td, color: '#94a3b8' }}>{log.resource || log.resourceId || '—'}</td>
                <td style={{ ...S.td, color: '#64748b', fontFamily: 'monospace', fontSize: '0.8rem' }}>{log.ipAddress || '—'}</td>
              </tr>
            ))}
            {!loading && logs.length === 0 && (
              <tr><td colSpan={5} style={{ ...S.td, color: '#64748b', textAlign: 'center' }}>Không có log nào.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
