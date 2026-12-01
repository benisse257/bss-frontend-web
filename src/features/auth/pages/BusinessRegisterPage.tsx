import { FormEvent, useState } from 'react'
import { Link } from 'react-router-dom'
import { ROUTES } from '@/app/router/routePaths'
import type { RegisterBusinessPayload } from '@/types/auth/auth.types'

const initial: RegisterBusinessPayload = {
  nomOfficiel: '', nomCommercial: '', numeroEnregistrement: '', identifiantFiscal: '', descriptionActivite: '',
  telephoneEntreprise: '', emailEntreprise: '', adresse: '', provinceId: undefined, communeId: undefined,
  motDePasse: '', confirmationMotDePasse: '', accepteConditions: false,
}

export default function BusinessRegisterPage() {
  const [form, setForm] = useState<RegisterBusinessPayload>(initial)
  const [done, setDone] = useState(false)
  const set = (k: keyof RegisterBusinessPayload, v: string | boolean | number | undefined) => setForm((p) => ({ ...p, [k]: v }))
  const onSubmit = (e: FormEvent) => { e.preventDefault(); setDone(true) }

  return (
    <form onSubmit={onSubmit} className="grid" style={{ gap: '1rem' }}>
      <div><h1 style={{ fontSize: '1.8rem' }}>Inscription entreprise</h1><p className="muted">Compte entreprise distinct. Vérification et abonnement gérés séparément (règles BSS).</p></div>
      {done && <p className="badge">Demande enregistrée (mock). À brancher sur l'API Spring Boot.</p>}
      <label>Nom officiel<input className="input" value={form.nomOfficiel} onChange={(e) => set('nomOfficiel', e.target.value)} required /></label>
      <label>Nom commercial<input className="input" value={form.nomCommercial} onChange={(e) => set('nomCommercial', e.target.value)} /></label>
      <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '.75rem' }}>
        <label>N° enregistrement/RCCM<input className="input" value={form.numeroEnregistrement} onChange={(e) => set('numeroEnregistrement', e.target.value)} /></label>
        <label>Identifiant fiscal<input className="input" value={form.identifiantFiscal} onChange={(e) => set('identifiantFiscal', e.target.value)} /></label>
      </div>
      <label>Description activité<textarea className="input" value={form.descriptionActivite} onChange={(e) => set('descriptionActivite', e.target.value)} /></label>
      <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '.75rem' }}>
        <label>Téléphone entreprise<input className="input" value={form.telephoneEntreprise} onChange={(e) => set('telephoneEntreprise', e.target.value)} required /></label>
        <label>Email entreprise<input className="input" type="email" value={form.emailEntreprise} onChange={(e) => set('emailEntreprise', e.target.value)} required /></label>
      </div>
      <label>Adresse<input className="input" value={form.adresse} onChange={(e) => set('adresse', e.target.value)} required /></label>
      <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '.75rem' }}>
        <label>Mot de passe<input className="input" type="password" value={form.motDePasse} onChange={(e) => set('motDePasse', e.target.value)} required /></label>
        <label>Confirmation<input className="input" type="password" value={form.confirmationMotDePasse} onChange={(e) => set('confirmationMotDePasse', e.target.value)} required /></label>
      </div>
      <label style={{ display: 'flex', gap: '.5rem', alignItems: 'center' }}><input type="checkbox" checked={form.accepteConditions} onChange={(e) => set('accepteConditions', e.target.checked)} required /> J'accepte les conditions d'utilisation</label>
      <button className="btn" type="submit">Créer le compte entreprise</button>
      <p className="muted">Déjà inscrit ? <Link to={ROUTES.login}>Se connecter</Link></p>
    </form>
  )
}
