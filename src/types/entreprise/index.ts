import type { ChampsAudit, Id, Localisation, StatutVerificationEntreprise } from '@/types/common/domain'

export interface ProfilEntreprise extends ChampsAudit {
  id: Id
  utilisateurId: Id
  nomOfficiel: string
  nomCommercial?: string
  numeroEnregistrement?: string
  identifiantFiscal?: string
  descriptionActivite?: string
  telephoneEntreprise?: string
  emailEntreprise?: string
  adresse?: string
  localisationId?: Id
  localisation?: Localisation
  statutVerification: StatutVerificationEntreprise
  documentLogoId?: Id
}
