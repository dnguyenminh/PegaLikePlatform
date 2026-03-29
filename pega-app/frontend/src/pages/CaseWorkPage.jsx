import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import CaseWorkerUI from '../components/CaseWorkerUI'

const api = axios.create({ baseURL: '/api' })

/**
 * CaseWorkPage — Loads case data + DX view and renders CaseWorkerUI.
 * Wires the 3-column Constellation layout to real DX API.
 */
export default function CaseWorkPage() {
  const { caseId } = useParams()
  const [caseData, setCaseData] = useState(null)
  const [dxView, setDxView] = useState(null)
  const [comments, setComments] = useState([])
  const [attachments, setAttachments] = useState([])
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!caseId) return
    Promise.all([
      api.get(`/v1/cases/${caseId}`).then(r => r.data).catch(() => null),
      api.get(`/dx/view/pyDefault?caseId=${caseId}`).then(r => r.data).catch(() => null),
      api.get(`/v1/cases/${caseId}/comments`).then(r => r.data).catch(() => []),
      api.get(`/v1/cases/${caseId}/attachments`).then(r => r.data).catch(() => []),
      api.get(`/v1/cases/${caseId}/history`).then(r => r.data).catch(() => []),
    ]).then(([c, dx, cmt, att, hist]) => {
      setCaseData(c)
      setDxView(dx)
      setComments(Array.isArray(cmt) ? cmt : [])
      setAttachments(Array.isArray(att) ? att : [])
      setHistory(Array.isArray(hist) ? hist : [])
    }).finally(() => setLoading(false))
  }, [caseId])

  const handleAction = async (action) => {
    if (!dxView) return
    try {
      const res = await api.post(`/dx/case/${caseId}/view`, {
        flowAction: action,
        formData: dxView.data || {},
      })
      setDxView(res.data)
      // Reload case data after action
      const updated = await api.get(`/v1/cases/${caseId}`).then(r => r.data).catch(() => caseData)
      setCaseData(updated)
    } catch (e) {
      console.error('Action failed:', e)
    }
  }

  if (loading) return <div style={{ padding: '2rem', color: '#64748b' }}>Loading case {caseId}...</div>
  if (!caseData) return <div style={{ padding: '2rem', color: '#f87171' }}>Case {caseId} not found</div>

  const stages = (caseData.stages || []).map(s => ({ id: s.stageId || s.name, label: s.stageName || s.name }))
  const summaryFields = [
    { label: 'Status', value: caseData.status },
    { label: 'Urgency', value: caseData.urgency },
    { label: 'Case ID', value: caseData.caseId },
    { label: 'Assigned To', value: caseData.assignedTo || '—' },
    { label: 'Created', value: caseData.createdAt ? new Date(caseData.createdAt).toLocaleDateString() : '—' },
    ...(caseData.slaDeadline ? [{ label: 'SLA Deadline', value: new Date(caseData.slaDeadline).toLocaleDateString() }] : []),
  ]

  return (
    <CaseWorkerUI
      caseData={{
        caseId: caseData.caseId,
        title: caseData.title || caseData.caseTypeName || caseData.caseId,
        status: caseData.status,
        icon: '📋',
        urgency: caseData.urgency,
      }}
      stages={stages}
      currentStageId={caseData.currentStage}
      completedStageIds={caseData.completedStages || []}
      summaryFields={summaryFields}
      onAction={handleAction}
      comments={comments}
      attachments={attachments}
      history={history}
    >
      {/* Dynamic form from DX API */}
      {dxView?.metadata ? (
        <DXForm metadata={dxView.metadata} data={dxView.data || {}} actions={dxView.actions || []}
          onChange={(key, val) => setDxView(prev => ({ ...prev, data: { ...prev.data, [key]: val } }))} />
      ) : (
        <div style={{ color: '#64748b', padding: '1rem' }}>No form available for current step.</div>
      )}
    </CaseWorkerUI>
  )
}

/** Renders a dynamic form from DX metadata */
function DXForm({ metadata, data, onChange }) {
  return (
    <div>
      {metadata.sections?.map((section, si) => (
        <div key={si} style={{ marginBottom: '1rem' }}>
          {section.title && <div style={S.sectionTitle}>{section.title}</div>}
          <div style={S.fieldGrid(metadata.layout)}>
            {section.fields?.map((field) => (
              <div key={field.propertyRef} style={S.fieldWrap}>
                <label style={S.label}>
                  {field.label}
                  {field.required && <span style={{ color: '#f87171' }}> *</span>}
                </label>
                {field.readOnly ? (
                  <div style={S.readOnly}>{data[field.propertyRef] ?? '—'}</div>
                ) : (
                  <input
                    style={S.input}
                    type={field.controlType === 'NumberInput' ? 'number' : field.controlType === 'DatePicker' ? 'date' : 'text'}
                    value={data[field.propertyRef] ?? ''}
                    onChange={(e) => onChange(field.propertyRef, e.target.value)}
                    required={field.required}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

const S = {
  sectionTitle: { fontSize: '0.82rem', fontWeight: 700, color: '#94a3b8', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.03em' },
  fieldGrid: (layout) => ({
    display: 'grid',
    gridTemplateColumns: layout === 'TWO_COLUMN' ? '1fr 1fr' : layout === 'THREE_COLUMN' ? '1fr 1fr 1fr' : '1fr',
    gap: '0.75rem',
  }),
  fieldWrap: { marginBottom: '0.25rem' },
  label: { display: 'block', fontSize: '0.72rem', color: '#94a3b8', marginBottom: '0.2rem', fontWeight: 600 },
  input: { width: '100%', padding: '0.4rem 0.5rem', background: '#1e293b', border: '1px solid #334155', borderRadius: '0.375rem', color: '#e2e8f0', fontSize: '0.8rem' },
  readOnly: { padding: '0.4rem 0', color: '#e2e8f0', fontSize: '0.8rem' },
}
