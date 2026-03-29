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

export const decisionApi = {
  /* Evaluate */
  evaluateTable:      (id, data) => client.post(`/decisions/table/${id}/evaluate`, data),
  evaluateTree:       (id, data) => client.post(`/decisions/tree/${id}/evaluate`, data),
  evaluateWhen:       (id, data) => client.post(`/decisions/when/${id}/evaluate`, data),
  /* Save / CRUD */
  saveDecisionTable:  (payload)  => client.post('/rules', { ...payload, ruleType: 'Rule-Declare-DecisionTable' }),
  saveDecisionTree:   (payload)  => client.post('/rules', { ...payload, ruleType: 'Rule-Declare-DecisionTree' }),
  saveWhenRule:        (payload)  => client.post('/rules', { ...payload, ruleType: 'Rule-Obj-When' }),
}
