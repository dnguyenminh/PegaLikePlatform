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

export const integrationApi = {
  // Connectors stored as rules
  list:   (params) => client.get('/rules', { params: { ...params, ruleType: 'Rule-Connect-REST', size: 100 } }),
  create: (data)   => client.post('/rules', { ...data, ruleType: 'Rule-Connect-REST' }),
  // Runtime operations
  test:   (name)          => client.post(`/connectors/${name}/test`),
  invoke: (name, data)    => client.post(`/connectors/${name}/execute`, data),
}
