import axios from 'axios'
import { useAuthStore } from '../stores/authStore'

const apiClient = axios.create({ baseURL: '/api' })

/** Decode JWT payload without external library */
function decodeJwtPayload(token) {
  try {
    const base64Url = token.split('.')[1]
    if (!base64Url) return null
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/')
    const json = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    )
    return JSON.parse(json)
  } catch {
    return null
  }
}

/** Check if token expires within the next bufferMs (default 60s) */
function isTokenExpiringSoon(token, bufferMs = 60_000) {
  const payload = decodeJwtPayload(token)
  if (!payload?.exp) return true
  return payload.exp * 1000 - Date.now() < bufferMs
}

let refreshPromise = null

async function refreshAccessToken() {
  if (refreshPromise) return refreshPromise

  const { refreshToken } = useAuthStore.getState()
  if (!refreshToken) return Promise.reject(new Error('No refresh token'))

  refreshPromise = axios
    .post('/api/v1/auth/refresh', { refreshToken })
    .then((res) => {
      const data = res.data
      const newAccess = data.token || data.accessToken
      const newRefresh = data.refreshToken || refreshToken
      useAuthStore.getState().setTokens(newAccess, newRefresh)
      return newAccess
    })
    .finally(() => { refreshPromise = null })

  return refreshPromise
}

/** Show toast notification (uses a simple event-based approach) */
function showToast(message, type = 'error') {
  window.dispatchEvent(new CustomEvent('bpm-toast', { detail: { message, type } }))
  console.warn(`[BPM ${type}] ${message}`)
}

// ── Request interceptor: attach Bearer token, auto-refresh if expiring ──
apiClient.interceptors.request.use(async (config) => {
  let { accessToken } = useAuthStore.getState()

  if (accessToken && isTokenExpiringSoon(accessToken)) {
    try {
      accessToken = await refreshAccessToken()
    } catch { /* let 401 handler deal with it */ }
  }

  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`
  }
  return config
})

// ── Response interceptor: handle all error status codes ──
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config
    const status = error.response?.status
    const detail = error.response?.data?.detail || error.response?.data?.message || error.message

    // 401: try refresh once, then logout
    if (status === 401 && !originalRequest._retried) {
      originalRequest._retried = true
      try {
        const newToken = await refreshAccessToken()
        originalRequest.headers.Authorization = `Bearer ${newToken}`
        return apiClient(originalRequest)
      } catch {
        useAuthStore.getState().logout()
        window.location.href = '/login'
        return Promise.reject(error)
      }
    }
    if (status === 401) {
      useAuthStore.getState().logout()
      window.location.href = '/login'
      return Promise.reject(error)
    }

    // 403: check portal mismatch → redirect, else toast
    if (status === 403) {
      const { accessToken } = useAuthStore.getState()
      const payload = decodeJwtPayload(accessToken)
      const currentPath = window.location.pathname
      if (payload?.defaultPortal === 'STUDIO' && currentPath.startsWith('/portal')) {
        window.location.href = '/studio'
      } else if (payload?.defaultPortal === 'OPERATOR' && currentPath.startsWith('/studio')) {
        window.location.href = '/portal'
      } else {
        showToast(`Access denied: ${detail}`, 'error')
      }
      return Promise.reject(error)
    }

    // 404, 409, 422: toast with detail
    if ([404, 409, 422].includes(status)) {
      showToast(detail, 'warning')
      return Promise.reject(error)
    }

    // 500, 502, 503, 504: toast + log correlationId
    if (status >= 500) {
      const traceId = error.response?.data?.traceId || error.response?.data?.errorCode || ''
      showToast(`Server error: ${detail}${traceId ? ` (${traceId})` : ''}`, 'error')
      return Promise.reject(error)
    }

    // Network error: retry with exponential backoff (3 retries)
    if (!error.response && !originalRequest._networkRetry) {
      originalRequest._networkRetry = 0
    }
    if (!error.response && (originalRequest._networkRetry || 0) < 3) {
      originalRequest._networkRetry = (originalRequest._networkRetry || 0) + 1
      const delay = 1000 * Math.pow(2, originalRequest._networkRetry - 1) // 1s, 2s, 4s
      await new Promise(r => setTimeout(r, delay))
      return apiClient(originalRequest)
    }
    if (!error.response) {
      showToast('Network error. Please check your connection.', 'error')
    }

    return Promise.reject(error)
  }
)

export { apiClient, decodeJwtPayload, isTokenExpiringSoon }
export default apiClient
