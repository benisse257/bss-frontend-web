import { mockPlans } from '@/services/api/mockData'
import type { PlanAbonnement } from '@/types/paiement'
export const subscriptionApi = { listPlans: async (): Promise<PlanAbonnement[]> => mockPlans }
