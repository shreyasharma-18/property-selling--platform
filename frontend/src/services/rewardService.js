import api from './api'

export const rewardService = {
  async getPointsHistory() {
    const response = await api.get('/rewards/points-history')
    return response.data
  },

  async getCreditHistory() {
    const response = await api.get('/rewards/credit-history')
    return response.data
  },

  async getAvailableRewards() {
    const response = await api.get('/rewards/available-rewards')
    return response.data
  },

  async convertPointsToCredits(points) {
    const response = await api.post('/rewards/convert-points', { points })
    return response.data
  },

  async redeemCredits(propertyId) {
    const response = await api.post(`/rewards/redeem/${propertyId}`)
    return response.data
  },

  async getLeaderboard() {
    const response = await api.get('/rewards/leaderboard')
    return response.data
  }
}