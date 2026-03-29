import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { casesApi } from '../api/casesApi'

export default function CaseDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [ct, setCt] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    casesApi.getType(id)
      .then((r) => setCt(r.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <div style={{ padding: '2rem', color: '#64748b' }}>Loading case type...</div>
  if (!ct) return <div style={{ padding: '2rem', color: '#f87171' }}>Case Type not found.</div>

  const stages = safeParseJson(ct.stagesJson, [])
  const sla = safeParseJson(ct.slaJson, null)
  const defaults = safeParseJson(ct.defaultValuesJson, {})

  return (
    <div style={{ padding: '2rem', maxWidth: '64rem' }}>
      {/* Back */}
      <button onClick={() => navigate('..')} style={{ background: 'none', border: 'none', color: '#6366f1', cursor: 'pointer', marginBottom: '1rem', fontSize: '0.875rem' }}>
        ← Case Types
      </button>

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span style={{ fontSize: '1.5rem' }}>{ct.iconUrl || '📋'}</span>
            <h1 style={{ color: '#f1f5f9', fontWeight: 800, fontSize: '1.5rem', margin: 0 }}>{ct.label || ct.name}</h1>
          </div>
          <div style={{ color: '#6366f1', fontFamily: 'monospace', fontSize: '0.8rem', marginTop: '0.25rem' }}>{ct.name}</div>
          {ct.description && <p style={{ color: '#94a3b8', fontSize: '0.85rem', marginTop: '0.5rem', maxWidth: '40rem' }}>{ct.description}</p>}
        </div>
        <StatusBadge status={ct.status} />
      </div>

      {/* Meta Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '0.75rem', marginBottom: '2rem' }}>
        <InfoCard label="Application" value={ct.appName} />
        <InfoCard label="Ruleset" value={`${ct.rulesetName} ${ct.rulesetVersion}`} />
        <InfoCard label="Data Class" value={ct.dataClass} icon="🗃️" />
        <InfoCard label="Starting Process" value={ct.startingProcess || '—'} icon="▶️" />
        {ct.category && <InfoCard label="Category" value={ct.category} />}
      </div>

      {/* ── Lifecycle Stages Pipeline ──────────────────────────────────── */}
      <Section title="Case Lifecycle" subtitle={`${stages.length} stage${stages.length !== 1 ? 's' : ''} defined`}>
        {stages.length === 0 ? (
          <EmptyState text="No stages defined. Add stages to define the case lifecycle." />
        ) : (
          <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', padding: '0.5rem 0' }}>
            {stages.map((stage, i) => (
              <React.Fragment key={i}>
                <div style={{
                  minWidth: '160px', flex: '0 0 auto',
                  background: '#0f172a', border: '1px solid #334155', borderRadius: '0.75rem',
                  padding: '1rem', textAlign: 'center',
                  borderTop: `3px solid ${STAGE_COLORS[i % STAGE_COLORS.length]}`,
                }}>
                  <div style={{ color: '#64748b', fontSize: '0.65rem', textTransform: 'uppercase', fontWeight: 600, letterSpacing: '0.05em' }}>
                    Stage {i + 1}
                  </div>
                  <div style={{ color: '#f1f5f9', fontWeight: 700, fontSize: '0.9rem', margin: '0.35rem 0' }}>
                    {stage.name || stage}
                  </div>
                  {stage.steps && (
                    <div style={{ color: '#64748b', fontSize: '0.7rem' }}>
                      {Array.isArray(stage.steps) ? `${stage.steps.length} step(s)` : ''}
                    </div>
                  )}
                </div>
                {i < stages.length - 1 && (
                  <div style={{ display: 'flex', alignItems: 'center', color: '#475569', fontSize: '1.2rem' }}>→</div>
                )}
              </React.Fragment>
            ))}
          </div>
        )}
      </Section>

      {/* ── SLA Configuration ──────────────────────────────────────────── */}
      <Section title="SLA Configuration">
        {sla ? (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.75rem' }}>
            {sla.goal && <SlaCard type="Goal" value={sla.goal} color="#22c55e" />}
            {sla.deadline && <SlaCard type="Deadline" value={sla.deadline} color="#f59e0b" />}
            {sla.passedDeadline && <SlaCard type="Passed Deadline" value={sla.passedDeadline} color="#ef4444" />}
          </div>
        ) : (
          <EmptyState text="No SLA configured." />
        )}
      </Section>

      {/* ── Default Values ─────────────────────────────────────────────── */}
      {Object.keys(defaults).length > 0 && (
        <Section title="Default Values">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
            {Object.entries(defaults).map(([k, v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.4rem 0', borderBottom: '1px solid #1e293b' }}>
                <span style={{ color: '#64748b', fontSize: '0.8rem', fontFamily: 'monospace' }}>{k}</span>
                <span style={{ color: '#e2e8f0', fontSize: '0.8rem' }}>{String(v)}</span>
              </div>
            ))}
          </div>
        </Section>
      )}
    </div>
  )
}

// ── Helper Components ──────────────────────────────────────────────────

const STAGE_COLORS = ['#6366f1', '#22c55e', '#f59e0b', '#ef4444', '#06b6d4', '#a855f7']

function Section({ title, subtitle, children }) {
  return (
    <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: '0.75rem', padding: '1.5rem', marginBottom: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2 style={{ color: '#f1f5f9', fontSize: '1rem', fontWeight: 700, margin: 0 }}>{title}</h2>
        {subtitle && <span style={{ color: '#64748b', fontSize: '0.75rem' }}>{subtitle}</span>}
      </div>
      {children}
    </div>
  )
}

function InfoCard({ label, value, icon }) {
  return (
    <div style={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '0.5rem', padding: '0.75rem' }}>
      <div style={{ color: '#64748b', fontSize: '0.7rem', textTransform: 'uppercase', fontWeight: 600, marginBottom: '0.25rem' }}>{icon ? `${icon} ` : ''}{label}</div>
      <div style={{ color: '#f1f5f9', fontSize: '0.85rem', fontWeight: 600, fontFamily: 'monospace' }}>{value || '—'}</div>
    </div>
  )
}

function StatusBadge({ status }) {
  const styles = { Available: '#22c55e', Draft: '#f59e0b', Disabled: '#64748b' }
  const c = styles[status] || '#64748b'
  return (
    <span style={{ padding: '0.3rem 0.8rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 700, background: `${c}20`, color: c }}>
      {status}
    </span>
  )
}

function SlaCard({ type, value, color }) {
  return (
    <div style={{ background: '#0f172a', border: `1px solid ${color}40`, borderRadius: '0.5rem', padding: '0.75rem', borderLeft: `3px solid ${color}` }}>
      <div style={{ color: '#64748b', fontSize: '0.7rem', textTransform: 'uppercase', fontWeight: 600 }}>{type}</div>
      <div style={{ color, fontSize: '0.9rem', fontWeight: 700, marginTop: '0.25rem' }}>{value}</div>
    </div>
  )
}

function EmptyState({ text }) {
  return <p style={{ color: '#64748b', fontSize: '0.8rem', margin: 0 }}>{text}</p>
}

function safeParseJson(str, fallback) {
  try { return JSON.parse(str || '') }
  catch { return fallback }
}
