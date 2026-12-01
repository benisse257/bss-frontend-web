import type { ChampsAudit, Id, StatutPaiement } from '@/types/common/domain'

export interface PlanAbonnement extends ChampsAudit {
  id: Id
  code: 'DECOUVERTE' | 'ENTREPRISE' | 'PREMIUM' | string
  nom: string
  description?: string
  prix: number
  devise: string
  dureeJours: number
  quotaProduits?: number | null
  estActif: boolean
}

export interface Abonnement extends ChampsAudit {
  id: Id
  utilisateurId: Id
  planAbonnementId: Id
  statut: 'ACTIF' | 'EXPIRE' | 'ANNULE' | 'EN_ATTENTE'
  dateDebut: string
  dateFin: string
  renouvellementAutomatique?: boolean
}

export interface Paiement extends ChampsAudit {
  id: Id
  utilisateurId: Id
  abonnementId?: Id
  referencePaiement: string
  referenceExterne?: string
  montant: number
  devise: string
  moyenPaiement?: string
  statut: StatutPaiement
  datePaiement?: string
}

export interface Transaction extends ChampsAudit {
  id: Id
  paiementId: Id
  referencePrestataire?: string
  statut: string
  montant: number
  devise: string
}
