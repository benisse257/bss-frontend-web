import { mockProducts } from '@/services/api/mockData'
import type { Produit } from '@/types/produit'
export const marketApi = { list: async (): Promise<Produit[]> => mockProducts }
