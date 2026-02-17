import api from './api'

export const userService = {
  async getProfile() {
    const response = await api.get('/users/profile')
    return response.data
  },

  async updateProfile(data) {
    const response = await api.patch('/users/profile', data)
    return response.data
  },

  async updateAvatar(avatar) {
    const response = await api.patch('/users/profile/avatar', { avatar })
    return response.data
  },

  async getWishlist() {
    const response = await api.get('/users/wishlist')
    return response.data
  },

  async addToWishlist(propertyId) {
    const response = await api.post('/users/wishlist', { propertyId })
    return response.data
  },

  async removeFromWishlist(propertyId) {
    const response = await api.delete(`/users/wishlist/${propertyId}`)
    return response.data
  },

  async getUserStats() {
    const response = await api.get('/users/stats')
    return response.data
  },

  async updateNotificationPreferences(preferences) {
    const response = await api.patch('/users/notification-preferences', preferences)
    return response.data
  }
}