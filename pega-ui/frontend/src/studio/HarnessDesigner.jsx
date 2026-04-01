import React from 'react';
import { RuleDesignerShell } from './components/RuleDesignerShell';

const DEFAULT_PAYLOAD = {
  harnessType: 'PERFORM',
  harnessLayout: 'SINGLE_COLUMN',
  sections: [],
  headerConfig: {},
  actionButtons: []
};

const HARNESS_TYPES = ['PERFORM', 'REVIEW', 'CONFIRM', 'NEW', 'CUSTOM'];
const LAYOUTS = ['SINGLE_COLUMN', 'TWO_COLUMN', 'THREE_COLUMN_CONSTELLATION', 'TABBED', 'WIZARD'];
const REGIONS = ['MAIN', 'LEFT_SUMMARY', 'RIGHT_UTILITIES', 'HEADER', 'FOOTER', 'TAB'];
const BUTTON_TYPES = ['PRIMARY', 'SECONDARY', 'DANGER', 'LINK'];

const HarnessEditor = ({ payload, setPayload }) => {
  const { sections = [], actionButtons = [] } = payload;

  const set = (field, value) => setPayload({ ...payload, [field]: value });

  const updateItem = (list, key, idx, field, value) =>
    set(key, list.map((item, i) => i === idx ? { ...item, [field]: value } : item));

  const inputClass = 'w-full px-2 py-1.5 text-sm border border-slate-200 rounded focus:ring-2 focus:ring-blue-500 outline-none bg-white';
  const btnAdd = 'px-3 py-1.5 text-sm font-medium bg-white border border-slate-300 rounded shadow-sm hover:bg-slate-50';
  const thClass = 'px-3 py-2 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider';
  const tdClass = 'px-3 py-1.5 border-t border-slate-100';

  return (
    <div className="p-6 space-y-6" data-testid="harness-designer-form">
      <section className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Harness Type</label>
          <select data-testid="harness-type-select" className={inputClass} value={payload.harnessType}
            onChange={e => set('harnessType', e.target.value)}>
            {HARNESS_TYPES.map(t => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Layout</label>
          <select data-testid="harness-layout-select" className={inputClass} value={payload.harnessLayout}
            onChange={e => set('harnessLayout', e.target.value)}>
            {LAYOUTS.map(l => <option key={l}>{l}</option>)}
          </select>
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-bold text-slate-700">Sections</h3>
          <button data-testid="add-section-button" className={btnAdd}
            onClick={() => set('sections', [...sections, { id: `s${sections.length + 1}`, sectionRef: '', region: 'MAIN' }])}>
            + Add Section
          </button>
        </div>
        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
          <table className="w-full text-sm" data-testid="sections-list">
            <thead className="bg-slate-50">
              <tr>
                <th className={thClass}>Section Ref</th>
                <th className={thClass} style={{ width: 180 }}>Region</th>
                <th className={thClass} style={{ width: 48 }}></th>
              </tr>
            </thead>
            <tbody>
              {sections.map((s, idx) => (
                <tr key={idx} className="hover:bg-slate-50">
                  <td className={tdClass}>
                    <input className={inputClass} value={s.sectionRef}
                      onChange={e => updateItem(sections, 'sections', idx, 'sectionRef', e.target.value)} />
                  </td>
                  <td className={tdClass}>
                    <select className={inputClass} value={s.region}
                      onChange={e => updateItem(sections, 'sections', idx, 'region', e.target.value)}>
                      {REGIONS.map(r => <option key={r}>{r}</option>)}
                    </select>
                  </td>
                  <td className={`${tdClass} text-center`}>
                    <button className="text-slate-400 hover:text-red-500"
                      onClick={() => set('sections', sections.filter((_, i) => i !== idx))}>✕</button>
                  </td>
                </tr>
              ))}
              {sections.length === 0 && (
                <tr><td colSpan={3} className="p-4 text-center text-slate-400 text-sm">No sections defined</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-bold text-slate-700">Action Buttons</h3>
          <button data-testid="add-action-button" className={btnAdd}
            onClick={() => set('actionButtons', [...actionButtons, { id: `btn${actionButtons.length + 1}`, label: '', type: 'PRIMARY' }])}>
            + Add Button
          </button>
        </div>
        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
          <table className="w-full text-sm" data-testid="action-buttons-list">
            <thead className="bg-slate-50">
              <tr>
                <th className={thClass}>Label</th>
                <th className={thClass} style={{ width: 160 }}>Type</th>
                <th className={thClass} style={{ width: 48 }}></th>
              </tr>
            </thead>
            <tbody>
              {actionButtons.map((btn, idx) => (
                <tr key={idx} className="hover:bg-slate-50">
                  <td className={tdClass}>
                    <input className={inputClass} value={btn.label}
                      onChange={e => updateItem(actionButtons, 'actionButtons', idx, 'label', e.target.value)} />
                  </td>
                  <td className={tdClass}>
                    <select className={inputClass} value={btn.type}
                      onChange={e => updateItem(actionButtons, 'actionButtons', idx, 'type', e.target.value)}>
                      {BUTTON_TYPES.map(t => <option key={t}>{t}</option>)}
                    </select>
                  </td>
                  <td className={`${tdClass} text-center`}>
                    <button className="text-slate-400 hover:text-red-500"
                      onClick={() => set('actionButtons', actionButtons.filter((_, i) => i !== idx))}>✕</button>
                  </td>
                </tr>
              ))}
              {actionButtons.length === 0 && (
                <tr><td colSpan={3} className="p-4 text-center text-slate-400 text-sm">No action buttons defined</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default function HarnessDesigner() {
  return (
    <RuleDesignerShell
      ruleType="Rule-HTML-Harness"
      defaultPayload={DEFAULT_PAYLOAD}
      renderUI={(payload, setPayload) => (
        <HarnessEditor payload={payload} setPayload={setPayload} />
      )}
    />
  );
}
