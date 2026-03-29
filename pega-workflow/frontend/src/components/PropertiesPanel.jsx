import { ALL_SHAPES } from './ShapePalette'

const S = {
  panel: {
    width: 280, background: '#1e293b', borderLeft: '1px solid #334155',
    padding: '1rem', overflowY: 'auto', flexShrink: 0,
  },
  title: { color: '#f1f5f9', fontWeight: 700, fontSize: '0.9rem', marginBottom: '1rem' },
  empty: { color: '#64748b', fontSize: '0.8rem', fontStyle: 'italic' },
  group: { marginBottom: '1rem' },
  label: { color: '#94a3b8', fontSize: '0.7rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' },
  input: {
    width: '100%', padding: '0.4rem 0.5rem', background: '#0f172a',
    border: '1px solid #334155', borderRadius: '0.375rem', color: '#e2e8f0',
    fontSize: '0.8rem', outline: 'none', boxSizing: 'border-box',
  },
  select: {
    width: '100%', padding: '0.4rem 0.5rem', background: '#0f172a',
    border: '1px solid #334155', borderRadius: '0.375rem', color: '#e2e8f0',
    fontSize: '0.8rem', outline: 'none', boxSizing: 'border-box',
  },
  badge: {
    display: 'inline-block', padding: '0.15rem 0.5rem', borderRadius: '9999px',
    fontSize: '0.7rem', fontWeight: 600,
  },
  errList: { listStyle: 'none', padding: 0, margin: '0.5rem 0 0' },
  errItem: { color: '#f87171', fontSize: '0.75rem', marginBottom: '0.25rem' },
  deleteBtn: {
    width: '100%', padding: '0.5rem', marginTop: '1rem',
    background: '#7f1d1d', border: '1px solid #991b1b', borderRadius: '0.375rem',
    color: '#fca5a5', fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer',
  },
  hint: { color: '#64748b', fontSize: '0.7rem', fontStyle: 'italic', marginTop: '0.25rem' },
  checkbox: { marginRight: '0.5rem' },
}

/** Shape-specific property fields */
function ShapeFields({ shape, onChange }) {
  const t = shape.type
  const field = (label, key, placeholder, type = 'text') => (
    <div style={S.group}>
      <div style={S.label}>{label}</div>
      <input style={S.input} type={type} value={shape[key] || ''} placeholder={placeholder}
        onChange={(e) => onChange(key, type === 'number' ? Number(e.target.value) : e.target.value)} />
    </div>
  )

  if (t === 'Assignment') return field('Assign To', 'assignTo', 'Operator or Work Queue')
  if (t === 'Decision') return field('When Rule', 'whenRule', 'When rule name')
  if (t === 'SubProcess') return field('Sub-Flow Name', 'subFlowName', 'Flow name')
  if (t === 'Wait') return field('Wait Duration (min)', 'waitMinutes', 'Minutes', 'number')
  if (t === 'Approval') return (
    <>
      {field('Approver', 'approver', 'Operator or reporting structure')}
      <div style={S.group}>
        <div style={S.label}>Approval Type</div>
        <select style={S.select} value={shape.approvalType || 'single'}
          onChange={(e) => onChange('approvalType', e.target.value)}>
          <option value="single">Single Approver</option>
          <option value="cascading">Cascading</option>
          <option value="authority">Authority Matrix</option>
        </select>
      </div>
    </>
  )
  if (t === 'SendEmail') return (
    <>{field('To (Participants)', 'emailTo', 'Comma-separated participants')}{field('Correspondence', 'correspondence', 'Correspondence rule name')}</>
  )
  if (t === 'SendNotification') return field('Notification Rule', 'notificationRule', 'Notification rule name')
  if (t === 'CreateCase') return (
    <>
      {field('Case Type', 'caseType', 'e.g. LoanRequest')}
      <div style={S.group}>
        <div style={S.label}>Relationship</div>
        <select style={S.select} value={shape.caseRelation || 'child'}
          onChange={(e) => onChange('caseRelation', e.target.value)}>
          <option value="child">Child Case</option>
          <option value="toplevel">Top-level Case</option>
          <option value="spinoff">Spin-off</option>
        </select>
      </div>
    </>
  )
  if (t === 'RunDataTransform') return field('Data Transform', 'dataTransform', 'Data Transform name')
  if (t === 'ChangeToStage') return field('Target Stage', 'targetStage', 'Stage name')
  if (t === 'PostToPulse') return field('Message', 'pulseMessage', 'Pulse message text')
  if (t === 'AttachContent') return (
    <>{field('Attachment Category', 'attachCategory', 'e.g. File, URL')}<div style={S.hint}>Attaches a file or URL to the Case</div></>
  )
  if (t === 'CreatePDF') return field('Section Name', 'pdfSection', 'Section to render as PDF')
  if (t === 'GenerateDocument') return field('Document Template', 'docTemplate', 'Word template name')
  if (t === 'SearchDuplicates') return field('Match Criteria', 'matchCriteria', 'Properties to match')
  if (t === 'UpdateCase') return (
    <>{field('Target Case', 'targetCase', 'Case ID or "all children"')}{field('Property to Update', 'updateProperty', 'e.g. .pyUrgencyWork')}</>
  )
  if (t === 'LoadDataPage' || t === 'SaveDataPage') return field('Data Page', 'dataPage', 'Data Page name')
  if (t === 'RunInBackground') return field('Activity', 'bgActivity', 'Activity name')
  if (t === 'Agent') return field('Agent Rule', 'agentRule', 'Agent rule name')
  if (t === 'GenAIConnect') return field('GenAI Connect Rule', 'genaiRule', 'Connect GenAI rule name')
  if (t === 'Questionnaire') return field('Questionnaire Name', 'questionnaire', 'Questionnaire rule')
  if (t === 'PushNotification') return field('Notification Template', 'pushTemplate', 'Template name')
  if (t === 'Integrator') return field('Connector Activity', 'connectorActivity', 'Activity name')
  if (t === 'AskQuestion') return field('Question Text', 'questionText', 'What to ask the user')
  if (t === 'SendMessage') return field('Message Text', 'messageText', 'Message to display')
  if (t === 'ConversationFlow') return field('Conversation Process', 'convProcess', 'Process name')
  return null
}

