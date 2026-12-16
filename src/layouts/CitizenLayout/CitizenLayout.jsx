import { NavLink, Outlet } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { navigationByRole } from '@/config/navigationConfig';
import { ROLES } from '@/config/permissionsConfig';
import { useAuth } from '@/hooks/useAuth';
import { LanguageSwitcher } from '@/components/common/LanguageSwitcher/LanguageSwitcher';

export function CitizenLayout({ role = ROLES.CITIZEN }) {
  const { t } = useTranslation();
  const { user, logout } = useAuth();
  const items = navigationByRole[role] || [];
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div style={{ marginBottom: '1.25rem' }}>
          <div style={{ fontWeight: 800, fontSize: '1.2rem', letterSpacing: '.02em' }}>BSS</div>
          <p className="muted" style={{ color: '#bdd0c8', marginTop: '.25rem' }}>{t('space.citizen')}</p>
        </div>
        <nav className="grid" style={{ gap: '.2rem' }} aria-label={t('citizen.layout.navigationAria')}>
          {items.map((i) => <NavLink key={i.path} to={i.path}>{t(i.labelKey)}</NavLink>)}
        </nav>
      </aside>
      <div className="app-main">
        <header className="topbar">
          <strong>{t('space.citizen')}</strong>
          <div className="nav-links" style={{ alignItems: 'center' }}>
            <LanguageSwitcher compact />
            <span className="muted" style={{ fontSize: '.9rem' }}>{user?.adresseEmail}</span>
            <button className="btn secondary small" type="button" onClick={logout}>{t('nav.logout')}</button>
          </div>
        </header>
        <main><Outlet /></main>
      </div>
    </div>
  );
}
