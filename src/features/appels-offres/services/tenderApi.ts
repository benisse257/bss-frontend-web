import { mockTenders } from '@/services/api/mockData'
import type { AppelOffre } from '@/types/appel-offre'
export const tenderApi = { list: async (): Promise<AppelOffre[]> => mockTenders }
