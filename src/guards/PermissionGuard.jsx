import { useAuth } from '@/hooks/useAuth';
export function PermissionGuard({ roles, children }) {
    const { user } = useAuth();
    const has = !!user && user.roles?.some((r) => roles.includes(r.code));
    if (!has)
        return null;
    return <>{children}</>;
}
