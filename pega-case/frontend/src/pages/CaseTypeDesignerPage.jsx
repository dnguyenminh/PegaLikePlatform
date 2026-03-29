import React, { useState, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import WorkflowTab from '../components/WorkflowTab'
import DataModelTab from '../components/DataModelTab'
import ViewsTab from '../components/ViewsTab'
import SettingsTab from '../components/SettingsTab'
import ContextPanel from '../components/ContextPanel'

/**
 * Case Type Designer — 4-tab designer matching Pega Constellation UI §8.1.
 * Tabs: Workflow | Data Model | Views | Settings
 * Saves as JSON payload compatible with Rule-Obj-CaseType schema.
 */

const TABS = [
  { key: 'workflow', label: '🔄 Workflow' },
  { key: 'datamodel', label: '📊 Data Model' },
  { key: 'views', label: '🖼 Views' },
  { key: 'settings', label: '⚙️ Settings' },
]

const DEFAULT_CASE_TYPE = {
  name: 'Work-Onboarding',
  label: 'Employee Onboarding',
  icon: '👤',
  version: '01-01-01',
  status: 'Draft',
  stages: [
    {
      id: 's1', name: 'Create', transitionType: 'auto',
      processes: [{
        id: 'p1', name: 'Collect Info', executionMode: 'sequential',
        steps: [
          { id: 'st1', name: 'Enter Details', type: 'COLLECT_INFORMATION', assignTo: '', view: '' },
        ],
      }],
    },
    {
      id: 's2', name: 'Review', transitionType: 'manual',
      processes: [{
        id: 'p2', name: 'Approval Process', executionMode: 'sequential',
        steps: [
          { id: 'st2', name: 'Manager Approval', type: 'APPROVAL', assignTo: 'Manager', view: '' },
        ],
      }],
    },
    {
      id: 's3', name: 'Resolve', transitionType: 'auto',
      processes: [{
        id: 'p3', name: 'Resolution', executionMode: 'sequential',
        steps: [
          { id: 'st3', name: 'Confirm Resolution', type: 'COLLECT_INFORMATION', assignTo: '', view: '' },
        ],
      }],
    },
  ],
  properties: [
    { id: 'f1', fieldName: 'EmployeeName', type: 'Text', options: 'Required' },
    { id: 'f2', fieldName: 'Department', type: 'Text', options: 'Optional' },
    { id: 'f3', fieldName: 'StartDate', type: 'Date', options: 'Required' },
  ],
  views: [],
  settings: {
    general: { casePrefix: 'C-', category: 'HR', startingProcess: 'pyStartCase' },
    sla: { goalHours: 24, deadlineHours: 48, passedDeadlineHours: 72 },
    security: { auditEnabled: true, lockingEnabled: false },
  },
}

export default function CaseTypeDesignerPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('workflow')
  const [caseType, setCaseType] = useState(DEFAULT_CASE_TYPE)
  const [contextPanel, setContextPanel] = useState(null) // { type: 'stage'|'process'|'step', data, path }

  const openContextPanel = useCallback((type, data, path) => {
    setContextPanel({ type, data, path })
  }, [])

  const closeContextPanel = useCallback(() => {
    setContextPanel(null)
  }, [])

  /** Navigate to Flow Designer to edit a Process's Steps */
  const openProcess = useCallback((process) => {
    // If process has a linked flowName, open that flow; otherwise open new flow
    const flowId = process.flowName || 'new'
    const params = new URLSearchParams()
    if (!process.flowName) params.set('processName', process.name)
    const qs = params.toString()
    navigate(`/studio/flows/${flowId}${qs ? '?' + qs : ''}`)
  }, [navigate])

  const updateContextItem = useCallback((updates) => {
    if (!contextPanel) return
    const { type, path } = contextPanel
    setCaseType(prev => {
      const next = JSON.parse(JSON.stringify(prev))
      if (type === 'stage') {
        Object.assign(next.stages[path.stageIdx], updates)
      } else if (type === 'process') {
        Object.assign(next.stages[path.stageIdx].processes[path.processIdx], updates)
      } else if (type === 'step') {
        Object.assign(next.stages[path.stageIdx].processes[path.processIdx].steps[path.stepIdx], updates)
      }
      return next
    })
    setContextPanel(prev => prev ? { ...prev, data: { ...prev.data, ...updates } } : null)
  }, [contextPanel])

  /** Build Rule-Obj-CaseType JSON payload */
  const buildPayload = () => ({
    ruleType: 'Rule-Obj-CaseType',
    name: caseType.name,
    label: caseType.label,
    icon: caseType.icon,
    version: caseType.version,
    stages: caseType.stages,
    properties: caseType.properties,
    views: caseType.views,
    settings: caseType.settings,
  })

  const handleSave = () => {
    const payload = buildPayload()
    console.log('Saving Case Type:', JSON.stringify(payload, null, 2))
    // TODO: POST /api/v1/rules with ruleType=Rule-Obj-CaseType
  }

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: '#0f172a' }}>
      {/* ── Header ── */}
      <div style={{ padding: '0.75rem 1.5rem', borderBottom: '1px solid #1e293b', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <button onClick={() => navigate('..')} style={{ background: 'none', border: 'none', color: '#6366f1', cursor: 'pointer', fontSize: '0.85rem' }}>← Case Types</button>
          <div style={{ width: '1px', height: '1.5rem', background: '#334155' }} />
          <span style={{ fontSize: '1.25rem' }}>{caseType.icon}</span>
          <div>
            <h1 style={{ color: '#f1f5f9', fontWeight: 800, fontSize: '1.15rem', margin: 0 }}>{caseType.label}</h1>
            <span style={{ color: '#64748b', fontSize: '0.7rem', fontFamily: 'monospace' }}>{caseType.name} v{caseType.version}</span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button style={{ padding: '0.4rem 1rem', background: 'transparent', border: '1px solid #334155', borderRadius: '0.5rem', color: '#94a3b8', cursor: 'pointer', fontSize: '0.8rem' }}>▶ Run</button>
          <button onClick={handleSave} style={{ padding: '0.4rem 1rem', background: '#6366f1', border: 'none', borderRadius: '0.5rem', color: '#fff', fontWeight: 700, cursor: 'pointer', fontSize: '0.8rem' }}>💾 Save</button>
        </div>
      </div>

      {/* ── Tab Bar ── */}
      <div style={{ display: 'flex', borderBottom: '1px solid #1e293b', padding: '0 1.5rem' }}>
        {TABS.map(tab => (
          <button
            key={tab.key}
            onClick={() => { setActiveTab(tab.key); closeContextPanel() }}
            style={{
              padding: '0.65rem 1.25rem', border: 'none', background: 'transparent',
              color: activeTab === tab.key ? '#6366f1' : '#64748b',
              fontWeight: activeTab === tab.key ? 700 : 500, fontSize: '0.85rem', cursor: 'pointer',
              borderBottom: activeTab === tab.key ? '2px solid #6366f1' : '2px solid transparent',
            }}
          >{tab.label}</button>
        ))}
      </div>

      {/* ── Content + Context Panel ── */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem' }}>
          {activeTab === 'workflow' && (
            <WorkflowTab
              stages={caseType.stages}
              onChange={(stages) => setCaseType(prev => ({ ...prev, stages }))}
              onSelect={openContextPanel}
              onOpenProcess={openProcess}
            />
          )}
          {activeTab === 'datamodel' && (
            <DataModelTab
              properties={caseType.properties}
              onChange={(properties) => setCaseType(prev => ({ ...prev, properties }))}
            />
          )}
          {activeTab === 'views' && (
            <ViewsTab
              views={caseType.views}
              properties={caseType.properties}
              onChange={(views) => setCaseType(prev => ({ ...prev, views }))}
            />
          )}
          {activeTab === 'settings' && (
            <SettingsTab
              settings={caseType.settings}
              caseType={caseType}
              onChange={(settings) => setCaseType(prev => ({ ...prev, settings }))}
              onCaseTypeChange={(updates) => setCaseType(prev => ({ ...prev, ...updates }))}
            />
          )}
        </div>

        {/* Context Panel (Right Side Drawer) */}
        {contextPanel && (
          <ContextPanel
            type={contextPanel.type}
            data={contextPanel.data}
            onUpdate={updateContextItem}
            onClose={closeContextPanel}
            onOpenProcess={openProcess}
          />
        )}
      </div>
    </div>
  )
}
