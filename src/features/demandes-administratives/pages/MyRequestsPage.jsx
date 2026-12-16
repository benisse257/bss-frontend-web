import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { StatusBadge } from '@/components/common/StatusBadge/StatusBadge';
import { useAuth } from '@/hooks/useAuth';
import { ROLES } from '@/config/permissionsConfig';
import { useTranslation } from 'react-i18next';
import { administrativeRequestApi } from '../services/administrativeRequestApi';

export default function MyRequestsPage() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const isPublicAdmin = (user?.roles || []).some((r) => r.code === ROLES.PUBLIC_ADMIN);
  const { data = [], isLoading } = useQuery({ queryKey: ['admin-requests'], queryFn: administrativeRequestApi.list });
  return (
    <div className="page">
      <div className="page-header">
        <div>
          <span className="eyebrow">{t('requests.eyebrow')}</span>
          <h1>{isPublicAdmin ? t('requests.list.adminTitle') : t('nav.myRequests')}</h1>
          <p className="muted">{isPublicAdmin ? t('requests.list.adminSubtitle') : t('requests.list.subtitle')}</p>
        </div>
      </div>
      {isLoading ? <p className="muted">{t('common.loading')}</p> : (
        <div className="card" style={{ overflowX: 'auto' }}>
          <table className="table">
            <thead><tr><th>{t('common.reference')}</th><th>{t('requests.fields.subject')}</th>{isPublicAdmin && <th>{t('requests.fields.requester')}</th>}<th>{t('common.date')}</th><th>{t('common.status')}</th><th>{t('common.actions')}</th></tr></thead>
            <tbody>
              {data.map((r) => (
                <tr key={r.id}>
                  <td><strong>{r.ref || r.reference || r.id}</strong></td>
                  <td>{r.objet}</td>
                  {isPublicAdmin && <td className="muted">{r.demandeur || '-'}</td>}
                  <td className="muted">{r.date || '-'}</td>
                  <td><StatusBadge status={r.statut} /></td>
                  <td><Link className="btn small secondary" to={isPublicAdmin ? `/admin-public/demandes/${r.id}` : `/demandes-administratives/${r.id}`}>{isPublicAdmin ? t('requests.actions.process') : t('common.view')}</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
          {data.length === 0 && <div className="empty-state"><h3>{t('requests.empty.title')}</h3><p>{t('requests.empty.subtitle')}</p></div>}
        </div>
      )}
    </div>
  );
}
