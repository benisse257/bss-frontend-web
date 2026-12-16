import { useQuery } from '@tanstack/react-query';
import { opportunityApi } from '@/features/opportunites/services/opportunityApi';
import { useTranslation } from 'react-i18next';

export default function MyApplicationsPage() {
  const { t } = useTranslation();
  const { data = [], isLoading, error } = useQuery({ queryKey: ['my-candidatures'], queryFn: opportunityApi.myCandidatures });
  const items = Array.isArray(data) ? data : (data?.content || []);
  return (
    <div className="page">
      <div className="page-header"><div><span className="eyebrow">{t('applications.eyebrow')}</span><h1>{t('nav.myApplications')}</h1><p className="muted">{t('applications.list.subtitle')}</p></div></div>
      {isLoading && <p className="muted">{t('common.loading')}</p>}
      {error && <div className="alert error">{error?.normalized?.message || t('applications.errors.load')}</div>}
      {!isLoading && !error && (
        <div className="card" style={{overflowX:'auto'}}>
          <table className="table"><thead><tr><th>{t('applications.fields.opportunity')}</th><th>{t('common.status')}</th><th>{t('common.date')}</th><th>{t('applications.fields.message')}</th></tr></thead>
            <tbody>{items.map((c)=>(
              <tr key={c.id}>
                <td><strong>{c.opportuniteTitre || c.opportunite?.titre || `#${c.opportuniteId || c.id}`}</strong></td>
                <td>{c.statut || c.status || '-'}</td>
                <td className="muted">{c.dateCreation || c.createdAt || '-'}</td>
                <td className="muted">{c.messageMotivation || c.message || '-'}</td>
              </tr>
            ))}</tbody>
          </table>
          {items.length === 0 && <div className="empty-state"><h3>{t('applications.empty.title')}</h3><p>{t('applications.empty.subtitle')}</p></div>}
        </div>
      )}
    </div>
  );
}

