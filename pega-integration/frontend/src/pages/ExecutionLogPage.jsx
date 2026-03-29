import { useEffect, useState } from 'react'
import { integrationApi } from '../api/integrationApi'

const S = {
  page: { padding: '2rem', background: '#0f172a', minHeight: '100vh' },
  title: { color: '#f1f5f9', fontWeight: 800, fontSize: '1.5rem', margin: '0 0 1.5rem' },
  table: { width: '100%', borderCollapse: 'collapse', background: '#1e293b', borderRadius: '0.75rem', overflow: 'hidden' },
  th: { padding: '0.75rem 1rem', textAlign: 'left', color: '#94a3b8', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', borderBottom: '1px solid #334155' },
  td: { padding: '0.6rem 1rem', color: '#e2e8f0', fontSize: '0.85rem', borderBottom: '1px solid #1e293b' },
  badge: { padding: '0.15rem 0.5rem', borderRadius: '9999px', fontSize: '0.7rem', fontWeight: 600 },
  filter: { display: 'flex', gap: '0.75rem', marginBottom: '1rem' },
  select: { padding: '0.4rem 0.75rem', background: '#1e293b', border: '1px solid #334155', borderRadius: '0.5rem', color: '#f1f5f9', fontSize: '0.85rem' },
  empty: { color: '#64748b', textAlign: 'center', padding: '3rem' },
}

const STATUS_COLORS = { SUCCESS: '#22c55e', FAILED: '#ef4444', PENDING: '#f59e0b', RETRYING: '#a855f7' }

export default function ExecutionLogPage() {
  const [logs, setLogs] = useState([])
  const [statusFilter, setStatusFilter] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    integrationApi.listExecutions?.()
      .then((r) => setLogs(r.data || []))
      .catch(() => setLogs(sampleLogs))
      .finally(() => setLoading(false))
  }, [])

  const filtered = statusFilter ? logs.filter((l) => l.status === statusFilter) : logs

  return (
    <div style={S.page}>
      <h1 style={S.title}>📋 Execution Log</h1>
      <div style={S.filter}>
        <select style={S.select} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">All Statuses</option>
          <option value="SUCCESS">Success</option>
          <option value="FAILED">Failed</option>
          <option value="PENDING">Pending</option>
          <option value="RETRYING">Retrying</option>
        </select>
      </div>
      <table style={S.table}>
        <thead>
          <tr>
            <th style={S.th}>Connector</th>
            <th style={S.th}>Case</th>
            <th style={S.th}>Status</th>
            <th style={S.th}>Attempts</th>
            <th style={S.th}>Duration</th>
            <th style={S.th}>Time</th>
          </tr>
        </thead>
        <tbody>
          {filtered.length === 0 && (
            <tr><td colSpan={6} style={S.empty}>{loading ? 'Loading...' : 'No executions found'}</td></tr>
          )}
          {filtered.map((log, i) => (
            <tr key={i}>
              <td style={S.td}>{log.connectorName}</td>
              <td style={{ ...S.td, fontFamily: 'monospace', fontSize: '0.8rem' }}>{log.caseId || '—'}</td>
              <td style={S.td}>
                <span style={{ ...S.badge, background: (STATUS_COLORS[log.status] || '#64748b') + '20', color: STATUS_COLORS[log.status] || '#64748b' }}>
                  {log.status}
                </span>
              </td>
              <td style={S.td}>{log.attempts}</td>
              <td style={S.td}>{log.durationMs}ms</td>
              <td style={{ ...S.td, color: '#64748b', fontSize: '0.8rem' }}>{log.timestamp}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const sampleLogs = [
  { connectorName: 'CRM API', caseId: 'C-10001', status: 'SUCCESS', attempts: 1, durationMs: 234, timestamp: '2025-01-15 10:30:00' },
  { connectorName: 'Payment Gateway', caseId: 'C-10002', status: 'FAILED', attempts: 3, durationMs: 5012, timestamp: '2025-01-15 10:28:00' },
  { connectorName: 'Email Service', caseId: 'C-10003', status: 'SUCCESS', attempts: 1, durationMs: 89, timestamp: '2025-01-15 10:25:00' },
  { connectorName: 'CRM API', caseId: 'C-10004', status: 'RETRYING', attempts: 2, durationMs: 3001, timestamp: '2025-01-15 10:20:00' },
]
