import { Link } from 'react-router-dom'
import { ROUTES } from '@/app/router/routePaths'
import { Card } from '@/components/ui/Card/Card'

const quick = [
  { title: 'Services publics', desc: 'Informations, procédures et institutions référencées.', to: ROUTES.servicesPublics.list },
  { title: 'Procédures', desc: 'Conditions, documents requis et étapes.', to: ROUTES.procedures.list },
  { title: 'BSS Market', desc: 'Produits de citoyens et entreprises (abonnement requis pour vendre).', to: ROUTES.marche.list },
  { title: 'Opportunités', desc: 'Emplois, stages, formations, bourses, etc.', to: ROUTES.opportunites.list },
]

export default function HomePage() {
  return (
    <div>
      <section className="hero container">
        <span className="badge">Burundi Smart Service</span>
        <h1>Connecter citoyens, entreprises et institutions publiques.</h1>
        <p className="muted" style={{maxWidth:760}}>Frontend aligné sur le prompt master BSS : rôles, statuts, IDs numériques, modules métier, et contrats API provisoires à brancher sur Spring Boot.</p>
        <div className="hero-actions">
          <Link className="btn" to={ROUTES.registerCitizen}>Créer un compte citoyen</Link>
          <Link className="btn secondary" to={ROUTES.registerBusiness}>Créer un compte entreprise</Link>
        </div>
      </section>
      <section className="container" style={{paddingBottom:'2rem'}}>
        <div className="grid grid-3">
          {quick.map((q) => (
            <Card key={q.title}><h3>{q.title}</h3><p className="muted" style={{margin:'.5rem 0 1rem'}}>{q.desc}</p><Link className="btn secondary" to={q.to}>Accéder</Link></Card>
          ))}
        </div>
      </section>
    </div>
  )
}
