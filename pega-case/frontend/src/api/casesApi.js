import axios from 'axios'

const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api',
  timeout: 30000,
  headers: { 'Content-Type': 'application/json' },
})

// Attach token từ localStorage (shared với shell qua zustand persist)
client.interceptors.request.use((config) => {
  try {
    const auth = JSON.parse(localStorage.getItem('bpm-auth-storage') || '{}')
    const token = auth?.state?.accessToken
    if (token) config.headers.Authorization = `Bearer ${token}`
  } catch (_) {}
  return config
})

/**
 * Case Type Designer API — development-time endpoints for defining case types.
 * Maps to CaseEngineController: /api/v1/cases/types
 */
export const casesApi = {
  // ── Case Type CRUD ──────────────────────────────────────────────────
  listTypes:   (params) => client.get('/v1/cases/types', { params }),
  getType:     (id)     => client.get(`/v1/cases/types/${id}`),
  createType:  (data)   => client.post('/v1/cases/types', data),
  updateType:  (id, data) => client.put(`/v1/cases/types/${id}`, data),

  // ── Case Instance APIs (runtime, kept for Worklist module) ──────────
  list:       (params) => client.get('/v1/cases/open', { params }),
  get:        (id)     => client.get(`/v1/cases/${id}`),
  create:     (data)   => client.post('/v1/cases', data),
  advance:    (id, data) => client.put(`/v1/cases/${id}/advance`, data),
  resolve:    (id, data) => client.put(`/v1/cases/${id}/resolve`, data),
  getHistory: (id)     => client.get(`/v1/cases/${id}/history`),
  getWorklist:(opId)   => client.get(`/v1/cases/worklist/${opId}`),
}
