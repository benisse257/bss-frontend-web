import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { opportunityApi } from '../services/opportunityApi';
import { useTranslation } from 'react-i18next';

export default function OpportunitiesListPage() {
  const { t } = useTranslation();
  const { data = [], isLoading, error } = useQuery({ queryKey: ['opportunities'], queryFn: () => opportunityApi.list() });
  const [q, setQ] = useState('');
  const [type, setType] = useState('');
  const items = useMemo(() => (Array.isArray(data) ? data : (data?.content || [])), [data]);
  const filtered = items.filter((o) => {
    const hay = `${o.titre || o.title || ''} ${o.categorie || ''} ${o.organismePublicateur || o.institutionNom || ''}`.toLowerCase();
    return hay.includes(q.toLowerCase()) && (!type || (o.type || '') === type);
  });

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <span className="eyebrow">{t('opportunities.title')}</span>
          <h1>{t('opportunities.title')}</h1>
          <p className="muted">{t('opportunities.subtitle')}</p>
        </div>
      </div>
      <div className="card card-pad" style={{ marginBottom: '1rem', display:'grid', gap:'.75rem', gridTemplateColumns:'1fr 220px' }}>
        <div className="field"><label>{t('opportunities.search')}</label><input className="input" placeholder={t('opportunities.searchPlaceholder')} value={q} onChange={(e) => setQ(e.target.value)} /></div>
        <div className="field"><label>{t('opportunities.type')}</label><select className="input" value={type} onChange={(e)=>setType(e.target.value)}><option value="">{t('opportunities.all')}</option><option value="OFFICIEL">{t('opportunities.official')}</option><option value="PRIVE">{t('opportunities.private')}</option></select></div>
      </div>
      {isLoading && <p className="muted">{t('common.loading')}</p>}
      {error && <div className="alert error">{error?.normalized?.message || t('opportunities.loadError')}</div>}
      {!isLoading && !error && (
        <div className="grid grid-2">
          {filtered.map((o) => (
            <article className="card card-pad" key={o.id}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', alignItems: 'flex-start', marginBottom: '.6rem' }}>
                <div style={{ display: 'flex', gap: '.5rem', flexWrap: 'wrap' }}>
                  <span className={'badge ' + (o.type === 'OFFICIEL' ? '' : 'neutral')}>{o.type || 'Opportunité'}</span>
                  {o.categorie && <span className="badge neutral">{o.categorie}</span>}
                </div>
                <span className="muted" style={{ fontSize: '.82rem' }}>{t('opportunities.deadline')} : {o.dateLimite || o.dateCloture || '-'}</span>
              </div>
              <h3 style={{ marginBottom: '.3rem' }}>{o.titre || o.title}</h3>
              <p className="muted" style={{ fontSize: '.9rem', marginBottom: '.75rem' }}>{o.organismePublicateur || o.institutionNom || t('opportunities.publisherFallback')}{o.province ? ' · ' + o.province : ''}</p>
              <div style={{ display: 'flex', gap: '.5rem', flexWrap: 'wrap' }}>
                <Link className="btn small secondary" to={`/opportunites/${o.id}`}>{t('opportunities.details')}</Link>
              </div>
            </article>
          ))}
          {filtered.length === 0 && <div className="card empty-state"><h3>{t('opportunities.none')}</h3><p>{t('opportunities.noMatch')}</p></div>}
        </div>
      )}
    </div>
  );
}
