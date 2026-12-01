import { FormEvent, useState } from 'react'
import { Link } from 'react-router-dom'
import { ROUTES } from '@/app/router/routePaths'
import type { RegisterCitizenPayload } from '@/types/auth/auth.types'

const initial: RegisterCitizenPayload = {
  prenom: '', nom: '', adresseEmail: '', telephone: '', motDePasse: '', confirmationMotDePasse: '',
  provinceId: undefined, communeId: undefined, zoneId: undefined, collineId: undefined, languePreferee: 'FR', accepteConditions: false,
}

export default function CitizenRegisterPage() {
  const [form, setForm] = useState<RegisterCitizenPayload>(initial)
  const [done, setDone] = useState(false)
  const set = (k: keyof RegisterCitizenPayload, v: string | boolean | number | undefined) => setForm((p) => ({ ...p, [k]: v }))
  const onSubmit = (e: FormEvent) => { e.preventDefault(); setDone(true) }

  return (
    <form onSubmit={onSubmit} className="grid" style={{ gap: '1rem' }}>
      <div><h1 style={{ fontSize: '1.8rem' }}>Inscription citoyen</h1><p className="muted">Champs alignés au prompt BSS (contrat provisoire, à valider avec DTO backend).</p></div>
      {done && <p className="badge">Demande enregistrée (mock). À brancher sur l'API Spring Boot.</p>}
      <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '.75rem' }}>
        <label>Prénom<input className="input" value={form.prenom} onChange={(e) => set('prenom', e.target.value)} required /></label>
        <label>Nom<input className="input" value={form.nom} onChange={(e) => set('nom', e.target.value)} required /></label>
      </div>
      <label>Adresse email<input className="input" type="email" value={form.adresseEmail} onChange={(e) => set('adresseEmail', e.target.value)} required /></label>
      <label>Téléphone<input className="input" value={form.telephone} onChange={(e) => set('telephone', e.target.value)} required /></label>
      <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '.75rem' }}>
        <label>Province ID<input className="input" type="number" onChange={(e) => set('provinceId', e.target.value ? Number(e.target.value) : undefined)} /></label>
        <label>Commune ID<input className="input" type="number" onChange={(e) => set('communeId', e.target.value ? Number(e.target.value) : undefined)} /></label>
      </div>
      <label>Langue préférée
        <select className="input" value={form.languePreferee} onChange={(e) => set('languePreferee', e.target.value as RegisterCitizenPayload['languePreferee'])}>
          <option value="FR">Français</option><option value="RN">Kirundi</option><option value="EN">English</option><option value="SW">Kiswahili</option>
        </select>
      </label>
      <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '.75rem' }}>
        <label>Mot de passe<input className="input" type="password" value={form.motDePasse} onChange={(e) => set('motDePasse', e.target.value)} required /></label>
        <label>Confirmation<input className="input" type="password" value={form.confirmationMotDePasse} onChange={(e) => set('confirmationMotDePasse', e.target.value)} required /></label>
      </div>
      <label style={{ display: 'flex', gap: '.5rem', alignItems: 'center' }}><input type="checkbox" checked={form.accepteConditions} onChange={(e) => set('accepteConditions', e.target.checked)} required /> J'accepte les conditions d'utilisation</label>
      <button className="btn" type="submit">Créer le compte citoyen</button>
      <p className="muted">Déjà inscrit ? <Link to={ROUTES.login}>Se connecter</Link></p>
    </form>
  )
}
