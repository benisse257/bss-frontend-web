import { useAuth } from '@/hooks/useAuth'
export function PublicAdminHeader(){ const {user,logout}=useAuth(); return <header className="topbar"><strong>Administration publique</strong><div className="nav-links"><span className="muted">{user?.adresseEmail}</span><button className="btn secondary" onClick={logout}>Déconnexion</button></div></header> }
