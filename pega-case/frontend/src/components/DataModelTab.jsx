import React from 'react'

/**
 * Data Model Tab — Properties table (Field Name, Type, ID, Options) + "+ Add Field".
 * Matches Pega Constellation §8.1 Data Model Tab.
 */

const FIELD_TYPES = ['Text', 'Integer', 'Decimal', 'Boolean', 'Date', 'DateTime', 'Picklist', 'Page', 'Page List', 'Text List']

let _fieldCounter = 200

export default function DataModelTab({ properties, onChange }) {

  const addField = () => {
    const newField = {
      id: `f${++_fieldCounter}`,
      fieldName: '',
      type: 'Text',
      options: 'Optional',
    }
    onChange([...properties, newField])
  }

  const updateField = (index, field, value) => {
    const updated = properties.map((p, i) => (i === index ? { ...p, [field]: value } : p))
    onChange(updated)
  }

  const removeField = (index) => {
    onChange(properties.filter((_, i) => i !== index))
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <div>
          <h2 style={{ color: '#f1f5f9', fontWeight: 700, fontSize: '1.1rem', margin: '0 0 0.25rem' }}>Data Model</h2>
          <p style={{ color: '#64748b', fontSize: '0.8rem', margin: 0 }}>Define the properties (fields) for this case type.</p>
        </div>
        <button
          onClick={addField}
          style={{ padding: '0.4rem 1rem', background: '#6366f1', border: 'none', borderRadius: '0.5rem', color: '#fff', fontWeight: 700, cursor: 'pointer', fontSize: '0.8rem' }}
        >+ Add Field</button>
      </div>

      {/* Properties table */}
      <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: '0.75rem', overflow: 'hidden' }}>
        {/* Header */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 2.5rem', gap: '0.5rem', padding: '0.6rem 1rem', background: '#0f172a', borderBottom: '1px solid #334155' }}>
          <span style={thStyle}>Field Name</span>
          <span style={thStyle}>Type</span>
          <span style={thStyle}>ID</span>
          <span style={thStyle}>Options</span>
          <span />
        </div>

        {/* Rows */}
        {properties.length === 0 && (
          <div style={{ padding: '2rem', textAlign: 'center', color: '#64748b', fontSize: '0.85rem' }}>
            No fields defined. Click "+ Add Field" to start building the data model.
          </div>
        )}
        {properties.map((prop, idx) => (
          <div key={prop.id} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 2.5rem', gap: '0.5rem', padding: '0.5rem 1rem', borderBottom: '1px solid #1e293b', alignItems: 'center' }}>
            <input
              value={prop.fieldName}
              onChange={(e) => updateField(idx, 'fieldName', e.target.value)}
              placeholder="PropertyName"
              style={cellInput}
            />
            <select
              value={prop.type}
              onChange={(e) => updateField(idx, 'type', e.target.value)}
              style={{ ...cellInput, cursor: 'pointer' }}
            >
              {FIELD_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
            <span style={{ color: '#64748b', fontSize: '0.75rem', fontFamily: 'monospace' }}>{prop.id}</span>
            <select
              value={prop.options}
              onChange={(e) => updateField(idx, 'options', e.target.value)}
              style={{ ...cellInput, cursor: 'pointer' }}
            >
              <option value="Optional">Optional</option>
              <option value="Required">Required</option>
              <option value="Read-only">Read-only</option>
            </select>
            <button
              onClick={() => removeField(idx)}
              style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', fontSize: '0.85rem', padding: 0 }}
              title="Remove field"
            >✕</button>
          </div>
        ))}
      </div>
    </div>
  )
}

const thStyle = { color: '#94a3b8', fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }

const cellInput = {
  width: '100%', padding: '0.35rem 0.5rem', boxSizing: 'border-box',
  background: '#0f172a', border: '1px solid #334155', borderRadius: '0.25rem',
  color: '#f1f5f9', fontSize: '0.8rem', outline: 'none',
}
