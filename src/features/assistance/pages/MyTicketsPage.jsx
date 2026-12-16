import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { assistanceApi } from '../services/assistanceApi';
import { ROUTES } from '@/app/router/routePaths';

export default function MyTicketsPage() {
  const { t } = useTranslation();
  const { data = [], isLoading, error } = useQuery({ queryKey: ['my-tickets'], queryFn: () => assistanceApi.listMine().catch(() => assistanceApi.list()) });
  const items = Array.isArray(data) ? data : (data?.content || []);
  return (
    <div className="page">
      <div className="page-header"><div><span className="eyebrow">{t('nav.assistance')}</span><h1>{t('assistance.list.title')}</h1><p className="muted">{t('assistance.list.subtitle')}</p></div><Link className="btn" to={ROUTES.assistance.create}>{t('assistance.actions.newTicket')}</Link></div>
      {isLoading && <p className="muted">{t('common.loading')}</p>}
      {error && <div className="alert error">{error?.normalized?.message || t('assistance.errors.load')}</div>}
      {!isLoading && !error && (
        <div className="card" style={{overflowX:'auto'}}>
          <table className="table"><thead><tr><th>{t('assistance.fields.subject')}</th><th>{t('common.status')}</th><th>{t('common.date')}</th><th>{t('common.actions')}</th></tr></thead>
            <tbody>{items.map((ticket)=> (
              <tr key={ticket.id}>
                <td><strong>{ticket.sujet || ticket.titre || t('assistance.ticketNumber',{id:ticket.id})}</strong><div className="muted" style={{fontSize:'.82rem'}}>{ticket.description || ''}</div></td>
                <td>{ticket.statut || ticket.status || '-'}</td>
                <td className="muted">{ticket.dateCreation || ticket.createdAt || '-'}</td>
                <td><Link className="btn small secondary" to={`/assistance/${ticket.id}`}>{t('common.view')}</Link></td>
              </tr>
            ))}</tbody>
          </table>
          {items.length === 0 && <div className="empty-state"><h3>{t('assistance.empty.title')}</h3><p>{t('assistance.empty.subtitle')}</p></div>}
        </div>
      )}
    </div>
  );
}
