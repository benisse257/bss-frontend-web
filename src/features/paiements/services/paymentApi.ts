import { apiClient } from '@/services/api/apiClient'
import { USE_MOCKS } from '@/services/api/apiConfig'
import type { Paiement } from '@/types/paiement'

const mockPayments: Paiement[] = [
  { id: 1, utilisateurId: 1, referencePaiement: 'PAY-2026-0001', montant: 50000, devise: 'BIF', statut: 'REUSSI', moyenPaiement: 'MOBILE_MONEY' },
]

export const paymentApi = {
  history: async (): Promise<Paiement[]> => USE_MOCKS ? mockPayments : (await apiClient.get('/paiements/historique')).data,
}
