import { apiClient } from '@/services/api/apiClient';
import { USE_MOCKS } from '@/services/api/apiConfig';

const mockPayments = [
  { id: 1, utilisateurId: 1, referencePaiement: 'PAY-2026-0001', montant: 50000, devise: 'BIF', statut: 'REUSSI', moyenPaiement: 'MOBILE_MONEY' },
];

export const paymentApi = {
  // Abonnements (spec /api/paiements/*)
  history: async () => (USE_MOCKS ? mockPayments : (await apiClient.get('/api/paiements/historique')).data),
  myPayments: async () => (USE_MOCKS ? mockPayments : (await apiClient.get('/api/paiements/me')).data),
  initiate: async (payload) => (USE_MOCKS ? { id: Date.now(), ...payload, statut: 'EN_ATTENTE' } : (await apiClient.post('/api/paiements/initier', payload)).data),
  confirmSuccess: async (transactionId) => (USE_MOCKS ? { transactionId, statut: 'REUSSI' } : (await apiClient.post(`/api/paiements/${transactionId}/confirmer-succes`)).data),

  // Mobile Money simulation (spec /api/payments/*)
  initiateMobileMoney: async (payload) => (USE_MOCKS ? { reference: `MM-${Date.now()}`, ...payload, statut: 'PENDING' } : (await apiClient.post('/api/payments/initiate', payload)).data),
  mobileMoneyStatus: async (reference) => (USE_MOCKS ? { reference, statut: 'REUSSI' } : (await apiClient.get(`/api/payments/${reference}/status`)).data),
  myMobileMoney: async () => (USE_MOCKS ? [] : (await apiClient.get('/api/payments/me')).data),
  mobileMoneyHistory: async () => (USE_MOCKS ? mockPayments : (await apiClient.get('/api/payments/history')).data),
};
