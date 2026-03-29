import { useEffect, useState, useMemo } from 'react'
import { dataApi } from '../api/dataApi'

const S = {
  page: { display: 'flex', height: '100vh', background: '#0f172a' },
  left: {
    width: '300px', minWidth: '240px', borderRight: '1px solid #334155',
    background: '#1e293b', display: 'flex', flexDirection: 'column', flexShrink: 0,
  },
  leftHeader: { padding: '1rem', borderBottom: '1px solid #334155' },
  leftTitle: { color: '#f1f5f9', fontWeight: 700, fontSize: '0.95rem', margin: '0 0 0.5rem' },
  search: {
    width: '100%', padding: '0.4rem 0.6rem', background: '#0f172a',
    border: '1px solid #334155', borderRadius: '0.4rem', color: '#f1f5f9',
    fontSize: '0.85rem', boxSizing: 'border-box',
  },
  treeWrap: { flex: 1, overflowY: 'auto', padding: '0.5rem 0' },
  right: { flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' },
  rightHeader: { padding: '1rem 1.5rem', borderBottom: '1px solid #334155' },
  rightTitle: { color: '#f1f5f9', fontWeight: 800, fontSize: '1.25rem', margin: 0 },
  rightSub: { color: '#64748b', fontSize: '0.8rem', marginTop: '0.25rem' },
  tabs: { display: 'flex', gap: 0, borderBottom: '1px solid #334155', background: '#1e293b' },
  tab: {
    padding: '0.6rem 1.25rem', color: '#64748b', fontSize: '0.85rem',
    fontWeight: 600, cursor: 'pointer', border: 'none', background: 'none',
    borderBottom: '2px solid transparent',
  },
  tabActive: { color: '#6366f1', borderBottomColor: '#6366f1' },
  content: { flex: 1, overflowY: 'auto', padding: '1.25rem 1.5rem' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { textAlign: 'left', padding: '0.6rem 0.75rem', color: '#64748b', fontSize: '0.8rem', fontWeight: 600, borderBottom: '1px solid #334155' },
  td: { padding: '0.6rem 0.75rem', color: '#f1f5f9', borderBottom: '1px solid #1e293b', fontSize: '0.85rem' },
  badge: { padding: '0.15rem 0.5rem', borderRadius: '9999px', fontSize: '0.7rem', fontWeight: 700, background: '#6366f120', color: '#6366f1' },
  muted: { color: '#64748b', fontSize: '0.85rem' },
  err: { color: '#f87171', fontSize: '0.85rem' },
  empty: { color: '#64748b', textAlign: 'center', padding: '2rem', fontSize: '0.9rem' },
}

/* ── Sample hierarchy data (used when API unavailable) ── */
const SAMPLE_CLASSES = [
  { name: '@baseclass', parent: null, type: 'ABSTRACT', description: 'Root of all classes' },
  { name: 'Data-', parent: '@baseclass', type: 'DATA', description: 'Base data class' },
  { name: 'Data-Admin-Operator-ID', parent: 'Data-', type: 'DATA', description: 'Operator identity' },
  { name: 'Data-Portal', parent: 'Data-', type: 'DATA', description: 'Portal configuration' },
  { name: 'Work-', parent: '@baseclass', type: 'ABSTRACT', description: 'Base work class' },
  { name: 'FeCredit-', parent: 'Work-', type: 'ABSTRACT', description: 'FeCredit namespace' },
  { name: 'FeCredit-LoanApp-', parent: 'FeCredit-', type: 'ABSTRACT', description: 'Loan application' },
  { name: 'FeCredit-LoanApp-Work', parent: 'FeCredit-LoanApp-', type: 'CASE', description: 'Loan case type' },
  { name: 'FeCredit-LoanApp-Work-PersonalLoan', parent: 'FeCredit-LoanApp-Work', type: 'CASE', description: 'Personal loan case' },
  { name: 'Embed-', parent: '@baseclass', type: 'EMBED', description: 'Embedded pages' },
  { name: 'Embed-Address', parent: 'Embed-', type: 'EMBED', description: 'Address embed' },
  { name: 'Code-', parent: '@baseclass', type: 'CODE', description: 'Code/utility classes' },
  { name: 'Code-Pega-List', parent: 'Code-', type: 'CODE', description: 'List utility' },
]

const SAMPLE_PROPERTIES = {
  '@baseclass': [
    { name: 'pxObjClass', type: 'TEXT', mode: 'System', required: false },
    { name: 'pxCreateDateTime', type: 'DATETIME', mode: 'System', required: false },
  ],
  'FeCredit-LoanApp-Work-PersonalLoan': [
    { name: 'LoanAmount', type: 'DECIMAL', mode: 'Local', required: true },
    { name: 'LoanTerm', type: 'INTEGER', mode: 'Local', required: true },
    { name: 'InterestRate', type: 'DECIMAL', mode: 'Local', required: false },
    { name: 'CustomerName', type: 'TEXT', mode: 'Local', required: true },
    { name: 'Status', type: 'TEXT', mode: 'Inherited', required: false },
  ],
}

const SAMPLE_RULES = {
  'FeCredit-LoanApp-Work-PersonalLoan': [
    { name: 'pyDefault', ruleType: 'Data Transform', status: 'AVAILABLE' },
    { name: 'Eligibility', ruleType: 'When Rule', status: 'AVAILABLE' },
    { name: 'LoanDecision', ruleType: 'Decision Table', status: 'CHECKED_IN' },
  ],
}

const TYPE_ICONS = {
  ABSTRACT: '📁', CONCRETE: '📄', DATA: '💾', CASE: '💼', EMBED: '📎', CODE: '⚙️',
}

/* ── Build tree from flat list ──────────────────────────── */
function buildTree(classes) {
  const map = {}
  classes.forEach((c) => { map[c.name] = { ...c, children: [] } })
  const roots = []
  classes.forEach((c) => {
    if (c.parent && map[c.parent]) {
      map[c.parent].children.push(map[c.name])
    } else if (!c.parent) {
      roots.push(map[c.name])
    } else {
      roots.push(map[c.name])
    }
  })
  return roots
}

/* ── Build inheritance chain ────────────────────────────── */
function buildInheritanceChain(className, classMap) {
  const chain = [className]
  let current = className
  const visited = new Set()
  while (current && !visited.has(current)) {
    visited.add(current)
    const cls = classMap[current]
    if (cls?.parent) {
      chain.push(cls.parent)
      current = cls.parent
    } else if (current !== '@baseclass') {
      // Pattern inheritance: strip last segment
      const idx = current.lastIndexOf('-')
      if (idx > 0) {
        const parent = current.substring(0, idx + 1)
        if (classMap[parent]) {
          chain.push(parent)
          current = parent
          continue
        }
      }
      if (current !== '@baseclass') chain.push('@baseclass')
      break
    } else {
      break
    }
  }
  return chain
}

/* ── TreeNode component ─────────────────────────────────── */
function TreeNode({ node, depth, selected, onSelect, search }) {
  const [expanded, setExpanded] = useState(depth < 2)
  const hasChildren = node.children && node.children.length > 0
  const matchesSearch = !search || node.name.toLowerCase().includes(search.toLowerCase())
  const childMatches = hasChildren && node.children.some(
    (c) => c.name.toLowerCase().includes((search || '').toLowerCase())
  )

  if (search && !matchesSearch && !childMatches) return null

  const isSelected = selected === node.name
  const icon = TYPE_ICONS[node.type] || '📄'

  return (
    <>
      <div
        role="treeitem"
        aria-selected={isSelected}
        aria-expanded={hasChildren ? expanded : undefined}
        tabIndex={0}
        onClick={() => onSelect(node.name)}
        onKeyDown={(e) => e.key === 'Enter' && onSelect(node.name)}
        style={{
          display: 'flex', alignItems: 'center', gap: '0.3rem',
          padding: '0.3rem 0.5rem', paddingLeft: `${depth * 16 + 8}px`,
          cursor: 'pointer', fontSize: '0.82rem', color: isSelected ? '#f1f5f9' : '#94a3b8',
          background: isSelected ? '#334155' : 'transparent',
          borderLeft: isSelected ? '2px solid #6366f1' : '2px solid transparent',
        }}
      >
        {hasChildren ? (
          <span
            onClick={(e) => { e.stopPropagation(); setExpanded(!expanded) }}
            style={{ cursor: 'pointer', fontSize: '0.7rem', width: '14px', textAlign: 'center', flexShrink: 0 }}
          >
            {expanded ? '▼' : '▶'}
          </span>
        ) : (
          <span style={{ width: '14px', flexShrink: 0 }} />
        )}
        <span>{icon}</span>
        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{node.name}</span>
      </div>
      {expanded && hasChildren && node.children.map((child) => (
        <TreeNode
          key={child.name}
          node={child}
          depth={depth + 1}
          selected={selected}
          onSelect={onSelect}
          search={search}
        />
      ))}
    </>
  )
}

/* ── Tab: Properties ────────────────────────────────────── */
function PropertiesTab({ className }) {
  const props = SAMPLE_PROPERTIES[className] || []
  if (props.length === 0) return <div style={S.empty}>No properties defined for this class.</div>
  return (
    <table style={S.table}>
      <thead>
        <tr>
          <th style={S.th}>Name</th>
          <th style={S.th}>Type</th>
          <th style={S.th}>Mode</th>
          <th style={S.th}>Required</th>
        </tr>
      </thead>
      <tbody>
        {props.map((p) => (
          <tr key={p.name}>
            <td style={{ ...S.td, color: '#a5f3fc', fontWeight: 600 }}>{p.name}</td>
            <td style={S.td}><span style={S.badge}>{p.type}</span></td>
            <td style={{ ...S.td, color: '#64748b' }}>{p.mode}</td>
            <td style={S.td}>{p.required ? '✓' : '—'}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

/* ── Tab: Rules ─────────────────────────────────────────── */
function RulesTab({ className }) {
  const rules = SAMPLE_RULES[className] || []
  if (rules.length === 0) return <div style={S.empty}>No rules defined for this class.</div>
  return (
    <table style={S.table}>
      <thead>
        <tr>
          <th style={S.th}>Rule Name</th>
          <th style={S.th}>Type</th>
          <th style={S.th}>Status</th>
        </tr>
      </thead>
      <tbody>
        {rules.map((r) => (
          <tr key={r.name}>
            <td style={{ ...S.td, color: '#a5f3fc', fontWeight: 600 }}>{r.name}</td>
            <td style={S.td}><span style={S.badge}>{r.ruleType}</span></td>
            <td style={{ ...S.td, color: r.status === 'AVAILABLE' ? '#4ade80' : '#fbbf24' }}>{r.status}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

/* ── Tab: Inheritance ───────────────────────────────────── */
function InheritanceTab({ className, classMap }) {
  const chain = useMemo(() => buildInheritanceChain(className, classMap), [className, classMap])
  return (
    <div>
      <div style={{ color: '#94a3b8', fontSize: '0.8rem', marginBottom: '1rem' }}>
        Inheritance chain from {className} to @baseclass:
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {chain.map((c, i) => (
          <div key={c} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            {i > 0 && <span style={{ color: '#64748b', marginLeft: '0.5rem' }}>↑</span>}
            <div style={{
              padding: '0.5rem 1rem', background: i === 0 ? '#6366f120' : '#1e293b',
              border: `1px solid ${i === 0 ? '#6366f1' : '#334155'}`,
              borderRadius: '0.5rem', color: i === 0 ? '#6366f1' : '#f1f5f9',
              fontWeight: i === 0 ? 700 : 400, fontSize: '0.85rem',
            }}>
              {TYPE_ICONS[classMap[c]?.type] || '📄'} {c}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ── Main Component ─────────────────────────────────────── */
const TABS = ['Properties', 'Rules', 'Inheritance']

export default function ClassInventoryPage() {
  const [classes, setClasses] = useState(SAMPLE_CLASSES)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState('@baseclass')
  const [activeTab, setActiveTab] = useState('Properties')

  useEffect(() => {
    setLoading(true)
    dataApi.listClasses()
      .then((r) => {
        const data = r.data?.content || r.data || []
        if (data.length > 0) setClasses(data)
      })
      .catch(() => { /* use sample data */ })
      .finally(() => setLoading(false))
  }, [])

  const tree = useMemo(() => buildTree(classes), [classes])
  const classMap = useMemo(() => {
    const m = {}
    classes.forEach((c) => { m[c.name] = c })
    return m
  }, [classes])

  const selectedClass = classMap[selected]

  return (
    <div style={S.page}>
      {/* Left: Tree View */}
      <div style={S.left}>
        <div style={S.leftHeader}>
          <div style={S.leftTitle}>🗄️ Class Hierarchy</div>
          <input
            style={S.search}
            placeholder="Search classes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search classes"
          />
        </div>
        <div style={S.treeWrap} role="tree" aria-label="Class hierarchy">
          {loading && <div style={{ ...S.muted, padding: '1rem' }}>Loading...</div>}
          {error && <div style={{ ...S.err, padding: '1rem' }}>{error}</div>}
          {tree.map((node) => (
            <TreeNode
              key={node.name}
              node={node}
              depth={0}
              selected={selected}
              onSelect={setSelected}
              search={search}
            />
          ))}
        </div>
      </div>

      {/* Right: Detail Panel */}
      <div style={S.right}>
        <div style={S.rightHeader}>
          <h2 style={S.rightTitle}>
            {TYPE_ICONS[selectedClass?.type] || '📄'} {selected}
          </h2>
          <div style={S.rightSub}>
            {selectedClass?.type || 'CLASS'} · {selectedClass?.description || 'No description'}
          </div>
        </div>

        {/* Tabs */}
        <div style={S.tabs} role="tablist">
          {TABS.map((t) => (
            <button
              key={t}
              role="tab"
              aria-selected={activeTab === t}
              style={{ ...S.tab, ...(activeTab === t ? S.tabActive : {}) }}
              onClick={() => setActiveTab(t)}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div style={S.content} role="tabpanel">
          {activeTab === 'Properties' && <PropertiesTab className={selected} />}
          {activeTab === 'Rules' && <RulesTab className={selected} />}
          {activeTab === 'Inheritance' && <InheritanceTab className={selected} classMap={classMap} />}
        </div>
      </div>
    </div>
  )
}
