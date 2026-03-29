import React, { useState } from 'react';

/**
 * SemanticFormRenderer — Recursion Engine that auto-renders UI Forms from JSON UI Schema.
 * Reads JSON UI Schema metadata → renders Tabs → Sections → Fields.
 *
 * Props:
 *   schema  — JsonNode with { tabs: [{ id, label, sections: [{ id, title, fields }] }] }
 *   data    — current form data object (flat or nested via dot-notation keys)
 *   onChange — callback(updatedData) when any field changes
 *
 * Supports control types: TextInput, TextArea, NumberInput, DatePicker, Dropdown,
 *   Checkbox, RadioGroup, CodeEditor, PropertyPicker, RuleReference, ArrayEditor
 *
 * Requirements: C16.1, C16.4
 */

// ── Deep get/set helpers for dot-notation paths ──

const deepGet = (obj, path) => {
  if (!path || !obj) return undefined;
  return path.split('.').reduce((acc, part) => acc && acc[part], obj);
};

const deepSet = (obj, path, value) => {
  if (!obj || !path) return obj;
  const clone = JSON.parse(JSON.stringify(obj));
  const parts = path.split('.');
  let cur = clone;
  for (let i = 0; i < parts.length - 1; i++) {
    if (!cur[parts[i]] || typeof cur[parts[i]] !== 'object') cur[parts[i]] = {};
    cur = cur[parts[i]];
  }
  cur[parts[parts.length - 1]] = value;
  return clone;
};

// ── Control type renderers ──

const CONTROL_MAP = {
  TextInput:       TextInputControl,
  TextArea:        TextAreaControl,
  NumberInput:     NumberInputControl,
  DatePicker:      DatePickerControl,
  DateTimePicker:  DateTimePickerControl,
  TimePicker:      TimePickerControl,
  Dropdown:        DropdownControl,
  Checkbox:        CheckboxControl,
  Toggle:          ToggleControl,
  RadioGroup:      RadioGroupControl,
  CodeEditor:      CodeEditorControl,
  PropertyPicker:  PropertyPickerControl,
  RuleReference:   RuleReferenceControl,
  ArrayEditor:     ArrayEditorControl,
  RepeatingGrid:   RepeatingGridControl,
  DataReferencePicker: DataReferencePickerControl,
  CurrencyInput:   CurrencyInputControl,
  FileUpload:      FileUploadControl,
  // Legacy type aliases from pega-ui schemas
  string:   TextInputControl,
  textarea: TextAreaControl,
  number:   NumberInputControl,
  boolean:  CheckboxControl,
  select:   DropdownControl,
  code:     CodeEditorControl,
};

const INPUT_CLS = 'w-full p-2 text-sm border border-slate-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white text-slate-900';

function TextInputControl({ value, onValueChange, field }) {
  return <input type="text" value={value ?? ''} onChange={e => onValueChange(e.target.value)} className={INPUT_CLS} placeholder={field.placeholder || ''} />;
}

function TextAreaControl({ value, onValueChange, field }) {
  return <textarea value={value ?? ''} onChange={e => onValueChange(e.target.value)} className={`${INPUT_CLS} min-h-[80px] resize-y`} placeholder={field.placeholder || ''} />;
}

function NumberInputControl({ value, onValueChange }) {
  return <input type="number" value={value ?? ''} onChange={e => onValueChange(e.target.value === '' ? undefined : Number(e.target.value))} className={INPUT_CLS} />;
}

function DatePickerControl({ value, onValueChange }) {
  return <input type="date" value={value ?? ''} onChange={e => onValueChange(e.target.value)} className={INPUT_CLS} />;
}

function DropdownControl({ value, onValueChange, field }) {
  const opts = field.options || [];
  return (
    <select value={value ?? ''} onChange={e => onValueChange(e.target.value)} className={INPUT_CLS}>
      <option value="" disabled>-- Select --</option>
      {opts.map(o => {
        const val = typeof o === 'object' ? o.value : o;
        const lbl = typeof o === 'object' ? o.label : o;
        return <option key={val} value={val}>{lbl}</option>;
      })}
    </select>
  );
}

function CheckboxControl({ value, onValueChange, field }) {
  return (
    <label className="inline-flex items-center gap-2 cursor-pointer">
      <input type="checkbox" checked={!!value} onChange={e => onValueChange(e.target.checked)} className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
      <span className="text-sm text-slate-600">{value ? 'Enabled' : 'Disabled'}</span>
    </label>
  );
}

