import { useState } from 'react'

/**
 * Dev Studio sidebar nav items — E1.1
 * These are the studio-specific categories shown in the sidebar.
 */
export const DEV_STUDIO_NAV = [
  { label: 'App', icon: '📱', path: '/studio/app' },
  { label: 'Blueprints', icon: '📐', path: '/studio/blueprints' },
  { label: 'Rules', icon: '📜', path: '/studio/rules' },
  { label: 'Data Model', icon: '🗃️', path: '/studio/data-model' },
  { label: 'Integration', icon: '🔗', path: '/studio/integration' },
  { label: 'Insights', icon: '📊', path: '/studio/insights' },
  { label: 'Security', icon: '🔒', path: '/studio/security' },
  { label: 'Configure', icon: '⚙️', path: '/studio/configure' },
  { label: 'UI', icon: '🖼️', path: '/studio/ui' },
]

/**
 * Explorer tree data — E1.7, E1.8
 * Hierarchical tree: Application → Rulesets → Classes → Rules
 */
const EXPLORER_TREE = [
  {
    id: 'app', label: 'Application', icon: '📱', children: [
      {
        id: 'rs-app', label: 'App Rulesets', icon: '📦', children: [
          {
            id: 'cls-work', label: 'Work-', icon: '📋', children: [
              { id: 'r-flow', label: 'MainFlow', icon: '🔀' },
              { id: 'r-dt', label: 'ApprovalTable', icon: '📊' },
              { id: 'r-when', label: 'IsEligible', icon: '❓' },
            ],
          },
          {
            id: 'cls-data', label: 'Data-', icon: '🗃️', children: [
              { id: 'r-dp', label: 'D_CustomerList', icon: '📄' },
            ],
          },
        ],
      },
      {
        id: 'rs-fw', label: 'Framework Rulesets', icon: '📦', children: [
          { id: 'cls-base', label: '@baseclass', icon: '📋' },
        ],
      },
    ],
  },
]

const S = {
  wrapper: { display: 'flex', height: '100%' },
  explorer: (w) => ({
    width: w, background: '#0d1321', borderRight: '1px solid #1e293b',
    display: 'flex', flexDirection: 'column', flexShrink: 0,
    overflow: 'hidden', transition: 'width 0.2s',
  }),
  explorerHeader: {
    padding: '0.6rem 0.75rem', borderBottom: '1px solid #1e293b',
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    fontSize: '0.75rem', fontWeight: 700, color: '#94a3b8',
    textTransform: 'uppercase', letterSpacing: '0.05em',
  },
  explorerBody: { flex: 1, overflowY: 'auto', padding: '0.25rem 0' },
  treeNode: (depth, isSelected) => ({
    display: 'flex', alignItems: 'center', gap: '0.4rem',
    padding: `0.3rem 0.5rem 0.3rem ${0.5 + depth * 0.9}rem`,
    cursor: 'pointer', fontSize: '0.78rem',
    color: isSelected ? '#e2e8f0' : '#94a3b8',
    background: isSelected ? 'rgba(99,102,241,0.12)' : 'transparent',
  }),
  toggle: { fontSize: '0.55rem', width: '0.8rem', textAlign: 'center', flexShrink: 0 },
  tools: {
    display: 'flex', borderTop: '1px solid #1e293b',
    background: '#0a0f1e',
  },
  toolTab: (active) => ({
    flex: 1, padding: '0.45rem', textAlign: 'center', cursor: 'pointer',
    fontSize: '0.7rem', color: active ? '#6366f1' : '#64748b',
    borderBottom: active ? '2px solid #6366f1' : '2px solid transparent',
    background: 'none', border: 'none', borderBottomStyle: 'solid',
  }),
  content: { flex: 1, overflow: 'hidden' },
}

