import type { Utilisateur } from '@/types/utilisateur'

export type { Utilisateur }

export type User = Utilisateur

export interface AuthState {
  user: Utilisateur | null
  token: string | null
}

export interface LoginPayload {
  identifiant: string // email ou téléphone
  motDePasse: string
}

export interface LoginResponse {
  accessToken: string
  refreshToken?: string
  utilisateur: Utilisateur
}

export interface RegisterCitizenPayload {
  prenom: string
  nom: string
  adresseEmail: string
  telephone: string
  motDePasse: string
  confirmationMotDePasse: string
  provinceId?: number
  communeId?: number
  zoneId?: number
  collineId?: number
  languePreferee?: 'FR' | 'RN' | 'EN' | 'SW'
  accepteConditions: boolean
}

export interface RegisterBusinessPayload {
  nomOfficiel: string
  nomCommercial?: string
  numeroEnregistrement?: string
  identifiantFiscal?: string
  descriptionActivite?: string
  telephoneEntreprise: string
  emailEntreprise: string
  adresse: string
  provinceId?: number
  communeId?: number
  motDePasse: string
  confirmationMotDePasse: string
  accepteConditions: boolean
}
