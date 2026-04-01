import React from 'react';
import { RuleDesignerShell } from './components/RuleDesignerShell';

const DEFAULT_PAYLOAD = {
  correspondenceType: 'EMAIL',
  subject: '',
  bodyTemplate: '',
  fromAddress: '',
  toAddresses: [],
  variables: {}
};

const CORR_TYPES = ['EMAIL', 'SMS', 'PUSH', 'IN_APP'];

const CorrespondenceEditor = ({ payload, setPayload }) => {
  const { correspondenceType, subject, bodyTemplate, fromAddress, toAddresses = [], variables = {} } = payload;
  const varEntries = Object.entries(variables);

  const set = (field, value) => setPayload({ ...payload, [field]: value });

  const addToAddress = () => set('toAddresses', [...toAddresses, '']);
  const updateToAddress = (idx, val) => {
    const next = [...toAddresses];
    next[idx] = val;
    set('toAddresses', next);
  };
  const removeToAddress = (idx) => set('toAddresses', toAddresses.filter((_, i) => i !== idx));

  const addVariable = () => set('variables', { ...variables, ['NewVar' + (varEntries.length + 1)]: '' });
  const updateVariable = (oldKey, newKey, newVal) => {
    const next = {};
    for (const [k, v] of Object.entries(variables)) {
      next[k === oldKey ? newKey : k] = k === oldKey ? newVal : v;
    }
    set('variables', next);
  };
  const removeVariable = (key) => {
    const next = { ...variables };
    delete next[key];
    set('variables', next);
  };

  const inputClass = 'w-full px-2 py-1.5 text-sm border border-slate-200 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white';
  const labelClass = 'block text-xs font-semibold text-slate-600 mb-1';
  const btnAdd = 'px-3 py-1.5 text-sm font-medium bg-white border border-slate-300 rounded shadow-sm hover:bg-slate-50';
  const thClass = 'px-3 py-2 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider';
  const tdClass = 'px-3 py-1.5 border-t border-slate-100';

  return (
    <div className="p-6 space-y-6" data-testid="correspondence-designer-form">
      {/* Type & Subject */}
      <section className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Correspondence Type</label>
          <select data-testid="corr-type-select" className={inputClass} value={correspondenceType} onChange={e => set('correspondenceType', e.target.value)}>
            {CORR_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label className={labelClass}>Subject</label>
          <input data-testid="subject-input" className={inputClass} value={subject} onChange={e => set('subject', e.target.value)} placeholder="Email subject line" />
        </div>
      </section>

      {/* Body Template */}
      <section>
        <label className={labelClass}>Body Template</label>
        <textarea data-testid="body-template-textarea" className={`${inputClass} min-h-[160px] font-mono`} value={bodyTemplate} onChange={e => set('bodyTemplate', e.target.value)} placeholder={'Use <<.PropertyName>> for placeholders'} />
      </section>

      {/* From Address */}
      <section>
        <label className={labelClass}>From Address</label>
        <input data-testid="from-address-input" className={inputClass} value={fromAddress} onChange={e => set('fromAddress', e.target.value)} placeholder="noreply@company.com" />
      </section>

      {/* To Addresses */}
      <section>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-bold text-slate-700">To Addresses</h3>
          <button data-testid="add-to-button" className={btnAdd} onClick={addToAddress}>+ Add</button>
        </div>
        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden" data-testid="to-addresses-list">
          {toAddresses.length === 0 ? (
            <p className="p-4 text-center text-slate-400 text-sm">No recipients</p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {toAddresses.map((addr, idx) => (
                <li key={idx} className="flex items-center gap-2 px-3 py-1.5">
                  <input className={`${inputClass} flex-1`} value={addr} onChange={e => updateToAddress(idx, e.target.value)} placeholder="<<.CustomerEmail>>" />
                  <button className="text-slate-400 hover:text-red-500" onClick={() => removeToAddress(idx)}>✕</button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* Variables Mapping */}
      <section>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-bold text-slate-700">Variables</h3>
          <button data-testid="add-variable-button" className={btnAdd} onClick={addVariable}>+ Add</button>
        </div>
        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
          <table className="w-full text-sm" data-testid="variables-table">
            <thead className="bg-slate-50">
              <tr>
                <th className={thClass}>Template Variable</th>
                <th className={thClass}>Property Path</th>
                <th className={thClass} style={{ width: 48 }}></th>
              </tr>
            </thead>
            <tbody>
              {varEntries.map(([key, val]) => (
                <tr key={key} className="hover:bg-slate-50">
                  <td className={tdClass}>
                    <input className={inputClass} value={key} onChange={e => updateVariable(key, e.target.value, val)} />
                  </td>
                  <td className={tdClass}>
                    <input className={inputClass} value={val} onChange={e => updateVariable(key, key, e.target.value)} placeholder=".PropertyPath" />
                  </td>
                  <td className={`${tdClass} text-center`}>
                    <button className="text-slate-400 hover:text-red-500" onClick={() => removeVariable(key)}>✕</button>
                  </td>
                </tr>
              ))}
              {varEntries.length === 0 && (
                <tr><td colSpan={3} className="p-4 text-center text-slate-400 text-sm">No variables mapped</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default function CorrespondenceDesigner() {
  return (
    <RuleDesignerShell
      ruleType="Rule-Obj-Corr"
      defaultPayload={DEFAULT_PAYLOAD}
      renderUI={(payload, setPayload) => (
        <CorrespondenceEditor payload={payload} setPayload={setPayload} />
      )}
    />
  );
}
