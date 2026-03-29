import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { casesApi } from '../api/casesApi'

const STATUS_STYLE = {
  Available: { bg: '#22c55e20', color: '#22c55e' },
  Draft:     { bg: '#f59e0b20', color: '#f59e0b' },
  Disabled:  { bg: '#64748b20', color: '#64748b' },
}

export default function CaseListPage() {
  const [types, setTypes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    casesApi.listTypes()
      .then((r) => setTypes(r.data || []))
      .catch((e) => setError(e.response?.data?.message || e.message))
      .finally(() => setLoading(false))
  }, [])

  /** Parse stagesJson and return count */
  const stageCount = (stagesJson) => {
    try { return JSON.parse(stagesJson || '[]').length }
    catch { return 0 }
  }

  return (
    <div style={{ padding: '2rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ color: '#f1f5f9', fontWeight: 800, fontSize: '1.5rem', margin: 0 }}>📋 Case Types</h1>
          <p style={{ color: '#64748b', fontSize: '0.8rem', margin: '0.25rem 0 0' }}>
            Define and manage case type blueprints for your application
          </p>
        </div>
        <button
          onClick={() => navigate('new')}
          style={{ padding: '0.5rem 1.25rem', background: '#6366f1', border: 'none', borderRadius: '0.5rem', color: '#fff', fontWeight: 700, cursor: 'pointer', fontSize: '0.85rem' }}
        >
          + New Case Type
        </button>
      </div>

      {loading && <p style={{ color: '#64748b' }}>Loading case types...</p>}
      {error && <p style={{ color: '#f87171' }}>Error: {error}</p>}

      {/* Card Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1rem' }}>
        {types.map((ct) => {
          const stages = stageCount(ct.stagesJson)
          const st = STATUS_STYLE[ct.status] || STATUS_STYLE.Draft
          return (
            <div
              key={ct.id}
              onClick={() => navigate(`${ct.id}`)}
              style={{
                background: '#1e293b',
                border: '1px solid #334155',
                borderRadius: '0.75rem',
                padding: '1.25rem',
                cursor: 'pointer',
                transition: 'border-color 0.15s',
              }}
              onMouseEnter={(e) => e.currentTarget.style.borderColor = '#6366f1'}
              onMouseLeave={(e) => e.currentTarget.style.borderColor = '#334155'}
            >
              {/* Top row: icon + status */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                <div style={{
                  width: '2.5rem', height: '2.5rem', borderRadius: '0.5rem',
                  background: '#6366f120', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.2rem'
                }}>
                  {ct.iconUrl || '📋'}
                </div>
                <span style={{
                  padding: '0.2rem 0.6rem', borderRadius: '9999px',
                  fontSize: '0.7rem', fontWeight: 700,
                  background: st.bg, color: st.color,
                }}>
                  {ct.status}
                </span>
              </div>

              {/* Name & label */}
              <div style={{ color: '#f1f5f9', fontWeight: 700, fontSize: '1rem' }}>{ct.label || ct.name}</div>
              <div style={{ color: '#6366f1', fontSize: '0.75rem', fontFamily: 'monospace', marginTop: '0.15rem' }}>{ct.name}</div>

              {/* Description */}
              {ct.description && (
                <div style={{ color: '#94a3b8', fontSize: '0.8rem', marginTop: '0.5rem', lineHeight: 1.4, overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                  {ct.description}
                </div>
              )}

              {/* Meta tags */}
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.75rem' }}>
                <Tag label="App" value={ct.appName} />
                <Tag label="Ruleset" value={`${ct.rulesetName} ${ct.rulesetVersion}`} />
                {stages > 0 && <Tag label="Stages" value={stages} />}
                {ct.dataClass && <Tag label="Data" value={ct.dataClass} />}
              </div>
            </div>
          )
        })}
      </div>

      {!loading && types.length === 0 && (
        <div style={{ textAlign: 'center', padding: '3rem', color: '#64748b' }}>
          <p style={{ fontSize: '1.5rem', margin: '0 0 0.5rem' }}>📋</p>
          <p style={{ fontSize: '0.9rem', margin: 0 }}>No case types defined yet.</p>
          <button
            onClick={() => navigate('new')}
            style={{ marginTop: '1rem', padding: '0.5rem 1.25rem', background: '#6366f1', border: 'none', borderRadius: '0.5rem', color: '#fff', fontWeight: 600, cursor: 'pointer' }}
          >
            Create your first Case Type
          </button>
        </div>
      )}
    </div>
  )
}

function Tag({ label, value }) {
  return (
    <span style={{
      display: 'inline-flex', gap: '0.3rem', alignItems: 'center',
      padding: '0.15rem 0.5rem', borderRadius: '0.25rem',
      background: '#0f172a', border: '1px solid #334155',
      fontSize: '0.7rem', color: '#94a3b8',
    }}>
      <span style={{ color: '#64748b' }}>{label}:</span>
      <span style={{ color: '#e2e8f0' }}>{value}</span>
    </span>
  )
}
