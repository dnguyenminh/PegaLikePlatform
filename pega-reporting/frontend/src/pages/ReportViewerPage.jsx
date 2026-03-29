import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { reportingApi } from '../api/reportingApi'

const PAGE_SIZE = 10

const S = {
  page: { padding: '2rem', background: '#0f172a', minHeight: '100vh' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' },
  title: { color: '#f1f5f9', fontWeight: 800, fontSize: '1.5rem', margin: 0 },
  btn: { padding: '0.5rem 1.25rem', background: '#334155', border: 'none', borderRadius: '0.5rem', color: '#f1f5f9', fontWeight: 600, cursor: 'pointer' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { textAlign: 'left', padding: '0.75rem 1rem', color: '#64748b', fontSize: '0.8rem', fontWeight: 600, borderBottom: '1px solid #334155' },
  td: { padding: '0.75rem 1rem', color: '#f1f5f9', borderBottom: '1px solid #1e293b', fontSize: '0.85rem' },
  pagination: { display: 'flex', gap: '0.5rem', alignItems: 'center', marginTop: '1rem', justifyContent: 'flex-end' },
  pageBtn: { padding: '0.35rem 0.75rem', background: '#1e293b', border: '1px solid #334155', borderRadius: '0.4rem', color: '#f1f5f9', cursor: 'pointer', fontSize: '0.85rem' },
  muted: { color: '#64748b' },
  err: { color: '#f87171' },
}

export default function ReportViewerPage() {
  const { id } = useParams()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [page, setPage] = useState(0)

  useEffect(() => {
    reportingApi.executeReport(id)
      .then((r) => setData(r.data))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [id])

  const rows = data?.rows || data?.data || []
  const columns = data?.columns || (rows[0] ? Object.keys(rows[0]) : [])
  const totalPages = Math.ceil(rows.length / PAGE_SIZE)
  const pageRows = rows.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE)

  return (
    <div style={S.page}>
      <div style={S.header}>
        <h1 style={S.title}>📊 {data?.name || id}</h1>
        <button style={S.btn} onClick={() => reportingApi.exportReport(id)}>⬇ Export</button>
      </div>
      {loading && <p style={S.muted}>Đang chạy report...</p>}
      {error && <p style={S.err}>Lỗi: {error}</p>}
      {!loading && !error && (
        <>
          <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: '0.75rem', overflow: 'hidden' }}>
            <table style={S.table}>
              <thead>
                <tr>{columns.map((col) => <th key={col} style={S.th}>{col}</th>)}</tr>
              </thead>
              <tbody>
                {pageRows.map((row, i) => (
                  <tr key={i}>
                    {columns.map((col) => <td key={col} style={S.td}>{String(row[col] ?? '—')}</td>)}
                  </tr>
                ))}
                {rows.length === 0 && (
                  <tr><td colSpan={columns.length || 1} style={{ ...S.td, color: '#64748b', textAlign: 'center' }}>Không có dữ liệu.</td></tr>
                )}
              </tbody>
            </table>
          </div>
          {totalPages > 1 && (
            <div style={S.pagination}>
              <span style={S.muted}>{page + 1} / {totalPages}</span>
              <button style={S.pageBtn} disabled={page === 0} onClick={() => setPage(p => p - 1)}>‹</button>
              <button style={S.pageBtn} disabled={page >= totalPages - 1} onClick={() => setPage(p => p + 1)}>›</button>
            </div>
          )}
        </>
      )}
    </div>
  )
}
