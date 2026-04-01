import React from 'react';
import { RuleDesignerShell } from './components/RuleDesignerShell';

const OPERATORS = ['=', '!=', '>', '<', '>=', '<=', 'IN'];
const VALUE_TYPES = ['LITERAL', 'PROPERTY', 'PARAMETER'];

const DEFAULT_PAYLOAD = {
  expressionType: 'SIMPLE',
  simpleConditions: [{ label: 'A', property: '', operator: '=', value: '', valueType: 'LITERAL' }],
  logicString: 'A',
  advancedExpression: '',
};

const nextLabel = (conditions) => {
  const last = conditions.length > 0 ? conditions[conditions.length - 1].label : '@';
  return String.fromCharCode(last.charCodeAt(0) + 1);
};

const WhenRuleEditor = ({ payload, setPayload }) => {
  const { expressionType, simpleConditions = [], logicString, advancedExpression } = payload;

  const update = (patch) => setPayload({ ...payload, ...patch });

  const updateCondition = (i, field, value) => {
    const next = [...simpleConditions];
    next[i] = { ...next[i], [field]: value };
    update({ simpleConditions: next });
  };

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6" data-testid="when-rule-designer-form">
      {/* Expression Type Toggle */}
      <div className="flex items-center gap-2" data-testid="expression-type-toggle">
        <label className="text-sm font-semibold text-slate-700 mr-2">Expression Type</label>
        {['SIMPLE', 'ADVANCED'].map((t) => (
          <button
            key={t}
            className={`px-4 py-1.5 text-sm font-medium rounded-md border transition-colors ${
              expressionType === t
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white text-slate-600 border-slate-300 hover:bg-slate-50'
            }`}
            onClick={() => update({ expressionType: t })}
          >{t}</button>
        ))}
      </div>

      {/* SIMPLE mode */}
      {expressionType === 'SIMPLE' && (
        <div className="space-y-4">
          <div className="overflow-auto border border-slate-200 rounded-lg bg-white shadow-sm">
            <table className="w-full text-sm text-left" data-testid="conditions-table">
              <thead className="bg-slate-100 border-b border-slate-200">
                <tr>
                  <th className="px-3 py-2 font-semibold text-slate-600 w-16">Label</th>
                  <th className="px-3 py-2 font-semibold text-slate-600">Property</th>
                  <th className="px-3 py-2 font-semibold text-slate-600 w-28">Operator</th>
                  <th className="px-3 py-2 font-semibold text-slate-600">Value</th>
                  <th className="px-3 py-2 font-semibold text-slate-600 w-32">Value Type</th>
                  <th className="px-3 py-2 w-12"></th>
                </tr>
              </thead>
              <tbody>
                {simpleConditions.map((c, i) => (
                  <tr key={i} className="border-b border-slate-100 last:border-0 hover:bg-slate-50">
                    <td className="px-3 py-2">
                      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-blue-100 text-blue-700 font-bold text-xs">
                        {c.label}
                      </span>
                    </td>
                    <td className="px-3 py-1">
                      <input
                        className="w-full px-2 py-1.5 border border-slate-300 rounded text-sm font-mono focus:ring-2 focus:ring-blue-500 outline-none"
                        placeholder=".Amount"
                        value={c.property}
                        onChange={(e) => updateCondition(i, 'property', e.target.value)}
                      />
                    </td>
                    <td className="px-3 py-1">
                      <select
                        className="w-full px-2 py-1.5 border border-slate-300 rounded text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                        value={c.operator}
                        onChange={(e) => updateCondition(i, 'operator', e.target.value)}
                      >
                        {OPERATORS.map((op) => <option key={op} value={op}>{op}</option>)}
                      </select>
                    </td>
                    <td className="px-3 py-1">
                      <input
                        className="w-full px-2 py-1.5 border border-slate-300 rounded text-sm font-mono focus:ring-2 focus:ring-blue-500 outline-none"
                        placeholder="100000"
                        value={c.value}
                        onChange={(e) => updateCondition(i, 'value', e.target.value)}
                      />
                    </td>
                    <td className="px-3 py-1">
                      <select
                        className="w-full px-2 py-1.5 border border-slate-300 rounded text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                        value={c.valueType}
                        onChange={(e) => updateCondition(i, 'valueType', e.target.value)}
                      >
                        {VALUE_TYPES.map((vt) => <option key={vt} value={vt}>{vt}</option>)}
                      </select>
                    </td>
                    <td className="px-3 py-1 text-center">
                      {simpleConditions.length > 1 && (
                        <button
                          className="text-red-400 hover:text-red-600 text-lg"
                          onClick={() => {
                            const next = simpleConditions.filter((_, j) => j !== i);
                            update({ simpleConditions: next });
                          }}
                        >×</button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <button
            data-testid="add-condition-button"
            className="px-3 py-1.5 text-sm font-medium text-blue-700 bg-white border border-blue-300 rounded-md hover:bg-blue-50"
            onClick={() => {
              const label = nextLabel(simpleConditions);
              update({
                simpleConditions: [...simpleConditions, { label, property: '', operator: '=', value: '', valueType: 'LITERAL' }],
              });
            }}
          >+ Add Condition</button>

          <div className="space-y-1">
            <label className="block text-sm font-semibold text-slate-700">Logic String</label>
            <input
              data-testid="logic-string-input"
              className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm font-mono focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="A AND B OR C"
              value={logicString}
              onChange={(e) => update({ logicString: e.target.value })}
            />
            <p className="text-xs text-slate-500">Combine condition labels with AND, OR, NOT. E.g. "A AND (B OR C)"</p>
          </div>
        </div>
      )}

      {/* ADVANCED mode */}
      {expressionType === 'ADVANCED' && (
        <div className="space-y-1">
          <label className="block text-sm font-semibold text-slate-700">SpEL Expression</label>
          <textarea
            className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm font-mono h-40 focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder=".Customer.CreditScore > 700 && .Loan.Amount < 500000"
            value={advancedExpression}
            onChange={(e) => update({ advancedExpression: e.target.value })}
          />
        </div>
      )}
    </div>
  );
};

const WhenRuleDesigner = () => (
  <RuleDesignerShell
    ruleType="Rule-Obj-When"
    defaultPayload={DEFAULT_PAYLOAD}
    renderUI={(payload, setPayload) => (
      <WhenRuleEditor payload={payload} setPayload={setPayload} />
    )}
  />
);

export default WhenRuleDesigner;
