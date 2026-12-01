import type { Produit } from '@/types/produit'
import type { Opportunite } from '@/types/opportunite'
import type { AppelOffre } from '@/types/appel-offre'
import type { PlanAbonnement } from '@/types/paiement'

export const mockServices = [
  { id: 1, nom: 'État civil', institution: 'Mairie de Bujumbura', description: 'Actes de naissance et documents civils' },
  { id: 2, nom: 'Permis de construire', institution: 'Commune urbaine', description: 'Demandes et suivi de permis' },
]

export const mockProducts: Produit[] = [
  { id: 1, vendeurUtilisateurId: 10, typeVendeur: 'ENTREPRISE', nom: 'Service impression', description: 'Impression professionnelle', prix: 10000, devise: 'BIF', statut: 'PUBLIE' },
  { id: 2, vendeurUtilisateurId: 11, typeVendeur: 'CITOYEN', nom: 'Miel local', description: 'Miel naturel', prix: 15000, devise: 'BIF', statut: 'PUBLIE' },
]

export const mockPlans: PlanAbonnement[] = [
  { id: 1, code: 'DECOUVERTE', nom: 'Découverte', prix: 0, devise: 'BIF', dureeJours: 30, quotaProduits: 3, estActif: true, description: 'Démarrage' },
  { id: 2, code: 'ENTREPRISE', nom: 'Entreprise', prix: 50000, devise: 'BIF', dureeJours: 30, quotaProduits: 50, estActif: true, description: 'Pour entreprises' },
  { id: 3, code: 'PREMIUM', nom: 'Premium', prix: 100000, devise: 'BIF', dureeJours: 30, quotaProduits: null, estActif: true, description: 'Illimité (selon règles)' },
]

export const mockOpportunities: Opportunite[] = [
  { id: 1, titre: 'Stage développeur', categorie: 'STAGE', organismePublicateur: 'BSS Lab', statut: 'PUBLIEE', dateLimite: '2026-12-31' },
  { id: 2, titre: 'Formation numérique', categorie: 'FORMATION', organismePublicateur: 'Institution publique', statut: 'PUBLIEE', dateLimite: '2026-12-15' },
]

export const mockTenders: AppelOffre[] = [
  { id: 1, numeroReference: 'AO-2026-001', titre: 'Fourniture matériel informatique', type: 'PUBLIC', statut: 'PUBLIE', dateLimite: '2026-12-20' },
  { id: 2, numeroReference: 'AO-2026-002', titre: 'Service de maintenance', type: 'PRIVE', statut: 'PUBLIE', dateLimite: '2026-12-25' },
]
