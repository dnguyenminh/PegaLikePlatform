import React from 'react';
import { RuleDesignerShell } from './components/RuleDesignerShell';

const DEFAULT_PAYLOAD = {
  targetPage: 'pyWorkPage',
  actions: [
    { order: 1, type: 'SET', target: '.Status', sourceType: 'LITERAL', sourceValue: 'Open' }
  ]
};

const ACTION_TYPES = ['SET', 'APPEND', 'REMOVE', 'APPLY_DATA_TRANSFORM'];
const SOURCE_TYPES = ['LITERAL', 'PROPERTY', 'EXPRESSION'];

const DataTransformEditor = ({ payload, setPayload }) => {
  const { targetPage = '', actions = [] } = payload;

  const updateAction = (idx, field, value) => {
    const next = actions.map((a, i) => i === idx ? { ...a, [field]: value } : a);
    setPayload({ ...payload, actions: next });
  };

  const addAction = () => {
    setPayload({
      ...payload,
      actions: [...actions, {
        order: actions.length + 1,
        type: 'SET',
        target: '',
        sourceType: 'LITERAL',
        sourceValue: ''
      }]
    });
  };

  const removeAction = (idx) => {
    setPayload({
      ...payload,
      actions: actions.filter((_, i) => i !== idx).map((a, i) => ({ ...a, order: i + 1 }))
    });
  };

  const thClass = 'px-3 py-2 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider';
  const tdClass = 'px-3 py-1.5 border-t border-slate-100';
  const inputClass = 'w-full px-2 py-1.5 text-sm border border-slate-200 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white';
  const selectClass = inputClass;
  const btnAdd = 'px-3 py-1.5 text-sm font-medium bg-white border border-slate-300 rounded shadow-sm hover:bg-slate-50';

  return (
    <div className="p-6 space-y-6" data-testid="data-transform-designer-form">
      {/* Target Page */}
      <section>
        <label className="block text-sm font-bold text-slate-700 mb-1">Target Page</label>
        <input
          data-testid="target-page-input"
          className={`${inputClass} max-w-sm`}
          value={targetPage}
          onChange={e => setPayload({ ...payload, targetPage: e.target.value })}
          placeholder="e.g. pyWorkPage"
        />
      </section>

      {/* Actions Table */}
      <section>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-bold text-slate-700">Actions</h3>
          <button data-testid="add-action-button" className={btnAdd} onClick={addAction}>+ Add Action</button>
        </div>
        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
          <table className="w-full text-sm" data-testid="actions-table">
            <thead className="bg-slate-50">
              <tr>
                <th className={thClass} style={{ width: 48 }}>#</th>
                <th className={thClass} style={{ width: 180 }}>Type</th>
                <th className={thClass}>Target</th>
                <th className={thClass} style={{ width: 150 }}>Source Type</th>
                <th className={thClass}>Source Value</th>
                <th className={thClass} style={{ width: 48 }}></th>
              </tr>
            </thead>
            <tbody>
              {actions.map((action, idx) => (
                <tr key={idx} className="hover:bg-slate-50">
                  <td className={`${tdClass} text-center text-slate-400 font-mono`}>{action.order}</td>
                  <td className={tdClass}>
                    <select className={selectClass} value={action.type} onChange={e => updateAction(idx, 'type', e.target.value)}>
                      {ACTION_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </td>
                  <td className={tdClass}>
                    <input className={inputClass} value={action.target} onChange={e => updateAction(idx, 'target', e.target.value)} placeholder=".PropertyPath" />
                  </td>
                  <td className={tdClass}>
                    <select className={selectClass} value={action.sourceType} onChange={e => updateAction(idx, 'sourceType', e.target.value)}>
                      {SOURCE_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </td>
                  <td className={tdClass}>
                    <input className={inputClass} value={action.sourceValue} onChange={e => updateAction(idx, 'sourceValue', e.target.value)} />
                  </td>
                  <td className={`${tdClass} text-center`}>
                    <button className="text-slate-400 hover:text-red-500" onClick={() => removeAction(idx)}>✕</button>
                  </td>
                </tr>
              ))}
              {actions.length === 0 && (
                <tr><td colSpan={6} className="p-4 text-center text-slate-400 text-sm">No actions defined</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default function DataTransformDesigner() {
  return (
    <RuleDesignerShell
      ruleType="Rule-Declare-DataTransform"
      defaultPayload={DEFAULT_PAYLOAD}
      renderUI={(payload, setPayload) => (
        <DataTransformEditor payload={payload} setPayload={setPayload} />
      )}
    />
  );
}
