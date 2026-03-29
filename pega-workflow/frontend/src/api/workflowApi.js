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

export const workflowApi = {
  list:          (params)     => client.get('/flows', { params }),
  get:           (id)         => client.get(`/flows/${id}`),
  create:        (data)       => client.post('/flows', data),
  update:        (id, data)   => client.put(`/flows/${id}`, data),
  execute:       (id, data)   => client.post(`/flows/${id}/execute`, data),
  advance:       (id, data)   => client.put(`/flow-instances/${id}/advance`, data),
  listInstances: (params)     => client.get('/flow-instances', { params }),
}
