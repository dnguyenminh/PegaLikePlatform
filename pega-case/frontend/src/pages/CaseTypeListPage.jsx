import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

/**
 * Case Type list page — shows all case type definitions.
 * Clicking a card navigates to the Case Type Designer.
 */

const MOCK_TYPES = [
  { id: '1', name: 'Work-Onboarding', label: 'Employee Onboarding', status: 'Available', icon: '👤', stages: 3, description: 'End-to-end employee onboarding process' },
  { id: '2', name: 'Work-LoanApplication', label: 'Loan Application', status: 'Draft', icon: '💰', stages: 4, description: 'Personal loan application workflow' },
  { id: '3', name: 'Work-ClaimProcessing', label: 'Claim Processing', status: 'Available', icon: '📄', stages: 5, description: 'Insurance claim processing and approval' },
]

const STATUS_COLORS = {
  Available: '#22c55e',
  Draft: '#f59e0b',
  Disabled: '#64748b',
}

export default function CaseTypeListPage() {
  const navigate = useNavigate()
  const [types] = useState(MOCK_TYPES)

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ color: '#f1f5f9', fontWeight: 800, fontSize: '1.5rem', margin: 0 }}>💼 Case Types</h1>
          <p style={{ color: '#64748b', fontSize: '0.8rem', margin: '0.25rem 0 0' }}>
            Design and manage case type blueprints
          </p>
        </div>
        <button
          onClick={() => navigate('new')}
          style={{ padding: '0.5rem 1.25rem', background: '#6366f1', border: 'none', borderRadius: '0.5rem', color: '#fff', fontWeight: 700, cursor: 'pointer', fontSize: '0.85rem' }}
        >
          + New Case Type
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1rem' }}>
        {types.map((ct) => {
          const color = STATUS_COLORS[ct.status] || '#64748b'
          return (
            <div
              key={ct.id}
              onClick={() => navigate(ct.id)}
              style={{
                background: '#1e293b', border: '1px solid #334155', borderRadius: '0.75rem',
                padding: '1.25rem', cursor: 'pointer', transition: 'border-color 0.15s',
              }}
              onMouseEnter={(e) => e.currentTarget.style.borderColor = '#6366f1'}
              onMouseLeave={(e) => e.currentTarget.style.borderColor = '#334155'}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                <span style={{ fontSize: '1.5rem' }}>{ct.icon}</span>
                <span style={{ padding: '0.2rem 0.6rem', borderRadius: '9999px', fontSize: '0.7rem', fontWeight: 700, background: `${color}20`, color }}>{ct.status}</span>
              </div>
              <div style={{ color: '#f1f5f9', fontWeight: 700, fontSize: '1rem' }}>{ct.label}</div>
              <div style={{ color: '#6366f1', fontSize: '0.75rem', fontFamily: 'monospace', marginTop: '0.15rem' }}>{ct.name}</div>
              {ct.description && <div style={{ color: '#94a3b8', fontSize: '0.8rem', marginTop: '0.5rem', lineHeight: 1.4 }}>{ct.description}</div>}
              <div style={{ marginTop: '0.75rem', color: '#64748b', fontSize: '0.7rem' }}>{ct.stages} stages</div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
