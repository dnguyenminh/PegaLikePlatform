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

export const reportingApi = {
  // Report definitions stored as rules
  listReports:    (params) => client.get('/rules', { params: { ...params, ruleType: 'Rule-Obj-Report-Definition', size: 100 } }),
  createReport:   (data)   => client.post('/rules', { ...data, ruleType: 'Rule-Obj-Report-Definition' }),
  // Runtime operations
  executeReport:  (name, params) => client.post(`/reports/${name}/execute`, params),
  getDashboard:   (id)     => client.get(`/dashboards/${id}`),
  exportReport:   (name, params) => client.post(`/reports/${name}/execute`, params, { responseType: 'blob' }),
}
