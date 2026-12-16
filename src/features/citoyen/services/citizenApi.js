import { apiClient } from '@/services/api/apiClient';
import { appConfig } from '@/config/appConfig';

export const citizenApi = {
  async getMe() {
    if (appConfig.useMocks) return null;
    const { data } = await apiClient.get('/api/citoyens/moi');
    return data;
  },
  async updateMe(payload) {
    const { data } = await apiClient.put('/api/citoyens/moi', payload);
    return data;
  },
  async updateLocation(payload) {
    const { data } = await apiClient.put('/api/citoyens/moi/localisation', payload);
    return data;
  },
  async listCompetences() {
    const { data } = await apiClient.get('/api/citoyens/moi/competences');
    return data;
  },
  async addCompetence(payload) {
    const { data } = await apiClient.post('/api/citoyens/moi/competences', payload);
    return data;
  },
  async updateCompetence(id, payload) {
    const { data } = await apiClient.put(`/api/citoyens/moi/competences/${id}`, payload);
    return data;
  },
  async deleteCompetence(id) {
    await apiClient.delete(`/api/citoyens/moi/competences/${id}`);
  },
  async listSpecialites() {
    const { data } = await apiClient.get('/api/citoyens/moi/specialites');
    return data;
  },
  async addSpecialite(payload) {
    const { data } = await apiClient.post('/api/citoyens/moi/specialites', payload);
    return data;
  },
  async deleteSpecialite(id) {
    await apiClient.delete(`/api/citoyens/moi/specialites/${id}`);
  },
};
