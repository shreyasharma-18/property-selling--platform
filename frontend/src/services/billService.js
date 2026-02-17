import api from './api'

export const billService = {
  async getUserBills(params = {}) {
    const response = await api.get('/bills', { params })
    return response.data
  },

  async createBill(data) {
    const response = await api.post('/bills', data)
    return response.data
  },

  async getBillById(id) {
    const response = await api.get(`/bills/${id}`)
    return response.data
  },

  async updateBill(id, data) {
    const response = await api.patch(`/bills/${id}`, data)
    return response.data
  },

  async deleteBill(id) {
    const response = await api.delete(`/bills/${id}`)
    return response.data
  },

  async getBillStats() {
    const response = await api.get('/bills/stats')
    return response.data
  },

  async uploadReceipt(id, receiptImage) {
    const response = await api.post(`/bills/${id}/receipt`, { receiptImage })
    return response.data
  }
}