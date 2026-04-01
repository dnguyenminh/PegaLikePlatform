import React from 'react';
import { RuleDesignerShell } from './components/RuleDesignerShell';

const FUNCTIONS = ['SUM', 'AVERAGE', 'COUNT', 'MAX', 'MIN', 'CONCAT'];
const TRACKING_OPTIONS = ['WHENEVER_USED', 'WHENEVER_CHANGED'];

const DEFAULT_PAYLOAD = {
  targetProperty: '',
  expressionType: 'SIMPLE',
  simpleExpression: { function: 'SUM', sourceProperties: [''] },
  customExpression: '',
  changeTracking: 'WHENEVER_USED',
};

const ExpressionEditor = ({ payload, setPayload }) => {
  const { targetProperty, expressionType, simpleExpression, customExpression, changeTracking } = payload;
  const sources = simpleExpression?.sourceProperties || [];

  const update = (patch) => setPayload({ ...payload, ...patch });

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6" data-testid="expression-designer-form">
      {/* Target Property */}
      <div className="space-y-1">
        <label className="block text-sm font-semibold text-slate-700">Target Property</label>
        <input
          data-testid="target-property-input"
          className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm font-mono focus:ring-2 focus:ring-blue-500 outline-none"
          placeholder=".TotalAmount"
          value={targetProperty}
          onChange={(e) => update({ targetProperty: e.target.value })}
        />
      </div>

      {/* Expression Type */}
      <div className="space-y-1">
        <label className="block text-sm font-semibold text-slate-700">Expression Type</label>
        <select
          data-testid="expression-type-select"
          className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 outline-none"
          value={expressionType}
          onChange={(e) => update({ expressionType: e.target.value })}
        >
          <option value="SIMPLE">SIMPLE</option>
          <option value="CUSTOM">CUSTOM</option>
        </select>
      </div>

      {/* SIMPLE mode */}
      {expressionType === 'SIMPLE' && (
        <div className="space-y-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="space-y-1">
            <label className="block text-sm font-semibold text-slate-700">Function</label>
            <select
              data-testid="function-select"
              className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm bg-white focus:ring-2 focus:ring-blue-500 outline-none"
              value={simpleExpression?.function || 'SUM'}
              onChange={(e) => update({ simpleExpression: { ...simpleExpression, function: e.target.value } })}
            >
              {FUNCTIONS.map((f) => <option key={f} value={f}>{f}</option>)}
            </select>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-slate-700">Source Properties</label>
            <div data-testid="source-properties-list" className="space-y-2">
              {sources.map((src, i) => (
                <div key={i} className="flex gap-2">
                  <input
                    className="flex-1 px-3 py-2 border border-slate-300 rounded-md text-sm font-mono focus:ring-2 focus:ring-blue-500 outline-none"
                    placeholder=".PropertyName"
                    value={src}
                    onChange={(e) => {
                      const next = [...sources];
                      next[i] = e.target.value;
                      update({ simpleExpression: { ...simpleExpression, sourceProperties: next } });
                    }}
                  />
                  {sources.length > 1 && (
                    <button
                      className="px-2 text-red-500 hover:text-red-700 text-lg"
                      onClick={() => {
                        const next = sources.filter((_, j) => j !== i);
                        update({ simpleExpression: { ...simpleExpression, sourceProperties: next } });
                      }}
                    >×</button>
                  )}
                </div>
              ))}
            </div>
            <button
              data-testid="add-source-button"
              className="px-3 py-1.5 text-sm font-medium text-blue-700 bg-white border border-blue-300 rounded-md hover:bg-blue-50"
              onClick={() => update({ simpleExpression: { ...simpleExpression, sourceProperties: [...sources, ''] } })}
            >+ Add Source Property</button>
          </div>
        </div>
      )}

      {/* CUSTOM mode */}
      {expressionType === 'CUSTOM' && (
        <div className="space-y-1">
          <label className="block text-sm font-semibold text-slate-700">Custom Expression</label>
          <textarea
            className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm font-mono h-32 focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder=".Amount * .TaxRate"
            value={customExpression}
            onChange={(e) => update({ customExpression: e.target.value })}
          />
        </div>
      )}

      {/* Change Tracking */}
      <div className="space-y-1">
        <label className="block text-sm font-semibold text-slate-700">Change Tracking</label>
        <select
          data-testid="change-tracking-select"
          className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 outline-none"
          value={changeTracking}
          onChange={(e) => update({ changeTracking: e.target.value })}
        >
          {TRACKING_OPTIONS.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>
    </div>
  );
};

const ExpressionDesigner = () => (
  <RuleDesignerShell
    ruleType="Rule-Declare-Expression"
    defaultPayload={DEFAULT_PAYLOAD}
    renderUI={(payload, setPayload) => (
      <ExpressionEditor payload={payload} setPayload={setPayload} />
    )}
  />
);

export default ExpressionDesigner;
