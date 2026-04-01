import React, { useState } from 'react'
import { RuleDesignerShell } from '../../../../pega-ui/frontend/src/studio/components/RuleDesignerShell'

const FORMATS = ['REGEX', 'WHEN_RULE', 'RANGE']

const DEFAULT_PAYLOAD = {
  validationItems: [],
}

const emptyItem = () => ({ property: '', format: 'REGEX', pattern: '', errorMessageKey: '' })

const ValidationEditor = ({ payload, setPayload }) => {
  const items = payload.validationItems || []

  const update = (idx, field, value) => {
    const next = items.map((it, i) => i === idx ? { ...it, [field]: value } : it)
    setPayload({ ...payload, validationItems: next })
  }

  const add = () => setPayload({ ...payload, validationItems: [...items, emptyItem()] })

  const remove = (idx) => setPayload({ ...payload, validationItems: items.filter((_, i) => i !== idx) })

  return (
    <div data-testid="validation-designer-form" style={{ padding: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h3 style={{ margin: 0, color: '#1e293b', fontSize: '0.95rem' }}>Validation Items</h3>
        <button data-testid="add-validation-button" onClick={add} style={S.btnPri}>+ Add Validation</button>
      </div>

      <table data-testid="validation-table" style={S.table}>
        <thead>
          <tr>{['Property', 'Format', 'Pattern / Rule', 'Error Message', ''].map(h => <th key={h} style={S.th}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {items.length === 0 ? (
            <tr><td colSpan={5} style={{ ...S.td, textAlign: 'center', color: '#94a3b8' }}>No validation items. Click "Add Validation" to start.</td></tr>
          ) : items.map((item, i) => (
            <tr key={i} style={S.tr}>
              <td style={S.td}>
                <input style={S.input} value={item.property} onChange={e => update(i, 'property', e.target.value)}
                  placeholder=".PropertyPath" />
              </td>
              <td style={S.td}>
                <select style={S.input} value={item.format} onChange={e => update(i, 'format', e.target.value)}>
                  {FORMATS.map(f => <option key={f} value={f}>{f}</option>)}
                </select>
              </td>
              <td style={S.td}>
                <input style={S.input} value={item.pattern || item.rule || ''} onChange={e => update(i, 'pattern', e.target.value)}
                  placeholder={item.format === 'REGEX' ? 'Regex pattern' : item.format === 'WHEN_RULE' ? 'When Rule ID' : 'min,max'} />
              </td>
              <td style={S.td}>
                <input style={S.input} value={item.errorMessageKey} onChange={e => update(i, 'errorMessageKey', e.target.value)}
                  placeholder="Error message key" />
              </td>
              <td style={S.td}>
                <button onClick={() => remove(i)} style={S.link} title="Remove">✕</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function ValidationRuleDesigner() {
  return (
    <RuleDesignerShell
      ruleType="Rule-Obj-Validate"
      defaultPayload={DEFAULT_PAYLOAD}
      renderUI={(payload, setPayload) => <ValidationEditor payload={payload} setPayload={setPayload} />}
    />
  )
}

const S = {
  btnPri: { padding: '0.4rem 0.8rem', background: '#2563eb', border: 'none', borderRadius: '0.375rem', color: '#fff', cursor: 'pointer', fontSize: '0.78rem', fontWeight: 600 },
  link: { background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 700 },
  table: { width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' },
  th: { textAlign: 'left', padding: '0.5rem 0.75rem', color: '#64748b', borderBottom: '1px solid #e2e8f0', fontSize: '0.72rem', textTransform: 'uppercase', fontWeight: 600 },
  tr: { borderBottom: '1px solid #f1f5f9' },
  td: { padding: '0.4rem 0.5rem' },
  input: { width: '100%', padding: '0.35rem 0.5rem', border: '1px solid #cbd5e1', borderRadius: '0.25rem', fontSize: '0.8rem', color: '#1e293b' },
}
