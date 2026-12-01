import { createContext } from 'react'
import type { LoginPayload, Utilisateur } from '@/types/auth/auth.types'

export type AuthContextValue = {
  user: Utilisateur | null
  isAuthenticated: boolean
  login: (payload: LoginPayload) => Promise<void>
  logout: () => void
  hasRole: (roles: string[]) => boolean
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined)
