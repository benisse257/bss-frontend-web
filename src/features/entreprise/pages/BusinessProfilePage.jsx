import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { businessApi } from '../services/businessApi';
import { useAuth } from '@/hooks/useAuth';
import { ROUTES } from '@/app/router/routePaths';
import { useTranslation } from 'react-i18next';

export default function BusinessProfilePage() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { data, isLoading, error } = useQuery({ queryKey: ['business-me'], queryFn: businessApi.getMe });
  return (
    <div className="page">
      <div className="page-header"><div><span className="eyebrow">{t('business.title')}</span><h1>{t('business.profile')}</h1><p className="muted">{t('business.profileSubtitle')}</p></div><Link className="btn secondary" to={ROUTES.business.edit}>{t('business.edit')}</Link></div>
      {isLoading && <p className="muted">{t('common.loading')}</p>}
      {error && <div className="alert error">{error?.normalized?.message || t('business.loadError')}</div>}
      {!isLoading && !error && (
        <div className="grid grid-2">
          <section className="card card-pad"><h2 style={{fontSize:'1.05rem',marginBottom:'.75rem'}}>{t('business.account')}</h2>
            <dl className="grid" style={{gap:'.6rem'}}>
              {[[t('business.accountEmail'), user?.adresseEmail || user?.email], [t('business.accountStatus'), user?.statutCompte]].filter(([,v])=>v).map(([k,v])=>(<div key={k}><dt className="muted" style={{fontSize:'.8rem'}}>{k}</dt><dd style={{fontWeight:600}}>{String(v)}</dd></div>))}
            </dl>
          </section>
          <section className="card card-pad"><h2 style={{fontSize:'1.05rem',marginBottom:'.75rem'}}>{t('business.title')}</h2>
            <dl className="grid" style={{gap:'.6rem'}}>
              {[[t('business.officialName'), data?.nomOfficiel], [t('business.commercialName'), data?.nomCommercial], [t('business.registration'), data?.numeroEnregistrement], [t('business.taxId'), data?.identifiantFiscal], [t('business.phone'), data?.telephoneEntreprise], [t('business.businessEmail'), data?.emailEntreprise], [t('business.address'), data?.adresse], [t('business.verificationStatus'), data?.statutVerification || data?.statut]].map(([k,v])=>(<div key={k}><dt className="muted" style={{fontSize:'.8rem'}}>{k}</dt><dd style={{fontWeight:600}}>{v ?? '-'}</dd></div>))}
            </dl>
          </section>
        </div>
      )}
      {!isLoading && !error && data?.descriptionActivite && <section className="card card-pad" style={{marginTop:'1rem'}}><h2 style={{fontSize:'1.05rem',marginBottom:'.5rem'}}>{t('business.activityDescription')}</h2><p className="muted">{data.descriptionActivite}</p></section>}
    </div>
  );
}
