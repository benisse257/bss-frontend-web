import { apiClient } from '@/services/api/apiClient';
import { appConfig } from '@/config/appConfig';
import i18n from '@/i18n/i18n';

const mock = () => [
  {
    id: 1,
    ref: 'DEM-2026-014',
    objet: i18n.t('requests.mock.attestationRequest'),
    demandeur: i18n.t('requests.mock.testRequester'),
    date: '2026-04-01',
    statut: 'PENDING',
    note: '',
  },
  {
    id: 2,
    ref: 'DEM-2026-015',
    objet: i18n.t('requests.mock.administrativeCopy'),
    demandeur: i18n.t('requests.mock.demoRequester'),
    date: '2026-04-02',
    statut: 'APPROVED',
    note: i18n.t('requests.mock.completeFile'),
  },
];

export const administrativeRequestApi = {
  list: async (params) => {
    if (appConfig.useMocks) return mock();
    const { data } = await apiClient.get('/api/demandes-administratives', { params });
    return data;
  },
  getById: async (id) => {
    if (appConfig.useMocks) return mock().find((x) => String(x.id) === String(id)) || mock()[0];
    const { data } = await apiClient.get(`/api/demandes-administratives/${id}`);
    return data;
  },
  create: async (payload) => {
    if (appConfig.useMocks) return { id: Date.now(), ...payload, statut: 'PENDING' };
    const { data } = await apiClient.post('/api/demandes-administratives', payload);
    return data;
  },
  updateStatus: async (id, payload) => {
    if (appConfig.useMocks) return { id, ...payload };
    const { data } = await apiClient.patch(`/api/demandes-administratives/${id}/statut`, payload);
    return data;
  },
};
