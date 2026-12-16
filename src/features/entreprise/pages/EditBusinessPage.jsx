import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { businessApi } from '../services/businessApi';
import { ROUTES } from '@/app/router/routePaths';
import { useTranslation } from 'react-i18next';

function EditBusinessForm({ data }) {
  const { t } = useTranslation();
  const nav = useNavigate();
  const qc = useQueryClient();
  const [form, setForm] = useState({
    nomOfficiel: data?.nomOfficiel || '',
    nomCommercial: data?.nomCommercial || '',
    numeroEnregistrement: data?.numeroEnregistrement || '',
    identifiantFiscal: data?.identifiantFiscal || '',
    descriptionActivite: data?.descriptionActivite || '',
    telephoneEntreprise: data?.telephoneEntreprise || '',
    emailEntreprise: data?.emailEntreprise || '',
    adresse: data?.adresse || '',
  });
  const [error, setError] = useState('');
  const save = useMutation({
    mutationFn: (payload) => businessApi.updateMe(payload),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['business-me'] }); nav(ROUTES.business.profile); },
    onError: (e) => setError(e?.normalized?.message || t('business.updateError')),
  });
  const onSubmit = (e) => {
    e.preventDefault(); setError('');
    save.mutate({
      nomOfficiel: form.nomOfficiel || undefined,
      nomCommercial: form.nomCommercial || undefined,
      numeroEnregistrement: form.numeroEnregistrement || undefined,
      identifiantFiscal: form.identifiantFiscal || undefined,
      descriptionActivite: form.descriptionActivite || undefined,
      telephoneEntreprise: form.telephoneEntreprise || undefined,
      emailEntreprise: form.emailEntreprise || undefined,
      adresse: form.adresse || undefined,
    });
  };
  return (
    <form className="card card-pad form-grid" style={{maxWidth:760}} onSubmit={onSubmit}>
      {error && <div className="alert error">{error}</div>}
      <div className="field"><label>{t('business.officialName')}</label><input className="input" value={form.nomOfficiel} onChange={(e)=>setForm({...form,nomOfficiel:e.target.value})} /></div>
      <div className="field"><label>{t('business.commercialName')}</label><input className="input" value={form.nomCommercial} onChange={(e)=>setForm({...form,nomCommercial:e.target.value})} /></div>
      <div className="form-row"><div className="field"><label>{t('business.registration')}</label><input className="input" value={form.numeroEnregistrement} onChange={(e)=>setForm({...form,numeroEnregistrement:e.target.value})} /></div><div className="field"><label>{t('business.taxId')}</label><input className="input" value={form.identifiantFiscal} onChange={(e)=>setForm({...form,identifiantFiscal:e.target.value})} /></div></div>
      <div className="field"><label>{t('business.activityDescription')}</label><textarea className="input" rows={4} value={form.descriptionActivite} onChange={(e)=>setForm({...form,descriptionActivite:e.target.value})} /></div>
      <div className="form-row"><div className="field"><label>{t('business.phone')}</label><input className="input" value={form.telephoneEntreprise} onChange={(e)=>setForm({...form,telephoneEntreprise:e.target.value})} /></div><div className="field"><label>{t('business.businessEmail')}</label><input className="input" type="email" value={form.emailEntreprise} onChange={(e)=>setForm({...form,emailEntreprise:e.target.value})} /></div></div>
      <div className="field"><label>{t('business.address')}</label><input className="input" value={form.adresse} onChange={(e)=>setForm({...form,adresse:e.target.value})} /></div>
      <div className="form-actions"><button className="btn" type="submit" disabled={save.isPending}>{save.isPending ? t('common.saving') : t('common.save')}</button></div>
    </form>
  );
}

export default function EditBusinessPage() {
  const { t } = useTranslation();
  const { data, isLoading, error } = useQuery({ queryKey: ['business-me'], queryFn: businessApi.getMe });
  return (
    <div className="page">
      <div className="page-header"><div><span className="eyebrow">{t('business.title')}</span><h1>{t('business.editTitle')}</h1><p className="muted">{t('business.editSubtitle')}</p></div></div>
      {isLoading && <p className="muted">{t('common.loading')}</p>}
      {error && <div className="alert error">{error?.normalized?.message || t('business.loadError')}</div>}
      {!isLoading && !error && <EditBusinessForm data={data} />}
    </div>
  );
}
