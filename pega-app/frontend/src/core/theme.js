/**
 * Shared design tokens for BPM Platform — Constellation-inspired dark theme.
 * Import in shell and expose via CSS custom properties.
 */
export const theme = {
  // Backgrounds
  bgBase: '#0f172a',
  bgSurface: '#1e293b',
  bgElevated: '#0a0f1e',
  bgHover: '#334155',
  bgActive: 'rgba(99,102,241,0.1)',

  // Borders
  border: '#1e293b',
  borderLight: '#334155',

  // Text
  textPrimary: '#f1f5f9',
  textSecondary: '#94a3b8',
  textMuted: '#64748b',
  textDisabled: '#475569',

  // Accent
  accent: '#6366f1',
  accentHover: '#818cf8',
  accentText: '#c7d2fe',

  // Status
  success: '#22c55e',
  warning: '#f59e0b',
  error: '#ef4444',
  info: '#0ea5e9',

  // Fonts
  fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
  fontSizeSm: '0.75rem',
  fontSizeMd: '0.85rem',
  fontSizeLg: '1rem',

  // Spacing
  radius: '0.375rem',
  radiusLg: '0.5rem',
}

/** Inject CSS custom properties onto :root */
export function injectThemeVars() {
  const root = document.documentElement
  root.style.setProperty('--bg-base', theme.bgBase)
  root.style.setProperty('--bg-surface', theme.bgSurface)
  root.style.setProperty('--bg-elevated', theme.bgElevated)
  root.style.setProperty('--bg-hover', theme.bgHover)
  root.style.setProperty('--border', theme.border)
  root.style.setProperty('--border-light', theme.borderLight)
  root.style.setProperty('--text-primary', theme.textPrimary)
  root.style.setProperty('--text-secondary', theme.textSecondary)
  root.style.setProperty('--text-muted', theme.textMuted)
  root.style.setProperty('--accent', theme.accent)
  root.style.setProperty('--accent-hover', theme.accentHover)
  root.style.setProperty('--success', theme.success)
  root.style.setProperty('--warning', theme.warning)
  root.style.setProperty('--error', theme.error)
  root.style.setProperty('--font-family', theme.fontFamily)
}
