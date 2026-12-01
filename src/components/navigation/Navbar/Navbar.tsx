import { Link } from 'react-router-dom'
import { ROUTES } from '@/app/router/routePaths'
import { useAuth } from '@/hooks/useAuth'

export function Navbar() {
  const { isAuthenticated, user, logout } = useAuth()
  return (
    <div className="container navbar">
      <Link to={ROUTES.home}><strong>BSS</strong></Link>
      <nav className="nav-links">
        <Link to={ROUTES.servicesPublics.list}>Services publics</Link>
        <Link to={ROUTES.marche.list}>BSS Market</Link>
        <Link to={ROUTES.opportunites.list}>Opportunités</Link>
        <Link to={ROUTES.appelsOffres.list}>Appels d'offres</Link>
      </nav>
      <div className="nav-links">
        {isAuthenticated ? (<><span className="muted">{user?.adresseEmail}</span><button className="btn secondary" onClick={logout}>Déconnexion</button></>) : (<><Link className="btn secondary" to={ROUTES.login}>Connexion</Link><Link className="btn" to={ROUTES.registerCitizen}>Inscription</Link></>)}
      </div>
    </div>
  )
}
