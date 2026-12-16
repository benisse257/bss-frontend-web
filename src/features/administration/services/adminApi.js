import { apiClient } from '@/services/api/apiClient';
import { appConfig } from '@/config/appConfig';

const mockDemandes = [
  { id: 11, reference: 'DMD-0011', utilisateurEmail: 'alice@gitega.bi', nomComplet: 'Ndayisenga Alice', institutionNom: 'Commune de Gitega', statut: 'EN_ATTENTE', dateCreation: '2026-04-02' },
  { id: 12, reference: 'DMD-0012', utilisateurEmail: 'jean@msante.bi', nomComplet: 'Hakizimana Jean', institutionNom: 'Ministere de la sante', statut: 'EN_ATTENTE', dateCreation: '2026-04-03' },
];
const mockUsers = [
  { id: 21, email: 'contact@demo.bi', statutCompte: 'ACTIF', roles: ['ENTREPRISE'] },
  { id: 31, email: 'citoyen@test.bi', statutCompte: 'ACTIF', roles: ['CITOYEN'] },
];
const mockVerifications = [
  { id: 1, profilEntrepriseId: 10, nomEntreprise: 'ABC Services', statut: 'PENDING', dateCreation: '2026-04-01' },
  { id: 2, profilEntrepriseId: 11, nomEntreprise: 'Agro Burundi', statut: 'PENDING', dateCreation: '2026-04-02' },
];

export const adminApi = {
  async listDemandesAdminPublic(statut) {
    if (appConfig.useMocks) return statut ? mockDemandes.filter((d) => d.statut === statut) : mockDemandes;
    const { data } = await apiClient.get('/api/admin-public/demandes', { params: statut ? { statut } : undefined });
    return data;
  },
  async deciderDemandeAdminPublic(id, payload) {
    // payload: { decision: 'APPROUVEE'|'REJETEE'|'INFORMATIONS_COMPLEMENTAIRES_REQUISES', motif? }
    if (appConfig.useMocks) return { id, ...payload };
    const { data } = await apiClient.post(`/api/admin-public/demandes/${id}/decisions`, payload);
    return data;
  },
  async listUsers(params) {
    if (appConfig.useMocks) return mockUsers;
    const { data } = await apiClient.get('/api/utilisateurs', { params });
    return data;
  },
  async changeUserStatus(id, statut) {
    if (appConfig.useMocks) return { id, statutCompte: statut };
    const { data } = await apiClient.patch(`/api/utilisateurs/${id}/statut`, { statut });
    return data;
  },
  async listBusinessVerifications() {
    if (appConfig.useMocks) return mockVerifications;
    const { data } = await apiClient.get('/api/verifications-entreprises/demandes');
    return data;
  },
  async decideBusinessVerification(id, payload) {
    // payload: { decision: 'APPROUVEE'|'REJETEE'|'SUSPENDUE'|'DEMANDE_COMPLEMENTS', motif? }
    if (appConfig.useMocks) return { id, ...payload };
    const { data } = await apiClient.post(`/api/verifications-entreprises/demandes/${id}/decider`, payload);
    return data;
  },
  async getDashboardStats() {
    if (appConfig.useMocks) return { totalProduitsPublies: 0, totalOpportunitesPubliees: 0, totalAppelsOffresPublies: 0 };
    const { data } = await apiClient.get('/api/statistiques/tableau-de-bord');
    return data;
  },
  async getMyPublicAdminProfile() {
    if (appConfig.useMocks) return null;
    const { data } = await apiClient.get('/api/admin-public/moi');
    return data;
  },
  async updateMyPublicAdminProfile(payload) {
    const { data } = await apiClient.put('/api/admin-public/moi', payload);
    return data;
  },
};
