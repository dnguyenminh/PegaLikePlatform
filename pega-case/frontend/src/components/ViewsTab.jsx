import React, { useState } from 'react'

/**
 * Views Tab — Form Builder placeholder with drag-and-drop concept.
 * Configures which fields (Read-only, Required, Optional) display at which Step.
 * Matches Pega Constellation §8.1 Views Tab.
 */

export default function ViewsTab({ views, properties, onChange }) {
  const [selectedView, setSelectedView] = useState(null)

  const addView = () => {
    const newView = {
      id: `v${Date.now()}`,
      name: `View ${views.length + 1}`,
      type: 'PERFORM',
      fields: [],
    }
    onChange([...views, newView])
    setSelectedView(newView.id)
  }

  const removeView = (id) => {
    onChange(views.filter(v => v.id !== id))
    if (selectedView === id) setSelectedView(null)
  }

  const toggleField = (viewId, fieldId) => {
    onChange(views.map(v => {
      if (v.id !== viewId) return v
      const exists = v.fields.find(f => f.fieldId === fieldId)
      if (exists) {
        return { ...v, fields: v.fields.filter(f => f.fieldId !== fieldId) }
      }
      return { ...v, fields: [...v.fields, { fieldId, mode: 'Required' }] }
    }))
  }

  const updateFieldMode = (viewId, fieldId, mode) => {
    onChange(views.map(v => {
      if (v.id !== viewId) return v
      return { ...v, fields: v.fields.map(f => f.fieldId === fieldId ? { ...f, mode } : f) }
    }))
  }

  const activeView = views.find(v => v.id === selectedView)

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <div>
          <h2 style={{ color: '#f1f5f9', fontWeight: 700, fontSize: '1.1rem', margin: '0 0 0.25rem' }}>Views</h2>
          <p style={{ color: '#64748b', fontSize: '0.8rem', margin: 0 }}>Configure UI forms displayed at each step. Drag fields to build views.</p>
        </div>
        <button onClick={addView} style={{ padding: '0.4rem 1rem', background: '#6366f1', border: 'none', borderRadius: '0.5rem', color: '#fff', fontWeight: 700, cursor: 'pointer', fontSize: '0.8rem' }}>+ Add View</button>
      </div>

      <div style={{ display: 'flex', gap: '1rem', minHeight: '300px' }}>
        {/* View list */}
        <div style={{ width: '200px', flex: '0 0 auto' }}>
          {views.length === 0 && (
            <div style={{ padding: '1.5rem', textAlign: 'center', color: '#64748b', fontSize: '0.8rem', border: '1px dashed #334155', borderRadius: '0.5rem' }}>
              No views yet. Click "+ Add View" to create a form.
            </div>
          )}
          {views.map(v => (
            <div
              key={v.id}
              onClick={() => setSelectedView(v.id)}
              style={{
                padding: '0.6rem 0.75rem', marginBottom: '0.35rem', borderRadius: '0.375rem', cursor: 'pointer',
                background: selectedView === v.id ? '#6366f120' : '#1e293b',
                border: `1px solid ${selectedView === v.id ? '#6366f1' : '#334155'}`,
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              }}
            >
              <div>
                <div style={{ color: '#f1f5f9', fontSize: '0.8rem', fontWeight: 600 }}>{v.name}</div>
                <div style={{ color: '#64748b', fontSize: '0.65rem' }}>{v.type} · {v.fields.length} fields</div>
              </div>
              <button onClick={(e) => { e.stopPropagation(); removeView(v.id) }} style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', fontSize: '0.8rem' }}>✕</button>
            </div>
          ))}
        </div>

        {/* Form builder area */}
        <div style={{ flex: 1, background: '#1e293b', border: '1px solid #334155', borderRadius: '0.75rem', padding: '1rem' }}>
          {!activeView ? (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#64748b', fontSize: '0.85rem' }}>
              Select a view to configure its fields
            </div>
          ) : (
            <div>
              <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ color: '#f1f5f9', fontWeight: 700, fontSize: '0.95rem', margin: 0 }}>🖼 {activeView.name}</h3>
                <select
                  value={activeView.type}
                  onChange={(e) => onChange(views.map(v => v.id === activeView.id ? { ...v, type: e.target.value } : v))}
                  style={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '0.25rem', color: '#f1f5f9', fontSize: '0.75rem', padding: '0.3rem 0.5rem' }}
                >
                  <option value="PERFORM">Perform</option>
                  <option value="REVIEW">Review</option>
                  <option value="CONFIRM">Confirm</option>
                  <option value="NEW">New</option>
                </select>
              </div>

              <p style={{ color: '#64748b', fontSize: '0.75rem', margin: '0 0 0.75rem' }}>Toggle fields to include in this view:</p>

              {properties.map(prop => {
                const viewField = activeView.fields.find(f => f.fieldId === prop.id)
                const included = !!viewField
                return (
                  <div key={prop.id} style={{
                    display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.4rem 0.5rem',
                    borderBottom: '1px solid #0f172a',
                  }}>
                    <input type="checkbox" checked={included} onChange={() => toggleField(activeView.id, prop.id)} style={{ accentColor: '#6366f1' }} />
                    <span style={{ color: '#e2e8f0', fontSize: '0.8rem', flex: 1 }}>{prop.fieldName || prop.id}</span>
                    <span style={{ color: '#64748b', fontSize: '0.7rem', width: '60px' }}>{prop.type}</span>
                    {included && (
                      <select
                        value={viewField.mode}
                        onChange={(e) => updateFieldMode(activeView.id, prop.id, e.target.value)}
                        style={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '0.25rem', color: '#f1f5f9', fontSize: '0.7rem', padding: '0.2rem 0.4rem' }}
                      >
                        <option value="Required">Required</option>
                        <option value="Optional">Optional</option>
                        <option value="Read-only">Read-only</option>
                      </select>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
