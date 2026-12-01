import { PropsWithChildren } from 'react'
import { useAuth } from '@/hooks/useAuth'

export function PermissionGuard({ roles, children }: PropsWithChildren<{ roles: string[] }>) {
  const { user } = useAuth()
  const has = !!user && user.roles?.some((r: { code: string }) => roles.includes(r.code))
  if (!has) return null
  return <>{children}</>
}
