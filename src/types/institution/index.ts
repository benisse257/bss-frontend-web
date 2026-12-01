import type { ChampsAudit, Id, Localisation, StatutDemandeAdminPublic } from '@/types/common/domain'

export interface InstitutionPublique extends ChampsAudit {
  id: Id
  nomOfficiel: string
  typeInstitution?: string
  ministereRattachement?: string
  adresse?: string
  provinceId?: Id
  communeId?: Id
  localisationId?: Id
  localisation?: Localisation
  telephone?: string
  adresseEmail?: string
  statut?: string
}

export interface ProfilAdministrateurPublic extends ChampsAudit {
  id: Id
  utilisateurId: Id
  institutionId: Id
  fonction?: string
  serviceOuDepartement?: string
  telephoneProfessionnel?: string
  emailProfessionnel?: string
  statutProfessionnel?: string
  dateRattachement?: string
}

export interface DemandeAdministrateurPublic extends ChampsAudit {
  id: Id
  utilisateurId?: Id
  prenom: string
  nom: string
  telephone: string
  adresseEmail: string
  emailProfessionnel?: string
  institutionId?: Id
  nomInstitution?: string
  fonction: string
  serviceOuDepartement?: string
  provinceId?: Id
  communeId?: Id
  adresseInstitution?: string
  descriptionResponsabilites?: string
  statut: StatutDemandeAdminPublic
  motifDecision?: string
}
