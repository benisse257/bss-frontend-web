import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { administrativeRequestApi } from '../services/administrativeRequestApi';
import { ROUTES } from '@/app/router/routePaths';

export default function CreateRequestPage() {
  const { t } = useTranslation();
  const nav = useNavigate();
  const [form, setForm] = useState({ titre: '', description: '', typeDemande: 'QUESTION', institutionId: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.titre.trim() || !form.description.trim()) { setError(t('requests.create.validation')); return; }
    setLoading(true);
    try {
      const payload = {
        titre: form.titre.trim(),
        description: form.description.trim(),
        typeDemande: form.typeDemande,
        institutionId: form.institutionId ? Number(form.institutionId) : undefined,
      };
      const created = await administrativeRequestApi.create(payload);
      nav(ROUTES.citizen.requestDetails(String(created?.id || '')));
    } catch (err) {
      setError(err?.normalized?.message || t('requests.create.createFailed'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="page-header"><div><span className="eyebrow">{t('space.citizen')}</span><h1>{t('requests.create.title')}</h1><p className="muted">{t('requests.create.subtitle')}</p></div></div>
      <form className="card card-pad form-grid" style={{ maxWidth: 760 }} onSubmit={onSubmit}>
        {error && <div className="alert error" role="alert">{error}</div>}
        <div className="field"><label>{t('common.type')} *</label>
          <select className="input" value={form.typeDemande} onChange={(e) => setForm({ ...form, typeDemande: e.target.value })}>
            <option value="QUESTION">{t('requests.types.question')}</option>
            <option value="RECLAMATION">{t('requests.types.complaint')}</option>
            <option value="SIGNALEMENT">{t('requests.types.report')}</option>
          </select>
        </div>
        <div className="field"><label>{t('requests.create.titleField')} *</label><input className="input" value={form.titre} onChange={(e) => setForm({ ...form, titre: e.target.value })} required /></div>
        <div className="field"><label>{t('requests.create.descriptionField')} *</label><textarea className="input" rows={5} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required /></div>
        <div className="field"><label>{t('requests.create.institutionIdOptional')}</label><input className="input" type="number" min="1" value={form.institutionId} onChange={(e) => setForm({ ...form, institutionId: e.target.value })} /></div>
        <div className="form-actions"><button className="btn" type="submit" disabled={loading}>{loading ? t('common.sending') : t('requests.create.submit')}</button></div>
        <p className="muted" style={{fontSize:'.85rem'}}>{t('requests.create.attachmentNote')}</p>
      </form>
    </div>
  );
}
