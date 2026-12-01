import { Card } from '@/components/ui/Card/Card'
export default function PublicAdminDashboardPage(){
  return <div className="page"><div className="page-header"><div><h1 style={{fontSize:'1.8rem'}}>Tableau de bord administration publique</h1><p className="muted">Vue synthétique - données à connecter au backend.</p></div></div><div className="grid grid-3"><Card><strong>Demandes reçues</strong><p className="muted">Donnée mock / API à brancher.</p></Card><Card><strong>Services publiés</strong><p className="muted">Donnée mock / API à brancher.</p></Card><Card><strong>Appels d’offres</strong><p className="muted">Donnée mock / API à brancher.</p></Card></div></div>
}
