import { mockProcedures } from '@/services/api/mockData';
import { apiClient } from '@/services/api/apiClient';
import { appConfig } from '@/config/appConfig';

export const procedureApi = {
  list: async (params) => {
    if (appConfig.useMocks) return mockProcedures;
    const { data } = await apiClient.get('/api/procedures', { params });
    return data;
  },
  listPublic: async (params) => {
    if (appConfig.useMocks) return mockProcedures;
    const { data } = await apiClient.get('/api/public/procedures', { params });
    return data;
  },
  getById: async (id) => {
    if (appConfig.useMocks) return mockProcedures.find((p) => String(p.id) === String(id)) || null;
    const { data } = await apiClient.get(`/api/procedures/${id}`);
    return data;
  },
  getPublicById: async (id) => {
    if (appConfig.useMocks) return mockProcedures.find((p) => String(p.id) === String(id)) || null;
    const { data } = await apiClient.get(`/api/public/procedures/${id}`);
    return data;
  },
  create: async (payload) => {
    if (appConfig.useMocks) return { id: Date.now(), ...payload, statut: 'PUBLISHED' };
    const { data } = await apiClient.post('/api/procedures', payload);
    return data;
  },
  update: async (id, payload) => {
    if (appConfig.useMocks) return { id, ...payload };
    const { data } = await apiClient.put(`/api/procedures/${id}`, payload);
    return data;
  },
  remove: async (id) => {
    if (appConfig.useMocks) return;
    await apiClient.delete(`/api/procedures/${id}`);
  },
  listSteps: async (procedureId) => {
    if (appConfig.useMocks) return [];
    const { data } = await apiClient.get(`/api/procedures/${procedureId}/etapes`);
    return data;
  },
  listRequirements: async (procedureId) => {
    if (appConfig.useMocks) return [];
    const { data } = await apiClient.get(`/api/procedures/${procedureId}/exigences`);
    return data;
  },
  listDocuments: async (procedureId) => {
    if (appConfig.useMocks) return [];
    const { data } = await apiClient.get(`/api/procedures/${procedureId}/documents`);
    return data;
  },
};
