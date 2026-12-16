import { useParams, Link } from 'react-router-dom';
import { useMutation, useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { opportunityApi } from '../services/opportunityApi';
import { useTranslation } from 'react-i18next';

export default function OpportunityDetailsPage() {
  const { t } = useTranslation();
  const { id } = useParams();
  const { data, isLoading, error } = useQuery({ queryKey: ['opportunity', id], queryFn: () => opportunityApi.getById(id), enabled: !!id });
  const [message, setMessage] = useState('');
  const [feedback, setFeedback] = useState('');
  const [err, setErr] = useState('');
  const apply = useMutation({
    mutationFn: () => opportunityApi.apply({ opportuniteId: Number(id), messageMotivation: message || undefined }),
    onSuccess: () => { setFeedback(t('opportunities.sent')); setErr(''); },
    onError: (e) => { setErr(e?.normalized?.message || t('opportunities.sendError')); setFeedback(''); },
  });
  if (isLoading) return <div className="page"><p className="muted">{t('common.loading')}</p></div>;
  if (error) return <div className="page"><div className="alert error">{error?.normalized?.message || t('opportunities.loadError')}</div></div>;
  if (!data) return <div className="page"><div className="empty-state"><h3>{t('opportunities.notFound')}</h3><Link className="btn secondary" to="/opportunites">{t('opportunities.back')}</Link></div></div>;
  return (
    <div className="page">
      <div className="page-header"><div><span className="eyebrow">{t('opportunities.title')}</span><h1>{data.titre || data.title || `${t('opportunities.title')} #${id}`}</h1><p className="muted">{data.organismePublicateur || data.institutionNom || ''}</p></div><Link className="btn secondary" to="/opportunites">{t('opportunities.back')}</Link></div>
      <div className="grid grid-2">
        <section className="card card-pad">
          <h2 style={{fontSize:'1.05rem', marginBottom:'.75rem'}}>{t('opportunities.details')}</h2>
          <p className="muted">{data.description || t('opportunities.noDescription')}</p>
          <dl className="grid" style={{gap:'.6rem', marginTop:'1rem'}}>
            {[[t('opportunities.type'), data.type], [t('opportunities.category'), data.categorie], [t('opportunities.location'), data.province || data.lieu], [t('opportunities.deadline'), data.dateLimite || data.dateCloture], [t('common.status'), data.statut]].filter(([,v])=>v!=null&&v!=='').map(([k,v])=>(
              <div key={k}><dt className="muted" style={{fontSize:'.8rem'}}>{k}</dt><dd style={{fontWeight:600}}>{String(v)}</dd></div>
            ))}
          </dl>
        </section>
        <section className="card card-pad">
          <h2 style={{fontSize:'1.05rem', marginBottom:'.75rem'}}>{t('opportunities.apply')}</h2>
          <p className="muted" style={{marginBottom:'.75rem'}}>{t('opportunities.applySubtitle')}</p>
          {feedback && <div className="alert success" style={{marginBottom:'.75rem'}}>{feedback}</div>}
          {err && <div className="alert error" style={{marginBottom:'.75rem'}}>{err}</div>}
          <div className="field"><label>{t('opportunities.motivation')}</label><textarea className="input" rows={5} value={message} onChange={(e)=>setMessage(e.target.value)} /></div>
          <div className="form-actions" style={{marginTop:'.75rem'}}><button className="btn" type="button" disabled={apply.isPending} onClick={()=>apply.mutate()}>{apply.isPending ? t('common.sending') : t('opportunities.sendApplication')}</button></div>
        </section>
      </div>
    </div>
  );
}
