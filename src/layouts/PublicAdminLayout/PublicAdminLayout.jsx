import { NavLink, Outlet } from 'react-router-dom';
import { navigationByRole } from '@/config/navigationConfig';
import { ROLES } from '@/config/permissionsConfig';
import { useAuth } from '@/hooks/useAuth';
import { LanguageSelector } from '@/components/common/LanguageSelector/LanguageSelector';

export function PublicAdminLayout({ role = ROLES.PUBLIC_ADMIN }) {
  const { user, logout } = useAuth();
  const items = navigationByRole[role] || [];
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div style={{ marginBottom: '1.25rem' }}>
          <div style={{ fontWeight: 800, fontSize: '1.2rem', letterSpacing: '.02em' }}>BSS</div>
          <p className="muted" style={{ color: '#bdd0c8', marginTop: '.25rem' }}>Administration publique</p>
        </div>
        <nav className="grid" style={{ gap: '.2rem' }} aria-label="Navigation espace">
          {items.map((i) => <NavLink key={i.path} to={i.path}>{i.label}</NavLink>)}
        </nav>
      </aside>
      <div className="app-main">
        <header className="topbar">
          <strong>Administration publique</strong>
          <div className="nav-links" style={{ alignItems: 'center' }}>
            <LanguageSelector />
            <span className="muted" style={{ fontSize: '.9rem' }}>{user?.adresseEmail}</span>
            <button className="btn secondary small" type="button" onClick={logout}>Deconnexion</button>
          </div>
        </header>
        <main><Outlet /></main>
      </div>
    </div>
  );
}
