import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ROUTES } from '@/app/router/routePaths';
import { authApi } from '../services/authApi';

const initial = {
  prenom: '', nom: '', email: '', telephone: '', motDePasse: '', confirmationMotDePasse: '',
  provinceId: '', communeId: '', zoneId: '', collineId: '', codeLangue: 'FR', accepteConditions: false,
};
export default function CitizenRegisterPage() {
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
    if (!form.accepteConditions) { setError(t('auth.acceptTerms')); return; }
    setLoading(true);
    try {
      const payload = {
        email: form.email.trim(),
        motDePasse: form.motDePasse,
        prenom: form.prenom || undefined,
        nom: form.nom || undefined,
        telephone: form.telephone || undefined,
        provinceId: form.provinceId ? Number(form.provinceId) : undefined,
        communeId: form.communeId ? Number(form.communeId) : undefined,
        zoneId: form.zoneId ? Number(form.zoneId) : undefined,
        collineId: form.collineId ? Number(form.collineId) : undefined,
        codeLangue: form.codeLangue || undefined,
      };
      await authApi.registerCitizen(payload);
      setDone(true);
    } catch (err) {
      setError(err?.normalized?.message || err?.response?.data?.message || t('common.error'));
    } finally { setLoading(false); }
  };
  return (
    <form onSubmit={onSubmit} className="grid" style={{ gap: '1rem' }}>
      <div><h1 style={{ fontSize: '1.8rem' }}>{t('auth.registerCitizenTitle')}</h1><p className="muted">{t('auth.registerCitizenSubtitle')}</p></div>
      {done && <div className="alert success">{t('auth.registerSuccess')}</div>}
      {error && <div className="alert error" role="alert">{error}</div>}
      <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '.75rem' }}>
        <label>{t('auth.firstName')}<input className="input" value={form.prenom} onChange={(e) => set('prenom', e.target.value)} required /></label>
        <label>{t('auth.lastName')}<input className="input" value={form.nom} onChange={(e) => set('nom', e.target.value)} required /></label>
      </div>
      <label>{t('auth.email')}<input className="input" type="email" value={form.email} onChange={(e) => set('email', e.target.value)} required /></label>
      <label>{t('common.phone')}<input className="input" value={form.telephone} onChange={(e) => set('telephone', e.target.value)} /></label>
      <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '.75rem' }}>
        <label>{t('auth.provinceId')}<input className="input" type="number" value={form.provinceId} onChange={(e) => set('provinceId', e.target.value)} /></label>
        <label>{t('auth.communeId')}<input className="input" type="number" value={form.communeId} onChange={(e) => set('communeId', e.target.value)} /></label>
      </div>
      <label>{t('auth.preferredLanguage')}
        <select className="input" value={form.codeLangue} onChange={(e) => set('codeLangue', e.target.value)}>
          <option value="FR">{t('language.fr')}</option>
          <option value="RN">{t('language.rn')}</option>
          <option value="EN">{t('language.en')}</option>
          <option value="SW">{t('language.sw')}</option>
        </select>
      </label>
      <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '.75rem' }}>
        <label>{t('auth.password')}<input className="input" type="password" value={form.motDePasse} onChange={(e) => set('motDePasse', e.target.value)} required minLength={8} /></label>
        <label>{t('auth.confirmPassword')}<input className="input" type="password" value={form.confirmationMotDePasse} onChange={(e) => set('confirmationMotDePasse', e.target.value)} required minLength={8} /></label>
      </div>
      <label style={{ display: 'flex', gap: '.5rem', alignItems: 'center' }}><input type="checkbox" checked={form.accepteConditions} onChange={(e) => set('accepteConditions', e.target.checked)} /> {t('auth.acceptTermsLabel')}</label>
      <button className="btn" type="submit" disabled={loading || done}>{loading ? t('auth.creatingAccount') : t('auth.createCitizenAccount')}</button>
      <p className="muted">{t('auth.already')} <Link to={ROUTES.login}>{t('nav.login')}</Link></p>
    </form>
  );
}
