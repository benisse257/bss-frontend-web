import { useAuth } from './useAuth'
export function usePermissions() {
  const { user } = useAuth()
  const roles = user?.roles?.map((r: { code: string }) => r.code) ?? []
  return { roles, can: (allowed: string[]) => roles.some((r: string) => allowed.includes(r)) }
}
