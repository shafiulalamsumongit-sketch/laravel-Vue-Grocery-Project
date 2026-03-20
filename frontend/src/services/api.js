import axios from 'axios'

const api = axios.create({
  //baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1',
  baseURL: 'http://localhost:8000/api/v1',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
})

// Request interceptor - add auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Response interceptor - handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default api

// Auth
export const authAPI = {
  login: (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
  logout: () => api.post('/auth/logout'),
  user: () => api.get('/auth/user'),
  updateProfile: (data) => api.put('/auth/profile', data),
}

// Products
export const productAPI = {
  list: (params) => api.get('/products', { params }),
  featured: () => api.get('/products/featured'),
  search: (q) => api.get('/products/search', { params: { q } }),
  show: (slug) => api.get(`/products/${slug}`),
}

// Categories
export const categoryAPI = {
  list: () => api.get('/categories'),
  show: (slug) => api.get(`/categories/${slug}`),
}

// Cart (authenticated)
export const cartAPI = {
  get: () => api.get('/cart'),
  add: (data) => api.post('/cart', data),
  update: (itemId, data) => api.put(`/cart/${itemId}`, data),
  remove: (itemId) => api.delete(`/cart/${itemId}`),
  clear: () => api.delete('/cart'),
  merge: (sessionId) => api.post('/cart/merge', { session_id: sessionId }),
}

// Guest cart
export const guestCartAPI = {
  initSession: () => api.post('/guest/session'),
  get: (sessionId) => api.get(`/guest/cart/${sessionId}`),
  add: (sessionId, data) => api.post(`/guest/cart/${sessionId}`, data),
  update: (sessionId, itemId, data) => api.put(`/guest/cart/${sessionId}/${itemId}`, data),
  remove: (sessionId, itemId) => api.delete(`/guest/cart/${sessionId}/${itemId}`),
  clear: (sessionId) => api.delete(`/guest/cart/${sessionId}`),
}

// Orders
export const orderAPI = {
  list: () => api.get('/orders'),
  show: (orderNumber) => api.get(`/orders/${orderNumber}`),
  checkout: (data) => api.post('/checkout', data),
  guestCheckout: (data) => api.post('/checkout/guest', data),
  track: (orderNumber) => api.get(`/orders/track/${orderNumber}`),
  cancel: (orderNumber) => api.post(`/orders/${orderNumber}/cancel`),
}

// Payments
export const paymentAPI = {
  createStripeIntent: (data) => api.post('/payment/stripe/intent', data),
  createPaypalOrder: (data) => api.post('/payment/paypal/order', data),
  capturePaypalOrder: (data) => api.post('/payment/paypal/capture', data),
}
