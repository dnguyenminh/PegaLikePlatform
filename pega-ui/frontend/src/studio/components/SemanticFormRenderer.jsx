import React, { useState } from 'react';

// =======================
// UTILS FOR NESTED OBJECTS
// =======================
const deepGet = (obj, path) => {
  if (!path || !obj) return undefined;
  return path.split('.').reduce((acc, part) => acc && acc[part], obj);
};

const deepSet = (obj, path, value) => {
  if (!obj || !path) return obj;
  const parts = path.split('.');
  
  // Create a deep copy using JSON stringify/parse to avoid mutating original state 
  // (Safe enough for rule payloads which are pure JSON)
  const newObj = JSON.parse(JSON.stringify(obj)); 
  
  let current = newObj;
  for (let i = 0; i < parts.length - 1; i++) {
    if (!current[parts[i]] || typeof current[parts[i]] !== 'object') {
      current[parts[i]] = {};
    }
    current = current[parts[i]];
  }
  current[parts[parts.length - 1]] = value;
  return newObj;
};

// =======================
// CORE FORM ENGINE
// =======================

export const SemanticFormRenderer = ({ schema, payload, setPayload }) => {
  const [activeTab, setActiveTab] = useState(schema.tabs[0]?.id || '');
  
  if (!schema || !schema.tabs || schema.tabs.length === 0) {
    return <div className="p-4 text-red-500">Invalid Semantic UI Schema provided.</div>;
  }

  const handleFieldChange = (path, value) => {
    const updatedPayload = deepSet(payload, path, value);
    setPayload(updatedPayload);
  };

  const currentTabObj = schema.tabs.find(t => t.id === activeTab);

  return (
    <div className="flex flex-col h-full bg-slate-50 overflow-hidden w-full max-w-6xl mx-auto shadow-sm border-l border-r border-slate-200">
      
      {/* TABS NAVIGATION */}
      <div className="flex items-center gap-1 border-b border-slate-300 bg-white px-4 pt-3">
        {schema.tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-5 py-2.5 text-sm font-semibold border-b-2 transition-all ${
              activeTab === tab.id
                ? 'border-blue-700 text-blue-800 bg-blue-50/50'
                : 'border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TABS CONTENT AREA */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/80">
        {currentTabObj && currentTabObj.sections.map((section, idx) => (
          <FormSection 
            key={section.id || idx} 
            section={section} 
            payload={payload} 
            onChange={handleFieldChange} 
          />
        ))}
      </div>
    </div>
  );
};

// =======================
// SECTION RENDERER
// =======================
const FormSection = ({ section, payload, onChange }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className="bg-white border text-slate-800 border-slate-200 rounded-lg shadow-sm">
      <div 
        className="flex items-center justify-between px-5 py-3 border-b border-slate-100 cursor-pointer bg-slate-50/50 hover:bg-slate-100 transition-colors rounded-t-lg"
        onClick={() => setIsCollapsed(!isCollapsed)}
      >
        <h3 className="text-sm font-bold text-slate-700 tracking-wide uppercase">{section.title}</h3>
        <span className="text-slate-400 text-xs">{isCollapsed ? '▼ Show' : '▲ Hide'}</span>
      </div>
      
      {!isCollapsed && (
        <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
          {section.fields?.map((field, idx) => (
            <div key={field.name || idx} className={`${field.fullWidth ? 'col-span-1 md:col-span-2' : 'col-span-1'}`}>
              <FormField field={field} value={deepGet(payload, field.name)} onChange={onChange} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// =======================
// FIELD RENDERER
// =======================
const FormField = ({ field, value, onChange }) => {
  const handleChange = (val) => {
    onChange(field.name, val);
  };

  const baseInputClass = "w-full p-2.5 text-sm border border-slate-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow bg-white text-slate-900 placeholder-slate-400";
  
  return (
    <div className="flex flex-col gap-1.5 flex-1 w-full">
      <div className="flex items-center justify-between">
        <label className="text-[13px] font-semibold text-slate-700 flex items-center gap-1">
          {field.label}
          {field.required && <span className="text-red-500 mt-1">*</span>}
        </label>
        {field.helpText && (
          <span className="text-[11px] text-slate-400 max-w-[50%] truncate" title={field.helpText}>
            {field.helpText}
          </span>
        )}
      </div>

      {field.type === 'string' && (
        <input 
          type="text" 
          value={value === undefined ? '' : value} 
          onChange={(e) => handleChange(e.target.value)}
          className={baseInputClass}
          placeholder={field.placeholder || ''}
        />
      )}

      {field.type === 'number' && (
        <input 
          type="number" 
          value={value === undefined ? '' : value} 
          onChange={(e) => handleChange(e.target.value === '' ? undefined : Number(e.target.value))}
          className={baseInputClass}
          placeholder={field.placeholder || ''}
        />
      )}

      {field.type === 'boolean' && (
        <label className="relative inline-flex items-center cursor-pointer max-w-max mt-1">
          <input 
            type="checkbox" 
            checked={!!value} 
            onChange={(e) => handleChange(e.target.checked)}
            className="sr-only peer"
          />
          <div className="w-10 h-5 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
          <span className="ml-3 text-sm font-medium text-slate-600">{!!value ? 'Enabled' : 'Disabled'}</span>
        </label>
      )}

      {field.type === 'select' && (
        <select 
          value={value === undefined ? '' : value} 
          onChange={(e) => handleChange(e.target.value)}
          className={baseInputClass}
        >
          <option value="" disabled>-- Select Option --</option>
          {field.options?.map((opt) => (
            <option key={opt.value || opt} value={opt.value || opt}>
              {opt.label || opt}
            </option>
          ))}
        </select>
      )}

      {field.type === 'textarea' && (
        <textarea 
          value={value === undefined ? '' : value} 
          onChange={(e) => handleChange(e.target.value)}
          className={`${baseInputClass} min-h-[100px] resize-y`}
          placeholder={field.placeholder || ''}
        />
      )}

      {field.type === 'code' && (
        <textarea 
          value={value === undefined ? '' : value} 
          onChange={(e) => handleChange(e.target.value)}
          className={`${baseInputClass} min-h-[150px] font-mono text-sm bg-slate-900 text-slate-100 border-slate-700 focus:ring-blue-500`}
          placeholder={field.placeholder || ''}
          spellCheck={false}
        />
      )}
    </div>
  );
};
