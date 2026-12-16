import { apiClient } from '@/services/api/apiClient';

// Session cache: avoid repeated downloads. Store blob promise (not object URL) so each consumer controls its own URL lifecycle.
const blobCache = new Map(); // id -> Promise<Blob>

export const documentApi = {
  async upload(file) {
    const fd = new FormData();
    fd.append('fichier', file);
    const { data } = await apiClient.post('/api/documents', fd);
    return data;
  },
  async getById(id) { return (await apiClient.get(`/api/documents/${id}`)).data; },
  async listMine() { return (await apiClient.get('/api/documents/moi')).data; },
  async fetchBlob(id, { signal } = {}) {
    const key = String(id);
    const existing = blobCache.get(key);
    if (existing) return existing;
    const promise = apiClient.get(`/api/documents/${id}/telecharger`, {
      responseType: 'blob',
      signal,
    }).then(({ data }) => data).catch((err) => {
      blobCache.delete(key); // allow retry after failure
      throw err;
    });
    blobCache.set(key, promise);
    return promise;
  },
  clearBlobCache() { blobCache.clear(); },
};
