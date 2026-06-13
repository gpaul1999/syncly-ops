import axios from 'axios'

const BASE = import.meta.env.VITE_API_URL || ''

const api = axios.create({
  baseURL: `${BASE}/api/v1`,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    'X-Requested-With': 'XMLHttpRequest',
  },
})

// ── Token refresh queue ────────────────────────────────────────────────
let isRefreshing = false
let failedQueue = []

function processQueue(error, token = null) {
  failedQueue.forEach((p) => (error ? p.reject(error) : p.resolve(token)))
  failedQueue = []
}

function redirectToLogin() {
  localStorage.removeItem('access_token')
  localStorage.removeItem('refresh_token')
  window.location.href = '/login'
}

const delay = (ms) => new Promise((res) => setTimeout(res, ms))

// Endpoints that don't require a Bearer token
const UNAUTHED_PATHS = ['/auth/login', '/auth/register', '/auth/forgot-password', '/auth/reset-password', '/auth/refresh']
const isUnauthed = (url) => UNAUTHED_PATHS.some((p) => url.startsWith(p))

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token')
  if (token && !isUnauthed(config.url)) {
    config.headers.Authorization = `Bearer ${token}`
  }

  // Auto-attach Idempotency-Key for POST requests to resource endpoints
  if (
    config.method === 'post' &&
    !isUnauthed(config.url) &&
    !config.url.startsWith('/webhooks') &&
    !config.headers['Idempotency-Key']
  ) {
    config.headers['Idempotency-Key'] = crypto.randomUUID()
  }

  return config
})

api.interceptors.response.use(
  (res) => res.data,
  async (err) => {
    const original = err.config

    // Handle 429 — wait Retry-After then retry once
    if (err.response?.status === 429 && !original._retried429) {
      const retryAfter = parseInt(err.response.headers['retry-after'] ?? '60', 10)
      original._retried429 = true
      await delay(retryAfter * 1000)
      return api(original)
    }

    // Not a 401 — let caller handle it
    if (err.response?.status !== 401) {
      return Promise.reject(err)
    }

    // 401 on auth endpoints (wrong credentials etc.) — let page handle it
    if (isUnauthed(original.url)) {
      return Promise.reject(err)
    }

    // 401 after retry → refresh didn't help → force login
    if (original._retry) {
      processQueue(new Error('session_expired'), null)
      redirectToLogin()
      return Promise.reject(err)
    }

    // Queue additional requests while refresh is in flight
    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        failedQueue.push({ resolve, reject })
      })
        .then((token) => {
          original.headers.Authorization = `Bearer ${token}`
          return api(original)
        })
        .catch(() => {
          redirectToLogin()
          return Promise.reject(err)
        })
    }

    original._retry = true
    isRefreshing = true

    const refreshToken = localStorage.getItem('refresh_token')
    if (!refreshToken) {
      isRefreshing = false
      redirectToLogin()
      return Promise.reject(err)
    }

    try {
      const { data } = await axios.post(
        `${BASE}/api/v1/auth/refresh`,
        null,
        { headers: { 'X-Refresh-Token': refreshToken, 'X-Requested-With': 'XMLHttpRequest' } },
      )
      const { accessToken, refreshToken: newRefresh } = data.data
      localStorage.setItem('access_token', accessToken)
      localStorage.setItem('refresh_token', newRefresh)
      processQueue(null, accessToken)
      original.headers.Authorization = `Bearer ${accessToken}`
      return api(original)
    } catch (refreshErr) {
      processQueue(refreshErr, null)
      redirectToLogin()
      return Promise.reject(refreshErr)
    } finally {
      isRefreshing = false
    }
  },
)

// ── Auth ──────────────────────────────────────────────────────────────
export const authApi = {
  login:          (data) => api.post('/auth/login', data),
  register:       (data) => api.post('/auth/register', data),
  changePassword: (data) => api.put('/auth/password', data),
  forgotPassword: (data) => api.post('/auth/forgot-password', data),
  resetPassword:  (data) => api.post('/auth/reset-password', data),
}

// ── Shops ─────────────────────────────────────────────────────────────
export const shopsApi = {
  list:          ()         => api.get('/shops'),
  getConnectUrl: (platform) => api.get(`/shops/connect/${platform}`),
  disconnect:    (shopId)   => api.delete(`/shops/${shopId}`),
}

// ── Orders ────────────────────────────────────────────────────────────
export const ordersApi = {
  list: (params) => api.get('/orders', { params }),
  get:  (id)     => api.get(`/orders/${id}`),
}

// ── Products & Inventory ──────────────────────────────────────────────
export const productsApi = {
  list:            (params)           => api.get('/products', { params }),
  get:             (id)               => api.get(`/products/${id}`),
  create:          (data)             => api.post('/products', data),
  update:          (id, data)         => api.put(`/products/${id}`, data),
  delete:          (id)               => api.delete(`/products/${id}`),
  setInventory:    (id, data)         => api.put(`/products/${id}/inventory`, data),
  adjustInventory: (id, data)         => api.post(`/products/${id}/inventory/adjust`, data),
  getMappings:     (id)               => api.get(`/products/${id}/mappings`),
  createMapping:   (id, data)         => api.post(`/products/${id}/mappings`, data),
  deleteMapping:   (id, mappingId)    => api.delete(`/products/${id}/mappings/${mappingId}`),
}

// ── Shipments ─────────────────────────────────────────────────────────
export const shipmentsApi = {
  list:       (params)  => api.get('/shipments', { params }),
  get:        (id)      => api.get(`/shipments/${id}`),
  getByOrder: (orderId) => api.get(`/shipments/by-order/${orderId}`),
  create:     (data)    => api.post('/shipments', data),
  sync:       (id)      => api.post(`/shipments/${id}/sync`),
  getLabel:   (id)      => api.get(`/shipments/${id}/label`),
  cancel:     (id)      => api.post(`/shipments/${id}/cancel`),
}

// ── Notifications ─────────────────────────────────────────────────────
export const notificationsApi = {
  getSettings:    ()              => api.get('/notifications/settings'),
  getChannel:     (channel)       => api.get(`/notifications/settings/${channel}`),
  updateChannel:  (channel, data) => api.put(`/notifications/settings/${channel}`, data),
  deleteChannel:  (channel)       => api.delete(`/notifications/settings/${channel}`),
  test:           (channel)       => api.post(`/notifications/settings/${channel}/test`),
}

// ── Users ─────────────────────────────────────────────────────────────
export const usersApi = {
  me:     ()     => api.get('/users/me'),
  update: (data) => api.put('/users/me', data),
}

// ── Reports ───────────────────────────────────────────────────────────
export const reportsApi = {
  dashboard:   ()       => api.get('/reports/dashboard'),
  revenue:     (params) => api.get('/reports/revenue', { params }),
  orders:      (params) => api.get('/reports/orders', { params }),
  topProducts: (params) => api.get('/reports/top-products', { params }),
  inventory:   (params) => api.get('/reports/inventory', { params }),
}

export default api
