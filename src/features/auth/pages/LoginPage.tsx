import { FormEvent, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { ROUTES } from '@/app/router/routePaths'
import { ROLES } from '@/config/permissionsConfig'

export default function LoginPage() {
  const { login } = useAuth()
  const nav = useNavigate()
  const [identifiant, setIdentifiant] = useState('')
  const [motDePasse, setMotDePasse] = useState('')
  const [error, setError] = useState('')

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    try {
      await login({ identifiant, motDePasse })
      const role = identifiant.includes('super') ? ROLES.SUPER_ADMIN
        : identifiant.includes('admin') ? ROLES.PUBLIC_ADMIN
        : identifiant.includes('entreprise') || identifiant.includes('biz') ? ROLES.BUSINESS
        : ROLES.CITIZEN
      nav(role === ROLES.SUPER_ADMIN ? ROUTES.superAdmin.dashboard
        : role === ROLES.PUBLIC_ADMIN ? ROUTES.publicAdmin.dashboard
        : role === ROLES.BUSINESS ? ROUTES.business.dashboard
        : ROUTES.citizen.dashboard)
    } catch {
      setError('Connexion impossible')
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid" style={{ gap: '1rem' }}>
      <div>
        <h1 style={{ fontSize: '1.8rem' }}>Connexion</h1>
        <p className="muted">Mock temporaire : email contenant super/admin/entreprise/biz simule un rôle.</p>
      </div>
      {error && <p style={{ color: 'var(--danger)' }}>{error}</p>}
      <label>Adresse email ou téléphone<input className="input" value={identifiant} onChange={(e) => setIdentifiant(e.target.value)} required /></label>
      <label>Mot de passe<input className="input" type="password" value={motDePasse} onChange={(e) => setMotDePasse(e.target.value)} required /></label>
      <button className="btn" type="submit">Se connecter</button>
      <p className="muted">Pas de compte ? <Link to={ROUTES.registerCitizen}>Citoyen</Link> / <Link to={ROUTES.registerBusiness}>Entreprise</Link></p>
    </form>
  )
}
