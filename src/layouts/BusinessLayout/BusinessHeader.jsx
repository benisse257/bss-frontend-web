import { useAuth } from '@/hooks/useAuth';
import { useTranslation } from 'react-i18next';
import { LanguageSwitcher } from '@/components/common/LanguageSwitcher';
export function BusinessHeader() {
  const { user, logout } = useAuth();
  const { t } = useTranslation();
  return (
    <header className="topbar">
      <strong>{t('space.business')}</strong>
      <div className="nav-links" style={{ alignItems: 'center' }}>
        <LanguageSwitcher compact />
        <span className="muted">{user?.adresseEmail}</span>
        <button className="btn secondary" onClick={logout}>{t('nav.logout')}</button>
      </div>
    </header>
  );
}
