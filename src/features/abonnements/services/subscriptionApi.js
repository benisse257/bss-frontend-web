import { apiClient } from '@/services/api/apiClient';
import { USE_MOCKS } from '@/services/api/apiConfig';
import { mockPlans } from '@/services/api/mockData';

export const subscriptionApi = {
  listPlans: async () => (USE_MOCKS ? mockPlans : (await apiClient.get('/api/abonnements/formules')).data),
  subscribe: async (formuleId) => (USE_MOCKS ? { formuleId, statut: 'ACTIF' } : (await apiClient.post(`/api/abonnements/souscrire/${formuleId}`)).data),
  mySubscription: async () => (USE_MOCKS ? null : (await apiClient.get('/api/abonnements/mon-abonnement')).data),
  history: async () => (USE_MOCKS ? [] : (await apiClient.get('/api/abonnements/historique')).data),
};
