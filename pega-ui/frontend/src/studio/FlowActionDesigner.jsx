import React from 'react';
import { RuleDesignerShell } from './components/RuleDesignerShell';

const DEFAULT_PAYLOAD = {
  actionType: 'CONNECTOR',
  harness: '',
  preProcessing: [],
  postProcessing: [],
  validateForm: true,
  enableSaveForLater: false
};

const ACTION_TYPES = ['CONNECTOR', 'LOCAL'];
const PROCESSING_TYPES = ['DATA_TRANSFORM', 'ACTIVITY', 'SET_PROPERTY'];

const ProcessingTable = ({ testId, addTestId, label, items, onChange }) => {
  const inputClass = 'w-full px-2 py-1.5 text-sm border border-slate-200 rounded focus:ring-2 focus:ring-blue-500 outline-none bg-white';
  const thClass = 'px-3 py-2 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider';
  const tdClass = 'px-3 py-1.5 border-t border-slate-100';

  return (
    <section>
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-bold text-slate-700">{label}</h3>
        <button data-testid={addTestId}
          className="px-3 py-1.5 text-sm font-medium bg-white border border-slate-300 rounded shadow-sm hover:bg-slate-50"
          onClick={() => onChange([...items, { type: 'DATA_TRANSFORM', ruleName: '' }])}>
          + Add
        </button>
      </div>
      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <table className="w-full text-sm" data-testid={testId}>
          <thead className="bg-slate-50">
            <tr>
              <th className={thClass} style={{ width: 180 }}>Type</th>
              <th className={thClass}>Rule Name</th>
              <th className={thClass} style={{ width: 48 }}></th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, idx) => (
              <tr key={idx} className="hover:bg-slate-50">
                <td className={tdClass}>
                  <select className={inputClass} value={item.type}
                    onChange={e => onChange(items.map((it, i) => i === idx ? { ...it, type: e.target.value } : it))}>
                    {PROCESSING_TYPES.map(t => <option key={t}>{t}</option>)}
                  </select>
                </td>
                <td className={tdClass}>
                  <input className={inputClass} value={item.ruleName}
                    onChange={e => onChange(items.map((it, i) => i === idx ? { ...it, ruleName: e.target.value } : it))} />
                </td>
                <td className={`${tdClass} text-center`}>
                  <button className="text-slate-400 hover:text-red-500"
                    onClick={() => onChange(items.filter((_, i) => i !== idx))}>✕</button>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr><td colSpan={3} className="p-4 text-center text-slate-400 text-sm">None</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};

const FlowActionEditor = ({ payload, setPayload }) => {
  const set = (field, value) => setPayload({ ...payload, [field]: value });
  const inputClass = 'w-full px-2 py-1.5 text-sm border border-slate-200 rounded focus:ring-2 focus:ring-blue-500 outline-none bg-white';

  return (
    <div className="p-6 space-y-6" data-testid="flowaction-designer-form">
      <section className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Action Type</label>
          <select data-testid="action-type-select" className={inputClass} value={payload.actionType}
            onChange={e => set('actionType', e.target.value)}>
            {ACTION_TYPES.map(t => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Harness Reference</label>
          <input data-testid="harness-input" className={inputClass} value={payload.harness}
            onChange={e => set('harness', e.target.value)} placeholder="e.g. Perform" />
        </div>
      </section>

      <ProcessingTable label="Pre-Processing" testId="pre-processing-table" addTestId="add-pre-button"
        items={payload.preProcessing} onChange={v => set('preProcessing', v)} />

      <ProcessingTable label="Post-Processing" testId="post-processing-table" addTestId="add-post-button"
        items={payload.postProcessing} onChange={v => set('postProcessing', v)} />

      <section className="flex items-center gap-6">
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input data-testid="validate-form-checkbox" type="checkbox" checked={payload.validateForm}
            onChange={e => set('validateForm', e.target.checked)} />
          Validate Form
        </label>
        <label className="flex items-center gap-2 text-sm text-slate-700">
          <input type="checkbox" checked={payload.enableSaveForLater}
            onChange={e => set('enableSaveForLater', e.target.checked)} />
          Enable Save For Later
        </label>
      </section>
    </div>
  );
};

export default function FlowActionDesigner() {
  return (
    <RuleDesignerShell
      ruleType="Rule-Obj-FlowAction"
      defaultPayload={DEFAULT_PAYLOAD}
      renderUI={(payload, setPayload) => (
        <FlowActionEditor payload={payload} setPayload={setPayload} />
      )}
    />
  );
}
