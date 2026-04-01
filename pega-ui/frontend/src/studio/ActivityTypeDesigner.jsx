import React from 'react'
import { RuleDesignerShell } from './components/RuleDesignerShell'

const CATEGORIES = ['UTILITY', 'CONNECTOR', 'ROUTER', 'SYSTEM']

const DEFAULT_PAYLOAD = {
  activityCategory: 'UTILITY'
}

const ActivityTypeEditor = ({ payload, setPayload }) => {
  const set = (k, v) => setPayload({ ...payload, [k]: v })

  return (
    <div className="p-6 space-y-6" data-testid="activity-type-form">
      <section>
        <label className="block text-xs font-semibold text-slate-600 mb-1">Activity Category</label>
        <select
          data-testid="category-select"
          className="w-full px-2 py-1.5 text-sm border border-slate-200 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white"
          value={payload.activityCategory}
          onChange={e => set('activityCategory', e.target.value)}
        >
          {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </section>
    </div>
  )
}

export default function ActivityTypeDesigner() {
  return (
    <RuleDesignerShell
      ruleType="Rule-Obj-ActivityType"
      defaultPayload={DEFAULT_PAYLOAD}
      renderUI={(payload, setPayload) => (
        <ActivityTypeEditor payload={payload} setPayload={setPayload} />
      )}
    />
  )
}
