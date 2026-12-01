import type { ChampsAudit, Id, StatutAppelOffres, TypeAppelOffres } from '@/types/common/domain'

export interface AppelOffre extends ChampsAudit {
  id: Id
  numeroReference?: string
  titre: string
  description?: string
  institutionId?: Id
  entrepriseId?: Id
  type: TypeAppelOffres
  datePublication?: string
  dateLimite?: string
  conditions?: string
  statut: StatutAppelOffres
}
