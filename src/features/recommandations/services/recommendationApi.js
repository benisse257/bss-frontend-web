import { apiClient } from '@/services/api/apiClient';
import { USE_MOCKS } from '@/services/api/apiConfig';

export const recommendationApi = {
  forMe: async () => (USE_MOCKS ? [] : (await apiClient.get('/api/recommandations/pour-moi')).data),
};
