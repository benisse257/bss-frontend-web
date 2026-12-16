import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { tenderApi } from '../services/tenderApi';
import { StatusBadge } from '@/components/common/StatusBadge/StatusBadge';
import { useAuth } from '@/hooks/useAuth';
import { ROLES } from '@/config/permissionsConfig';
import { ROUTES } from '@/app/router/routePaths';
import { useTranslation } from 'react-i18next';

export default function TendersListPage() {
  const { t } = useTranslation();
  const { data = [], isLoading, error } = useQuery({ queryKey: ['tenders'], queryFn: () => tenderApi.list() });
  const { user } = useAuth();
  const isPublicAdmin = (user?.roles || []).some((r) => r.code === ROLES.PUBLIC_ADMIN);
  const items = Array.isArray(data) ? data : (data?.content || []);
  return (
    <div className="page">
      <div className="page-header">
        <div>
          <span className="eyebrow">{t('tenders.title')}</span>
          <h1>{t('tenders.title')}</h1>
          <p className="muted">{isPublicAdmin ? t('tenders.manageSubtitle') : t('tenders.browseSubtitle')}</p>
        </div>
        {isPublicAdmin && <Link className="btn" to={ROUTES.appelsOffres.create}>{t('tenders.new')}</Link>}
      </div>
      {isLoading && <p className="muted">{t('common.loading')}</p>}
      {error && <div className="alert error">{error?.normalized?.message || t('tenders.loadError')}</div>}
      {!isLoading && !error && (
        <div className="grid grid-2">
          {items.map((tender) => (
            <article className="card card-pad" key={tender.id}>
              <div style={{ display: 'flex', gap: '.5rem', flexWrap: 'wrap', marginBottom: '.6rem' }}>
                <span className="badge neutral">{tender.type || 'PUBLIC'}</span>
                <StatusBadge status={tender.statut || 'PUBLISHED'} />
              </div>
              <h3 style={{ marginBottom: '.3rem' }}>{tender.titre || tender.title}</h3>
              <p className="muted" style={{ fontSize: '.9rem' }}>{tender.numeroReference || tender.reference || '-'} - {t('tenders.deadline')} : {tender.dateLimite || tender.dateCloture || '-'}</p>
              <div style={{marginTop:'.75rem'}}><Link className="btn small secondary" to={`/appels-offres/${tender.id}`}>{t('tenders.details')}</Link></div>
            </article>
          ))}
          {items.length === 0 && <div className="card empty-state"><h3>{t('tenders.none')}</h3><p>{t('tenders.publishedNone')}</p></div>}
        </div>
      )}
    </div>
  );
}
