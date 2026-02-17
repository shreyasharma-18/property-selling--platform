import api from './api'

export const authService = {
  async login(email, password, type = 'user') {
    const endpoint = type === 'builder' ? '/auth/builder/login' : '/auth/user/login'
    const response = await api.post(endpoint, { email, password })
    return response.data
  },

  async register(userData, type = 'user') {
    const endpoint = type === 'builder' ? '/auth/builder/signup' : '/auth/user/signup'
    const response = await api.post(endpoint, userData)
    return response.data
  },

  async getCurrentUser() {
    const response = await api.get('/auth/me')
    return response.data
  },

  async logout() {
    const response = await api.get('/auth/logout')
    return response.data
  },

  async forgotPassword(email) {
    const response = await api.post('/auth/forgot-password', { email })
    return response.data
  },

  async resetPassword(token, password, passwordConfirm) {
    const response = await api.patch(`/auth/reset-password/${token}`, { password, passwordConfirm })
    return response.data
  },

  async updatePassword(passwordCurrent, password, passwordConfirm) {
    const response = await api.patch('/auth/update-password', { passwordCurrent, password, passwordConfirm })
    return response.data
  }
}