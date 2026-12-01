import { useAuth } from '@/hooks/useAuth'
export function BusinessHeader(){ const {user,logout}=useAuth(); return <header className="topbar"><strong>Espace entreprise</strong><div className="nav-links"><span className="muted">{user?.adresseEmail}</span><button className="btn secondary" onClick={logout}>Déconnexion</button></div></header> }
