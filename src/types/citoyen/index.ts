import type { ChampsAudit, Id } from '@/types/common/domain'

export interface ProfilCitoyen extends ChampsAudit {
  id: Id
  utilisateurId: Id
  prenom: string
  nom: string
  telephone?: string
  provinceId?: Id
  communeId?: Id
  zoneId?: Id
  collineId?: Id
  dateNaissance?: string
  photoProfilDocumentId?: Id
}
