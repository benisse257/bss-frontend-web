import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { citizenApi } from '../services/citizenApi';
import { ROUTES } from '@/app/router/routePaths';

function EditCitizenForm({ data }) {
  const { t } = useTranslation();
  const nav = useNavigate();
  const qc = useQueryClient();
  const [form, setForm] = useState({
    prenom: data?.prenom || '',
    nom: data?.nom || '',
    telephone: data?.telephone || '',
    dateNaissance: data?.dateNaissance || '',
    provinceId: data?.provinceId ?? '',
    communeId: data?.communeId ?? '',
    zoneId: data?.zoneId ?? '',
    collineId: data?.collineId ?? '',
  });
  const [error, setError] = useState('');
  const save = useMutation({
    mutationFn: (payload) => citizenApi.updateMe(payload),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['citizen-me'] }); nav(ROUTES.citizen.profile); },
    onError: (e) => setError(e?.normalized?.message || t('citizen.edit.updateError')),
  });
  const onSubmit = (e) => {
    e.preventDefault();
    setError('');
    save.mutate({
      prenom: form.prenom || undefined,
      nom: form.nom || undefined,
      telephone: form.telephone || undefined,
      dateNaissance: form.dateNaissance || undefined,
      provinceId: form.provinceId ? Number(form.provinceId) : undefined,
      communeId: form.communeId ? Number(form.communeId) : undefined,
      zoneId: form.zoneId ? Number(form.zoneId) : undefined,
      collineId: form.collineId ? Number(form.collineId) : undefined,
    });
  };
  return (
    <form className="card card-pad form-grid" style={{ maxWidth: 760 }} onSubmit={onSubmit}>
      {error && <div className="alert error">{error}</div>}
      <div className="form-row">
        <div className="field">
          <label>{t('auth.firstName')}</label>
          <input className="input" value={form.prenom} onChange={(e) => setForm({ ...form, prenom: e.target.value })} />
        </div>
        <div className="field">
          <label>{t('auth.lastName')}</label>
          <input className="input" value={form.nom} onChange={(e) => setForm({ ...form, nom: e.target.value })} />
        </div>
      </div>
      <div className="form-row">
        <div className="field">
          <label>{t('common.phone')}</label>
          <input className="input" value={form.telephone} onChange={(e) => setForm({ ...form, telephone: e.target.value })} />
        </div>
        <div className="field">
          <label>{t('citizen.profile.birthDate')}</label>
          <input className="input" type="date" value={form.dateNaissance || ''} onChange={(e) => setForm({ ...form, dateNaissance: e.target.value })} />
        </div>
      </div>
      <div className="form-row">
        <div className="field">
          <label>{t('citizen.profile.provinceId')}</label>
          <input className="input" type="number" min="1" value={form.provinceId} onChange={(e) => setForm({ ...form, provinceId: e.target.value })} />
        </div>
        <div className="field">
          <label>{t('citizen.profile.communeId')}</label>
          <input className="input" type="number" min="1" value={form.communeId} onChange={(e) => setForm({ ...form, communeId: e.target.value })} />
        </div>
      </div>
      <div className="form-row">
        <div className="field">
          <label>{t('citizen.profile.zoneId')}</label>
          <input className="input" type="number" min="1" value={form.zoneId} onChange={(e) => setForm({ ...form, zoneId: e.target.value })} />
        </div>
        <div className="field">
          <label>{t('citizen.profile.collineId')}</label>
          <input className="input" type="number" min="1" value={form.collineId} onChange={(e) => setForm({ ...form, collineId: e.target.value })} />
        </div>
      </div>
      <div className="form-actions">
        <button className="btn" type="submit" disabled={save.isPending}>
          {save.isPending ? t('common.saving') : t('common.save')}
        </button>
      </div>
    </form>
  );
}

export default function EditCitizenProfilePage() {
  const { t } = useTranslation();
  const { data, isLoading, error } = useQuery({ queryKey: ['citizen-me'], queryFn: citizenApi.getMe });
  return (
    <div className="page">
      <div className="page-header">
        <div>
          <span className="eyebrow">{t('space.citizen')}</span>
          <h1>{t('citizen.edit.title')}</h1>
          <p className="muted">{t('citizen.edit.subtitle')}</p>
        </div>
      </div>
      {isLoading && <p className="muted">{t('common.loading')}</p>}
      {error && <div className="alert error">{error?.normalized?.message || t('citizen.profile.loadError')}</div>}
      {!isLoading && !error && <EditCitizenForm data={data} />}
    </div>
  );
}
