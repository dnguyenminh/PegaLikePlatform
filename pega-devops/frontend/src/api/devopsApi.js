import axios from 'axios'

const api = axios.create({ baseURL: '/api/v1/devops' })

export const devopsApi = {
  listRulesets: () => api.get('/rulesets').then(r => r.data),
  lockRuleset: (name, version, password) => api.post(`/rulesets/${name}/lock?version=${version}&password=${password}`),
  makeAvailable: (name, version) => api.post(`/rulesets/${name}/available?version=${version}`),
  checkGuardrails: (ruleset, version) => api.post(`/guardrails/check?ruleset=${ruleset}&version=${version}`).then(r => r.data),
  exportRAP: (definition, operatorId) => api.post(`/rap/export?operatorId=${operatorId}`, definition, { responseType: 'blob' }),
  validateRAP: (definition) => api.post('/rap/validate', definition).then(r => r.data),
  searchRules: (query) => api.get(`/rules/search?query=${query}`).then(r => r.data),
}
