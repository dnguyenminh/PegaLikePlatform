import React from 'react';
import { RuleDesignerShell } from './components/RuleDesignerShell';

const DEFAULT_PAYLOAD = {
  steps: [
    { stepNumber: 1, method: 'Property-Set', parameters: {}, continueOnError: false, label: 'Set status' }
  ],
  parameters: [
    { name: 'LoanId', direction: 'IN', dataType: 'TEXT', required: true }
  ]
};

const METHODS = [
  'Property-Set', 'Property-Remove', 'Page-New', 'Page-Remove',
  'Call-Activity', 'Connect-REST', 'Connect-SQL', 'Log-Message'
];
const DIRECTIONS = ['IN', 'OUT', 'IN_OUT'];
const DATA_TYPES = ['TEXT', 'INTEGER', 'DECIMAL', 'BOOLEAN', 'DATE', 'DATETIME', 'PAGE', 'PAGE_LIST'];

const ActivityEditor = ({ payload, setPayload }) => {
  const { steps = [], parameters = [] } = payload;

  const updateStep = (idx, field, value) => {
    const next = steps.map((s, i) => i === idx ? { ...s, [field]: value } : s);
    setPayload({ ...payload, steps: next });
  };

  const addStep = () => {
    setPayload({
      ...payload,
      steps: [...steps, {
        stepNumber: steps.length + 1,
        method: 'Property-Set',
        parameters: {},
        continueOnError: false,
        label: ''
      }]
    });
  };

  const removeStep = (idx) => {
    setPayload({
      ...payload,
      steps: steps.filter((_, i) => i !== idx).map((s, i) => ({ ...s, stepNumber: i + 1 }))
    });
  };

  const updateParam = (idx, field, value) => {
    const next = parameters.map((p, i) => i === idx ? { ...p, [field]: value } : p);
    setPayload({ ...payload, parameters: next });
  };

  const addParam = () => {
    setPayload({
      ...payload,
      parameters: [...parameters, { name: '', direction: 'IN', dataType: 'TEXT', required: false }]
    });
  };

  const removeParam = (idx) => {
    setPayload({ ...payload, parameters: parameters.filter((_, i) => i !== idx) });
  };

  const thClass = 'px-3 py-2 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider';
  const tdClass = 'px-3 py-1.5 border-t border-slate-100';
  const inputClass = 'w-full px-2 py-1.5 text-sm border border-slate-200 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white';
  const selectClass = inputClass;
  const btnAdd = 'px-3 py-1.5 text-sm font-medium bg-white border border-slate-300 rounded shadow-sm hover:bg-slate-50';

  return (
    <div className="p-6 space-y-6" data-testid="activity-designer-form">
      {/* Steps Table */}
      <section>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-bold text-slate-700">Steps</h3>
          <button data-testid="add-step-button" className={btnAdd} onClick={addStep}>+ Add Step</button>
        </div>
        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
          <table className="w-full text-sm" data-testid="steps-table">
            <thead className="bg-slate-50">
              <tr>
                <th className={thClass} style={{ width: 48 }}>#</th>
                <th className={thClass}>Method</th>
                <th className={thClass}>Parameters (JSON)</th>
                <th className={thClass} style={{ width: 110 }}>Continue on Error</th>
                <th className={thClass}>Label</th>
                <th className={thClass} style={{ width: 48 }}></th>
              </tr>
            </thead>
            <tbody>
              {steps.map((step, idx) => (
                <tr key={idx} className="hover:bg-slate-50">
                  <td className={`${tdClass} text-center text-slate-400 font-mono`}>{step.stepNumber}</td>
                  <td className={tdClass}>
                    <select className={selectClass} value={step.method} onChange={e => updateStep(idx, 'method', e.target.value)}>
                      {METHODS.map(m => <option key={m} value={m}>{m}</option>)}
                    </select>
                  </td>
                  <td className={tdClass}>
                    <input className={inputClass} value={JSON.stringify(step.parameters)} onChange={e => {
                      try { updateStep(idx, 'parameters', JSON.parse(e.target.value)); } catch {}
                    }} />
                  </td>
                  <td className={`${tdClass} text-center`}>
                    <input type="checkbox" checked={step.continueOnError} onChange={e => updateStep(idx, 'continueOnError', e.target.checked)} />
                  </td>
                  <td className={tdClass}>
                    <input className={inputClass} value={step.label} onChange={e => updateStep(idx, 'label', e.target.value)} />
                  </td>
                  <td className={`${tdClass} text-center`}>
                    <button className="text-slate-400 hover:text-red-500" onClick={() => removeStep(idx)}>✕</button>
                  </td>
                </tr>
              ))}
              {steps.length === 0 && (
                <tr><td colSpan={6} className="p-4 text-center text-slate-400 text-sm">No steps defined</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Parameters Table */}
      <section>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-bold text-slate-700">Parameters</h3>
          <button data-testid="add-parameter-button" className={btnAdd} onClick={addParam}>+ Add Parameter</button>
        </div>
        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
          <table className="w-full text-sm" data-testid="parameters-table">
            <thead className="bg-slate-50">
              <tr>
                <th className={thClass}>Name</th>
                <th className={thClass} style={{ width: 130 }}>Direction</th>
                <th className={thClass} style={{ width: 140 }}>DataType</th>
                <th className={thClass} style={{ width: 80 }}>Required</th>
                <th className={thClass} style={{ width: 48 }}></th>
              </tr>
            </thead>
            <tbody>
              {parameters.map((param, idx) => (
                <tr key={idx} className="hover:bg-slate-50">
                  <td className={tdClass}>
                    <input className={inputClass} value={param.name} onChange={e => updateParam(idx, 'name', e.target.value)} />
                  </td>
                  <td className={tdClass}>
                    <select className={selectClass} value={param.direction} onChange={e => updateParam(idx, 'direction', e.target.value)}>
                      {DIRECTIONS.map(d => <option key={d} value={d}>{d}</option>)}
                    </select>
                  </td>
                  <td className={tdClass}>
                    <select className={selectClass} value={param.dataType} onChange={e => updateParam(idx, 'dataType', e.target.value)}>
                      {DATA_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </td>
                  <td className={`${tdClass} text-center`}>
                    <input type="checkbox" checked={param.required} onChange={e => updateParam(idx, 'required', e.target.checked)} />
                  </td>
                  <td className={`${tdClass} text-center`}>
                    <button className="text-slate-400 hover:text-red-500" onClick={() => removeParam(idx)}>✕</button>
                  </td>
                </tr>
              ))}
              {parameters.length === 0 && (
                <tr><td colSpan={5} className="p-4 text-center text-slate-400 text-sm">No parameters defined</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default function ActivityDesigner() {
  return (
    <RuleDesignerShell
      ruleType="Rule-Obj-Activity"
      defaultPayload={DEFAULT_PAYLOAD}
      renderUI={(payload, setPayload) => (
        <ActivityEditor payload={payload} setPayload={setPayload} />
      )}
    />
  );
}
