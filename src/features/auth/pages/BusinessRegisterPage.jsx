import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ROUTES } from '@/app/router/routePaths';
import { authApi } from '../services/authApi';

const initial = {
  nomOfficiel: '', nomCommercial: '', numeroEnregistrement: '', identifiantFiscal: '',
  telephone: '', email: '', adresse: '', motDePasse: '', confirmationMotDePasse: '', accepteConditions: false,
};

export default function BusinessRegisterPage() {
  const { t } = useTranslation();
  const [form, setForm] = useState(initial);
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));
  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.motDePasse !== form.confirmationMotDePasse) {
      setError(t('auth.passwordMismatch'));
      return;
    }
    if (!form.accepteConditions) {
      setError(t('auth.acceptTerms'));
      return;
    }
    setLoading(true);
    try {
      await authApi.registerBusiness({
        email: form.email.trim(),
        motDePasse: form.motDePasse,
        nomOfficiel: form.nomOfficiel || undefined,
        nomCommercial: form.nomCommercial || undefined,
        numeroEnregistrement: form.numeroEnregistrement || undefined,
        identifiantFiscal: form.identifiantFiscal || undefined,
        telephone: form.telephone || undefined,
        adresse: form.adresse || undefined,
      });
      setDone(true);
    } catch (err) {
      setError(err?.normalized?.message || err?.response?.data?.message || t('auth.registerError'));
    } finally {
      setLoading(false);
    }
  };
  return (
    <form onSubmit={onSubmit} className="grid" style={{ gap: '1rem' }}>
      <div>
        <h1 style={{ fontSize: '1.8rem' }}>{t('auth.registerBusinessTitle')}</h1>
        <p className="muted">{t('auth.registerBusinessSubtitle')}</p>
      </div>
      {done && <div className="alert success">{t('auth.businessAccountCreated')}</div>}
      {error && <div className="alert error" role="alert">{error}</div>}
      <label>{t('auth.officialName')}<input className="input" value={form.nomOfficiel} onChange={(e) => set('nomOfficiel', e.target.value)} required /></label>
      <label>{t('auth.commercialName')}<input className="input" value={form.nomCommercial} onChange={(e) => set('nomCommercial', e.target.value)} /></label>
      <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '.75rem' }}>
        <label>{t('auth.registrationNumber')}<input className="input" value={form.numeroEnregistrement} onChange={(e) => set('numeroEnregistrement', e.target.value)} /></label>
        <label>{t('auth.taxId')}<input className="input" value={form.identifiantFiscal} onChange={(e) => set('identifiantFiscal', e.target.value)} /></label>
      </div>
      <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '.75rem' }}>
        <label>{t('auth.businessPhone')}<input className="input" value={form.telephone} onChange={(e) => set('telephone', e.target.value)} /></label>
        <label>{t('auth.businessEmail')}<input className="input" type="email" value={form.email} onChange={(e) => set('email', e.target.value)} required /></label>
      </div>
      <label>{t('common.address')}<input className="input" value={form.adresse} onChange={(e) => set('adresse', e.target.value)} /></label>
      <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '.75rem' }}>
        <label>{t('auth.password')}<input className="input" type="password" value={form.motDePasse} onChange={(e) => set('motDePasse', e.target.value)} required minLength={8} /></label>
        <label>{t('auth.confirmPassword')}<input className="input" type="password" value={form.confirmationMotDePasse} onChange={(e) => set('confirmationMotDePasse', e.target.value)} required minLength={8} /></label>
      </div>
      <label style={{ display: 'flex', gap: '.5rem', alignItems: 'center' }}>
        <input type="checkbox" checked={form.accepteConditions} onChange={(e) => set('accepteConditions', e.target.checked)} /> {t('auth.acceptTermsLabel')}
      </label>
      <button className="btn" type="submit" disabled={loading || done}>{loading ? t('common.creating') : t('auth.createBusinessAccount')}</button>
      <p className="muted">{t('auth.already')} <Link to={ROUTES.login}>{t('nav.login')}</Link></p>
    </form>
  );
}
