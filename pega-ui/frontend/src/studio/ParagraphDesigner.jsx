import React from 'react'
import { RuleDesignerShell } from './components/RuleDesignerShell'

const CATEGORIES = ['LEGAL', 'MARKETING', 'SYSTEM']

const DEFAULT_PAYLOAD = {
  contentHtml: '',
  category: 'SYSTEM'
}

const cls = 'w-full px-2 py-1.5 text-sm border border-slate-200 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white'
const lbl = 'block text-xs font-semibold text-slate-600 mb-1'

const ParagraphEditor = ({ payload, setPayload }) => {
  const set = (k, v) => setPayload({ ...payload, [k]: v })

  return (
    <div className="p-6 space-y-6" data-testid="paragraph-designer-form">
      <section>
        <label className={lbl}>Category</label>
        <select data-testid="category-select" className={cls} value={payload.category} onChange={e => set('category', e.target.value)}>
          {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </section>
      <section>
        <label className={lbl}>HTML Content</label>
        <textarea
          data-testid="content-textarea"
          className={`${cls} min-h-[240px] font-mono`}
          value={payload.contentHtml}
          onChange={e => set('contentHtml', e.target.value)}
          placeholder="<p>Enter paragraph HTML content...</p>"
        />
      </section>
    </div>
  )
}

export default function ParagraphDesigner() {
  return (
    <RuleDesignerShell
      ruleType="Rule-HTML-Paragraph"
      defaultPayload={DEFAULT_PAYLOAD}
      renderUI={(payload, setPayload) => (
        <ParagraphEditor payload={payload} setPayload={setPayload} />
      )}
    />
  )
}
