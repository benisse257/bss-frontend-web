import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ROUTES } from '@/app/router/routePaths';
import { authApi } from '../services/authApi';
import { appConfig } from '@/config/appConfig';

export default function ResetPasswordPage() {
  const { t } = useTranslation();
  const [params] = useSearchParams();
  const [jeton, setJeton] = useState(params.get('token') || '');
  const [nouveauMotDePasse, setNouveauMotDePasse] = useState('');
  const [confirm, setConfirm] = useState('');
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMsg('');
    if (nouveauMotDePasse !== confirm) {
      setError(t('auth.passwordMismatch'));
      return;
    }
    setLoading(true);
    try {
      if (!appConfig.useMocks) await authApi.resetPassword({ jeton, nouveauMotDePasse });
      setMsg(t('auth.resetSuccess'));
    } catch (err) {
      setError(err?.normalized?.message || err?.response?.data?.message || t('auth.resetError'));
    } finally {
      setLoading(false);
    }
  };
  return (
    <form onSubmit={onSubmit} className="form-grid">
      <div className="auth-header">
        <span className="eyebrow">{t('auth.password')}</span>
        <h1>{t('auth.resetTitle')}</h1>
        <p className="muted">{t('auth.resetSubtitle')}</p>
      </div>
      {msg && <div className="alert success">{msg}</div>}
      {error && <div className="alert error">{error}</div>}
      <div className="field">
        <label>{t('auth.token')}</label>
        <input className="input" value={jeton} onChange={(e) => setJeton(e.target.value)} required />
      </div>
      <div className="field">
        <label>{t('auth.newPassword')}</label>
        <input className="input" type="password" value={nouveauMotDePasse} onChange={(e) => setNouveauMotDePasse(e.target.value)} required minLength={8} />
      </div>
      <div className="field">
        <label>{t('auth.confirmPassword')}</label>
        <input className="input" type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} required minLength={8} />
      </div>
      <div className="form-actions">
        <button className="btn" type="submit" disabled={loading}>{loading ? t('common.sending') : t('auth.resetAction')}</button>
        <Link className="btn secondary" to={ROUTES.login}>{t('nav.login')}</Link>
      </div>
    </form>
  );
}
