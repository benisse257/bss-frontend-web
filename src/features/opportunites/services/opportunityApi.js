import { apiClient } from '@/services/api/apiClient';
import { appConfig } from '@/config/appConfig';
import { mockOpportunities } from '@/services/api/mockData';

export const opportunityApi = {
  list: async (params) => {
    if (appConfig.useMocks) return mockOpportunities;
    const { data } = await apiClient.get('/api/opportunites', { params });
    return data;
  },
  getById: async (id) => {
    if (appConfig.useMocks) return mockOpportunities.find((o) => String(o.id) === String(id)) || null;
    const { data } = await apiClient.get(`/api/opportunites/${id}`);
    return data;
  },
  create: async (payload) => (await apiClient.post('/api/opportunites', payload)).data,
  publish: async (id) => (await apiClient.post(`/api/opportunites/${id}/publier`)).data,
  apply: async (payload) => (await apiClient.post('/api/opportunites/candidatures', payload)).data,
  myCandidatures: async () => (await apiClient.get('/api/opportunites/candidatures/me')).data,
};
