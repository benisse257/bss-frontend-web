import { apiClient } from '@/services/api/apiClient';
import { USE_MOCKS } from '@/services/api/apiConfig';

export const auditApi = {
  listEvents: async (params) => (USE_MOCKS ? [] : (await apiClient.get('/api/audit/evenements', { params })).data),
  listJournaux: async (params) => (USE_MOCKS ? [] : (await apiClient.get('/api/audit/journaux', { params })).data),
  listUserJournaux: async (id) => (USE_MOCKS ? [] : (await apiClient.get(`/api/audit/journaux/utilisateur/${id}`)).data),
  listSecurity: async (params) => (USE_MOCKS ? [] : (await apiClient.get('/api/audit/securite', { params })).data),
};
