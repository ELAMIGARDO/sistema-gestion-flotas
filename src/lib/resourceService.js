import { api } from './api'

export const createResourceService = (endpoint) => ({
  getAll: async () => (await api.get(endpoint)).data,
  getById: async (id) => (await api.get(`${endpoint}/${id}`)).data,
  create: async (payload) => (await api.post(endpoint, payload)).data,
  update: async (id, payload) => (await api.put(`${endpoint}/${id}`, payload)).data,
  remove: async (id) => (await api.delete(`${endpoint}/${id}`)).data
})