/** Connector properties panel */
function ConnectorFields({ connector, onChange }) {
  return (
    <>
      <div style={S.group}>
        <div style={S.label}>Label</div>
        <input style={S.input} value={connector.label || ''} placeholder='e.g. "Approved", "Rejected"'
          onChange={(e) => onChange('label', e.target.value)} />
      </div>
      <div style={S.group}>
        <div style={S.label}>When Condition</div>
        <input style={S.input} value={connector.condition || ''} placeholder="When rule name or expression"
          onChange={(e) => onChange('condition', e.target.value)} />
        <div style={S.hint}>Branch condition for Decision connectors</div>
      </div>
      <div style={S.group}>
        <label style={{ display: 'flex', alignItems: 'center', color: '#e2e8f0', fontSize: '0.8rem', cursor: 'pointer' }}>
          <input type="checkbox" style={S.checkbox} checked={connector.isDefault || false}
            onChange={(e) => onChange('isDefault', e.target.checked)} />
          Default branch
        </label>
      </div>
    </>
  )
}

export default function PropertiesPanel({ shape, connector, validationErrors, onUpdateShape, onUpdateConnector, onDeleteShape }) {
  // Connector selected
  if (connector) {
    const handleChange = (field, value) => onUpdateConnector?.(connector.id, { [field]: value })
    return (
      <div style={S.panel}>
        <div style={S.title}>🔗 Connector Properties</div>
        <div style={S.group}>
          <div style={S.label}>From → To</div>
          <div style={{ color: '#e2e8f0', fontSize: '0.8rem' }}>{connector.fromShapeId} → {connector.toShapeId}</div>
        </div>
        <ConnectorFields connector={connector} onChange={handleChange} />
        <button style={S.deleteBtn} onClick={() => onDeleteShape?.(connector.id)}>🗑 Delete Connector</button>
      </div>
    )
  }

  // No selection
  if (!shape) {
    return (
      <div style={S.panel}>
        <div style={S.title}>Properties</div>
        <p style={S.empty}>Chọn một Shape hoặc Connector trên canvas để xem thuộc tính.</p>
      </div>
    )
  }

  // Shape selected
  const shapeInfo = ALL_SHAPES.find((s) => s.type === shape.type)
  const errors = (validationErrors || []).filter((e) => e.shapeId === shape.id)
  const handleChange = (field, value) => onUpdateShape?.(shape.id, { [field]: value })

  return (
    <div style={S.panel}>
      <div style={S.title}>
        <span style={{ color: shapeInfo?.color || '#fff' }}>{shapeInfo?.icon}</span>{' '}
        {shapeInfo?.label || shape.type} Properties
      </div>

      <div style={S.group}>
        <div style={S.label}>Name</div>
        <input style={S.input} value={shape.name || ''} onChange={(e) => handleChange('name', e.target.value)} />
      </div>

      <div style={S.group}>
        <div style={S.label}>Type</div>
        <div style={{ ...S.badge, background: (shapeInfo?.color || '#64748b') + '20', color: shapeInfo?.color || '#64748b' }}>
          {shapeInfo?.label || shape.type}
        </div>
      </div>

      <div style={S.group}>
        <div style={S.label}>Position</div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <input style={{ ...S.input, width: '50%' }} type="number" value={shape.x || 0} onChange={(e) => handleChange('x', Number(e.target.value))} />
          <input style={{ ...S.input, width: '50%' }} type="number" value={shape.y || 0} onChange={(e) => handleChange('y', Number(e.target.value))} />
        </div>
      </div>

      <ShapeFields shape={shape} onChange={handleChange} />

      {errors.length > 0 && (
        <div style={S.group}>
          <div style={{ ...S.label, color: '#f87171' }}>Validation Errors</div>
          <ul style={S.errList}>
            {errors.map((err, i) => <li key={i} style={S.errItem}>⚠ {err.message}</li>)}
          </ul>
        </div>
      )}

      <button style={S.deleteBtn} onClick={() => onDeleteShape?.(shape.id)}>🗑 Delete Shape</button>
    </div>
  )
}
