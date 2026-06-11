import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api/v1',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (res) => res.data,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('access_token')
      window.location.href = '/login'
    }
    return Promise.reject(err)
  }
)

export const ordersApi = {
  list: (params) => api.get('/orders', { params }),
  get: (id) => api.get(`/orders/${id}`),
  create: (data) => api.post('/orders', data),
  update: (id, data) => api.patch(`/orders/${id}`, data),
}

export const inventoryApi = {
  list: (params) => api.get('/inventory', { params }),
  update: (sku, data) => api.patch(`/inventory/${sku}`, data),
  sync: () => api.post('/inventory/sync'),
}

export const connectionsApi = {
  list: () => api.get('/connections'),
  sync: (id) => api.post(`/connections/${id}/sync`),
  disconnect: (id) => api.delete(`/connections/${id}`),
}

export default api
