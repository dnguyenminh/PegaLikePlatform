import { useNavigate } from 'react-router-dom'

/**
 * App Studio simplified nav items — E2.1-E2.3
 * Low-code view hides complex tools like Activity Designer, Integration Hub, Security Designer.
 */
export const APP_STUDIO_NAV = [
  { label: 'Home', icon: '🏠', path: '/studio/app-studio' },
  { label: 'Case Types', icon: '📋', path: '/studio/case-types' },
  { label: 'Data', icon: '🗃️', path: '/studio/data' },
  { label: 'Channels', icon: '📡', path: '/studio/channels' },
  { label: 'AI', icon: '🤖', path: '/studio/ai' },
  { label: 'Explore', icon: '🔎', path: '/studio/explore' },
]

const S = {
  wrapper: { height: '100%', display: 'flex', flexDirection: 'column' },
  banner: {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '0.5rem 1rem', background: '#1e293b', borderBottom: '1px solid #334155',
    fontSize: '0.78rem',
  },
  bannerLabel: { color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '0.4rem' },
  devStudioBtn: {
    display: 'flex', alignItems: 'center', gap: '0.35rem',
    padding: '0.3rem 0.6rem', background: 'transparent',
    border: '1px solid #475569', borderRadius: '0.25rem',
    color: '#6366f1', cursor: 'pointer', fontSize: '0.72rem', fontWeight: 500,
  },
  content: { flex: 1, overflow: 'auto' },
}

/**
 * AppStudioLayout — Low-code view wrapper.
 * Shows a banner with "Open in Dev Studio" button (E2.5) and renders simplified content.
 * The AppShell sidebar should use APP_STUDIO_NAV items when in App Studio mode.
 *
 * Requirements: E2.1-E2.7
 */
export default function AppStudioLayout({ children }) {
  const navigate = useNavigate()

  const handleOpenDevStudio = () => {
    navigate('/studio')
  }

  return (
    <div style={S.wrapper}>
      {/* App Studio banner with "Open in Dev Studio" — E2.5 */}
      <div style={S.banner}>
        <span style={S.bannerLabel}>
          <span style={{ fontSize: '1rem' }}>🎨</span>
          App Studio — Low-Code View
        </span>
        <button
          style={S.devStudioBtn}
          onClick={handleOpenDevStudio}
          title="Switch to Dev Studio for advanced features"
        >
          🔧 Open in Dev Studio
        </button>
      </div>

      {/* Content area — E2.6 */}
      <div style={S.content}>{children}</div>
    </div>
  )
}
