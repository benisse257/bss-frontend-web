import { Outlet, useNavigate } from 'react-router-dom';
import { LanguageSwitcher } from '@/components/common/LanguageSwitcher';
import { ROUTES } from '@/app/router/routePaths';

export function AuthLayout() {
  const navigate = useNavigate();
  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
        <button className="btn ghost" type="button" onClick={() => navigate(ROUTES.home)}><strong>BSS</strong></button>
        <LanguageSwitcher compact />
      </div>
      <div className="card" style={{ maxWidth: 560, margin: '2rem auto', padding: '1.5rem' }}>
        <Outlet />
      </div>
    </div>
  );
}
