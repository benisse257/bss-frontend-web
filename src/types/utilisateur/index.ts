import type { ChampsAudit, Id } from '@/types/common/domain'

export type CodeRole = 'CITOYEN' | 'ENTREPRISE' | 'ADMIN_PUBLIC' | 'SUPER_ADMINISTRATEUR'

export interface Role {
  id: Id
  code: CodeRole
  nom: string
  description?: string
}

export interface Permission {
  id: Id
  code: string
  nom: string
  description?: string
}

export interface Utilisateur extends ChampsAudit {
  id: Id
  adresseEmail: string
  telephone?: string
  estActif: boolean
  emailVerifie?: boolean
  telephoneVerifie?: boolean
  roles: Role[]
  permissions?: string[]
}
