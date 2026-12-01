import { NavLink } from 'react-router-dom'
import { navigationByRole } from '@/config/navigationConfig'
import { ROLES } from '@/config/permissionsConfig'
export function CitizenSidebar(){ const items=navigationByRole[ROLES.CITIZEN]; return <aside className="sidebar"><h2 style={{marginBottom:'1rem'}}>BSS</h2><p className="muted" style={{color:'#bdd0c8',marginBottom:'1rem'}}>Espace citoyen</p><nav className="grid" style={{gap:'.25rem'}}>{items.map(i=><NavLink key={i.path} to={i.path}>{i.label}</NavLink>)}</nav></aside> }
