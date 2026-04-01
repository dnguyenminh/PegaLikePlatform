import React from 'react';
import { RuleDesignerShell } from './components/RuleDesignerShell';

const DEFAULT_PAYLOAD = {
  goal: { value: 0, unit: 'HOURS' },
  deadline: { value: 0, unit: 'HOURS' },
  passedDeadline: { value: 0, unit: 'HOURS', repeats: 0 },
  urgency: { initial: 10, goalIncrement: 10, deadlineIncrement: 20 }
};

const UNITS = ['MINUTES', 'HOURS', 'DAYS', 'BUSINESS_DAYS'];

const IntervalRow = ({ label, interval, testPrefix, onChange, showRepeats }) => {
  const inputClass = 'w-full px-2 py-1.5 text-sm border border-slate-200 rounded focus:ring-2 focus:ring-blue-500 outline-none bg-white';
  return (
    <div className="grid grid-cols-3 gap-4 items-end">
      <div>
        <label className="block text-xs font-semibold text-slate-600 mb-1">{label} Value</label>
        <input data-testid={`${testPrefix}-value-input`} type="number" min={0} className={inputClass}
          value={interval.value} onChange={e => onChange({ ...interval, value: Number(e.target.value) })} />
      </div>
      <div>
        <label className="block text-xs font-semibold text-slate-600 mb-1">Unit</label>
        <select data-testid={`${testPrefix}-unit-select`} className={inputClass} value={interval.unit}
          onChange={e => onChange({ ...interval, unit: e.target.value })}>
          {UNITS.map(u => <option key={u}>{u}</option>)}
        </select>
      </div>
      {showRepeats && (
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Repeats</label>
          <input type="number" min={0} className={inputClass}
            value={interval.repeats ?? 0} onChange={e => onChange({ ...interval, repeats: Number(e.target.value) })} />
        </div>
      )}
    </div>
  );
};

const SLAEditor = ({ payload, setPayload }) => {
  const set = (field, value) => setPayload({ ...payload, [field]: value });
  const urgency = payload.urgency || DEFAULT_PAYLOAD.urgency;
  const inputClass = 'w-full px-2 py-1.5 text-sm border border-slate-200 rounded focus:ring-2 focus:ring-blue-500 outline-none bg-white';

  return (
    <div className="p-6 space-y-6" data-testid="sla-designer-form">
      <section className="bg-white border border-slate-200 rounded-lg p-4 space-y-4">
        <h3 className="text-sm font-bold text-slate-700">Time Intervals</h3>
        <IntervalRow label="Goal" testPrefix="goal" interval={payload.goal || DEFAULT_PAYLOAD.goal}
          onChange={v => set('goal', v)} />
        <IntervalRow label="Deadline" testPrefix="deadline" interval={payload.deadline || DEFAULT_PAYLOAD.deadline}
          onChange={v => set('deadline', v)} />
        <IntervalRow label="Passed Deadline" testPrefix="passed-deadline" showRepeats
          interval={payload.passedDeadline || DEFAULT_PAYLOAD.passedDeadline}
          onChange={v => set('passedDeadline', v)} />
      </section>

      <section className="bg-white border border-slate-200 rounded-lg p-4">
        <h3 className="text-sm font-bold text-slate-700 mb-3">Urgency</h3>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Initial</label>
            <input data-testid="urgency-initial-input" type="number" min={0} className={inputClass}
              value={urgency.initial} onChange={e => set('urgency', { ...urgency, initial: Number(e.target.value) })} />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Goal Increment</label>
            <input type="number" min={0} className={inputClass}
              value={urgency.goalIncrement} onChange={e => set('urgency', { ...urgency, goalIncrement: Number(e.target.value) })} />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Deadline Increment</label>
            <input type="number" min={0} className={inputClass}
              value={urgency.deadlineIncrement} onChange={e => set('urgency', { ...urgency, deadlineIncrement: Number(e.target.value) })} />
          </div>
        </div>
      </section>
    </div>
  );
};

export default function SLADesigner() {
  return (
    <RuleDesignerShell
      ruleType="Rule-Obj-SLADefinition"
      defaultPayload={DEFAULT_PAYLOAD}
      renderUI={(payload, setPayload) => (
        <SLAEditor payload={payload} setPayload={setPayload} />
      )}
    />
  );
}
