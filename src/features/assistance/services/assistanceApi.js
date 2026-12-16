import { apiClient } from '@/services/api/apiClient';
import { appConfig } from '@/config/appConfig';

export const assistanceApi = {
  async list(params) {
    if (appConfig.useMocks) return [];
    const { data } = await apiClient.get('/api/assistance/demandes', { params });
    return data;
  },
  async listMine() {
    if (appConfig.useMocks) return [];
    const { data } = await apiClient.get('/api/assistance/demandes/moi');
    return data;
  },
  async getById(id) {
    const { data } = await apiClient.get(`/api/assistance/demandes/${id}`);
    return data;
  },
  async getMineById(id) {
    const { data } = await apiClient.get(`/api/assistance/demandes/moi/${id}`);
    return data;
  },
  async create(payload) {
    const { data } = await apiClient.post('/api/assistance/demandes', payload);
    return data;
  },
  async updateStatus(id, payload) {
    const { data } = await apiClient.patch(`/api/assistance/demandes/${id}/statut`, payload);
    return data;
  },
  async listMessages(id) {
    const { data } = await apiClient.get(`/api/assistance/demandes/${id}/messages`);
    return data;
  },
  async sendMessage(id, payload) {
    const { data } = await apiClient.post(`/api/assistance/demandes/${id}/messages`, payload);
    return data;
  },
  async listMyMessages(id) {
    const { data } = await apiClient.get(`/api/assistance/demandes/moi/${id}/messages`);
    return data;
  },
  async sendMyMessage(id, payload) {
    const { data } = await apiClient.post(`/api/assistance/demandes/moi/${id}/messages`, payload);
    return data;
  },
  async listAttachments(id) {
    const { data } = await apiClient.get(`/api/assistance/demandes/${id}/pieces-jointes`);
    return data;
  },
  async addAttachment(id, payload) {
    const { data } = await apiClient.post(`/api/assistance/demandes/${id}/pieces-jointes`, payload);
    return data;
  },
  async addMyAttachment(id, payload) {
    const { data } = await apiClient.post(`/api/assistance/demandes/moi/${id}/pieces-jointes`, payload);
    return data;
  },
  async history(id) {
    const { data } = await apiClient.get(`/api/assistance/demandes/${id}/historique`);
    return data;
  },
};
