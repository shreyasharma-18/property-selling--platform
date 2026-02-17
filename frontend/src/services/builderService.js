import api from './api'

export const builderService = {
  async getDashboardStats() {
    const response = await api.get('/builders/dashboard')
    return response.data
  },

  async getProperties() {
    const response = await api.get('/builders/properties')
    return response.data
  },

  async getInvestors() {
    const response = await api.get('/builders/investors')
    return response.data
  },

  async getProfile() {
    const response = await api.get('/builders/profile')
    return response.data
  },

  async updateProfile(data) {
    const response = await api.patch('/builders/profile', data)
    return response.data
  },

  async updateLogo(logo) {
    const response = await api.patch('/builders/logo', { logo })
    return response.data
  },

  async updateSettings(settings) {
    const response = await api.patch('/builders/settings', settings)
    return response.data
  },

  async getTransactions() {
    const response = await api.get('/builders/transactions')
    return response.data
  },

  async getPayoutHistory() {
    const response = await api.get('/builders/payouts')
    return response.data
  },

  async addTeamMember(data) {
    const response = await api.post('/builders/team', data)
    return response.data
  },

  async removeTeamMember(memberId) {
    const response = await api.delete(`/builders/team/${memberId}`)
    return response.data
  }
}