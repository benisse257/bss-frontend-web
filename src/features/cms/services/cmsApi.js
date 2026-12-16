import { apiClient } from '@/services/api/apiClient';
import { USE_MOCKS } from '@/services/api/apiConfig';

export const cmsApi = {
  listPublicPages: async () => (USE_MOCKS ? [] : (await apiClient.get('/api/public/cms/pages')).data),
  getPublicPageByCode: async (code) => (USE_MOCKS ? null : (await apiClient.get(`/api/public/cms/pages/${code}`)).data),
  listPages: async () => (await apiClient.get('/api/cms/pages')).data,
  getPage: async (id) => (await apiClient.get(`/api/cms/pages/${id}`)).data,
  createPage: async (payload) => (await apiClient.post('/api/cms/pages', payload)).data,
  updatePage: async (id, payload) => (await apiClient.put(`/api/cms/pages/${id}`, payload)).data,
  updateStatus: async (id, payload) => (await apiClient.patch(`/api/cms/pages/${id}/statut`, payload)).data,
  listVersions: async (id) => (await apiClient.get(`/api/cms/pages/${id}/versions`)).data,
};
