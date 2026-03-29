import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { agentApi } from '../api/agenticApi'

const AGENT_TYPES = ['DOCUMENT_ANALYZER', 'CASE_SUMMARIZER', 'DECISION_ADVISOR', 'DATA_EXTRACTOR', 'ROUTING_OPTIMIZER', 'CUSTOM']

export default function AgentListPage() {
  const nav = useNavigate()
  const [showCreate, setShowCreate] = useState(false)
  const [form, setForm] = useState({ name: '', agentType: 'CUSTOM', modelProvider: 'openai', modelName: 'gpt-4o', systemPrompt: '' })
  const [agents, setAgents] = useState([])
  const [saving, setSaving] = useState(false)

  const handleCreate = async () => {
    setSaving(true)
    try {
      const agent = await agentApi.create(form)
      setAgents(a => [...a, agent])
      setShowCreate(false)
      setForm({ name: '', agentType: 'CUSTOM', modelProvider: 'openai', modelName: 'gpt-4o', systemPrompt: '' })
    } finally { setSaving(false) }
  }

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  return (
    <div style={{ padding: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2 style={{ margin: 0, color: '#f1f5f9', fontSize: '1.1rem' }}>🤖 AI Agents</h2>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button onClick={() => nav('blueprint')} style={S.btnSec}>🧠 Blueprint</button>
          <button onClick={() => nav('executions')} style={S.btnSec}>📊 Executions</button>
          <button onClick={() => setShowCreate(true)} style={S.btnPri}>+ New Agent</button>
        </div>
      </div>

      {showCreate && (
        <div style={S.card}>
          <h3 style={{ color: '#f1f5f9', fontSize: '0.95rem', marginTop: 0 }}>Create Agent</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <div>
              <label style={S.label}>Name</label>
              <input style={S.input} value={form.name} onChange={e => set('name', e.target.value)} />
            </div>
            <div>
              <label style={S.label}>Type</label>
              <select style={S.input} value={form.agentType} onChange={e => set('agentType', e.target.value)}>
                {AGENT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label style={S.label}>Model Provider</label>
              <input style={S.input} value={form.modelProvider} onChange={e => set('modelProvider', e.target.value)} />
            </div>
            <div>
              <label style={S.label}>Model Name</label>
              <input style={S.input} value={form.modelName} onChange={e => set('modelName', e.target.value)} />
            </div>
          </div>
          <div style={{ marginTop: '0.75rem' }}>
            <label style={S.label}>System Prompt</label>
            <textarea style={{ ...S.input, minHeight: '4rem' }} value={form.systemPrompt} onChange={e => set('systemPrompt', e.target.value)} />
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem' }}>
            <button onClick={handleCreate} disabled={saving} style={S.btnPri}>{saving ? 'Creating...' : 'Create'}</button>
            <button onClick={() => setShowCreate(false)} style={S.btnSec}>Cancel</button>
          </div>
        </div>
      )}

      <table style={S.table}>
        <thead><tr>{['Name', 'Type', 'Model', 'Status'].map(h => <th key={h} style={S.th}>{h}</th>)}</tr></thead>
        <tbody>
          {agents.length === 0 ? (
            <tr><td colSpan={4} style={{ ...S.td, textAlign: 'center', color: '#64748b' }}>No agents configured. Create one to get started.</td></tr>
          ) : agents.map((a, i) => (
            <tr key={i} style={S.tr}>
              <td style={S.td}>{a.name}</td>
              <td style={S.td}>{a.agentType}</td>
              <td style={S.td}>{a.modelProvider}/{a.modelName}</td>
              <td style={S.td}><span style={{ color: '#4ade80' }}>ACTIVE</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const S = {
  card: { background: '#1e293b', border: '1px solid #334155', borderRadius: '0.5rem', padding: '1rem', marginBottom: '1rem' },
  label: { display: 'block', fontSize: '0.72rem', color: '#94a3b8', marginBottom: '0.2rem', fontWeight: 600 },
  input: { width: '100%', padding: '0.4rem 0.5rem', background: '#0f172a', border: '1px solid #334155', borderRadius: '0.375rem', color: '#e2e8f0', fontSize: '0.8rem' },
  table: { width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' },
  th: { textAlign: 'left', padding: '0.5rem 0.75rem', color: '#64748b', borderBottom: '1px solid #334155', fontSize: '0.72rem', textTransform: 'uppercase' },
  tr: { borderBottom: '1px solid #1e293b' },
  td: { padding: '0.6rem 0.75rem', color: '#e2e8f0' },
  btnPri: { padding: '0.4rem 0.8rem', background: '#6366f1', border: 'none', borderRadius: '0.375rem', color: '#fff', cursor: 'pointer', fontSize: '0.78rem', fontWeight: 600 },
  btnSec: { padding: '0.4rem 0.8rem', background: 'transparent', border: '1px solid #475569', borderRadius: '0.375rem', color: '#e2e8f0', cursor: 'pointer', fontSize: '0.78rem' },
}
