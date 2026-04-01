import { useState } from 'react'

/**
 * Pega Infinity '25 Process Shapes — organized by category.
 * Ref: KB #5773 (docs.pega.com flow-shapes.html)
 */

const GENERAL_SHAPES = [
  { type: 'Start',       icon: '▶',  color: '#22c55e', label: 'Start' },
  { type: 'End',         icon: '⏹',  color: '#ef4444', label: 'End' },
  { type: 'Assignment',  icon: '👤', color: '#6366f1', label: 'Assignment' },
  { type: 'Decision',    icon: '◆',  color: '#f59e0b', label: 'Decision' },
  { type: 'SubProcess',  icon: '☐',  color: '#0ea5e9', label: 'Sub-Process' },
  { type: 'Utility',     icon: '⚙',  color: '#64748b', label: 'Utility' },
  { type: 'Fork',        icon: '⑃',  color: '#8b5cf6', label: 'Split Join' },
  { type: 'SplitForEach',icon: '⇉',  color: '#8b5cf6', label: 'Split for Each' },
  { type: 'Integrator',  icon: '🔌', color: '#0d9488', label: 'Integrator' },
  { type: 'Swimlane',    icon: '≡',  color: '#475569', label: 'Swimlane' },
  { type: 'Annotation',  icon: '📝', color: '#94a3b8', label: 'Annotation' },
]

const AUTOMATION_SHAPES = [
  { type: 'Approval',         icon: '✅', color: '#16a34a', label: 'Approval' },
  { type: 'SendEmail',        icon: '📧', color: '#f97316', label: 'Send Email' },
  { type: 'SendNotification', icon: '🔔', color: '#f97316', label: 'Send Notification' },
  { type: 'CreateCase',       icon: '📋', color: '#6366f1', label: 'Create Case' },
  { type: 'RunDataTransform', icon: '🔄', color: '#0ea5e9', label: 'Run Data Transform' },
  { type: 'ChangeToStage',    icon: '⏭',  color: '#8b5cf6', label: 'Change to Stage' },
  { type: 'ChangeNextStage',  icon: '⏩', color: '#8b5cf6', label: 'Change Next Stage' },
  { type: 'ChangePrevStage',  icon: '⏪', color: '#8b5cf6', label: 'Change Prev Stage' },
  { type: 'Wait',             icon: '⏳', color: '#a855f7', label: 'Wait' },
  { type: 'PostToPulse',      icon: '💬', color: '#ec4899', label: 'Post to Pulse' },
  { type: 'AttachContent',    icon: '📎', color: '#64748b', label: 'Attach Content' },
  { type: 'CreatePDF',        icon: '📄', color: '#dc2626', label: 'Create PDF' },
  { type: 'GenerateDocument', icon: '📃', color: '#dc2626', label: 'Generate Document' },
  { type: 'SearchDuplicates', icon: '🔍', color: '#f59e0b', label: 'Search Duplicates' },
  { type: 'UpdateCase',       icon: '✏️', color: '#6366f1', label: 'Update a Case' },
  { type: 'PushNotification', icon: '📱', color: '#f97316', label: 'Push Notification' },
  { type: 'LoadDataPage',     icon: '📥', color: '#0ea5e9', label: 'Load Data Page' },
  { type: 'SaveDataPage',     icon: '📤', color: '#0ea5e9', label: 'Save Data Page' },
  { type: 'RunInBackground',  icon: '⚡', color: '#64748b', label: 'Run in Background' },
  { type: 'Agent',            icon: '🤖', color: '#7c3aed', label: 'Agent (GenAI)' },
  { type: 'GenAIConnect',     icon: '🧠', color: '#7c3aed', label: 'GenAI Connect' },
  { type: 'Questionnaire',    icon: '❓', color: '#0d9488', label: 'Questionnaire' },
]

const CONVERSATION_SHAPES = [
  { type: 'AskQuestion',      icon: '❔', color: '#0ea5e9', label: 'Ask a Question' },
  { type: 'SendMessage',      icon: '💭', color: '#0ea5e9', label: 'Send a Message' },
  { type: 'ConversationFlow', icon: '🗨️', color: '#0ea5e9', label: 'Conversation Flow' },
  { type: 'CustomEvent',      icon: '⚡', color: '#0ea5e9', label: 'Custom Event' },
]

const SYSTEM_SHAPES = [
  { type: 'Ticket',       icon: '🎫', color: '#d97706', label: 'Ticket' },
  { type: 'PersistCase',  icon: '💾', color: '#64748b', label: 'Persist Case' },
]

export const SHAPE_CATEGORIES = [
  { id: 'general',      label: 'General',       shapes: GENERAL_SHAPES },
  { id: 'automations',  label: 'Automations',   shapes: AUTOMATION_SHAPES },
  { id: 'conversation', label: 'Conversation',  shapes: CONVERSATION_SHAPES },
  { id: 'system',       label: 'System',        shapes: SYSTEM_SHAPES },
]

export const ALL_SHAPES = [...GENERAL_SHAPES, ...AUTOMATION_SHAPES, ...CONVERSATION_SHAPES, ...SYSTEM_SHAPES]
export const SHAPE_TYPES = ALL_SHAPES

const S = {
  panel: { width: 220, background: '#1e293b', borderRight: '1px solid #334155', padding: '0.75rem', overflowY: 'auto', flexShrink: 0 },
  catHeader: { color: '#94a3b8', fontSize: '0.65rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '0.75rem', marginBottom: '0.35rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.35rem', userSelect: 'none' },
  chevron: { fontSize: '0.55rem', transition: 'transform 0.15s' },
  item: { display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.35rem 0.5rem', marginBottom: '0.15rem', borderRadius: '0.375rem', cursor: 'grab', userSelect: 'none', border: '1px solid transparent', transition: 'all 0.15s' },
  icon: { fontSize: '0.9rem', width: 22, textAlign: 'center', flexShrink: 0 },
  label: { color: '#e2e8f0', fontSize: '0.75rem', fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
}

export default function ShapePalette({ onDragStart }) {
  const [hoveredType, setHoveredType] = useState(null)
  const [collapsed, setCollapsed] = useState({})
  const toggle = (catId) => setCollapsed((p) => ({ ...p, [catId]: !p[catId] }))

  return (
    <div style={S.panel}>
      {SHAPE_CATEGORIES.map((cat) => (
        <div key={cat.id}>
          <div style={S.catHeader} onClick={() => toggle(cat.id)}>
            <span style={{ ...S.chevron, transform: collapsed[cat.id] ? 'rotate(-90deg)' : 'rotate(0deg)' }}>▾</span>
            {cat.label} ({cat.shapes.length})
          </div>
          {!collapsed[cat.id] && cat.shapes.map((shape) => (
            <div key={shape.type} style={{ ...S.item, background: hoveredType === shape.type ? '#334155' : 'transparent', borderColor: hoveredType === shape.type ? shape.color + '60' : 'transparent' }}
              draggable
              onDragStart={(e) => { e.dataTransfer.setData('application/bpm-shape', JSON.stringify(shape)); onDragStart?.(shape) }}
              onMouseEnter={() => setHoveredType(shape.type)}
              onMouseLeave={() => setHoveredType(null)}>
              <span style={{ ...S.icon, color: shape.color }}>{shape.icon}</span>
              <span style={S.label}>{shape.label}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
