import api from './api'

export const propertyService = {
  async getAllProperties(params = {}) {
    const response = await api.get('/properties', { params })
    return response.data
  },

  async getFeaturedProperties() {
    const response = await api.get('/properties/featured')
    return response.data
  },

  async getPropertyById(id) {
    const response = await api.get(`/properties/${id}`)
    return response.data
  },

  async createProperty(data) {
    const response = await api.post('/properties', data)
    return response.data
  },

  async updateProperty(id, data) {
    const response = await api.patch(`/properties/${id}`, data)
    return response.data
  },

  async deleteProperty(id) {
    const response = await api.delete(`/properties/${id}`)
    return response.data
  },

  async uploadImages(id, images) {
    const response = await api.post(`/properties/${id}/images`, { images })
    return response.data
  },

  async deleteImage(id, imageId) {
    const response = await api.delete(`/properties/${id}/images/${imageId}`)
    return response.data
  },

  async getBuilderProperties() {
    const response = await api.get('/properties/builder/my-listings')
    return response.data
  }
}