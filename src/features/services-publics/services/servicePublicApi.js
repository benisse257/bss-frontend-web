import { mockServices } from '@/services/api/mockData';
import { apiClient } from '@/services/api/apiClient';
import { appConfig } from '@/config/appConfig';

export const servicePublicApi = {
  list: async (params) => {
    if (appConfig.useMocks) return mockServices.map((s) => ({ ...s, statut: s.statut || 'ACTIVE' }));
    const { data } = await apiClient.get('/api/services', { params });
    return data;
  },
  listPublic: async (params) => {
    if (appConfig.useMocks) return mockServices.map((s) => ({ ...s, statut: s.statut || 'ACTIVE' }));
    const { data } = await apiClient.get('/api/public/services', { params });
    return data;
  },
  getById: async (id) => {
    if (appConfig.useMocks) return mockServices.find((s) => String(s.id) === String(id)) || null;
    const { data } = await apiClient.get(`/api/services/${id}`);
    return data;
  },
  getPublicById: async (id) => {
    if (appConfig.useMocks) return mockServices.find((s) => String(s.id) === String(id)) || null;
    const { data } = await apiClient.get(`/api/public/services/${id}`);
    return data;
  },
  create: async (payload) => {
    if (appConfig.useMocks) return { id: Date.now(), ...payload, statut: 'PUBLISHED' };
    const { data } = await apiClient.post('/api/services', payload);
    return data;
  },
  update: async (id, payload) => {
    if (appConfig.useMocks) return { id, ...payload };
    const { data } = await apiClient.put(`/api/services/${id}`, payload);
    return data;
  },
  remove: async (id) => {
    if (appConfig.useMocks) return;
    await apiClient.delete(`/api/services/${id}`);
  },
  updateStatus: async (id, payload) => {
    if (appConfig.useMocks) return { id, ...payload };
    const { data } = await apiClient.patch(`/api/services/${id}/statut`, payload);
    return data;
  },
  listCategories: async () => {
    if (appConfig.useMocks) return [];
    const { data } = await apiClient.get('/api/public/categories-services');
    return data;
  },
  createCategory: async (payload) => {
    if (appConfig.useMocks) return { id: Date.now(), ...payload };
    const { data } = await apiClient.post('/api/categories-services', payload);
    return data;
  },
  listContacts: async (serviceId) => {
    if (appConfig.useMocks) return [];
    const { data } = await apiClient.get(`/api/services/${serviceId}/contacts`);
    return data;
  },
  listHoraires: async (serviceId) => {
    if (appConfig.useMocks) return [];
    const { data } = await apiClient.get(`/api/services/${serviceId}/horaires`);
    return data;
  },
};
