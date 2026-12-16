import { apiClient } from '@/services/api/apiClient';
import { USE_MOCKS } from '@/services/api/apiConfig';

export const institutionApi = {
  list: async (params) => (USE_MOCKS ? [] : (await apiClient.get('/api/institutions', { params })).data),
  listPublic: async () => (USE_MOCKS ? [] : (await apiClient.get('/api/public/institutions')).data),
  getById: async (id) => (USE_MOCKS ? null : (await apiClient.get(`/api/institutions/${id}`)).data),
  getPublicById: async (id) => (USE_MOCKS ? null : (await apiClient.get(`/api/public/institutions/${id}`)).data),
  create: async (payload) => (await apiClient.post('/api/institutions', payload)).data,
  update: async (id, payload) => (await apiClient.put(`/api/institutions/${id}`, payload)).data,
  remove: async (id) => { await apiClient.delete(`/api/institutions/${id}`); },
};
