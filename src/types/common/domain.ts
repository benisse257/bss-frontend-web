// Contrats frontend provisoires alignés sur le prompt master BSS (DB FR, IDs BIGINT auto-incrémentés).
// À valider contre les DTO/contrats REST Spring Boot réels.

export type Id = number
export type Horodatage = string

export type StatutVerificationEntreprise = 'EN_ATTENTE' | 'EN_EXAMEN' | 'VERIFIEE' | 'REJETEE' | 'SUSPENDUE'
export type StatutDemandeAdminPublic = 'EN_ATTENTE' | 'EN_EXAMEN' | 'INFORMATIONS_COMPLEMENTAIRES_REQUISES' | 'APPROUVEE' | 'REJETEE'
export type StatutProduit = 'BROUILLON' | 'EN_ATTENTE_VALIDATION' | 'PUBLIE' | 'REJETE' | 'SUSPENDU' | 'ARCHIVE' | 'SUPPRIME'
export type StatutPaiement = 'EN_ATTENTE' | 'REUSSI' | 'ECHOUE' | 'REMBOURSE'
export type StatutAbonnement = 'ACTIF' | 'EXPIRE' | 'ANNULE' | 'EN_ATTENTE'
export type StatutOpportunite = 'BROUILLON' | 'PUBLIEE' | 'EXPIREE' | 'ARCHIVEE'
export type StatutCandidature = 'SOUMISE' | 'EN_EXAMEN' | 'PRESELECTIONNEE' | 'ACCEPTEE' | 'REJETEE' | 'RETIREE'
export type StatutAppelOffres = 'BROUILLON' | 'PUBLIE' | 'CLOTURE' | 'ATTRIBUE' | 'ANNULE' | 'ARCHIVE'
export type TypeAppelOffres = 'PUBLIC' | 'PRIVE'
export type TypeVendeur = 'CITOYEN' | 'ENTREPRISE'
export type StatutGenerique = 'ACTIF' | 'INACTIF' | 'SUSPENDU'

export interface ChampsAudit {
  dateCreation?: Horodatage
  dateModification?: Horodatage
  creePar?: Id
  modifiePar?: Id
  estSupprime?: boolean
  dateSuppression?: Horodatage | null
  supprimePar?: Id | null
}

export interface Localisation {
  id: Id
  provinceId?: Id
  communeId?: Id
  zoneId?: Id
  collineId?: Id
  adresse?: string
  latitude?: number
  longitude?: number
}
