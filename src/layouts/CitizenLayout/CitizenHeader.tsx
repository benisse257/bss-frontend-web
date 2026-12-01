import { useAuth } from '@/hooks/useAuth'
export function CitizenHeader(){ const {user,logout}=useAuth(); return <header className="topbar"><strong>Espace citoyen</strong><div className="nav-links"><span className="muted">{user?.adresseEmail}</span><button className="btn secondary" onClick={logout}>Déconnexion</button></div></header> }
