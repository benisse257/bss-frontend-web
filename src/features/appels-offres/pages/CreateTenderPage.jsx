import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { tenderApi } from '../services/tenderApi';
import { ROUTES } from '@/app/router/routePaths';
import { useTranslation } from 'react-i18next';

export default function CreateTenderPage() {
  const { t } = useTranslation();
  const nav = useNavigate();
  const [form, setForm] = useState({ titre: '', description: '', type: 'PUBLIC', dateLimite: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const onSubmit = async (e) => {
    e.preventDefault(); setError('');
    if (!form.titre.trim()) { setError(t('tenders.titleRequired')); return; }
    setLoading(true);
    try {
      const payload = { ...form, titre: form.titre.trim(), description: form.description || undefined, dateLimite: form.dateLimite || undefined };
      const created = await tenderApi.create(payload);
      nav(ROUTES.appelsOffres.details.replace(':id', String(created?.id || '')));
    } catch (err) { setError(err?.normalized?.message || t('tenders.createError')); }
    finally { setLoading(false); }
  };
  return (
    <div className="page">
      <div className="page-header"><div><span className="eyebrow">{t('tenders.title')}</span><h1>{t('tenders.new')}</h1><p className="muted">{t('tenders.createSubtitle')}</p></div></div>
      <form className="card card-pad form-grid" style={{maxWidth:760}} onSubmit={onSubmit}>
        {error && <div className="alert error">{error}</div>}
        <div className="field"><label>{t('tenders.titleField')} *</label><input className="input" value={form.titre} onChange={(e)=>setForm({...form,titre:e.target.value})} required /></div>
        <div className="field"><label>{t('tenders.type')}</label><select className="input" value={form.type} onChange={(e)=>setForm({...form,type:e.target.value})}><option value="PUBLIC">{t('status.OFFICIEL')}</option><option value="PRIVE">{t('status.PRIVE')}</option></select></div>
        <div className="field"><label>{t('tenders.dateLimit')}</label><input className="input" type="date" value={form.dateLimite} onChange={(e)=>setForm({...form,dateLimite:e.target.value})} /></div>
        <div className="field"><label>{t('common.description')}</label><textarea className="input" rows={5} value={form.description} onChange={(e)=>setForm({...form,description:e.target.value})} /></div>
        <div className="form-actions"><button className="btn" type="submit" disabled={loading}>{loading ? t('common.creating') : t('tenders.createAction')}</button></div>
      </form>
    </div>
  );
}
