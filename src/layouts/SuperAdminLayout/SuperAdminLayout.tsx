import { NavLink, Outlet } from 'react-router-dom'
import { navigationByRole } from '@/config/navigationConfig'
import { ROLES } from '@/config/permissionsConfig'
import { useAuth } from '@/hooks/useAuth'

export function SuperAdminLayout() {
  const { user, logout } = useAuth()
  const items = navigationByRole[ROLES.SUPER_ADMIN]
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <h2 style={{marginBottom:'1rem'}}>BSS</h2>
        <p className="muted" style={{color:'#bdd0c8',marginBottom:'1rem'}}>Super administration</p>
        <nav className="grid" style={{gap:'.25rem'}}>
          {items.map((i) => <NavLink key={i.path} to={i.path}>{i.label}</NavLink>)}
        </nav>
      </aside>
      <div>
        <header className="topbar"><strong>Super administration</strong><div className="nav-links"><span className="muted">{user?.adresseEmail}</span><button className="btn secondary" onClick={logout}>Déconnexion</button></div></header>
        <main><Outlet /></main>
      </div>
    </div>
  )
}
