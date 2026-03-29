import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const TYPES = ['REST', 'SOAP', 'SQL', 'Kafka', 'File', 'Email']
const STEPS = ['Choose Type', 'Configuration', 'Mapping', 'Test']

const S = {
  page: { padding: '2rem', background: '#0f172a', minHeight: '100vh' },
  title: { color: '#f1f5f9', fontWeight: 800, fontSize: '1.5rem', margin: '0 0 1.5rem' },
  stepper: { display: 'flex', gap: '0.5rem', marginBottom: '2rem' },
  step: { padding: '0.5rem 1rem', borderRadius: '0.5rem', fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer' },
  stepActive: { background: '#6366f1', color: '#fff' },
  stepInactive: { background: '#1e293b', color: '#64748b', border: '1px solid #334155' },
  box: { background: '#1e293b', border: '1px solid #334155', borderRadius: '0.75rem', padding: '1.5rem', marginBottom: '1rem' },
  label: { color: '#94a3b8', fontSize: '0.8rem', marginBottom: '0.5rem' },
  input: { width: '100%', padding: '0.5rem 0.75rem', background: '#0f172a', border: '1px solid #334155', borderRadius: '0.5rem', color: '#f1f5f9', fontSize: '0.9rem', boxSizing: 'border-box', marginBottom: '1rem' },
  typeGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem' },
  typeCard: { background: '#0f172a', border: '1px solid #334155', borderRadius: '0.75rem', padding: '1.25rem', textAlign: 'center', cursor: 'pointer' },
  typeCardActive: { borderColor: '#6366f1', background: '#6366f120' },
  typeName: { color: '#f1f5f9', fontWeight: 700, marginTop: '0.5rem' },
  btn: { padding: '0.5rem 1.25rem', background: '#6366f1', border: 'none', borderRadius: '0.5rem', color: '#fff', fontWeight: 700, cursor: 'pointer' },
  btnSecondary: { padding: '0.5rem 1.25rem', background: '#334155', border: 'none', borderRadius: '0.5rem', color: '#f1f5f9', fontWeight: 600, cursor: 'pointer' },
  footer: { display: 'flex', justifyContent: 'space-between', marginTop: '1.5rem' },
  success: { color: '#22c55e', fontWeight: 600, fontSize: '1.1rem' },
}

export default function ConnectorWizardPage() {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [type, setType] = useState('')
  const [name, setName] = useState('')
  const [url, setUrl] = useState('')
  const [testResult, setTestResult] = useState(null)

  const canNext = step === 0 ? !!type : step === 1 ? !!name : true

  return (
    <div style={S.page}>
      <h1 style={S.title}>🔗 New Connector</h1>
      <div style={S.stepper}>
        {STEPS.map((s, i) => (
          <div key={s} style={{ ...S.step, ...(i === step ? S.stepActive : S.stepInactive) }} onClick={() => i < step && setStep(i)}>
            {i + 1}. {s}
          </div>
        ))}
      </div>

      {step === 0 && (
        <div style={S.box}>
          <div style={S.label}>Select Connector Type</div>
          <div style={S.typeGrid}>
            {TYPES.map((t) => (
              <div key={t} style={{ ...S.typeCard, ...(type === t ? S.typeCardActive : {}) }} onClick={() => setType(t)}>
                <div style={{ fontSize: '1.5rem' }}>{t === 'REST' ? '🌐' : t === 'SQL' ? '🗄️' : t === 'Kafka' ? '📨' : t === 'SOAP' ? '📄' : t === 'File' ? '📁' : '📧'}</div>
                <div style={S.typeName}>{t}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {step === 1 && (
        <div style={S.box}>
          <div style={S.label}>Connector Name</div>
          <input style={S.input} value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. CRM API" />
          <div style={S.label}>Service URL / Connection String</div>
          <input style={S.input} value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://api.example.com" />
        </div>
      )}

      {step === 2 && (
        <div style={S.box}>
          <div style={S.label}>Request / Response Mapping</div>
          <p style={{ color: '#64748b', fontSize: '0.9rem' }}>Configure field mappings between your data model and the {type} connector.</p>
          <div style={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '0.5rem', padding: '1rem', color: '#94a3b8', fontFamily: 'monospace', fontSize: '0.85rem' }}>
            {'{ "source": ".CaseData.CustomerName", "target": "customer_name" }'}
          </div>
        </div>
      )}

      {step === 3 && (
        <div style={S.box}>
          <div style={S.label}>Test Connection</div>
          {!testResult ? (
            <button style={S.btn} onClick={() => setTestResult('success')}>▶ Run Test</button>
          ) : (
            <div style={S.success}>✅ Connection successful</div>
          )}
        </div>
      )}

      <div style={S.footer}>
        <button style={S.btnSecondary} onClick={() => step === 0 ? navigate('/studio/integration') : setStep(step - 1)}>
          {step === 0 ? 'Cancel' : '← Back'}
        </button>
        {step < 3 ? (
          <button style={{ ...S.btn, opacity: canNext ? 1 : 0.5 }} disabled={!canNext} onClick={() => setStep(step + 1)}>Next →</button>
        ) : (
          <button style={S.btn} onClick={() => navigate('/studio/integration')}>Save Connector</button>
        )}
      </div>
    </div>
  )
}
