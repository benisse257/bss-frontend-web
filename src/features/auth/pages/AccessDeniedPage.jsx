import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ROUTES } from '@/app/router/routePaths';

export default function AccessDeniedPage() {
  const { t } = useTranslation();
  return (
    <div className="page" style={{ maxWidth: 720, margin: '0 auto' }}>
      <div className="card card-pad">
        <span className="badge danger">403</span>
        <h1 style={{ margin: '.75rem 0 .35rem' }}>{t('auth.accessDenied')}</h1>
        <p className="muted" style={{ marginBottom: '1rem' }}>{t('auth.accessDeniedText')}</p>
        <Link className="btn" to={ROUTES.home}>{t('common.backHome')}</Link>
      </div>
    </div>
  );
}
