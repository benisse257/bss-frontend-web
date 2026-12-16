import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { assistanceApi } from '../services/assistanceApi';
import { ROUTES } from '@/app/router/routePaths';

export default function CreateTicketPage() {
  const { t } = useTranslation();
  const nav = useNavigate();
  const [form, setForm] = useState({ sujet: '', description: '', type: 'QUESTION' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const onSubmit = async (e) => {
    e.preventDefault(); setError('');
    if (!form.sujet.trim() || !form.description.trim()) { setError(t('assistance.validation.subjectAndDescriptionRequired')); return; }
    setLoading(true);
    try {
      const created = await assistanceApi.create({ sujet: form.sujet.trim(), description: form.description.trim(), type: form.type });
      nav(ROUTES.assistance.details.replace(':id', String(created?.id || '')));
    } catch (err) { setError(err?.normalized?.message || t('assistance.errors.create')); }
    finally { setLoading(false); }
  };
  return (
    <div className="page">
      <div className="page-header"><div><span className="eyebrow">{t('nav.assistance')}</span><h1>{t('assistance.create.title')}</h1><p className="muted">{t('assistance.create.subtitle')}</p></div></div>
      <form className="card card-pad form-grid" style={{maxWidth:760}} onSubmit={onSubmit}>
        {error && <div className="alert error">{error}</div>}
        <div className="field"><label>{t('common.type')}</label><select className="input" value={form.type} onChange={(e)=>setForm({...form,type:e.target.value})}><option value="QUESTION">{t('assistance.types.question')}</option><option value="INCIDENT">{t('assistance.types.incident')}</option><option value="DEMANDE">{t('assistance.types.request')}</option></select></div>
        <div className="field"><label>{t('assistance.fields.subjectRequired')}</label><input className="input" value={form.sujet} onChange={(e)=>setForm({...form,sujet:e.target.value})} required /></div>
        <div className="field"><label>{t('assistance.fields.descriptionRequired')}</label><textarea className="input" rows={5} value={form.description} onChange={(e)=>setForm({...form,description:e.target.value})} required /></div>
        <div className="form-actions"><button className="btn" type="submit" disabled={loading}>{loading ? t('common.sending') : t('assistance.actions.createTicket')}</button></div>
      </form>
    </div>
  );
}
