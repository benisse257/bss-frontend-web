import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ROUTES } from '@/app/router/routePaths';

const OPTIONS = [
  { value: 'CITIZEN', titleKey: 'auth.citizen', descKey: 'auth.citizenDesc', to: ROUTES.registerCitizen },
  { value: 'BUSINESS', titleKey: 'auth.business', descKey: 'auth.businessDesc', to: ROUTES.registerBusiness },
  { value: 'PUBLIC_ADMIN', titleKey: 'auth.publicAdmin', descKey: 'auth.publicAdminDesc', to: ROUTES.registerPublicAdmin },
];

export default function RegisterChoicePage() {
  const { t } = useTranslation();
  const nav = useNavigate();
  const [choice, setChoice] = useState('CITIZEN');
  const selected = OPTIONS.find((o) => o.value === choice);
  return (
    <div className="form-grid">
      <div className="auth-header">
        <span className="eyebrow">{t('auth.register')}</span>
        <h1>{t('auth.chooseProfile')}</h1>
        <p className="muted">{t('auth.chooseProfileHelp')}</p>
      </div>
      <div className="role-cards" role="radiogroup" aria-label={t('auth.accountType')}>
        {OPTIONS.map((o) => (
          <label key={o.value} className="role-card-wrap">
            <div className={'role-card ' + (choice === o.value ? 'selected' : '')}>
              <input type="radio" name="role" value={o.value} checked={choice === o.value} onChange={() => setChoice(o.value)} />
              <h3>{t(o.titleKey)}</h3>
              <p>{t(o.descKey)}</p>
            </div>
          </label>
        ))}
      </div>
      <div className="form-actions">
        <button className="btn" type="button" onClick={() => nav(selected.to)}>{t('common.next')}</button>
        <Link className="btn secondary" to={ROUTES.login}>{t('nav.login')}</Link>
      </div>
      <p className="muted" style={{ fontSize: '.85rem' }}>{t('auth.already')} <Link to={ROUTES.login} style={{ color: 'var(--primary)', fontWeight: 600 }}>{t('nav.login')}</Link></p>
    </div>
  );
}
