import { apiClient } from '@/services/api/apiClient';

export const applicationApi = {
  listMine: async () => (await apiClient.get('/api/opportunites/candidatures/me')).data,
  apply: async (payload) => (await apiClient.post('/api/opportunites/candidatures', payload)).data,
};
