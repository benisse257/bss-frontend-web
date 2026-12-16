import { apiClient } from '@/services/api/apiClient';
import { USE_MOCKS } from '@/services/api/apiConfig';

export const statisticsApi = {
  getDashboard: async () => (USE_MOCKS ? null : (await apiClient.get('/api/statistiques/tableau-de-bord')).data),
};
