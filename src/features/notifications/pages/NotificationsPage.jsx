import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { notificationApi } from '../services/notificationApi';
import { useTranslation } from 'react-i18next';

export default function NotificationsPage() {
  const { t } = useTranslation();
  const qc = useQueryClient();
  const { data = [], isLoading, error } = useQuery({ queryKey: ['notifications'], queryFn: () => notificationApi.list() });
  const mark = useMutation({
    mutationFn: (id) => notificationApi.markAsRead(id),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['notifications'] }); qc.invalidateQueries({ queryKey: ['notifications-unread'] }); },
  });
  const items = Array.isArray(data) ? data : (data?.content || data?.items || []);
  return (
    <div className="page">
      <div className="page-header"><div><span className="eyebrow">{t('nav.notifications')}</span><h1>{t('nav.notifications')}</h1><p className="muted">{t('notifications.page.subtitle')}</p></div></div>
      {isLoading && <p className="muted">{t('common.loading')}</p>}
      {error && <div className="alert error">{error?.normalized?.message || t('notifications.errors.load')}</div>}
      {!isLoading && !error && (
        <div className="card" style={{ overflowX: 'auto' }}>
          <table className="table"><thead><tr><th>{t('notifications.fields.message')}</th><th>{t('common.date')}</th><th>{t('common.status')}</th><th>{t('common.actions')}</th></tr></thead>
            <tbody>
              {items.map((n) => (
                <tr key={n.id}>
                  <td><strong>{n.titre || n.title || t('notifications.defaultTitle')}</strong><div className="muted" style={{fontSize:'.82rem'}}>{n.message || n.contenu || ''}</div></td>
                  <td className="muted">{n.dateCreation || n.createdAt || '-'}</td>
                  <td>{n.lue || n.read ? t('notifications.status.read') : t('notifications.status.unread')}</td>
                  <td>{!(n.lue || n.read) && <button className="btn small secondary" type="button" disabled={mark.isPending} onClick={() => mark.mutate(n.id)}>{t('notifications.actions.markRead')}</button>}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {items.length === 0 && <div className="empty-state"><h3>{t('notifications.empty.title')}</h3><p>{t('notifications.empty.subtitle')}</p></div>}
        </div>
      )}
    </div>
  );
}
