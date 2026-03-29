import { useState } from 'react'
import { agentApi } from '../api/agenticApi'

export default function ExecutionMonitorPage() {
  const [execId, setExecId] = useState('')
  const [traces, setTraces] = useState([])
  const [loading, setLoading] = useState(false)

  const handleLoad = async () => {
    if (!execId) return
    setLoading(true)
    try {
      const data = await agentApi.getTraces(execId)
      setTraces(data)
    } catch { setTraces([]) }
    finally { setLoading(false) }
  }

  return (
    <div style={{ padding: '1.5rem' }}>
      <h2 style={{ color: '#f1f5f9', fontSize: '1.1rem', marginTop: 0 }}>📊 Execution Monitor</h2>
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
        <input style={S.input} value={execId} onChange={e => setExecId(e.target.value)} placeholder="Execution ID" />
        <button onClick={handleLoad} disabled={loading} style={S.btnPri}>{loading ? 'Loading...' : 'Load Traces'}</button>
      </div>

      {traces.length > 0 && (
        <div>
          {traces.map((t, i) => (
            <div key={i} style={S.step}>
              <div style={S.stepHeader}>
                <span style={S.stepNum}>Step {t.stepNumber || i + 1}</span>
                <span style={{ color: '#64748b', fontSize: '0.7rem' }}>{t.timestamp ? new Date(t.timestamp).toLocaleTimeString() : ''}</span>
              </div>
              {t.thought && <div style={S.thought}>💭 {t.thought}</div>}
              {t.toolUsed && (
                <div style={S.tool}>
                  <span style={{ color: '#fbbf24' }}>🔧 {t.toolUsed}</span>
                  {t.toolInput && <pre style={S.pre}>{typeof t.toolInput === 'string' ? t.toolInput : JSON.stringify(t.toolInput, null, 2)}</pre>}
                  {t.toolOutput && <pre style={{ ...S.pre, borderColor: '#22543d' }}>{typeof t.toolOutput === 'string' ? t.toolOutput : JSON.stringify(t.toolOutput, null, 2)}</pre>}
                </div>
              )}
              {t.requiresApproval && (
                <div style={{ marginTop: '0.5rem' }}>
                  <button style={S.btnApprove} onClick={() => agentApi.approve(t.id, 'admin')}>✅ Approve</button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
      {traces.length === 0 && !loading && <div style={{ color: '#64748b', fontSize: '0.82rem' }}>Enter an execution ID to view agent traces.</div>}
    </div>
  )
}

const S = {
  input: { flex: 1, padding: '0.45rem 0.6rem', background: '#1e293b', border: '1px solid #334155', borderRadius: '0.375rem', color: '#e2e8f0', fontSize: '0.82rem' },
  btnPri: { padding: '0.45rem 1rem', background: '#6366f1', border: 'none', borderRadius: '0.375rem', color: '#fff', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600 },
  btnApprove: { padding: '0.3rem 0.7rem', background: '#166534', border: 'none', borderRadius: '0.375rem', color: '#fff', cursor: 'pointer', fontSize: '0.75rem' },
  step: { background: '#1e293b', border: '1px solid #334155', borderRadius: '0.5rem', padding: '0.75rem', marginBottom: '0.5rem' },
  stepHeader: { display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' },
  stepNum: { fontSize: '0.78rem', fontWeight: 700, color: '#6366f1' },
  thought: { fontSize: '0.78rem', color: '#94a3b8', marginBottom: '0.4rem', fontStyle: 'italic' },
  tool: { fontSize: '0.75rem' },
  pre: { background: '#0f172a', border: '1px solid #334155', borderRadius: '0.25rem', padding: '0.4rem', fontSize: '0.7rem', color: '#e2e8f0', overflow: 'auto', maxHeight: '8rem', margin: '0.25rem 0' },
}
