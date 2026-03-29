import { useState } from 'react'
import StagesPath from './StagesPath'

/**
 * CaseWorkerUI — 3-column Constellation layout for processing a Case.
 *
 * Layout (Case Type Conventions §8.2):
 *   Top: Case Header (Icon, ID, Title, Status) + Stages Path (Chevron Stepper)
 *   Left (25%): Summary Panel sticky
 *   Center (50%): Work Area (Form + Action Buttons)
 *   Right (25%): Utilities tabs (Pulse/Comments, Attachments, Audit/History)
 *
 * Props:
 *   caseData: { caseId, title, status, icon, urgency, creator, slaDeadline, caseType }
 *   stages: Array<{ id, label }>
 *   currentStageId: string
 *   completedStageIds: string[]
 *   summaryFields: Array<{ label, value }>
 *   onAction: (actionName) => void
 *   children: React node — the form content for the Work Area
 *
 * Requirements: E3.3-E3.5, Case Type Conventions §8.2
 */
export default function CaseWorkerUI({
  caseData = {},
  stages = [],
  currentStageId,
  completedStageIds = [],
  summaryFields = [],
  onAction,
  children,
}) {
  const [utilityTab, setUtilityTab] = useState('pulse')

  const { caseId = 'C-0000', title = 'Untitled', status = 'New', icon = '📋', urgency = 10 } = caseData

  const statusColor = status.startsWith('Resolved') ? '#22c55e'
    : status.startsWith('Pending') ? '#f59e0b'
    : status === 'Open' ? '#3b82f6' : '#94a3b8'

  return (
    <div style={S.root}>
      {/* Case Header — §8.2 top area */}
      <div style={S.header}>
        <div style={S.headerRow}>
          <span style={{ fontSize: '1.5rem' }}>{icon}</span>
          <div>
            <div style={S.caseIdRow}>
              <span style={S.caseId}>{caseId}</span>
              <span style={{ ...S.statusBadge, background: statusColor }}>{status}</span>
            </div>
            <div style={S.caseTitle}>{title}</div>
          </div>
        </div>
        {/* Stages Path — Chevron Stepper */}
        <StagesPath stages={stages} currentStageId={currentStageId} completedStageIds={completedStageIds} />
      </div>

      {/* 3-column body */}
      <div style={S.body}>
        {/* Left: Summary Panel (25%) — sticky */}
        <aside style={S.left} aria-label="Case summary">
          <div style={S.panelTitle}>Summary</div>
          {summaryFields.length > 0 ? summaryFields.map((f, i) => (
            <div key={i} style={S.kvRow}>
              <span style={S.kvLabel}>{f.label}</span>
              <span style={S.kvValue}>{f.value}</span>
            </div>
          )) : (
            <>
              <div style={S.kvRow}><span style={S.kvLabel}>Status</span><span style={S.kvValue}>{status}</span></div>
              <div style={S.kvRow}><span style={S.kvLabel}>Urgency</span><span style={S.kvValue}>{urgency}</span></div>
              <div style={S.kvRow}><span style={S.kvLabel}>Case ID</span><span style={S.kvValue}>{caseId}</span></div>
            </>
          )}
        </aside>

        {/* Center: Work Area (50%) */}
        <main style={S.center} aria-label="Work area">
          <div style={S.formArea}>
            {children || (
              <div style={{ color: '#64748b', padding: '2rem', textAlign: 'center' }}>
                No form loaded for current step.
              </div>
            )}
          </div>
          {/* Action Buttons */}
          <div style={S.actions}>
            {['Submit', 'Approve', 'Reject', 'Cancel'].map((a) => (
              <button
                key={a}
                style={{
                  ...S.actionBtn,
                  background: a === 'Submit' || a === 'Approve' ? '#6366f1' : 'transparent',
                  border: a === 'Submit' || a === 'Approve' ? 'none' : '1px solid #475569',
                  color: a === 'Reject' ? '#f87171' : '#e2e8f0',
                }}
                onClick={() => onAction?.(a.toLowerCase())}
              >
                {a}
              </button>
            ))}
          </div>
        </main>

        {/* Right: Utilities (25%) */}
        <aside style={S.right} aria-label="Utilities">
          <div style={S.utilTabs}>
            {[
              { key: 'pulse', label: '💬 Pulse' },
              { key: 'attachments', label: '📎 Files' },
              { key: 'history', label: '📜 History' },
            ].map((t) => (
              <button
                key={t.key}
                style={S.utilTab(utilityTab === t.key)}
                onClick={() => setUtilityTab(t.key)}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div style={S.utilContent}>
            {utilityTab === 'pulse' && <UtilityPulse comments={comments} />}
            {utilityTab === 'attachments' && <UtilityAttachments attachments={attachments} />}
            {utilityTab === 'history' && <UtilityHistory history={history} />}
          </div>
        </aside>
      </div>
    </div>
  )
}


/* --- Utility sub-components --- */

function UtilityPulse({ comments = [] }) {
  return (
    <div style={{ padding: '0.75rem', fontSize: '0.8rem' }}>
      <div style={{ color: '#94a3b8', marginBottom: '0.75rem', fontWeight: 600 }}>Comments</div>
      {comments.length > 0 ? comments.map((c, i) => (
        <div key={i} style={S.commentBox}>
          <div style={{ fontWeight: 600, fontSize: '0.75rem', color: '#e2e8f0' }}>{c.author || c.operatorId || 'System'}</div>
          <div style={{ color: '#94a3b8', fontSize: '0.72rem', marginTop: '0.15rem' }}>{c.message || c.text || c.content}</div>
        </div>
      )) : (
        <div style={S.commentBox}>
          <div style={{ fontWeight: 600, fontSize: '0.75rem', color: '#e2e8f0' }}>System</div>
          <div style={{ color: '#94a3b8', fontSize: '0.72rem', marginTop: '0.15rem' }}>Case created and assigned.</div>
        </div>
      )}
      <textarea placeholder="Add a comment..." style={S.commentInput} rows={2} aria-label="Add comment" />
    </div>
  )
}

function UtilityAttachments({ attachments = [] }) {
  return (
    <div style={{ padding: '0.75rem', fontSize: '0.8rem' }}>
      <div style={{ color: '#94a3b8', marginBottom: '0.75rem', fontWeight: 600 }}>Attachments</div>
      {attachments.length > 0 ? attachments.map((a, i) => (
        <div key={i} style={{ padding: '0.3rem 0', borderBottom: '1px solid #1e293b', fontSize: '0.75rem' }}>
          <span style={{ color: '#6366f1', cursor: 'pointer' }}>📎 {a.fileName || a.name}</span>
          <span style={{ color: '#64748b', marginLeft: '0.5rem' }}>{a.category || ''}</span>
        </div>
      )) : (
        <div style={{ color: '#64748b', fontSize: '0.78rem', marginBottom: '0.5rem' }}>No attachments yet.</div>
      )}
      <button style={{ padding: '0.3rem 0.6rem', background: '#334155', border: '1px solid #475569', borderRadius: '0.25rem', color: '#e2e8f0', cursor: 'pointer', fontSize: '0.72rem', marginTop: '0.5rem' }}>
        📎 Upload File
      </button>
    </div>
  )
}

function UtilityHistory({ history = [] }) {
  return (
    <div style={{ padding: '0.75rem', fontSize: '0.8rem' }}>
      <div style={{ color: '#94a3b8', marginBottom: '0.75rem', fontWeight: 600 }}>Audit History</div>
      {history.length > 0 ? history.map((h, i) => (
        <div key={i} style={S.historyItem}>
          <span style={S.historyTime}>{h.timestamp ? new Date(h.timestamp).toLocaleTimeString() : '—'}</span>
          <span style={{ color: '#94a3b8' }}>{h.action || h.description || h.message}</span>
        </div>
      )) : (
        <>
          <div style={S.historyItem}><span style={S.historyTime}>Just now</span><span style={{ color: '#94a3b8' }}>Case opened</span></div>
          <div style={S.historyItem}><span style={S.historyTime}>—</span><span style={{ color: '#94a3b8' }}>Assignment created</span></div>
        </>
      )}
    </div>
  )
}

/* --- Styles --- */

const S = {
  root: { display: 'flex', flexDirection: 'column', height: '100%', background: '#0f172a' },
  header: {
    padding: '1rem 1.25rem', borderBottom: '1px solid #1e293b',
    display: 'flex', flexDirection: 'column', gap: '0.75rem', flexShrink: 0,
  },
  headerRow: { display: 'flex', alignItems: 'center', gap: '0.75rem' },
  caseIdRow: { display: 'flex', alignItems: 'center', gap: '0.5rem' },
  caseId: { fontSize: '0.78rem', color: '#64748b', fontFamily: 'monospace' },
  statusBadge: {
    padding: '0.15rem 0.5rem', borderRadius: '1rem',
    fontSize: '0.65rem', fontWeight: 600, color: '#fff',
  },
  caseTitle: { fontSize: '1.1rem', fontWeight: 700, color: '#f1f5f9', marginTop: '0.1rem' },
  body: { display: 'flex', flex: 1, overflow: 'hidden' },
  left: {
    width: '25%', borderRight: '1px solid #1e293b', padding: '1rem',
    overflowY: 'auto', position: 'sticky', top: 0, flexShrink: 0,
  },
  center: {
    width: '50%', display: 'flex', flexDirection: 'column',
    overflowY: 'auto',
  },
  right: {
    width: '25%', borderLeft: '1px solid #1e293b',
    display: 'flex', flexDirection: 'column', flexShrink: 0,
  },
  panelTitle: {
    fontSize: '0.8rem', fontWeight: 700, color: '#94a3b8',
    textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '0.75rem',
  },
  kvRow: {
    display: 'flex', justifyContent: 'space-between', padding: '0.35rem 0',
    borderBottom: '1px solid #1e293b',
  },
  kvLabel: { fontSize: '0.75rem', color: '#64748b' },
  kvValue: { fontSize: '0.75rem', color: '#e2e8f0', fontWeight: 500 },
  formArea: { flex: 1, padding: '1.25rem' },
  actions: {
    display: 'flex', gap: '0.5rem', padding: '0.75rem 1.25rem',
    borderTop: '1px solid #1e293b', flexShrink: 0,
  },
  actionBtn: {
    padding: '0.45rem 1rem', borderRadius: '0.375rem',
    cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600,
  },
  utilTabs: {
    display: 'flex', borderBottom: '1px solid #1e293b', flexShrink: 0,
  },
  utilTab: (active) => ({
    flex: 1, padding: '0.5rem', textAlign: 'center', cursor: 'pointer',
    fontSize: '0.7rem', background: 'none', border: 'none',
    color: active ? '#6366f1' : '#64748b',
    borderBottom: active ? '2px solid #6366f1' : '2px solid transparent',
  }),
  utilContent: { flex: 1, overflowY: 'auto' },
  commentBox: {
    padding: '0.5rem', background: '#1e293b', borderRadius: '0.375rem', marginBottom: '0.5rem',
  },
  commentInput: {
    width: '100%', background: '#1e293b', border: '1px solid #334155',
    borderRadius: '0.375rem', color: '#e2e8f0', padding: '0.4rem',
    fontSize: '0.75rem', resize: 'vertical', fontFamily: 'inherit',
  },
  historyItem: {
    display: 'flex', gap: '0.5rem', padding: '0.35rem 0',
    borderBottom: '1px solid #1e293b', fontSize: '0.75rem',
  },
  historyTime: { color: '#64748b', flexShrink: 0, width: '4rem' },
}
