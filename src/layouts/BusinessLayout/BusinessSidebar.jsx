import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { navigationByRole } from '@/config/navigationConfig';
import { ROLES } from '@/config/permissionsConfig';
export function BusinessSidebar() {
  const { t } = useTranslation();
  const items = navigationByRole[ROLES.BUSINESS];
  return (
    <aside className="sidebar">
      <h2 style={{ marginBottom: '1rem' }}>BSS</h2>
      <p className="muted" style={{ color: '#bdd0c8', marginBottom: '1rem' }}>{t('space.business')}</p>
      <nav className="grid" style={{ gap: '.25rem' }}>{items.map((i) => <NavLink key={i.path} to={i.path}>{t(i.labelKey)}</NavLink>)}</nav>
    </aside>
  );
}
