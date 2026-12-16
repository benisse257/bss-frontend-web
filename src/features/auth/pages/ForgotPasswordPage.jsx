import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ROUTES } from '@/app/router/routePaths';
import { authApi } from '../services/authApi';
import { appConfig } from '@/config/appConfig';

export default function ForgotPasswordPage() {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMsg('');
    setLoading(true);
    try {
      if (!appConfig.useMocks) await authApi.forgotPassword({ email });
      setMsg(t('auth.forgotSuccess'));
    } catch (err) {
      setError(err?.normalized?.message || err?.response?.data?.message || t('auth.forgotError'));
    } finally {
      setLoading(false);
    }
  };
  return (
    <form onSubmit={onSubmit} className="form-grid">
      <div className="auth-header">
        <span className="eyebrow">{t('auth.password')}</span>
        <h1>{t('auth.forgotTitle')}</h1>
        <p className="muted">{t('auth.forgotSubtitle')}</p>
      </div>
      {msg && <div className="alert success">{msg}</div>}
      {error && <div className="alert error">{error}</div>}
      <div className="field">
        <label>{t('auth.email')}</label>
        <input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      </div>
      <div className="form-actions">
        <button className="btn" type="submit" disabled={loading}>{loading ? t('common.sending') : t('auth.sendLink')}</button>
        <Link className="btn secondary" to={ROUTES.login}>{t('common.back')}</Link>
      </div>
    </form>
  );
}
