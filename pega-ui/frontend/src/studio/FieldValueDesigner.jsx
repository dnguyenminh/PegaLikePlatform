import React from 'react'
import { RuleDesignerShell } from './components/RuleDesignerShell'

const LANGUAGES = ['en-US', 'vi-VN', 'ja-JP', 'zh-CN', 'ko-KR', 'fr-FR', 'de-DE']

const DEFAULT_PAYLOAD = {
  fieldName: '',
  fieldValue: '',
  localizedValue: '',
  languageCode: 'en-US'
}

const cls = 'w-full px-2 py-1.5 text-sm border border-slate-200 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white'
const lbl = 'block text-xs font-semibold text-slate-600 mb-1'

const FieldValueEditor = ({ payload, setPayload }) => {
  const set = (k, v) => setPayload({ ...payload, [k]: v })

  return (
    <div className="p-6 space-y-6" data-testid="fieldvalue-designer-form">
      <section className="grid grid-cols-2 gap-4">
        <div>
          <label className={lbl}>Field Name</label>
          <input data-testid="field-name-input" className={cls} value={payload.fieldName} onChange={e => set('fieldName', e.target.value)} placeholder=".Status" />
        </div>
        <div>
          <label className={lbl}>Field Value</label>
          <input data-testid="field-value-input" className={cls} value={payload.fieldValue} onChange={e => set('fieldValue', e.target.value)} placeholder="Open" />
        </div>
      </section>
      <section className="grid grid-cols-2 gap-4">
        <div>
          <label className={lbl}>Language</label>
          <select data-testid="language-select" className={cls} value={payload.languageCode} onChange={e => set('languageCode', e.target.value)}>
            {LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}
          </select>
        </div>
        <div>
          <label className={lbl}>Localized Value</label>
          <input className={cls} value={payload.localizedValue} onChange={e => set('localizedValue', e.target.value)} placeholder="Translated display value" />
        </div>
      </section>
    </div>
  )
}

export default function FieldValueDesigner() {
  return (
    <RuleDesignerShell
      ruleType="Rule-Obj-FieldValue"
      defaultPayload={DEFAULT_PAYLOAD}
      renderUI={(payload, setPayload) => (
        <FieldValueEditor payload={payload} setPayload={setPayload} />
      )}
    />
  )
}
