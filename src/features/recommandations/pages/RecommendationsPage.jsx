import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { recommendationApi } from '../services/recommendationApi';
import { useTranslation } from 'react-i18next';

export default function RecommendationsPage() {
  const { t } = useTranslation();
  const { data = [], isLoading, error } = useQuery({ queryKey: ['recommendations-me'], queryFn: recommendationApi.forMe });
  const items = Array.isArray(data) ? data : (data?.content || []);
  return (
    <div className="page">
      <div className="page-header"><div><span className="eyebrow">{t('recommendations.eyebrow')}</span><h1>{t('recommendations.title')}</h1><p className="muted">{t('recommendations.subtitle')}</p></div></div>
      {isLoading && <p className="muted">{t('common.loading')}</p>}
      {error && <div className="alert error">{error?.normalized?.message || t('recommendations.errors.load')}</div>}
      {!isLoading && !error && (
        <div className="grid grid-2">
          {items.map((r, idx) => {
            const id = r.id || r.opportuniteId || r.cibleId;
            const title = r.titre || r.nom || r.opportuniteTitre || t('recommendations.fallbackTitle',{id:id || idx + 1});
            const desc = r.description || r.resume || r.motif || '';
            const score = r.score ?? r.scorePertinence ?? r.note;
            return (
              <article key={id || idx} className="card card-pad">
                <div style={{display:'flex',justifyContent:'space-between',gap:'.5rem'}}><strong>{title}</strong>{score != null && <span className="badge info">{t('recommendations.score',{score})}</span>}</div>
                {desc && <p className="muted" style={{fontSize:'.9rem',marginTop:'.5rem'}}>{desc}</p>}
                <div className="muted" style={{fontSize:'.82rem',marginTop:'.5rem'}}>
                  {r.type ? t('recommendations.typeLabel',{type:r.type}) : ''} {r.dateCreation ? ` · ${r.dateCreation}` : ''}
                </div>
                {id && (r.opportuniteId || r.type === 'OPPORTUNITE' || r.cibleType === 'OPPORTUNITE') && (
                  <div style={{marginTop:'.75rem'}}><Link className="btn small secondary" to={`/opportunites/${r.opportuniteId || id}`}>{t('recommendations.actions.viewOpportunity')}</Link></div>
                )}
              </article>
            );
          })}
          {items.length === 0 && <div className="empty-state"><h3>{t('recommendations.empty.title')}</h3><p>{t('recommendations.empty.description')}</p></div>}
        </div>
      )}
    </div>
  );
}
