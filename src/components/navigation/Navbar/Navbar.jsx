import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ROUTES } from '@/app/router/routePaths';
import { useAuth } from '@/hooks/useAuth';
import { LanguageSwitcher } from '@/components/common/LanguageSwitcher';

export function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const { t } = useTranslation();
  return (
    <div className="container navbar">
      <Link to={ROUTES.home}><strong>BSS</strong></Link>
      <nav className="nav-links">
        <Link to={ROUTES.servicesPublics.list}>{t('nav.services')}</Link>
        <Link to={ROUTES.marche.list}>{t('nav.market')}</Link>
        <Link to={ROUTES.opportunites.list}>{t('nav.opportunities')}</Link>
        <Link to={ROUTES.appelsOffres.list}>{t('nav.tenders')}</Link>
      </nav>
      <div className="nav-links" style={{ alignItems: 'center' }}>
        <LanguageSwitcher compact />
        {isAuthenticated ? (
          <>
            <span className="muted">{user?.adresseEmail}</span>
            <button className="btn secondary" onClick={logout}>{t('nav.logout')}</button>
          </>
        ) : (
          <>
            <Link className="btn secondary" to={ROUTES.login}>{t('nav.login')}</Link>
            <Link className="btn" to={ROUTES.registerCitizen}>{t('nav.register')}</Link>
          </>
        )}
      </div>
    </div>
  );
}
