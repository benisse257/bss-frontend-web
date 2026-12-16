import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/hooks/useAuth';
import { ROUTES } from '@/app/router/routePaths';
import { ROLES } from '@/config/permissionsConfig';

export default function LoginPage() {
  const { login } = useAuth();
  const nav = useNavigate();
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const u = await login({ email, motDePasse });
      const role = (u?.roles || [])[0]?.code || ROLES.CITIZEN;
      nav(role === ROLES.SUPER_ADMIN ? ROUTES.superAdmin.dashboard
        : role === ROLES.PUBLIC_ADMIN ? ROUTES.publicAdmin.dashboard
          : role === ROLES.BUSINESS ? ROUTES.business.dashboard
            : ROUTES.citizen.dashboard);
    } catch (err) {
      const msg = err?.normalized?.message || err?.response?.data?.message || err?.response?.data?.error || t('auth.loginError');
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="form-grid">
      <div className="auth-header">
        <span className="eyebrow">{t('auth.login')}</span>
        <h1>{t('auth.loginTitle')}</h1>
        <p className="muted">{t('auth.loginSubtitle')}</p>
      </div>
      {error && <div className="alert error" role="alert">{error}</div>}
      <div className="field">
        <label htmlFor="email">{t('auth.email')}</label>
        <input id="email" className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
      </div>
      <div className="field">
        <label htmlFor="password">{t('auth.password')}</label>
        <input id="password" className="input" type="password" value={motDePasse} onChange={(e) => setMotDePasse(e.target.value)} required autoComplete="current-password" />
      </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <Link to={ROUTES.forgotPassword} style={{ color: 'var(--primary)', fontSize: '.9rem', fontWeight: 600 }}>{t('auth.forgotPassword')}</Link>
      </div>
      <button className="btn" type="submit" disabled={loading}>{loading ? t('auth.loggingIn') : t('auth.loginAction')}</button>
      <p className="muted" style={{ fontSize: '.9rem' }}>{t('auth.noAccount')} <Link to={ROUTES.register} style={{ color: 'var(--primary)', fontWeight: 600 }}>{t('auth.registerLink')}</Link></p>
    </form>
  );
}
