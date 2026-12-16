import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ROUTES } from '@/app/router/routePaths';

const iconPaths = {
  services: <><path d="M3 21h18"/><path d="M5 21V7l8-4v18"/><path d="M19 21V11l-6-4"/><path d="M9 9v.01M9 12v.01M9 15v.01M9 18v.01"/></>,
  procedures: <><path d="M8 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-3"/><path d="M16 3h5v5"/><path d="m10 14 11-11"/><path d="M8 10h2M8 14h1"/></>,
  requests: <><path d="M8 6h13M8 12h13M8 18h13"/><path d="M3 6h.01M3 12h.01M3 18h.01"/><path d="m16 3 3 3-3 3"/></>,
  documents: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h8"/></>,
  opportunities: <><path d="M12 3v3M5.6 5.6l2.1 2.1M3 12h3M5.6 18.4l2.1-2.1M12 18v3M18.4 18.4l-2.1-2.1M18 12h3M18.4 5.6l-2.1 2.1"/><circle cx="12" cy="12" r="4"/></>,
  market: <><path d="M3 9h18l-2-6H5L3 9Z"/><path d="M5 9v12h14V9M9 21v-7h6v7"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/></>,
};

function Icon({ name, className = '' }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{iconPaths[name]}</svg>;
}

export default function HomePage() {
  const { t } = useTranslation();
  const features = [
    { key: 'services', icon: 'services', to: ROUTES.servicesPublics.list },
    { key: 'procedures', icon: 'procedures', to: ROUTES.procedures.list },
    { key: 'requests', icon: 'requests', to: ROUTES.registerCitizen },
    { key: 'documents', icon: 'documents', to: ROUTES.registerCitizen },
    { key: 'opportunities', icon: 'opportunities', to: ROUTES.opportunites.list },
    { key: 'market', icon: 'market', to: ROUTES.marche.list },
  ];

  return (
    <div className="landing">
      <section className="landing-hero">
        <div className="container landing-hero-grid">
          <div className="landing-hero-copy">
            <span className="landing-eyebrow"><span className="landing-eyebrow-dot" />{t('home.eyebrow')}</span>
            <h1>{t('home.heroTitle')}</h1>
            <p className="landing-lead">{t('home.heroSubtitle')}</p>
            <div className="landing-actions">
              <Link className="landing-button landing-button-primary" to={ROUTES.registerCitizen}>{t('home.heroPrimary')}<span aria-hidden="true">↗</span></Link>
              <Link className="landing-button landing-button-secondary" to={ROUTES.servicesPublics.list}>{t('home.heroSecondary')}</Link>
            </div>
            <div className="landing-trustline"><span className="landing-check">✓</span>{t('home.heroNote')}</div>
          </div>

          <div className="landing-visual" aria-label={t('home.previewLabel')}>
            <div className="landing-visual-orbit landing-visual-orbit-one" />
            <div className="landing-visual-orbit landing-visual-orbit-two" />
            <div className="landing-preview-card">
              <div className="landing-preview-top"><div className="landing-brand-mark">B</div><div><span className="landing-preview-kicker">BSS</span><strong>{t('home.previewLabel')}</strong></div><span className="landing-live-dot" /></div>
              <h2>{t('home.previewTitle')}</h2>
              <div className="landing-preview-search"><span className="landing-search-icon" />{t('home.heroSecondary')}<span>⌕</span></div>
              <div className="landing-preview-items">
                {features.slice(0, 3).map((feature) => (
                  <div className="landing-preview-item" key={feature.key}>
                    <span className={`landing-mini-icon landing-mini-${feature.icon}`}><Icon name={feature.icon} /></span>
                    <span>{t(`home.feature${feature.key[0].toUpperCase()}${feature.key.slice(1)}`)}</span>
                    <span className="landing-preview-arrow">↗</span>
                  </div>
                ))}
              </div>
              <div className="landing-preview-footer"><span className="landing-avatar-stack"><i>B</i><i>✓</i></span><span>{t('home.previewStatus')}</span><span className="landing-status-pill"><span />BSS</span></div>
            </div>
            <div className="landing-float-card"><span className="landing-float-icon">✓</span><span>{t('home.previewExplore')}</span></div>
            <div className="landing-visual-caption"><span>BURUNDI</span><span className="landing-caption-line" /><span>SMART SERVICE</span></div>
          </div>
        </div>
        <div className="landing-hero-bottom" />
      </section>

      <section className="landing-features landing-section" id="fonctionnalites">
        <div className="container">
          <div className="landing-section-heading">
            <span className="landing-section-eyebrow">{t('home.featuresEyebrow')}</span>
            <h2>{t('home.featuresTitle')}</h2>
            <p>{t('home.featuresSubtitle')}</p>
          </div>
          <div className="landing-feature-grid">
            {features.map((feature, index) => (
              <article className="landing-feature-card" key={feature.key}>
                <div className={`landing-feature-icon landing-feature-icon-${feature.icon}`}><Icon name={feature.icon} /></div>
                <span className="landing-feature-number">0{index + 1}</span>
                <h3>{t(`home.feature${feature.key[0].toUpperCase()}${feature.key.slice(1)}`)}</h3>
                <p>{t(`home.feature${feature.key[0].toUpperCase()}${feature.key.slice(1)}Text`)}</p>
                <Link to={feature.to} className="landing-text-link">{t('home.access')} <span aria-hidden="true">↗</span></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="landing-steps-section">
        <div className="container landing-steps-layout">
          <div className="landing-steps-intro"><span className="landing-section-eyebrow">{t('home.workflowEyebrow')}</span><h2>{t('home.workflowTitle')}</h2><div className="landing-steps-decoration"><span /><span /><span /></div></div>
          <div className="landing-steps-list">
            {[1, 2, 3].map((step) => (
              <div className="landing-step" key={step}><span className="landing-step-number">0{step}</span><div><h3>{t(`home.step${step === 1 ? 'One' : step === 2 ? 'Two' : 'Three'}Title`)}</h3><p>{t(`home.step${step === 1 ? 'One' : step === 2 ? 'Two' : 'Three'}Text`)}</p></div></div>
            ))}
          </div>
        </div>
      </section>

      <section className="landing-audience landing-section">
        <div className="container">
          <div className="landing-section-heading landing-section-heading-left"><span className="landing-section-eyebrow">{t('home.audienceEyebrow')}</span><h2>{t('home.audienceTitle')}</h2></div>
          <div className="landing-audience-grid">
            {[['audienceCitizen', 'citizen'], ['audienceBusiness', 'business'], ['audienceInstitution', 'institution']].map(([key, type], i) => (
              <article className={`landing-audience-card landing-audience-${type}`} key={key}><span className="landing-audience-index">0{i + 1}</span><h3>{t(`home.${key}`)}</h3><p>{t(`home.${key}Text`)}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="landing-final-cta"><div className="container landing-final-inner"><div><span className="landing-section-eyebrow">BSS · BURUNDI</span><h2>{t('home.finalTitle')}</h2><p>{t('home.finalSubtitle')}</p></div><div className="landing-actions"><Link className="landing-button landing-button-light" to={ROUTES.registerCitizen}>{t('home.finalPrimary')}<span aria-hidden="true">↗</span></Link><Link className="landing-button landing-button-outline" to={ROUTES.servicesPublics.list}>{t('home.finalSecondary')}</Link></div></div></section>
    </div>
  );
}
