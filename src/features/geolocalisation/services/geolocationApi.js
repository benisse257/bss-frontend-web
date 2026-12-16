import { apiClient } from '@/services/api/apiClient';
import { USE_MOCKS } from '@/services/api/apiConfig';

export const geolocationApi = {
  listProvinces: async () => (USE_MOCKS ? [] : (await apiClient.get('/api/geolocalisation/provinces')).data),
  listCommunes: async (provinceId) => (USE_MOCKS ? [] : (await apiClient.get('/api/geolocalisation/communes', { params: provinceId ? { provinceId } : undefined })).data),
  listPublicProvinces: async () => (USE_MOCKS ? [] : (await apiClient.get('/api/public/geographie/provinces')).data),
  listPublicCommunes: async (provinceId) => (USE_MOCKS ? [] : (await apiClient.get(`/api/public/geographie/provinces/${provinceId}/communes`)).data),
  listPublicZones: async (communeId) => (USE_MOCKS ? [] : (await apiClient.get(`/api/public/geographie/communes/${communeId}/zones`)).data),
  listPublicCollines: async (zoneId) => (USE_MOCKS ? [] : (await apiClient.get(`/api/public/geographie/zones/${zoneId}/collines`)).data),
  listLocalisations: async () => (USE_MOCKS ? [] : (await apiClient.get('/api/public/geographie/localisations')).data),
};
