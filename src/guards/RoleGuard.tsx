import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { ROUTES } from '@/app/router/routePaths'

export function RoleGuard({ roles }: { roles: string[] }) {
  const { user } = useAuth()
  if (!user) return <Navigate to={ROUTES.login} replace />
  const has = user.roles?.some((r: { code: string }) => roles.includes(r.code))
  if (!has) return <Navigate to={ROUTES.accessDenied} replace />
  return <Outlet />
}
