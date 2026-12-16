import { apiClient } from '@/services/api/apiClient';
import { USE_MOCKS } from '@/services/api/apiConfig';
import { mockTenders } from '@/services/api/mockData';

export const tenderApi = {
  list: async (params) => {
    if (USE_MOCKS) return mockTenders;
    const { data } = await apiClient.get('/api/appels-offres', { params });
    return data;
  },
  getById: async (id) => {
    if (USE_MOCKS) return mockTenders.find((t) => String(t.id) === String(id)) || null;
    const { data } = await apiClient.get(`/api/appels-offres/${id}`);
    return data;
  },
  create: async (payload) => (await apiClient.post('/api/appels-offres', payload)).data,
  publish: async (id) => (await apiClient.post(`/api/appels-offres/${id}/publier`)).data,
};
