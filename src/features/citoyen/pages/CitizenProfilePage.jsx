import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { citizenApi } from '../services/citizenApi';
import { useAuth } from '@/hooks/useAuth';
import { ROUTES } from '@/app/router/routePaths';

export default function CitizenProfilePage() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { data, isLoading, error } = useQuery({ queryKey: ['citizen-me'], queryFn: citizenApi.getMe });
  const statusLabel = (value) => (value ? t(`status.${value}`, { defaultValue: String(value) }) : '');
  return (
    <div className="page">
      <div className="page-header">
        <div>
          <span className="eyebrow">{t('space.citizen')}</span>
          <h1>{t('citizen.profile.title')}</h1>
          <p className="muted">{t('citizen.profile.subtitle')}</p>
        </div>
        <Link className="btn secondary" to={ROUTES.citizen.edit}>{t('common.edit')}</Link>
      </div>
      {isLoading && <p className="muted">{t('common.loading')}</p>}
      {error && <div className="alert error">{error?.normalized?.message || t('citizen.profile.loadError')}</div>}
      {!isLoading && !error && (
        <div className="grid grid-2">
          <section className="card card-pad">
            <h2 style={{ fontSize: '1.05rem', marginBottom: '.75rem' }}>{t('citizen.profile.accountTitle')}</h2>
            <dl className="grid" style={{ gap: '.6rem' }}>
              {[
                [t('common.email'), user?.adresseEmail || user?.email],
                [t('citizen.profile.role'), (user?.roles || []).map((r) => r.nom || r.code).join(', ')],
                [t('common.status'), statusLabel(user?.statutCompte)],
              ].filter(([, v]) => v).map(([k, v]) => (
                <div key={k}>
                  <dt className="muted" style={{ fontSize: '.8rem' }}>{k}</dt>
                  <dd style={{ fontWeight: 600 }}>{String(v)}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section className="card card-pad">
            <h2 style={{ fontSize: '1.05rem', marginBottom: '.75rem' }}>{t('citizen.profile.profileTitle')}</h2>
            <dl className="grid" style={{ gap: '.6rem' }}>
              {[
                [t('auth.firstName'), data?.prenom],
                [t('auth.lastName'), data?.nom],
                [t('common.phone'), data?.telephone],
                [t('citizen.profile.birthDate'), data?.dateNaissance],
                [t('citizen.profile.provinceId'), data?.provinceId],
                [t('citizen.profile.communeId'), data?.communeId],
                [t('citizen.profile.zoneId'), data?.zoneId],
                [t('citizen.profile.collineId'), data?.collineId],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="muted" style={{ fontSize: '.8rem' }}>{k}</dt>
                  <dd style={{ fontWeight: 600 }}>{v ?? '-'}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      )}
    </div>
  );
}
