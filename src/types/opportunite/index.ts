import type { ChampsAudit, Id, StatutCandidature, StatutOpportunite } from '@/types/common/domain'

export type CategorieOpportuniteCode = 'EMPLOI'|'STAGE'|'FORMATION'|'BOURSE'|'FINANCEMENT'|'PARTENARIAT'|'ENTREPRISE'|'MISSION_PROFESSIONNELLE'|'AUTRE'

export interface Opportunite extends ChampsAudit {
  id: Id
  titre: string
  description?: string
  categorie: CategorieOpportuniteCode
  organismePublicateur?: string
  institutionId?: Id
  entrepriseId?: Id
  localisationId?: Id
  conditions?: string
  datePublication?: string
  dateLimite?: string
  statut: StatutOpportunite
  source?: string
  statutVerification?: string
}

export interface CandidatureOpportunite extends ChampsAudit {
  id: Id
  opportuniteId: Id
  utilisateurId: Id
  statut: StatutCandidature
  dateSoumission?: string
  message?: string
}
