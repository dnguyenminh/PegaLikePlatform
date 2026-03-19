export { default as apiClient } from './client'

// Cases API
export const casesApi = {
  create: (data) => apiClient.post('/cases', data),
  get: (id) => apiClient.get(`/cases/${id}`),
  advance: (id, data) => apiClient.put(`/cases/${id}/advance`, data),
  resolve: (id, data) => apiClient.put(`/cases/${id}/resolve`, data),
  getHistory: (id) => apiClient.get(`/cases/${id}/history`),
  getWorklist: (operatorId) => apiClient.get(`/cases/worklist/${operatorId}`),
}

// Auth API
export const authApi = {
  login: (credentials) => apiClient.post('/auth/login', credentials),
  refresh: (refreshToken) => apiClient.post('/auth/refresh', { refreshToken }),
  logout: () => apiClient.post('/auth/logout'),
}

// UI API
export const uiApi = {
  getSection: (name, className) => apiClient.get(`/ui/sections/by-name/${name}`, { params: { className } }),
  renderForm: (caseId, className) => apiClient.get(`/ui/render/${caseId}`, { params: { className } }),
  getPortal: (name) => apiClient.get(`/ui/portals/${name}/resolve`),
}

// Data API
export const dataApi = {
  createClass: (data) => apiClient.post('/data/classes', data),
  getClass: (name) => apiClient.get(`/data/classes/${name}`),
  getClassSchema: (name) => apiClient.get(`/data/classes/${name}/schema`),
  loadDataPage: (name, params) => apiClient.post(`/data/pages/${name}/load`, params),
}

// Notifications API
export const notificationsApi = {
  getAll: (operatorId) => apiClient.get(`/notifications/${operatorId}`),
  markRead: (id) => apiClient.put(`/notifications/${id}/read`),
}

import apiClient from './client'
