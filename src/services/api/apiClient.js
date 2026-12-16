import axios from 'axios';
import i18n from '@/i18n/i18n';
import { API_BASE_URL } from './apiConfig';

const TOKEN_KEY = 'bss_access_token';

let accessToken = null;
function readStoredToken() {
  try { return localStorage.getItem(TOKEN_KEY); } catch { return null; }
}
export const tokenStore = {
  get: () => accessToken || readStoredToken(),
  set: (token) => {
    accessToken = token || null;
    try {
      if (token) localStorage.setItem(TOKEN_KEY, token);
      else localStorage.removeItem(TOKEN_KEY);
    } catch { /* ignore storage errors */ }
  },
  clear: () => {
    accessToken = null;
    try { localStorage.removeItem(TOKEN_KEY); } catch { /* ignore */ }
  },
};

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 20000,
  headers: { Accept: 'application/json' },
});

apiClient.interceptors.request.use((config) => {
  const token = tokenStore.get();
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  // avoid double /api when baseURL already ends with /api and path also starts with /api/
  const base = (config.baseURL || '').replace(/\/$/, '');
  const url = config.url || '';
  if (base.endsWith('/api') && url.startsWith('/api/')) {
    config.url = url.slice(4);
  }
  return config;
});

export function normalizeApiError(error) {
  const status = error?.response?.status;
  const data = error?.response?.data;
  const message =
    (typeof data === 'string' && data) ||
    data?.message || data?.error || data?.detail || data?.title ||
    (status === 400 && i18n.t('errors.badRequest')) ||
    (status === 401 && i18n.t('errors.unauthorized')) ||
    (status === 403 && i18n.t('errors.forbidden')) ||
    (status === 404 && i18n.t('errors.notFound')) ||
    (status === 409 && i18n.t('errors.conflict')) ||
    (status >= 500 && i18n.t('errors.server')) ||
    (error?.code === 'ECONNABORTED' && i18n.t('errors.timeout')) ||
    (!error?.response && i18n.t('errors.network')) ||
    i18n.t('errors.unexpected');
  return { status, message, data, raw: error };
}

apiClient.interceptors.response.use(
  (r) => r,
  (err) => {
    const normalized = normalizeApiError(err);
    err.normalized = normalized;
    if (normalized.status === 401) {
      tokenStore.clear();
      window.dispatchEvent(new CustomEvent('bss:unauthorized'));
    }
    return Promise.reject(err);
  }
);
