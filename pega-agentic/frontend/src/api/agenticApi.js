import axios from 'axios'

const api = axios.create({ baseURL: '/api/v1' })

export const agentApi = {
  create: (data) => api.post('/agentic/agents', data).then(r => r.data),
  execute: (id, input) => api.post(`/agentic/agents/${id}/execute`, input).then(r => r.data),
  getTraces: (execId) => api.get(`/agentic/executions/${execId}/traces`).then(r => r.data),
  listTools: () => api.get('/agentic/tools').then(r => r.data),
  approve: (traceId, operatorId) => api.post(`/agentic/approve/${traceId}?operatorId=${operatorId}`),
}

export const blueprintApi = {
  generate: (data) => api.post('/ai/blueprint', data).then(r => r.data),
}
