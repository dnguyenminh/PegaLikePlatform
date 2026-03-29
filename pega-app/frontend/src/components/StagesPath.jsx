/**
 * StagesPath — Chevron Stepper for Case stages.
 * Displays horizontal chevron-shaped steps showing completed, active, and future stages.
 *
 * Props:
 *   stages: Array<{ id: string, label: string }>
 *   currentStageId: string — id of the active stage
 *   completedStageIds: string[] — ids of completed stages
 *
 * Requirements: Case Type Conventions §8.2 (Stages Path)
 */
export default function StagesPath({ stages = [], currentStageId, completedStageIds = [] }) {
  if (!stages.length) return null

  const completedSet = new Set(completedStageIds)

  const getStatus = (stage) => {
    if (completedSet.has(stage.id)) return 'completed'
    if (stage.id === currentStageId) return 'active'
    return 'future'
  }

  const colors = {
    completed: { bg: '#166534', text: '#bbf7d0', chevron: '#15803d' },
    active: { bg: '#6366f1', text: '#fff', chevron: '#4f46e5' },
    future: { bg: '#1e293b', text: '#64748b', chevron: '#334155' },
  }

  return (
    <div
      style={{ display: 'flex', alignItems: 'center', overflow: 'auto', gap: 0 }}
      role="navigation"
      aria-label="Case stages"
    >
      {stages.map((stage, i) => {
        const status = getStatus(stage)
        const c = colors[status]
        const isLast = i === stages.length - 1

        return (
          <div
            key={stage.id}
            style={{
              display: 'flex', alignItems: 'center', position: 'relative', flexShrink: 0,
            }}
          >
            {/* Chevron body */}
            <div
              style={{
                display: 'flex', alignItems: 'center', gap: '0.4rem',
                padding: '0.45rem 1.2rem 0.45rem 1.4rem',
                background: c.bg, color: c.text,
                fontSize: '0.75rem', fontWeight: status === 'active' ? 700 : 500,
                clipPath: isLast
                  ? 'polygon(0 0, 100% 0, 100% 100%, 0 100%, 0.6rem 50%)'
                  : 'polygon(0 0, calc(100% - 0.6rem) 0, 100% 50%, calc(100% - 0.6rem) 100%, 0 100%, 0.6rem 50%)',
                minWidth: '6rem', justifyContent: 'center',
                whiteSpace: 'nowrap',
              }}
              aria-current={status === 'active' ? 'step' : undefined}
            >
              {status === 'completed' && <span>✓</span>}
              {stage.label}
            </div>
          </div>
        )
      })}
    </div>
  )
}