function RadioGroupControl({ value, onValueChange, field }) {
  const opts = field.options || [];
  return (
    <div className="flex flex-wrap gap-4">
      {opts.map(o => {
        const val = typeof o === 'object' ? o.value : o;
        const lbl = typeof o === 'object' ? o.label : o;
        return (
          <label key={val} className="inline-flex items-center gap-1.5 cursor-pointer text-sm text-slate-700">
            <input type="radio" name={field.name} value={val} checked={value === val} onChange={() => onValueChange(val)} className="text-blue-600 focus:ring-blue-500" />
            {lbl}
          </label>
        );
      })}
    </div>
  );
}

function CodeEditorControl({ value, onValueChange, field }) {
  return (
    <textarea
      value={value ?? ''}
      onChange={e => onValueChange(e.target.value)}
      className="w-full min-h-[120px] p-3 font-mono text-sm bg-slate-900 text-slate-100 border border-slate-700 rounded focus:ring-2 focus:ring-blue-500 outline-none resize-y"
      spellCheck={false}
      placeholder={field.placeholder || '// code here'}
    />
  );
}

function PropertyPickerControl({ value, onValueChange }) {
  return <input type="text" value={value ?? ''} onChange={e => onValueChange(e.target.value)} className={INPUT_CLS} placeholder=".PropertyName" />;
}

function RuleReferenceControl({ value, onValueChange }) {
  return <input type="text" value={value ?? ''} onChange={e => onValueChange(e.target.value)} className={INPUT_CLS} placeholder="ClassName.RuleName" />;
}

function ArrayEditorControl({ value, onValueChange, field }) {
  const items = Array.isArray(value) ? value : [];
  const addItem = () => onValueChange([...items, '']);
  const removeItem = idx => onValueChange(items.filter((_, i) => i !== idx));
  const updateItem = (idx, v) => { const next = [...items]; next[idx] = v; onValueChange(next); };

  return (
    <div className="space-y-2">
      {items.map((item, idx) => (
        <div key={idx} className="flex items-center gap-2">
          <input type="text" value={item} onChange={e => updateItem(idx, e.target.value)} className={`${INPUT_CLS} flex-1`} />
          <button type="button" onClick={() => removeItem(idx)} className="text-red-500 hover:text-red-700 text-sm font-bold px-2">✕</button>
        </div>
      ))}
      <button type="button" onClick={addItem} className="text-sm text-blue-600 hover:text-blue-800 font-medium">+ Add Item</button>
    </div>
  );
}

function DateTimePickerControl({ value, onValueChange }) {
  return <input type="datetime-local" value={value ?? ''} onChange={e => onValueChange(e.target.value)} className={INPUT_CLS} />;
}

function TimePickerControl({ value, onValueChange }) {
  return <input type="time" value={value ?? ''} onChange={e => onValueChange(e.target.value)} className={INPUT_CLS} />;
}

