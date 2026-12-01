import { Outlet, Link } from 'react-router-dom'
import { ROUTES } from '@/app/router/routePaths'
export function AuthLayout(){ return (<div className="container" style={{padding:'2rem 0'}}><Link to={ROUTES.home}><strong>BSS</strong></Link><div className="card" style={{maxWidth:560,margin:'2rem auto',padding:'1.5rem'}}><Outlet /></div></div>) }
