import React from 'react'
import FieldRenderer from './FieldRenderer'
import VisibilityWrapper from './VisibilityWrapper'

/**
 * Renders 5 layout types from LayoutNode definitions.
 */
const SectionRenderer = ({ layout, formData, onChange }) => {
  if (!layout) return null

  const { type, children = [], ...config } = layout

  switch (type) {
    case 'GridLayout':
      return (
        <div
          className="grid gap-4"
          style={{ gridTemplateColumns: `repeat(${config.columns || 2}, minmax(0, 1fr))` }}
        >
          {children.map((child, i) => (
            <RenderChild key={i} node={child} formData={formData} onChange={onChange} />
          ))}
        </div>
      )

    case 'ColumnLayout':
      return (
        <div className="flex flex-col space-y-4" style={{ width: config.width || '100%' }}>
          {children.map((child, i) => (
            <RenderChild key={i} node={child} formData={formData} onChange={onChange} />
          ))}
        </div>
      )

    case 'TabLayout':
      return <TabLayoutRenderer tabs={config.tabs || []} formData={formData} onChange={onChange} />

    case 'RepeatLayout':
      return (
        <RepeatLayoutRenderer
          pageListProperty={config.pageListProperty}
          itemTemplate={config.itemTemplate || []}
          formData={formData}
          onChange={onChange}
          allowAdd={config.allowAdd}
          allowDelete={config.allowDelete}
        />
      )

    case 'DynamicContainerLayout':
      return (
        <div className="border border-dashed border-slate-600 rounded-lg p-4 text-slate-500 text-sm">
          Dynamic: {config.sectionName}
        </div>
      )

    // Fallback: Region (Pega's default container)
    case 'Region':
    default:
      return (
        <div className="space-y-4">
          {children.map((child, i) => (
            <RenderChild key={i} node={child} formData={formData} onChange={onChange} />
          ))}
        </div>
      )
  }
}

const RenderChild = ({ node, formData, onChange }) => {
  if (!node) return null

  // Field reference
  if (node.type === 'FieldReference' || node.componentType) {
    return (
      <VisibilityWrapper condition={node.visibilityCondition} formData={formData}>
        <FieldRenderer
          field={node}
          value={getNestedValue(formData, node.propertyPath)}
          onChange={onChange}
          readOnly={node.readOnly}
        />
      </VisibilityWrapper>
    )
  }

  // Embedded section or layout
  return <SectionRenderer layout={node} formData={formData} onChange={onChange} />
}

const TabLayoutRenderer = ({ tabs, formData, onChange }) => {
  const [activeTab, setActiveTab] = React.useState(0)
  return (
    <div>
      <div className="flex border-b border-slate-700 mb-4">
        {tabs.map((tab, i) => (
          <button
            key={tab.id || i}
            onClick={() => setActiveTab(i)}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              activeTab === i
                ? 'text-indigo-400 border-b-2 border-indigo-400'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="space-y-4">
        {(tabs[activeTab]?.children || []).map((child, i) => (
          <RenderChild key={i} node={child} formData={formData} onChange={onChange} />
        ))}
      </div>
    </div>
  )
}

const RepeatLayoutRenderer = ({ pageListProperty, itemTemplate, formData, onChange, allowAdd, allowDelete }) => {
  const items = getNestedValue(formData, pageListProperty) || []
  return (
    <div className="space-y-3">
      {items.map((item, idx) => (
        <div key={idx} className="border border-slate-700 rounded-lg p-4 relative">
          {allowDelete && (
            <button
              onClick={() => {
                const newItems = items.filter((_, i) => i !== idx)
                onChange(pageListProperty, newItems)
              }}
              className="absolute top-2 right-2 text-red-400 hover:text-red-300 text-xs"
            >
              ✕
            </button>
          )}
          {itemTemplate.map((field, i) => (
            <RenderChild key={i} node={field} formData={item} onChange={(path, val) => {
              const newItems = [...items]
              newItems[idx] = { ...newItems[idx], [path]: val }
              onChange(pageListProperty, newItems)
            }} />
          ))}
        </div>
      ))}
      {allowAdd && (
        <button
          onClick={() => onChange(pageListProperty, [...items, {}])}
          className="w-full py-2 border border-dashed border-slate-600 rounded-lg text-slate-400 hover:text-white hover:border-slate-400 text-sm transition-colors"
        >
          + Add Item
        </button>
      )}
    </div>
  )
}

function getNestedValue(data, path) {
  if (!data || !path) return undefined
  const cleanPath = path.startsWith('.') ? path.slice(1) : path
  return cleanPath.split('.').reduce((obj, key) => obj?.[key], data)
}

export default SectionRenderer
