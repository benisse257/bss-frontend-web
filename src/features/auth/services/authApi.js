import { apiClient, tokenStore } from '@/services/api/apiClient';

export const authApi = {
  async login(payload) {
    // spec: POST /api/auth/connexion {email,motDePasse} -> {jeton,type,expiresDansSecondes,utilisateur}
    const body = {
      email: payload.email || payload.identifiant,
      motDePasse: payload.motDePasse,
    };
    const { data } = await apiClient.post('/api/auth/connexion', body);
    if (data?.jeton) tokenStore.set(data.jeton);
    return data;
  },
  async register(payload) {
    const { data } = await apiClient.post('/api/auth/inscription', payload);
    return data;
  },
  async registerCitizen(payload) {
    const { data } = await apiClient.post('/api/auth/inscription/citoyen', payload);
    return data;
  },
  async registerBusiness(payload) {
    const { data } = await apiClient.post('/api/auth/inscription/entreprise', payload);
    return data;
  },
  async me() {
    const { data } = await apiClient.get('/api/auth/moi');
    return data;
  },
  async updateMe(payload) {
    const { data } = await apiClient.put('/api/auth/moi', payload);
    return data;
  },
  async logout() {
    try { await apiClient.post('/api/auth/deconnexion'); } finally { tokenStore.clear(); }
  },
  async forgotPassword(payload) {
    const { data } = await apiClient.post('/api/auth/mot-de-passe/oublie', payload);
    return data;
  },
  async resetPassword(payload) {
    const { data } = await apiClient.post('/api/auth/mot-de-passe/reinitialiser', payload);
    return data;
  },
  async getSessions() {
    const { data } = await apiClient.get('/api/auth/sessions');
    return data;
  },
  async deleteSession(id) {
    await apiClient.delete(`/api/auth/sessions/${id}`);
  },
  async requestEmailVerification(payload) {
    const { data } = await apiClient.post('/api/auth/verification/email/demander', payload);
    return data;
  },
  async confirmEmailVerification(payload) {
    const { data } = await apiClient.post('/api/auth/verification/email/confirmer', payload);
    return data;
  },
  async requestPhoneVerification(payload) {
    const { data } = await apiClient.post('/api/auth/verification/telephone/demander', payload);
    return data;
  },
  async confirmPhoneVerification(payload) {
    const { data } = await apiClient.post('/api/auth/verification/telephone/confirmer', payload);
    return data;
  },
  async changePassword(payload) {
    const { data } = await apiClient.put('/api/auth/mot-de-passe', payload);
    return data;
  },
  async registerOptions() {
    const { data } = await apiClient.get('/api/auth/inscription/options');
    return data;
  },
};
