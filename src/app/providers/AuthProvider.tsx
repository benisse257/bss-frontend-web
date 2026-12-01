import { PropsWithChildren, useMemo, useState } from 'react'
import { AuthContext } from '@/contexts/AuthContext'
import type { LoginPayload, Utilisateur } from '@/types/auth/auth.types'
import { ROLES } from '@/config/permissionsConfig'

const STORAGE_KEY = 'bss_auth'

function mockLogin(payload: LoginPayload): Utilisateur {
  const e = payload.identifiant.toLowerCase()
  const role = e.includes('super') ? ROLES.SUPER_ADMIN
    : e.includes('admin') ? ROLES.PUBLIC_ADMIN
    : e.includes('entreprise') || e.includes('biz') ? ROLES.BUSINESS
    : ROLES.CITIZEN
  return {
    id: 1,
    adresseEmail: e,
    estActif: true,
    roles: [{ id: 1, code: role, nom: role }],
    permissions: [],
  }
}

export function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<Utilisateur | null>(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null') } catch { return null }
  })

  const value = useMemo(() => ({
    user,
    isAuthenticated: !!user,
    login: async (payload: LoginPayload) => {
      const u = mockLogin(payload)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(u))
      localStorage.setItem('bss_token', 'mock-token')
      setUser(u)
    },
    logout: () => { localStorage.removeItem(STORAGE_KEY); localStorage.removeItem('bss_token'); setUser(null) },
    hasRole: (roles: string[]) => !!user && user.roles.some((r: { code: string }) => roles.includes(r.code)),
  }), [user])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
