import React from 'react'

/**
 * Evaluates visibility conditions for form fields/sections.
 * Supports simple property comparisons and WhenRule references.
 */
const VisibilityWrapper = ({ condition, formData, children }) => {
  if (!condition) return children

  const isVisible = evaluateCondition(condition, formData)
  if (!isVisible) return null

  return children
}

/**
 * Evaluate a visibility condition string against form data.
 * Supports: "property == value", "property != value", "property > value", "!property"
 */
export function evaluateCondition(condition, formData) {
  if (!condition || !formData) return true

  try {
    // Handle negation
    if (condition.startsWith('!')) {
      const prop = condition.slice(1).trim()
      return !getPropertyValue(formData, prop)
    }

    // Handle comparisons
    const operators = ['==', '!=', '>=', '<=', '>', '<']
    for (const op of operators) {
      if (condition.includes(op)) {
        const [left, right] = condition.split(op).map((s) => s.trim())
        const leftVal = getPropertyValue(formData, left)
        const rightVal = parseValue(right)
        return compare(leftVal, op, rightVal)
      }
    }

    // Simple truthy check
    return !!getPropertyValue(formData, condition)
  } catch {
    return true // Default to visible on error
  }
}

function getPropertyValue(data, path) {
  const cleanPath = path.startsWith('.') ? path.slice(1) : path
  return cleanPath.split('.').reduce((obj, key) => obj?.[key], data)
}

function parseValue(val) {
  if (val === 'true') return true
  if (val === 'false') return false
  if (val === 'null') return null
  const num = Number(val)
  if (!isNaN(num)) return num
  return val.replace(/^['"]|['"]$/g, '') // strip quotes
}

function compare(left, op, right) {
  switch (op) {
    case '==': return left == right
    case '!=': return left != right
    case '>': return left > right
    case '<': return left < right
    case '>=': return left >= right
    case '<=': return left <= right
    default: return true
  }
}

export default VisibilityWrapper
