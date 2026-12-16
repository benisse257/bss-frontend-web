import { apiClient } from '@/services/api/apiClient';
import { USE_MOCKS } from '@/services/api/apiConfig';
import { mockProducts } from '@/services/api/mockData';

export const marketApi = {
  list: async (params) => (USE_MOCKS ? mockProducts : (await apiClient.get('/api/marche/produits', { params })).data),
  getById: async (id) => (USE_MOCKS ? mockProducts.find((p) => String(p.id) === String(id)) || null : (await apiClient.get(`/api/marche/produits/${id}`)).data),
  getByReference: async (reference) => (await apiClient.get(`/api/marche/produits/reference/${reference}`)).data,
  myProducts: async () => (USE_MOCKS ? [] : (await apiClient.get('/api/marche/produits/me')).data),
  create: async (payload) => (await apiClient.post('/api/marche/produits', payload)).data,
  update: async (id, payload) => (await apiClient.put(`/api/marche/produits/${id}`, payload)).data,
  remove: async (id) => { await apiClient.delete(`/api/marche/produits/${id}`); },
  publish: async (id) => (await apiClient.post(`/api/marche/produits/${id}/publier`)).data,
  listCategories: async () => (USE_MOCKS ? [] : (await apiClient.get('/api/marche/categories')).data),
  createCategory: async (payload) => (await apiClient.post('/api/marche/categories', payload)).data,
  listImages: async (produitId) => (await apiClient.get(`/api/marche/produits/${produitId}/images`)).data,
  addImage: async (produitId, payload) => (await apiClient.post(`/api/marche/produits/${produitId}/images`, payload)).data,
  deleteImage: async (produitId, imageId) => { await apiClient.delete(`/api/marche/produits/${produitId}/images/${imageId}`); },
  listFavorites: async () => (USE_MOCKS ? [] : (await apiClient.get('/api/marche/favoris')).data),
  addFavorite: async (payload) => (await apiClient.post('/api/marche/favoris', payload)).data,
  removeFavorite: async (produitId) => { await apiClient.delete(`/api/marche/favoris/produit/${produitId}`); },
  report: async (produitId, payload) => (await apiClient.post(`/api/marche/produits/${produitId}/signalements`, payload)).data,
  listReports: async () => (await apiClient.get('/api/marche/moderation/signalements')).data,
  decideReport: async (id, payload) => (await apiClient.post(`/api/marche/moderation/signalements/${id}/decider`, payload)).data,
};
