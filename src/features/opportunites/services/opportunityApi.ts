import { mockOpportunities } from '@/services/api/mockData'
import type { Opportunite } from '@/types/opportunite'
export const opportunityApi = { list: async (): Promise<Opportunite[]> => mockOpportunities }
