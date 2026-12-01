import type { ChampsAudit, Id, StatutProduit, TypeVendeur } from '@/types/common/domain'

export interface CategorieMarche extends ChampsAudit {
  id: Id
  nom: string
  description?: string
  estActive: boolean
}

export interface Produit extends ChampsAudit {
  id: Id
  vendeurUtilisateurId: Id
  typeVendeur: TypeVendeur
  categorieId?: Id
  nom: string
  description?: string
  prix: number
  devise: string
  quantiteDisponible?: number
  localisationId?: Id
  statut: StatutProduit
  datePublication?: string
}
