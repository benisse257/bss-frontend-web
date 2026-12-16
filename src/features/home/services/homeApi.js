import { apiClient } from '@/services/api/apiClient';
import { USE_MOCKS } from '@/services/api/apiConfig';
import { mockServices, mockProducts } from '@/services/api/mockData';

export const homeApi = {
  getHighlights: async () => {
    if (USE_MOCKS) return { services: mockServices.slice(0, 4), products: mockProducts.slice(0, 4) };
    const [servicesRes, productsRes] = await Promise.allSettled([
      apiClient.get('/api/public/services'),
      apiClient.get('/api/marche/produits'),
    ]);
    return {
      services: servicesRes.status === 'fulfilled' ? (servicesRes.value.data || []).slice(0, 4) : [],
      products: productsRes.status === 'fulfilled' ? (productsRes.value.data || []).slice(0, 4) : [],
    };
  },
};
