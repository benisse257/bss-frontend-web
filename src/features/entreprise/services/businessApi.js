import { apiClient } from '@/services/api/apiClient';
import { appConfig } from '@/config/appConfig';

export const businessApi = {
  async getMe() {
    if (appConfig.useMocks) return null;
    const { data } = await apiClient.get('/api/entreprises/me');
    return data;
  },
  async updateMe(payload) {
    const { data } = await apiClient.put('/api/entreprises/me', payload);
    return data;
  },
  async listActivities() {
    const { data } = await apiClient.get('/api/entreprises/me/activites');
    return data;
  },
  async addActivity(payload) {
    const { data } = await apiClient.post('/api/entreprises/me/activites', payload);
    return data;
  },
  async deleteActivity(id) {
    await apiClient.delete(`/api/entreprises/me/activites/${id}`);
  },
  async listSpecialites() {
    const { data } = await apiClient.get('/api/entreprises/me/specialites');
    return data;
  },
  async addSpecialite(payload) {
    const { data } = await apiClient.post('/api/entreprises/me/specialites', payload);
    return data;
  },
  async deleteSpecialite(id) {
    await apiClient.delete(`/api/entreprises/me/specialites/${id}`);
  },
  async listZones() {
    const { data } = await apiClient.get('/api/entreprises/me/zones-intervention');
    return data;
  },
  async addZone(payload) {
    const { data } = await apiClient.post('/api/entreprises/me/zones-intervention', payload);
    return data;
  },
  async deleteZone(id) {
    await apiClient.delete(`/api/entreprises/me/zones-intervention/${id}`);
  },
  async listVerificationRequests() {
    const { data } = await apiClient.get('/api/verifications-entreprises/demandes');
    return data;
  },
  async createVerificationRequest(payload) {
    const { data } = await apiClient.post('/api/verifications-entreprises/demandes', payload);
    return data;
  },
  async addVerificationDocument(id, payload) {
    const { data } = await apiClient.post(`/api/verifications-entreprises/demandes/${id}/documents`, payload);
    return data;
  },
  async getVerificationHistory(id) {
    const { data } = await apiClient.get(`/api/verifications-entreprises/demandes/${id}/historique`);
    return data;
  },
};
