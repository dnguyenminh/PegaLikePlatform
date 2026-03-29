import axios from 'axios'

const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api/v1',
  timeout: 30000,
  headers: { 'Content-Type': 'application/json' },
})

client.interceptors.request.use((config) => {
  try {
    const auth = JSON.parse(localStorage.getItem('bpm-auth-storage') || '{}')
    const token = auth?.state?.accessToken
    if (token) config.headers.Authorization = `Bearer ${token}`
  } catch (_) {}
  return config
})

export const securityApi = {
  listOperators:     (params) => client.get('/operators', { params }),
  createOperator:    (data)   => client.post('/operators', data),
  listAccessGroups:  (params) => client.get('/access-groups', { params }),
  createAccessGroup: (data)   => client.post('/access-groups', data),
  getAuditLog:       (params) => client.get('/audit-log', { params }),
  checkAccess:       (data)   => client.post('/security/check', data),
}
