import { apiClient } from '@/services/api/apiClient';
import { appConfig } from '@/config/appConfig';

export const notificationApi = {
  async list(params) {
    if (appConfig.useMocks) return [];
    const { data } = await apiClient.get('/api/notifications', { params });
    return data;
  },
  async unreadCount() {
    if (appConfig.useMocks) return { count: 0 };
    const { data } = await apiClient.get('/api/notifications/non-lues/compteur');
    return data;
  },
  async markAsRead(id) {
    const { data } = await apiClient.patch(`/api/notifications/${id}/lue`);
    return data;
  },
  async getPreferences() {
    const { data } = await apiClient.get('/api/notifications/preferences');
    return data;
  },
  async updatePreferences(payload) {
    const { data } = await apiClient.put('/api/notifications/preferences', payload);
    return data;
  },
};
