import React, { useState, useCallback } from 'react'
import SectionRenderer from './SectionRenderer'

/**
 * DynamicForm — renders a form from SectionDefinition JSON returned by UIEngine.
 * Supports all 5 layout types and 9 field component types.
 */
const DynamicForm = ({ sectionDefinition, initialData = {}, onSubmit, onCancel, readOnly = false }) => {
  const [formData, setFormData] = useState(initialData)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const handleChange = useCallback((propertyPath, value) => {
    const cleanPath = propertyPath.startsWith('.') ? propertyPath.slice(1) : propertyPath
    setFormData((prev) => {
      const next = { ...prev }
      const parts = cleanPath.split('.')
      let current = next
      for (let i = 0; i < parts.length - 1; i++) {
        current[parts[i]] = { ...(current[parts[i]] || {}) }
        current = current[parts[i]]
      }
      current[parts[parts.length - 1]] = value
      return next
    })
    // Clear error on change
    if (errors[cleanPath]) {
      setErrors((prev) => { const e = { ...prev }; delete e[cleanPath]; return e })
    }
  }, [errors])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!onSubmit) return
    setSubmitting(true)
    try {
      await onSubmit(formData)
    } finally {
      setSubmitting(false)
    }
  }

  if (!sectionDefinition) {
    return (
      <div className="p-8 text-center text-slate-500">
        <p>No form definition available.</p>
      </div>
    )
  }

  let layout
  try {
    layout = typeof sectionDefinition.layoutJson === 'string'
      ? JSON.parse(sectionDefinition.layoutJson)
      : sectionDefinition.layout || sectionDefinition.layoutJson
  } catch {
    layout = { type: 'Region', children: [] }
  }

  let actions = []
  try {
    actions = typeof sectionDefinition.actionsJson === 'string'
      ? JSON.parse(sectionDefinition.actionsJson)
      : sectionDefinition.actions || []
  } catch {
    actions = []
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {sectionDefinition.name && (
        <div className="border-b border-slate-700 pb-4">
          <h3 className="text-lg font-semibold text-white">{sectionDefinition.name}</h3>
          {sectionDefinition.description && (
            <p className="text-sm text-slate-400 mt-1">{sectionDefinition.description}</p>
          )}
        </div>
      )}

      <SectionRenderer layout={layout} formData={formData} onChange={handleChange} />

      {Object.keys(errors).length > 0 && (
        <div className="bg-red-900/20 border border-red-700 rounded-lg p-3">
          {Object.entries(errors).map(([field, msg]) => (
            <p key={field} className="text-red-400 text-sm">{field}: {msg}</p>
          ))}
        </div>
      )}

      {!readOnly && (
        <div className="flex items-center justify-end space-x-3 pt-4 border-t border-slate-700">
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 text-sm text-slate-400 hover:text-white transition-colors"
            >
              Cancel
            </button>
          )}
          {actions.filter((a) => a.type === 'FlowAction').map((action) => (
            <button
              key={action.name}
              type="submit"
              disabled={submitting}
              className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors disabled:opacity-50"
            >
              {submitting ? 'Submitting...' : action.name}
            </button>
          ))}
          {actions.length === 0 && onSubmit && (
            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors disabled:opacity-50"
            >
              {submitting ? 'Submitting...' : 'Submit'}
            </button>
          )}
        </div>
      )}
    </form>
  )
}

export default DynamicForm
