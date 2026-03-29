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

export const dataApi = {
  // Classes
  listClasses:    (params)     => client.get('/classes', { params }),
  getClass:       (name)       => client.get(`/classes/${name}`),
  createClass:    (data)       => client.post('/classes', data),
  getClassSchema: (name)       => client.get(`/classes/${name}/schema`),

  // Data Transforms
  listTransforms: (params)     => client.get('/data/transforms', { params }),
  getTransform:   (name)       => client.get(`/data/transforms/${name}`),
  saveTransform:  (data)       => client.post('/data/transforms', data),

  // Data Pages
  listDataPages:  (params)     => client.get('/data/pages', { params }),
  getDataPage:    (name)       => client.get(`/data/pages/${name}`),
  saveDataPage:   (data)       => client.post('/data/pages', data),
  loadDataPage:   (name, data) => client.post(`/data/pages/${name}/load`, data),

  // Properties (for auto-complete)
  listProperties: (className)  => client.get(`/classes/${className}/properties`),
}
