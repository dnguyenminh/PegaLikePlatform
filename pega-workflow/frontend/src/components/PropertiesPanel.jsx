import { ALL_SHAPES } from './ShapePalette'

const S = {
  panel: {
    width: 300, background: '#1e293b', borderLeft: '1px solid #334155',
    padding: '1rem', overflowY: 'auto', flexShrink: 0,
  },
  title: { color: '#f1f5f9', fontWeight: 700, fontSize: '0.9rem', marginBottom: '1rem' },
  empty: { color: '#64748b', fontSize: '0.8rem', fontStyle: 'italic' },
  group: { marginBottom: '0.75rem' },
  label: { color: '#94a3b8', fontSize: '0.7rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' },
  input: {
    width: '100%', padding: '0.4rem 0.5rem', background: '#0f172a',
    border: '1px solid #334155', borderRadius: '0.375rem', color: '#e2e8f0',
    fontSize: '0.8rem', outline: 'none', boxSizing: 'border-box',
  },
  textarea: {
    width: '100%', padding: '0.4rem 0.5rem', background: '#0f172a',
    border: '1px solid #334155', borderRadius: '0.375rem', color: '#e2e8f0',
    fontSize: '0.8rem', outline: 'none', boxSizing: 'border-box',
    minHeight: 48, resize: 'vertical', fontFamily: 'inherit',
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
  section: {
    marginTop: '0.75rem', paddingTop: '0.75rem',
    borderTop: '1px solid #334155',
  },
  sectionTitle: { color: '#60a5fa', fontSize: '0.75rem', fontWeight: 700, marginBottom: '0.5rem' },
}

// ─── Reusable field helpers ──────────────────────────────────────────────────

function Field({ label, hint, children }) {
  return (
    <div style={S.group}>
      <div style={S.label}>{label}</div>
      {children}
      {hint && <div style={S.hint}>{hint}</div>}
    </div>
  )
}

function TextInput({ value, placeholder, onChange, type = 'text' }) {
  return <input style={S.input} type={type} value={value || ''} placeholder={placeholder} onChange={(e) => onChange(type === 'number' ? Number(e.target.value) : e.target.value)} />
}

function TextArea({ value, placeholder, onChange }) {
  return <textarea style={S.textarea} value={value || ''} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
}

function Select({ value, options, onChange }) {
  return (
    <select style={S.select} value={value || options[0]?.value || ''} onChange={(e) => onChange(e.target.value)}>
      {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  )
}

function Checkbox({ label, checked, onChange }) {
  return (
    <label style={{ display: 'flex', alignItems: 'center', color: '#e2e8f0', fontSize: '0.8rem', cursor: 'pointer' }}>
      <input type="checkbox" style={S.checkbox} checked={checked || false} onChange={(e) => onChange(e.target.checked)} />
      {label}
    </label>
  )
}

// ─── Shape-specific property fields ──────────────────────────────────────────

function ShapeFields({ shape, onChange }) {
  const t = shape.type
  const set = (key) => (val) => onChange(key, val)

  // Simple single-field shapes
  const text = (label, key, ph) => <Field label={label}><TextInput value={shape[key]} placeholder={ph} onChange={set(key)} /></Field>
  const num = (label, key, ph) => <Field label={label}><TextInput value={shape[key]} placeholder={ph} type="number" onChange={set(key)} /></Field>

  // ── Assignment ──
  if (t === 'Assignment') return (
    <>
      <Field label="Routing Strategy">
        <Select value={shape.routingStrategy} onChange={set('routingStrategy')} options={[
          { value: 'WORKLIST', label: 'Worklist (specific operator)' },
          { value: 'WORKBASKET', label: 'Workbasket (work queue)' },
          { value: 'SKILL_BASED', label: 'Skill-based routing' },
          { value: 'BUSINESS_LOGIC', label: 'Business logic (rule)' },
          { value: 'ROUND_ROBIN', label: 'Round robin' },
        ]} />
      </Field>
      {text('Assign To', 'assignTo', 'Operator ID or expression')}
      {(shape.routingStrategy === 'WORKBASKET' || shape.routingStrategy === 'SKILL_BASED') &&
        text('Work Queue', 'workQueue', 'Work queue name')}
      {shape.routingStrategy === 'BUSINESS_LOGIC' &&
        text('Routing Rule', 'routingRuleId', 'Routing rule reference')}
      <Field label="Instruction Text" hint="Guidance displayed to the operator">
        <TextArea value={shape.instructionText} placeholder="Instructions for the operator..." onChange={set('instructionText')} />
      </Field>
      {text('SLA Reference', 'slaRef', 'SLA rule name')}
      <div style={S.hint}>💡 Flow Actions (forms, pre/post processing) are configured on connectors leaving this shape.</div>
    </>
  )

  // ── End ──
  if (t === 'End') return (
    <Field label="Resolved Status">
      <Select value={shape.status} onChange={set('status')} options={[
        { value: 'Resolved-Completed', label: 'Resolved-Completed' },
        { value: 'Resolved-Rejected', label: 'Resolved-Rejected' },
        { value: 'Resolved-Withdrawn', label: 'Resolved-Withdrawn' },
        { value: 'custom', label: '(Custom status)' },
      ]} />
      {shape.status === 'custom' && (
        <TextInput value={shape.customStatus} placeholder="Custom status..." onChange={set('customStatus')} />
      )}
    </Field>
  )

  // ── Decision ──
  if (t === 'Decision') return (
    <>
      <Field label="Decision Logic Type">
        <Select value={shape.decisionLogicType} onChange={set('decisionLogicType')} options={[
          { value: 'WHEN_RULE', label: 'When Rule' },
          { value: 'EXPRESSION', label: 'Expression' },
          { value: 'DECISION_TABLE', label: 'Decision Table' },
          { value: 'DECISION_TREE', label: 'Decision Tree' },
        ]} />
      </Field>
      {(!shape.decisionLogicType || shape.decisionLogicType === 'WHEN_RULE') &&
        text('When Rule', 'whenRule', 'When rule name')}
      {shape.decisionLogicType === 'EXPRESSION' &&
        <Field label="Expression"><TextArea value={shape.expression} placeholder="Boolean expression..." onChange={set('expression')} /></Field>}
      {shape.decisionLogicType === 'DECISION_TABLE' &&
        text('Decision Table', 'decisionTableRef', 'Decision Table name')}
      {shape.decisionLogicType === 'DECISION_TREE' &&
        text('Decision Tree', 'decisionTreeRef', 'Decision Tree name')}
    </>
  )

  // ── Approval ──
  if (t === 'Approval') return (
    <>
      {text('Approver', 'approver', 'Operator or reporting structure')}
      <Field label="Approval Mode">
        <Select value={shape.approvalType} onChange={set('approvalType')} options={[
          { value: 'SINGLE', label: 'Single Approver' },
          { value: 'ALL_MUST_APPROVE', label: 'All Must Approve' },
          { value: 'MAJORITY', label: 'Majority' },
          { value: 'CASCADING', label: 'Cascading (reporting levels)' },
          { value: 'AUTHORITY_MATRIX', label: 'Authority Matrix' },
        ]} />
      </Field>
      {shape.approvalType === 'CASCADING' && num('Cascading Levels', 'cascadingLevels', '3')}
      {shape.approvalType === 'AUTHORITY_MATRIX' && text('Authority Matrix', 'authorityMatrixRef', 'Matrix rule reference')}
      {text('On Reject → Stage', 'onRejectStage', 'Stage name on rejection')}
    </>
  )

  // ── Wait ──
  if (t === 'Wait') return (
    <>
      <Field label="Wait Condition Type">
        <Select value={shape.waitConditionType} onChange={set('waitConditionType')} options={[
          { value: 'DURATION', label: 'Duration' },
          { value: 'DATETIME_PROPERTY', label: 'DateTime property' },
          { value: 'CASE_STATUS', label: 'Case status change' },
          { value: 'EVENT', label: 'External event' },
        ]} />
      </Field>
      {(!shape.waitConditionType || shape.waitConditionType === 'DURATION') && (
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <div style={{ flex: 1 }}>{num('Duration', 'durationValue', '30')}</div>
          <div style={{ flex: 1 }}>
            <Field label="Unit">
              <Select value={shape.durationUnit} onChange={set('durationUnit')} options={[
                { value: 'MINUTES', label: 'Minutes' },
                { value: 'HOURS', label: 'Hours' },
                { value: 'DAYS', label: 'Days' },
                { value: 'BUSINESS_DAYS', label: 'Business Days' },
              ]} />
            </Field>
          </div>
        </div>
      )}
      {shape.waitConditionType === 'DATETIME_PROPERTY' && text('DateTime Property', 'dateTimeProperty', '.PropertyPath')}
      {shape.waitConditionType === 'CASE_STATUS' && (
        <>{text('Target Case', 'targetCaseId', 'Case ID expression')}{text('Target Status', 'targetStatus', 'e.g. Resolved-Completed')}</>
      )}
      {shape.waitConditionType === 'EVENT' && text('Event Name', 'eventName', 'Event name to wait for')}
    </>
  )

  // ── Create Case ──
  if (t === 'CreateCase') return (
    <>
      {text('Case Type', 'caseType', 'e.g. LoanRequest')}
      <Field label="Relationship">
        <Select value={shape.caseRelation} onChange={set('caseRelation')} options={[
          { value: 'CHILD', label: 'Child Case' },
          { value: 'TOP_LEVEL', label: 'Top-level Case' },
          { value: 'SPIN_OFF', label: 'Spin-off' },
        ]} />
      </Field>
      {text('Init Data Transform', 'dataTransformId', 'Data Transform to initialize child')}
      {shape.caseRelation === 'CHILD' && (
        <Field label="Data Propagation">
          <Select value={shape.propagationMode} onChange={set('propagationMode')} options={[
            { value: 'NONE', label: 'None' },
            { value: 'PARENT_TO_CHILD', label: 'Parent → Child' },
            { value: 'BIDIRECTIONAL', label: 'Bidirectional' },
          ]} />
        </Field>
      )}
    </>
  )

  // ── SubProcess ──
  if (t === 'SubProcess') return text('Sub-Flow Name', 'subFlowName', 'Flow name')

  // ── Fork (Split Join) ──
  if (t === 'Fork') return (
    <Field label="Join Type" hint="AND = wait all branches, OR = wait first">
      <Select value={shape.joinType} onChange={set('joinType')} options={[
        { value: 'AND', label: 'AND (wait all)' },
        { value: 'OR', label: 'OR (wait any)' },
      ]} />
    </Field>
  )

  // ── Split For Each ──
  if (t === 'SplitForEach') return (
    <>
      {text('Iterator Property', 'iteratorPropertyPath', '.PageListProperty')}
      {text('Sub-Flow', 'subFlowId', 'Flow to run for each item')}
    </>
  )

  // ── Swimlane ──
  if (t === 'Swimlane') return (
    <>
      {text('Swimlane Name', 'swimlaneName', 'Lane name')}
      {text('Role / Team', 'roleName', 'Role or team responsible')}
    </>
  )

  // ── Ticket ──
  if (t === 'Ticket') return (
    <Field label="Ticket Name" hint="Named checkpoint — flow can jump here">
      <TextInput value={shape.ticketName} placeholder="e.g. ErrorHandler" onChange={set('ticketName')} />
    </Field>
  )

  // ── Persist Case ──
  if (t === 'PersistCase') return (
    <div style={S.hint}>💾 Forces a save of case data at this point in the flow. No configuration needed.</div>
  )

  // ── Send Email ──
  if (t === 'SendEmail') return (
    <>
      {text('To', 'emailTo', 'Recipient expression')}
      {text('CC', 'ccExpression', 'CC recipients')}
      {text('Correspondence', 'correspondence', 'Correspondence rule name')}
    </>
  )

  // ── Annotation ──
  if (t === 'Annotation') return (
    <Field label="Annotation Text">
      <TextArea value={shape.annotationText} placeholder="Notes or comments..." onChange={set('annotationText')} />
    </Field>
  )

  // ── Ask Question (Conversation) ──
  if (t === 'AskQuestion') return (
    <>
      <Field label="Question Text">
        <TextArea value={shape.questionText} placeholder="What to ask the user..." onChange={set('questionText')} />
      </Field>
      <Field label="Response Type">
        <Select value={shape.questionType} onChange={set('questionType')} options={[
          { value: 'TEXT', label: 'Free text' },
          { value: 'SINGLE_CHOICE', label: 'Single choice' },
          { value: 'MULTI_CHOICE', label: 'Multiple choice' },
          { value: 'DATE', label: 'Date' },
          { value: 'NUMBER', label: 'Number' },
          { value: 'BOOLEAN', label: 'Yes/No' },
        ]} />
      </Field>
      {text('Response Property', 'responsePropertyPath', '.PropertyPath')}
    </>
  )

  // ── Custom Event (Conversation) ──
  if (t === 'CustomEvent') return (
    <>{text('Event Name', 'eventName', 'Custom event name')}</>
  )

  // ── Simple single-field shapes ──
  const SIMPLE = {
    SendNotification: ['Notification Rule', 'notificationRule', 'Notification rule name'],
    RunDataTransform: ['Data Transform', 'dataTransform', 'Data Transform name'],
    ChangeToStage: ['Target Stage', 'targetStage', 'Stage name'],
    PostToPulse: ['Message', 'pulseMessage', 'Pulse message text'],
    AttachContent: ['Attachment Category', 'attachCategory', 'e.g. File, URL'],
    CreatePDF: ['Section Name', 'pdfSection', 'Section to render as PDF'],
    GenerateDocument: ['Document Template', 'docTemplate', 'Word template name'],
    SearchDuplicates: ['Match Criteria', 'matchCriteria', 'Properties to match'],
    PushNotification: ['Notification Template', 'pushTemplate', 'Template name'],
    LoadDataPage: ['Data Page', 'dataPage', 'Data Page name'],
    SaveDataPage: ['Data Page', 'dataPage', 'Data Page name'],
    RunInBackground: ['Activity', 'bgActivity', 'Activity name'],
    Agent: ['Agent Rule', 'agentRule', 'Agent rule name'],
    GenAIConnect: ['GenAI Connect Rule', 'genaiRule', 'Connect GenAI rule name'],
    Questionnaire: ['Questionnaire', 'questionnaire', 'Questionnaire rule'],
    Integrator: ['Connector Activity', 'connectorActivity', 'Activity name'],
    SendMessage: ['Message Text', 'messageText', 'Message to display'],
    ConversationFlow: ['Conversation Process', 'convProcess', 'Process name'],
    Utility: ['Activity Reference', 'activityRef', 'Activity or Automation name'],
  }
  if (SIMPLE[t]) return text(...SIMPLE[t])

  // ── Update Case (2 fields) ──
  if (t === 'UpdateCase') return (
    <>{text('Target Case', 'targetCase', 'Case ID or "all children"')}{text('Property to Update', 'updateProperty', 'e.g. .pyUrgencyWork')}</>
  )

  return null
}

// ─── Connector properties ────────────────────────────────────────────────────

function ConnectorFields({ connector, shapes, onChange }) {
  const fromShape = shapes?.find((s) => s.id === connector.fromShapeId)
  const isFromAssignment = fromShape?.type === 'Assignment' || fromShape?.type === 'Approval'
  const set = (key) => (val) => onChange(key, val)

  return (
    <>
      <Field label="Label">
        <TextInput value={connector.label} placeholder='e.g. "Approved", "Rejected"' onChange={set('label')} />
      </Field>

      {/* ── Assignment/Approval connectors: Flow Action fields ── */}
      {isFromAssignment && (
        <div style={S.section}>
          <div style={S.sectionTitle}>⚡ Flow Action</div>
          <Field label="Flow Action Name" hint="Name of the action button (e.g. Submit, Approve)">
            <TextInput value={connector.flowActionName} placeholder="e.g. Submit" onChange={set('flowActionName')} />
          </Field>
          <Field label="Likelihood (%)" hint="Expected % of users choosing this path">
            <TextInput value={connector.likelihood} placeholder="50" type="number" onChange={set('likelihood')} />
          </Field>
        </div>
      )}

      {/* ── Non-Assignment connectors: condition fields ── */}
      {!isFromAssignment && (
        <div style={S.section}>
          <div style={S.sectionTitle}>🔀 Condition</div>
          <Field label="Condition Type">
            <Select value={connector.conditionType} onChange={set('conditionType')} options={[
              { value: 'ALWAYS', label: 'Always (unconditional)' },
              { value: 'WHEN', label: 'When Rule' },
              { value: 'RESULT', label: 'Result value match' },
              { value: 'ELSE', label: 'Otherwise (else)' },
            ]} />
          </Field>
          {(connector.conditionType === 'WHEN' || (!connector.conditionType && connector.condition)) && (
            <Field label="When Rule">
              <TextInput value={connector.whenRule || connector.condition} placeholder="When rule name" onChange={set('whenRule')} />
            </Field>
          )}
          <Field label="">
            <Checkbox label="Default branch" checked={connector.isDefault} onChange={set('isDefault')} />
          </Field>
        </div>
      )}
    </>
  )
}

// ─── Processing Steps editor (for Flow Action pre/post processing) ───────────

function ProcessingSteps({ label, steps, onChange }) {
  const items = steps || []
  const add = () => onChange([...items, { type: 'DATA_TRANSFORM', ruleName: '' }])
  const update = (idx, field, val) => onChange(items.map((s, i) => i === idx ? { ...s, [field]: val } : s))
  const remove = (idx) => onChange(items.filter((_, i) => i !== idx))

  return (
    <div style={{ marginTop: '0.25rem' }}>
      <div style={{ ...S.label, color: '#94a3b8' }}>{label}</div>
      {items.map((step, idx) => (
        <div key={idx} style={{ display: 'flex', gap: '0.25rem', marginBottom: '0.25rem', alignItems: 'center' }}>
          <select style={{ ...S.select, width: '40%', padding: '0.25rem' }} value={step.type} onChange={(e) => update(idx, 'type', e.target.value)}>
            <option value="DATA_TRANSFORM">Data Transform</option>
            <option value="ACTIVITY">Activity</option>
            <option value="AUTOMATION">Automation</option>
          </select>
          <input style={{ ...S.input, flex: 1, padding: '0.25rem' }} value={step.ruleName || ''} placeholder="Rule name" onChange={(e) => update(idx, 'ruleName', e.target.value)} />
          <button style={{ background: 'none', border: 'none', color: '#f87171', cursor: 'pointer', fontSize: '0.7rem', padding: '0.25rem' }} onClick={() => remove(idx)}>✕</button>
        </div>
      ))}
      <button style={{ background: 'none', border: 'none', color: '#60a5fa', cursor: 'pointer', fontSize: '0.7rem', padding: '0.15rem 0' }} onClick={add}>+ Add step</button>
    </div>
  )
}

// ─── Flow Action inline editor (for managing flow actions on the flow) ───────

function FlowActionsPanel({ flowActions, onUpdateFlowActions }) {
  if (!onUpdateFlowActions) return null

  const actions = flowActions || []

  const addAction = () => {
    onUpdateFlowActions([...actions, {
      actionName: 'New Action',
      actionType: 'CONNECTOR',
      viewId: '',
      style: 'PRIMARY',
    }])
  }

  const updateAction = (idx, field, value) => {
    const updated = actions.map((a, i) => i === idx ? { ...a, [field]: value } : a)
    onUpdateFlowActions(updated)
  }

  const removeAction = (idx) => {
    onUpdateFlowActions(actions.filter((_, i) => i !== idx))
  }

  return (
    <div style={S.section}>
      <div style={S.sectionTitle}>⚡ Flow Actions</div>
      <div style={S.hint}>Define actions available on Assignment connectors</div>
      {actions.map((action, idx) => (
        <div key={idx} style={{ marginTop: '0.5rem', padding: '0.5rem', background: '#0f172a', borderRadius: '0.375rem', border: '1px solid #334155' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
            <span style={{ color: '#e2e8f0', fontSize: '0.75rem', fontWeight: 600 }}>Action #{idx + 1}</span>
            <button style={{ background: 'none', border: 'none', color: '#f87171', cursor: 'pointer', fontSize: '0.7rem' }} onClick={() => removeAction(idx)}>✕ Remove</button>
          </div>
          <Field label="Name"><TextInput value={action.actionName} placeholder="Submit" onChange={(v) => updateAction(idx, 'actionName', v)} /></Field>
          <Field label="Type">
            <Select value={action.actionType} onChange={(v) => updateAction(idx, 'actionType', v)} options={[
              { value: 'CONNECTOR', label: 'Connector (advances flow)' },
              { value: 'LOCAL', label: 'Local (no advance)' },
            ]} />
          </Field>
          <Field label="View / Section" hint="Form displayed for this action">
            <TextInput value={action.viewId} placeholder="Section rule name" onChange={(v) => updateAction(idx, 'viewId', v)} />
          </Field>
          <Field label="Style">
            <Select value={action.style} onChange={(v) => updateAction(idx, 'style', v)} options={[
              { value: 'PRIMARY', label: 'Primary' },
              { value: 'SECONDARY', label: 'Secondary' },
              { value: 'DANGER', label: 'Danger' },
              { value: 'LINK', label: 'Link' },
            ]} />
          </Field>
          <Field label="Validate Rule"><TextInput value={action.validateRule} placeholder="Validate rule name" onChange={(v) => updateAction(idx, 'validateRule', v)} /></Field>
          <Field label="Confirm Message"><TextInput value={action.confirmMessage} placeholder="Are you sure?" onChange={(v) => updateAction(idx, 'confirmMessage', v)} /></Field>
          <ProcessingSteps label="Pre-Processing" steps={action.preProcessing} onChange={(v) => updateAction(idx, 'preProcessing', v)} />
          <ProcessingSteps label="Post-Processing" steps={action.postProcessing} onChange={(v) => updateAction(idx, 'postProcessing', v)} />
        </div>
      ))}
      <button style={{ ...S.deleteBtn, background: '#1e3a5f', borderColor: '#2563eb', color: '#60a5fa', marginTop: '0.5rem' }} onClick={addAction}>+ Add Flow Action</button>
    </div>
  )
}

// ─── Main PropertiesPanel ────────────────────────────────────────────────────

export default function PropertiesPanel({ shape, connector, shapes, validationErrors, flowActions, onUpdateShape, onUpdateConnector, onDeleteShape, onUpdateFlowActions }) {
  // Connector selected
  if (connector) {
    const handleChange = (field, value) => onUpdateConnector?.(connector.id, { [field]: value })
    return (
      <div style={S.panel}>
        <div style={S.title}>🔗 Connector Properties</div>
        <div style={S.group}>
          <div style={S.label}>From → To</div>
          <div style={{ color: '#e2e8f0', fontSize: '0.8rem' }}>
            {shapes?.find((s) => s.id === connector.fromShapeId)?.name || connector.fromShapeId}
            {' → '}
            {shapes?.find((s) => s.id === connector.toShapeId)?.name || connector.toShapeId}
          </div>
        </div>
        <ConnectorFields connector={connector} shapes={shapes} onChange={handleChange} />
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
        <FlowActionsPanel flowActions={flowActions} onUpdateFlowActions={onUpdateFlowActions} />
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

      <Field label="Name">
        <TextInput value={shape.name} onChange={(v) => handleChange('name', v)} />
      </Field>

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
