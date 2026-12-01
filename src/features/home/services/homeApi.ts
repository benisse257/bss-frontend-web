import { mockServices, mockProducts } from '@/services/api/mockData'
export const homeApi = { getHighlights: async () => ({ services: mockServices, products: mockProducts }) }
