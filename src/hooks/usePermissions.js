import { useAuth } from './useAuth';

export function usePermissions() {
  const { user } = useAuth();
  const roles = (user?.roles || []).map((r) => r.code || r);
  return { roles, can: (allowed = []) => roles.some((r) => allowed.includes(r)) };
}
