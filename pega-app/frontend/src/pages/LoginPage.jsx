import { useState } from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import { useAuthStore } from '../stores/authStore'
import { decodeJwtPayload } from '../core/apiClient'

export default function LoginPage() {
  const [form, setForm] = useState({ username: '', password: '' })
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const { login, isAuthenticated, defaultPortal } = useAuthStore()
  const navigate = useNavigate()

  // If already authenticated, redirect to portal
  if (isAuthenticated) {
    const dest = defaultPortal === 'STUDIO' ? '/studio' : '/portal'
    return <Navigate to={dest} replace />
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const res = await fetch('/api/v1/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) {
        const err = await res.json().catch(() => ({}))
        throw new Error(err.message || 'Đăng nhập thất bại')
      }
      const data = await res.json()

      // Extract token — backend may return as "token" or "accessToken"
      const accessToken = data.token || data.accessToken
      const refreshToken = data.refreshToken

      // Decode JWT to extract claims (E6.4: sub, tenantId, roles, defaultPortal, exp)
      const claims = decodeJwtPayload(accessToken) || {}

      login({
        accessToken,
        refreshToken,
        operatorId: data.operatorId || claims.sub || data.user,
        roles: data.roles || claims.roles || [],
        tenantId: data.tenantId || claims.tenantId,
        defaultPortal: data.defaultPortal || claims.defaultPortal || 'OPERATOR',
      })

      const destination =
        data.redirectTo ||
        ((data.defaultPortal || claims.defaultPortal) === 'STUDIO' ? '/studio' : '/portal')
      navigate(destination)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={styles.root}>
      <div style={styles.card}>
        <div style={styles.header}>
          <div style={{ fontSize: '2.5rem' }}>⚡</div>
          <h1 style={styles.title}>BPM Platform</h1>
          <p style={styles.subtitle}>Đăng nhập để tiếp tục</p>
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          <label htmlFor="username" style={styles.srOnly}>Username</label>
          <input
            id="username"
            type="text"
            placeholder="Username"
            value={form.username}
            required
            autoComplete="username"
            onChange={(e) => setForm({ ...form, username: e.target.value })}
            style={styles.input}
          />
          <label htmlFor="password" style={styles.srOnly}>Password</label>
          <input
            id="password"
            type="password"
            placeholder="Password"
            value={form.password}
            required
            autoComplete="current-password"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            style={styles.input}
          />
          {error && (
            <p role="alert" style={styles.error}>
              {error}
            </p>
          )}
          <button type="submit" disabled={loading} style={{ ...styles.button, opacity: loading ? 0.7 : 1, cursor: loading ? 'not-allowed' : 'pointer' }}>
            {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
          </button>
        </form>
      </div>
    </div>
  )
}

const styles = {
  root: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0f172a' },
  card: { width: '22rem', background: '#1e293b', borderRadius: '1rem', padding: '2.5rem', border: '1px solid #334155' },
  header: { textAlign: 'center', marginBottom: '2rem' },
  title: { color: '#f1f5f9', fontWeight: 800, fontSize: '1.5rem', margin: '0.5rem 0 0.25rem' },
  subtitle: { color: '#64748b', fontSize: '0.875rem' },
  form: { display: 'flex', flexDirection: 'column', gap: '1rem' },
  input: { padding: '0.75rem', background: '#0f172a', border: '1px solid #334155', borderRadius: '0.5rem', color: '#f1f5f9', fontSize: '0.875rem', outline: 'none' },
  error: { color: '#f87171', fontSize: '0.8rem', margin: 0 },
  button: { padding: '0.75rem', background: '#6366f1', border: 'none', borderRadius: '0.5rem', color: '#fff', fontWeight: 700 },
  srOnly: { position: 'absolute', width: '1px', height: '1px', padding: 0, margin: '-1px', overflow: 'hidden', clip: 'rect(0,0,0,0)', whiteSpace: 'nowrap', borderWidth: 0 },
}
