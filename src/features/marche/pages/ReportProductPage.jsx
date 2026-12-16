import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { marketApi } from '../services/marketApi';
import { useTranslation } from 'react-i18next';

export default function ReportProductPage() {
  const { t } = useTranslation();
  const { id } = useParams();
  const nav = useNavigate();
  const [motif, setMotif] = useState('CONTENU_INAPPROPRIE');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [ok, setOk] = useState(false);
  const onSubmit = async (e) => {
    e.preventDefault(); setError(''); setLoading(true);
    try {
      await marketApi.report(id, { motif, description: description || undefined });
      setOk(true);
      setTimeout(() => nav(`/marche/produits/${id}`), 800);
    } catch (err) { setError(err?.normalized?.message || t('market.report.error')); }
    finally { setLoading(false); }
  };
  return (
    <div className="page">
      <div className="page-header"><div><span className="eyebrow">{t('market.eyebrow')}</span><h1>{t('market.report.title')}</h1><p className="muted">{t('market.report.subtitle')}</p></div></div>
      <form className="card card-pad form-grid" style={{maxWidth:720}} onSubmit={onSubmit}>
        {ok && <div className="alert success">{t('market.report.sent')}</div>}
        {error && <div className="alert error">{error}</div>}
        <div className="field"><label>{t('market.report.motif')}</label>
          <select className="input" value={motif} onChange={(e)=>setMotif(e.target.value)}>
            <option value="CONTENU_INAPPROPRIE">{t('market.report.inappropriate')}</option>
            <option value="FRAUDE">{t('market.report.fraud')}</option>
            <option value="FAUSSE_INFORMATION">{t('market.report.falseInfo')}</option>
            <option value="AUTRE">{t('market.report.other')}</option>
          </select>
        </div>
        <div className="field"><label>{t('market.report.descriptionOptional')}</label><textarea className="input" rows={4} value={description} onChange={(e)=>setDescription(e.target.value)} /></div>
        <div className="form-actions"><button className="btn danger" type="submit" disabled={loading || ok}>{loading ? t('common.sending') : t('market.report.submit')}</button></div>
      </form>
    </div>
  );
}
