import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ROUTES } from '@/app/router/routePaths';
import { authApi } from '../services/authApi';

export default function PublicAdminRegisterPage() {
  const { t } = useTranslation();
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [form, setForm] = useState({
    institutionId: '', institutionName: '', institutionType: '', province: '', commune: '', adresse: '', telephoneInstitution: '', emailInstitution: '',
    nom: '', prenom: '', fonction: '', email: '', telephone: '', password: '', confirm: '',
    preuveType: '', preuveNumero: '', accept: false,
  });
  const [errors, setErrors] = useState({});
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));
  const steps = [
    t('auth.stepInstitution'),
    t('auth.stepAccount'),
    t('auth.stepDocs'),
    t('auth.stepConfirm'),
  ];

  function validate() {
    const e = {};
    if (step === 0) {
      if (!form.institutionId) e.institutionId = t('auth.institutionIdRequired');
      if (!form.institutionName) e.institutionName = t('common.required');
    }
    if (step === 1) {
      if (!form.nom) e.nom = t('common.required');
      if (!form.email) e.email = t('common.required');
      if (!form.password || form.password.length < 8) e.password = t('auth.passwordMin');
      if (form.password !== form.confirm) e.confirm = t('auth.passwordMismatch');
    }
    if (step === 2) {
      if (!form.accept) e.accept = t('auth.confirmAccuracy');
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function next() {
    if (validate()) setStep((s) => Math.min(3, s + 1));
  }
  function prev() {
    setStep((s) => Math.max(0, s - 1));
  }

  async function submit(e) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitError('');
    setLoading(true);
    try {
      await authApi.register({
        typeCompte: 'PUBLIC_AGENT',
        agentPublic: {
          email: form.email.trim(),
          motDePasse: form.password,
          prenom: form.prenom || undefined,
          nom: form.nom || undefined,
          telephone: form.telephone || undefined,
          institutionId: Number(form.institutionId),
          fonction: form.fonction || undefined,
          emailProfessionnel: form.emailInstitution || undefined,
          telephoneProfessionnel: form.telephoneInstitution || undefined,
        },
      });
      setSubmitted(true);
    } catch (err) {
      setSubmitError(err?.normalized?.message || err?.response?.data?.message || t('auth.submitError'));
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="form-grid">
        <div className="alert success" role="status">
          <strong>{t('auth.requestSent')}</strong>
          <p style={{ marginTop: '.4rem' }}>{t('auth.requestSentText')}</p>
        </div>
        <div className="form-actions">
          <Link className="btn" to={ROUTES.login}>{t('auth.backToLogin')}</Link>
          <Link className="btn secondary" to={ROUTES.home}>{t('common.backHome')}</Link>
        </div>
      </div>
    );
  }

  return (
    <form className="form-grid" onSubmit={submit} noValidate>
      <div className="auth-header">
        <span className="eyebrow">{t('space.publicAdmin')}</span>
        <h1>{t('auth.publicAdmin')}</h1>
        <p className="muted">{t('auth.registerAdminSubtitle')}</p>
      </div>
      {submitError && <div className="alert error" role="alert">{submitError}</div>}

      <div className="stepper" aria-label={t('auth.registrationProgress')}>
        {steps.map((label, i) => (
          <div key={label} className={'step ' + (i === step ? 'active' : i < step ? 'done' : '')}>
            <span className="step-dot">{i < step ? '✓' : i + 1}</span>
            <span>{label}</span>
          </div>
        ))}
      </div>

      {step === 0 && (
        <div className="form-grid">
          <div className="field">
            <label>{t('auth.institutionIdLabel')}</label>
            <input className="input" type="number" min="1" value={form.institutionId} onChange={set('institutionId')} />
            <span className="error-text">{errors.institutionId}</span>
            <span className="muted" style={{ fontSize: '.8rem' }}>{t('auth.institutionIdHelp')}</span>
          </div>
          <div className="field">
            <label>{t('auth.institutionNameLabel')}</label>
            <input className="input" value={form.institutionName} onChange={set('institutionName')} />
            <span className="error-text">{errors.institutionName}</span>
          </div>
          <div className="form-row">
            <div className="field">
              <label>{t('auth.institutionTypeLabel')}</label>
              <select className="input" value={form.institutionType} onChange={set('institutionType')}>
                <option value="">{t('auth.selectOption')}</option>
                <option value="MINISTERE">{t('auth.typeMinistry')}</option>
                <option value="AGENCE">{t('auth.typeAgency')}</option>
                <option value="COMMUNE">{t('auth.typeCommune')}</option>
                <option value="SERVICE_PUBLIC">{t('auth.typePublicService')}</option>
              </select>
            </div>
            <div className="field">
              <label>{t('auth.provinceLabel')}</label>
              <input className="input" value={form.province} onChange={set('province')} />
            </div>
          </div>
          <div className="form-row">
            <div className="field">
              <label>{t('auth.communeLabel')}</label>
              <input className="input" value={form.commune} onChange={set('commune')} />
            </div>
            <div className="field">
              <label>{t('common.address')}</label>
              <input className="input" value={form.adresse} onChange={set('adresse')} />
            </div>
          </div>
          <div className="form-row">
            <div className="field">
              <label>{t('auth.institutionPhone')}</label>
              <input className="input" value={form.telephoneInstitution} onChange={set('telephoneInstitution')} />
            </div>
            <div className="field">
              <label>{t('auth.institutionEmail')}</label>
              <input className="input" type="email" value={form.emailInstitution} onChange={set('emailInstitution')} />
            </div>
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="form-grid">
          <div className="form-row">
            <div className="field">
              <label>{t('auth.lastName')} *</label>
              <input className="input" value={form.nom} onChange={set('nom')} />
              <span className="error-text">{errors.nom}</span>
            </div>
            <div className="field">
              <label>{t('auth.firstName')}</label>
              <input className="input" value={form.prenom} onChange={set('prenom')} />
            </div>
          </div>
          <div className="form-row">
            <div className="field">
              <label>{t('auth.functionLabel')}</label>
              <input className="input" value={form.fonction} onChange={set('fonction')} />
            </div>
            <div className="field">
              <label>{t('auth.professionalEmail')}</label>
              <input className="input" type="email" value={form.email} onChange={set('email')} />
              <span className="error-text">{errors.email}</span>
            </div>
          </div>
          <div className="field">
            <label>{t('common.phone')}</label>
            <input className="input" value={form.telephone} onChange={set('telephone')} />
          </div>
          <div className="form-row">
            <div className="field">
              <label>{t('auth.password')} *</label>
              <input className="input" type="password" value={form.password} onChange={set('password')} />
              <span className="error-text">{errors.password}</span>
            </div>
            <div className="field">
              <label>{t('auth.confirmPassword')} *</label>
              <input className="input" type="password" value={form.confirm} onChange={set('confirm')} />
              <span className="error-text">{errors.confirm}</span>
            </div>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="form-grid">
          <div className="alert info"><strong>{t('auth.stepDocs')}</strong><p style={{ marginTop: '.35rem' }}>{t('auth.docsInfo')}</p></div>
          <div className="field">
            <label>{t('auth.proofType')}</label>
            <select className="input" value={form.preuveType} onChange={set('preuveType')}>
              <option value="">{t('auth.selectOption')}</option>
              <option value="LETTRE_MISSION">{t('auth.docLetter')}</option>
              <option value="EMAIL_OFFICIEL">{t('auth.docOfficialEmail')}</option>
              <option value="DOCUMENT_ADMIN">{t('auth.docAdmin')}</option>
            </select>
          </div>
          <div className="field">
            <label>{t('auth.proofRef')}</label>
            <input className="input" value={form.preuveNumero} onChange={set('preuveNumero')} />
          </div>
          <label style={{ display: 'flex', gap: '.6rem', alignItems: 'flex-start', fontSize: '.9rem' }}>
            <input type="checkbox" checked={form.accept} onChange={set('accept')} style={{ marginTop: '.2rem' }} />
            <span>{t('auth.confirmAccuracy')}</span>
          </label>
          <span className="error-text">{errors.accept}</span>
        </div>
      )}

      {step === 3 && (
        <div className="form-grid">
          <div className="alert info"><strong>{t('auth.confirmInfo')}</strong><p style={{ marginTop: '.35rem' }}>{t('auth.reviewInfo')}</p></div>
          <div className="card card-pad" style={{ background: '#f8fafc' }}>
            <p><strong>{t('auth.institution')} ID :</strong> {form.institutionId || '-'}</p>
            <p><strong>{t('auth.institution')} :</strong> {form.institutionName || '-'}</p>
            <p><strong>{t('auth.responsible')} :</strong> {form.prenom} {form.nom} {form.fonction ? '(' + form.fonction + ')' : ''}</p>
            <p><strong>{t('common.email')} :</strong> {form.email || '-'}</p>
          </div>
        </div>
      )}

      <div className="form-actions">
        {step > 0 && <button className="btn secondary" type="button" onClick={prev}>{t('common.previous')}</button>}
        {step < 3 && <button className="btn" type="button" onClick={next}>{t('common.next')}</button>}
        {step === 3 && <button className="btn" type="submit" disabled={loading}>{loading ? t('auth.sendingRequest') : t('auth.submitRequest')}</button>}
        <Link className="btn ghost" to={ROUTES.register}>{t('auth.changeProfile')}</Link>
      </div>
    </form>
  );
}