function ToggleControl({ value, onValueChange }) {
  return (
    <button type="button" onClick={() => onValueChange(!value)}
      className={`relative w-10 h-5 rounded-full transition-colors ${value ? 'bg-blue-600' : 'bg-slate-300'}`}>
      <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${value ? 'left-5' : 'left-0.5'}`} />
    </button>
  );
}

function CurrencyInputControl({ value, onValueChange, field }) {
  return (
    <div className="flex items-center gap-1">
      <span className="text-sm text-slate-500">{field.currency || '$'}</span>
      <input type="number" step="0.01" value={value ?? ''} onChange={e => onValueChange(e.target.value === '' ? undefined : Number(e.target.value))} className={INPUT_CLS} />
    </div>
  );
}

function FileUploadControl({ value, onValueChange, field }) {
  return <input type="file" accept={field.accept || '*'} onChange={e => onValueChange(e.target.files?.[0]?.name || '')} className="text-sm text-slate-600" />;
}

function DataReferencePickerControl({ value, onValueChange, field }) {
  return <input type="text" value={value ?? ''} onChange={e => onValueChange(e.target.value)} className={INPUT_CLS} placeholder={field.placeholder || 'Search data reference...'} />;
}

function RepeatingGridControl({ value, onValueChange, field }) {
  const rows = Array.isArray(value) ? value : [];
  const cols = field.columns || [{ key: 'value', label: 'Value' }];
  const addRow = () => onValueChange([...rows, Object.fromEntries(cols.map(c => [c.key, '']))]);
  const removeRow = idx => onValueChange(rows.filter((_, i) => i !== idx));
  const updateCell = (idx, key, v) => { const next = [...rows]; next[idx] = { ...next[idx], [key]: v }; onValueChange(next); };

  return (
    <div className="space-y-2">
      <table className="w-full text-sm border border-slate-200 rounded">
        <thead>
          <tr className="bg-slate-50">{cols.map(c => <th key={c.key} className="px-2 py-1 text-left text-xs font-semibold text-slate-600 border-b">{c.label}</th>)}<th className="w-8" /></tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => (
            <tr key={idx}>
              {cols.map(c => <td key={c.key} className="px-1 py-0.5"><input type="text" value={row[c.key] ?? ''} onChange={e => updateCell(idx, c.key, e.target.value)} className={`${INPUT_CLS} text-xs`} /></td>)}
              <td><button type="button" onClick={() => removeRow(idx)} className="text-red-500 text-xs px-1">✕</button></td>
            </tr>
          ))}
        </tbody>
      </table>
      <button type="button" onClick={addRow} className="text-sm text-blue-600 hover:text-blue-800 font-medium">+ Add Row</button>
    </div>
  );
}

// ── Field renderer ──

function FormField({ field, value, onFieldChange }) {
  const control = field.control || field.type || 'TextInput';
  const Control = CONTROL_MAP[control] || TextInputControl;

  return (
    <div className={`flex flex-col gap-1 ${field.fullWidth ? 'col-span-1 md:col-span-2' : 'col-span-1'}`}>
      <div className="flex items-center justify-between">
        <label className="text-xs font-semibold text-slate-700">
          {field.label}{field.required && <span className="text-red-500 ml-0.5">*</span>}
        </label>
        {field.helpText && <span className="text-[11px] text-slate-400 truncate max-w-[50%]" title={field.helpText}>{field.helpText}</span>}
      </div>
      <Control value={value} onValueChange={v => onFieldChange(field.name, v)} field={field} />
    </div>
  );
}

// ── Section renderer ──

function FormSection({ section, data, onFieldChange }) {
  const [collapsed, setCollapsed] = useState(false);
  return (
    <div className="bg-white border border-slate-200 rounded-lg shadow-sm">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-100 cursor-pointer bg-slate-50 hover:bg-slate-100 rounded-t-lg" onClick={() => setCollapsed(!collapsed)}>
        <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wide">{section.title}</h3>
        <span className="text-slate-400 text-xs">{collapsed ? '▼' : '▲'}</span>
      </div>
      {!collapsed && (
        <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
          {(section.fields || []).map((field, idx) => (
            <FormField key={field.name || idx} field={field} value={deepGet(data, field.name)} onFieldChange={onFieldChange} />
          ))}
        </div>
      )}
    </div>
  );
}

// ── Main component ──

export default function SemanticFormRenderer({ schema, data, onChange }) {
  const [activeTab, setActiveTab] = useState(schema?.tabs?.[0]?.id || '');

  if (!schema?.tabs?.length) {
    return <div className="p-4 text-red-500">Invalid or empty UI Schema.</div>;
  }

  const handleFieldChange = (path, value) => {
    onChange(deepSet(data || {}, path, value));
  };

  const currentTab = schema.tabs.find(t => t.id === activeTab);

  return (
    <div className="flex flex-col h-full bg-slate-50 w-full max-w-5xl mx-auto">
      {/* Tab bar */}
      <div className="flex items-center gap-1 border-b border-slate-300 bg-white px-4 pt-2">
        {schema.tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 text-sm font-semibold border-b-2 transition-colors ${
              activeTab === tab.id
                ? 'border-blue-700 text-blue-800 bg-blue-50/50'
                : 'border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Sections */}
      <div className="flex-1 overflow-y-auto p-5 space-y-5">
        {currentTab?.sections?.map((section, idx) => (
          <FormSection key={section.id || idx} section={section} data={data || {}} onFieldChange={handleFieldChange} />
        ))}
      </div>
    </div>
  );
}

export { SemanticFormRenderer, deepGet, deepSet };
