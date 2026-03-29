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

export const slaApi = {
  // SLA definitions stored as rules
  listDefinitions:  (params) => client.get('/rules', { params: { ...params, ruleType: 'Rule-Obj-SLADefinition' } }),
  createDefinition: (data)   => client.post('/rules', { ...data, ruleType: 'Rule-Obj-SLADefinition' }),
  // SLA runtime instances
  listInstances:    (params) => client.get('/sla', { params }),
  getStatus:        (id)     => client.get(`/sla/${id}/status`),
  getDashboard:     ()       => client.get('/sla/dashboard'),
}
