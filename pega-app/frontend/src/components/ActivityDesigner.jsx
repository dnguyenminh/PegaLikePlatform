import React, { useState } from 'react';

/**
 * ActivityDesigner — Steps table with drag-drop reordering.
 * Columns: Step #, Method (dropdown), Parameters, When Condition, Jump Condition.
 * Tabs: Steps, Parameters, Pages & Classes.
 *
 * Requirements: C5.1-C5.6
 */

const METHODS = [
  'Property-Set', 'Obj-Save', 'Obj-Open', 'Obj-Delete',
  'Connect-REST', 'Connect-SQL', 'Connect-Kafka',
  'Page-New', 'Page-Remove', 'Page-Copy',
  'Apply-DataTransform', 'Call-Activity',
  'Log-Message', 'Send-Email', 'Queue-For-Agent',
];

const emptyStep = () => ({
  id: crypto.randomUUID?.() || String(Date.now() + Math.random()),
  method: '',
  parameters: '',
  when: '',
  jump: '',
});

export default function ActivityDesigner({ initialSteps, onStepsChange }) {
  const [activeTab, setActiveTab] = useState('steps');
  const [steps, setSteps] = useState(initialSteps?.length ? initialSteps : [emptyStep()]);
  const [dragIdx, setDragIdx] = useState(null);
  const [params, setParams] = useState([]);
  const [pages, setPages] = useState([]);

  const update = (next) => { setSteps(next); onStepsChange?.(next); };

  // ── Step CRUD ──
  const addStep = () => update([...steps, emptyStep()]);
  const removeStep = (idx) => update(steps.filter((_, i) => i !== idx));
  const updateStep = (idx, field, value) => {
    const next = steps.map((s, i) => i === idx ? { ...s, [field]: value } : s);
    update(next);
  };

  // ── Drag-drop reorder ──
  const onDragStart = (idx) => setDragIdx(idx);
  const onDragOver = (e) => e.preventDefault();
  const onDrop = (targetIdx) => {
    if (dragIdx === null || dragIdx === targetIdx) return;
    const next = [...steps];
    const [moved] = next.splice(dragIdx, 1);
    next.splice(targetIdx, 0, moved);
    update(next);
    setDragIdx(null);
  };

  // ── Parameters tab CRUD ──
  const addParam = () => setParams([...params, { name: '', type: 'String', required: false }]);
  const removeParam = (idx) => setParams(params.filter((_, i) => i !== idx));
  const updateParam = (idx, field, value) => setParams(params.map((p, i) => i === idx ? { ...p, [field]: value } : p));

  // ── Pages & Classes tab CRUD ──
  const addPage = () => setPages([...pages, { name: '', className: '', mode: 'ReadOnly' }]);
  const removePage = (idx) => setPages(pages.filter((_, i) => i !== idx));
  const updatePage = (idx, field, value) => setPages(pages.map((p, i) => i === idx ? { ...p, [field]: value } : p));

  const tabs = [
    { id: 'steps', label: 'Steps' },
    { id: 'parameters', label: 'Parameters' },
    { id: 'pages', label: 'Pages & Classes' },
  ];

  const inputCls = 'w-full p-1.5 text-sm border border-slate-300 rounded focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white';

  return (
    <div className="flex flex-col h-full bg-slate-50">
      {/* Tab bar */}
      <div className="flex items-center gap-1 border-b border-slate-300 bg-white px-4 pt-2">
        {tabs.map(t => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id)}
            className={`px-4 py-2 text-sm font-semibold border-b-2 transition-colors ${
              activeTab === t.id
                ? 'border-blue-700 text-blue-800 bg-blue-50/50'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-auto p-5">
        {/* ── Steps Tab ── */}
        {activeTab === 'steps' && (
          <div>
            <table className="w-full border-collapse bg-white rounded-lg shadow-sm border border-slate-200">
              <thead>
                <tr className="bg-slate-50 text-left text-xs font-bold text-slate-600 uppercase tracking-wide">
                  <th className="px-3 py-2.5 w-8">#</th>
                  <th className="px-3 py-2.5 w-48">Method</th>
                  <th className="px-3 py-2.5">Parameters</th>
                  <th className="px-3 py-2.5 w-40">When</th>
                  <th className="px-3 py-2.5 w-40">Jump</th>
                  <th className="px-3 py-2.5 w-12" />
                </tr>
              </thead>
              <tbody>
                {steps.map((step, idx) => (
                  <tr
                    key={step.id}
                    draggable
                    onDragStart={() => onDragStart(idx)}
                    onDragOver={onDragOver}
                    onDrop={() => onDrop(idx)}
                    className={`border-t border-slate-100 hover:bg-blue-50/30 cursor-grab ${dragIdx === idx ? 'opacity-40' : ''}`}
                  >
                    <td className="px-3 py-2 text-sm font-mono text-slate-500 text-center">{idx + 1}</td>
                    <td className="px-3 py-2">
                      <select value={step.method} onChange={e => updateStep(idx, 'method', e.target.value)} className={inputCls}>
                        <option value="">-- Select Method --</option>
                        {METHODS.map(m => <option key={m} value={m}>{m}</option>)}
                      </select>
                    </td>
                    <td className="px-3 py-2">
                      <input type="text" value={step.parameters} onChange={e => updateStep(idx, 'parameters', e.target.value)} className={inputCls} placeholder=".Property = value" />
                    </td>
                    <td className="px-3 py-2">
                      <input type="text" value={step.when} onChange={e => updateStep(idx, 'when', e.target.value)} className={inputCls} placeholder="When condition" />
                    </td>
                    <td className="px-3 py-2">
                      <input type="text" value={step.jump} onChange={e => updateStep(idx, 'jump', e.target.value)} className={inputCls} placeholder="Jump to step" />
                    </td>
                    <td className="px-3 py-2 text-center">
                      <button onClick={() => removeStep(idx)} className="text-red-400 hover:text-red-600 text-sm font-bold" title="Remove step">✕</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <button onClick={addStep} className="mt-3 text-sm text-blue-600 hover:text-blue-800 font-medium">+ Add Step</button>
          </div>
        )}

        {/* ── Parameters Tab ── */}
        {activeTab === 'parameters' && (
          <div>
            <table className="w-full border-collapse bg-white rounded-lg shadow-sm border border-slate-200">
              <thead>
                <tr className="bg-slate-50 text-left text-xs font-bold text-slate-600 uppercase tracking-wide">
                  <th className="px-3 py-2.5">Name</th>
                  <th className="px-3 py-2.5 w-36">Type</th>
                  <th className="px-3 py-2.5 w-24">Required</th>
                  <th className="px-3 py-2.5 w-12" />
                </tr>
              </thead>
              <tbody>
                {params.map((p, idx) => (
                  <tr key={idx} className="border-t border-slate-100">
                    <td className="px-3 py-2"><input type="text" value={p.name} onChange={e => updateParam(idx, 'name', e.target.value)} className={inputCls} placeholder="paramName" /></td>
                    <td className="px-3 py-2">
                      <select value={p.type} onChange={e => updateParam(idx, 'type', e.target.value)} className={inputCls}>
                        {['String', 'Integer', 'Decimal', 'Boolean', 'DateTime', 'Page', 'PageList'].map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </td>
                    <td className="px-3 py-2 text-center">
                      <input type="checkbox" checked={p.required} onChange={e => updateParam(idx, 'required', e.target.checked)} className="w-4 h-4" />
                    </td>
                    <td className="px-3 py-2 text-center">
                      <button onClick={() => removeParam(idx)} className="text-red-400 hover:text-red-600 text-sm font-bold">✕</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <button onClick={addParam} className="mt-3 text-sm text-blue-600 hover:text-blue-800 font-medium">+ Add Parameter</button>
          </div>
        )}

        {/* ── Pages & Classes Tab ── */}
        {activeTab === 'pages' && (
          <div>
            <table className="w-full border-collapse bg-white rounded-lg shadow-sm border border-slate-200">
              <thead>
                <tr className="bg-slate-50 text-left text-xs font-bold text-slate-600 uppercase tracking-wide">
                  <th className="px-3 py-2.5">Page Name</th>
                  <th className="px-3 py-2.5">Class</th>
                  <th className="px-3 py-2.5 w-36">Mode</th>
                  <th className="px-3 py-2.5 w-12" />
                </tr>
              </thead>
              <tbody>
                {pages.map((pg, idx) => (
                  <tr key={idx} className="border-t border-slate-100">
                    <td className="px-3 py-2"><input type="text" value={pg.name} onChange={e => updatePage(idx, 'name', e.target.value)} className={inputCls} placeholder="pyWorkPage" /></td>
                    <td className="px-3 py-2"><input type="text" value={pg.className} onChange={e => updatePage(idx, 'className', e.target.value)} className={inputCls} placeholder="Work-MyCase" /></td>
                    <td className="px-3 py-2">
                      <select value={pg.mode} onChange={e => updatePage(idx, 'mode', e.target.value)} className={inputCls}>
                        {['ReadOnly', 'ReadWrite', 'Create'].map(m => <option key={m} value={m}>{m}</option>)}
                      </select>
                    </td>
                    <td className="px-3 py-2 text-center">
                      <button onClick={() => removePage(idx)} className="text-red-400 hover:text-red-600 text-sm font-bold">✕</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <button onClick={addPage} className="mt-3 text-sm text-blue-600 hover:text-blue-800 font-medium">+ Add Page</button>
          </div>
        )}
      </div>
    </div>
  );
}