/** Recursive tree node renderer */
function TreeNode({ node, depth = 0, selected, onSelect }) {
  const [expanded, setExpanded] = useState(depth < 1)
  const hasChildren = node.children?.length > 0

  return (
    <>
      <div
        style={S.treeNode(depth, selected === node.id)}
        onClick={() => {
          if (hasChildren) setExpanded(!expanded)
          onSelect(node.id)
        }}
        role="treeitem"
        aria-expanded={hasChildren ? expanded : undefined}
      >
        {hasChildren && (
          <span style={S.toggle}>{expanded ? '▼' : '▶'}</span>
        )}
        {!hasChildren && <span style={S.toggle} />}
        <span style={{ flexShrink: 0 }}>{node.icon}</span>
        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {node.label}
        </span>
      </div>
      {expanded && hasChildren && node.children.map((child) => (
        <TreeNode key={child.id} node={child} depth={depth + 1} selected={selected} onSelect={onSelect} />
      ))}
    </>
  )
}

/**
 * DevStudioLayout — Adds Explorer panel + Tracer/Clipboard tools to the content area.
 * The AppShell already provides sidebar + topbar + tabs.
 * This wraps the content area with an explorer tree on the left.
 *
 * Requirements: E1.1-E1.9
 */
export default function DevStudioLayout({ children }) {
  const [explorerOpen, setExplorerOpen] = useState(true)
  const [selected, setSelected] = useState(null)
  const [activeTool, setActiveTool] = useState('explorer')

  return (
    <div style={S.wrapper}>
      {/* Explorer Panel — E1.7, E1.8 */}
      <div style={S.explorer(explorerOpen ? '15rem' : '0')}>
        <div style={S.explorerHeader}>
          <span>Explorer</span>
          <button
            onClick={() => setExplorerOpen(false)}
            style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer', fontSize: '0.8rem' }}
            aria-label="Close explorer"
          >
            ✕
          </button>
        </div>

        <div style={S.explorerBody} role="tree" aria-label="Rule explorer">
          {activeTool === 'explorer' && EXPLORER_TREE.map((node) => (
            <TreeNode key={node.id} node={node} selected={selected} onSelect={setSelected} />
          ))}
          {activeTool === 'tracer' && (
            <div style={{ padding: '0.75rem', fontSize: '0.78rem', color: '#64748b' }}>
              <div style={{ fontWeight: 600, marginBottom: '0.5rem', color: '#94a3b8' }}>Tracer</div>
              <p>Click "Start Tracing" to capture rule execution events in real-time.</p>
              <button style={{
                marginTop: '0.5rem', padding: '0.35rem 0.75rem', background: '#6366f1',
                border: 'none', borderRadius: '0.25rem', color: '#fff', cursor: 'pointer', fontSize: '0.75rem',
              }}>
                ▶ Start Tracing
              </button>
            </div>
          )}
          {activeTool === 'clipboard' && (
            <div style={{ padding: '0.75rem', fontSize: '0.78rem', color: '#64748b' }}>
              <div style={{ fontWeight: 600, marginBottom: '0.5rem', color: '#94a3b8' }}>Clipboard Viewer</div>
              <p>Inspect the current thread's clipboard pages and properties.</p>
              <button style={{
                marginTop: '0.5rem', padding: '0.35rem 0.75rem', background: '#334155',
                border: '1px solid #475569', borderRadius: '0.25rem', color: '#e2e8f0', cursor: 'pointer', fontSize: '0.75rem',
              }}>
                🔄 Refresh
              </button>
            </div>
          )}
        </div>

        {/* Tool tabs: Explorer / Tracer / Clipboard — E1.8, E1.9 */}
        <div style={S.tools}>
          {['explorer', 'tracer', 'clipboard'].map((t) => (
            <button
              key={t}
              style={S.toolTab(activeTool === t)}
              onClick={() => { setActiveTool(t); setExplorerOpen(true) }}
            >
              {t === 'explorer' ? '🌳' : t === 'tracer' ? '🔍' : '📋'}
              {' '}{t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Toggle explorer when closed */}
      {!explorerOpen && (
        <button
          onClick={() => setExplorerOpen(true)}
          style={{
            position: 'absolute', left: 0, top: '50%', zIndex: 10,
            background: '#1e293b', border: '1px solid #334155', borderLeft: 'none',
            borderRadius: '0 0.25rem 0.25rem 0', padding: '0.5rem 0.25rem',
            color: '#94a3b8', cursor: 'pointer', fontSize: '0.7rem',
          }}
          aria-label="Open explorer"
        >
          ▶
        </button>
      )}

      {/* Main content */}
      <div style={S.content}>{children}</div>
    </div>
  )
}
