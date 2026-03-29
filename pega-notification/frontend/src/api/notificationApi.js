import axios from 'axios'

const api = axios.create({ baseURL: '/api/v1/notifications' })

export const templateApi = {
  list: () => api.get('/templates').then(r => r.data),
  get: (id) => api.get(`/templates/${id}`).then(r => r.data),
  create: (data) => api.post('/templates', data).then(r => r.data),
  update: (id, data) => api.put(`/templates/${id}`, data).then(r => r.data),
  delete: (id) => api.delete(`/templates/${id}`),
}

export const logApi = {
  list: () => api.get('/logs').then(r => r.data),
}
