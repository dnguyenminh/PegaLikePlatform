import React from 'react'

/**
 * Renders 9 field component types from Constellation DX field definitions.
 */
const FieldRenderer = ({ field, value, onChange, readOnly }) => {
  const { componentType, propertyPath, label, required, config = {} } = field

  const inputClass = `w-full px-3 py-2 bg-slate-800 border border-slate-600 rounded-lg text-white text-sm
    focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500
    disabled:opacity-50 disabled:cursor-not-allowed`

  const labelEl = (
    <label className="block text-xs font-medium text-slate-400 mb-1">
      {label}{required && <span className="text-red-400 ml-1">*</span>}
    </label>
  )

  switch (componentType) {
    case 'TextField':
      return (
        <div>
          {labelEl}
          <input
            type="text"
            className={inputClass}
            value={value || ''}
            onChange={(e) => onChange(propertyPath, e.target.value)}
            disabled={readOnly || config.readOnly}
            maxLength={config.maxLength}
            placeholder={config.placeholder}
            required={required}
          />
        </div>
      )

    case 'DropdownField':
      return (
        <div>
          {labelEl}
          <select
            className={inputClass}
            value={value || ''}
            onChange={(e) => onChange(propertyPath, e.target.value)}
            disabled={readOnly}
            required={required}
          >
            <option value="">-- Select --</option>
            {(config.options || []).map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.display}</option>
            ))}
          </select>
        </div>
      )

    case 'DatePickerField':
      return (
        <div>
          {labelEl}
          <input
            type="date"
            className={inputClass}
            value={value || ''}
            onChange={(e) => onChange(propertyPath, e.target.value)}
            disabled={readOnly}
            min={config.minDate}
            max={config.maxDate}
            required={required}
          />
        </div>
      )

    case 'CheckboxField':
      return (
        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            id={propertyPath}
            checked={value === (config.trueValue || true)}
            onChange={(e) => onChange(propertyPath, e.target.checked ? (config.trueValue || true) : (config.falseValue || false))}
            disabled={readOnly}
            className="w-4 h-4 rounded border-slate-600 bg-slate-800 text-indigo-500"
          />
          <label htmlFor={propertyPath} className="text-sm text-slate-300">{label}</label>
        </div>
      )

    case 'RadioGroupField':
      return (
        <div>
          {labelEl}
          <div className="space-y-2">
            {(config.options || []).map((opt) => (
              <label key={opt.value} className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name={propertyPath}
                  value={opt.value}
                  checked={value === opt.value}
                  onChange={() => onChange(propertyPath, opt.value)}
                  disabled={readOnly}
                  className="text-indigo-500"
                />
                <span className="text-sm text-slate-300">{opt.display}</span>
              </label>
            ))}
          </div>
        </div>
      )

    case 'CurrencyField':
      return (
        <div>
          {labelEl}
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">
              {config.currencyCode || '$'}
            </span>
            <input
              type="number"
              className={`${inputClass} pl-8`}
              value={value || ''}
              onChange={(e) => onChange(propertyPath, parseFloat(e.target.value))}
              disabled={readOnly}
              step={Math.pow(10, -(config.decimalPlaces || 2))}
              required={required}
            />
          </div>
        </div>
      )

    case 'FileUploadField':
      return (
        <div>
          {labelEl}
          <input
            type="file"
            className={`${inputClass} file:mr-3 file:py-1 file:px-3 file:rounded file:border-0 file:bg-indigo-600 file:text-white file:text-xs`}
            onChange={(e) => onChange(propertyPath, config.multiple ? e.target.files : e.target.files[0])}
            disabled={readOnly}
            accept={(config.allowedTypes || []).join(',')}
            multiple={config.multiple}
          />
        </div>
      )

    case 'RichTextField':
      return (
        <div>
          {labelEl}
          <textarea
            className={`${inputClass} min-h-[120px] resize-y`}
            value={value || ''}
            onChange={(e) => onChange(propertyPath, e.target.value)}
            disabled={readOnly}
            maxLength={config.maxLength}
            required={required}
          />
        </div>
      )

    case 'AutocompleteField':
      return (
        <div>
          {labelEl}
          <input
            type="text"
            className={inputClass}
            value={value || ''}
            onChange={(e) => onChange(propertyPath, e.target.value)}
            disabled={readOnly}
            placeholder={`Search ${label}...`}
            list={`${propertyPath}-list`}
            required={required}
          />
        </div>
      )

    default:
      return (
        <div>
          {labelEl}
          <input
            type="text"
            className={inputClass}
            value={value || ''}
            onChange={(e) => onChange(propertyPath, e.target.value)}
            disabled={readOnly}
          />
        </div>
      )
  }
}

export default FieldRenderer
