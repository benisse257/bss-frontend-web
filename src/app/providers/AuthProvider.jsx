import { useEffect, useMemo, useState } from 'react';
import { AuthContext } from '@/contexts/AuthContext';
import { ROLES } from '@/config/permissionsConfig';
import { appConfig } from '@/config/appConfig';
import { authApi } from '@/features/auth/services/authApi';
import { tokenStore } from '@/services/api/apiClient';
import { normalizeUser, normalizeRoleCode } from '@/features/auth/utils/normalizeUser';

const STORAGE_KEY = 'bss_auth_user';

function mockLogin(payload) {
  const e = String(payload.email || payload.identifiant || '').toLowerCase();
  const role = e.includes('super') ? ROLES.SUPER_ADMIN
    : e.includes('admin') ? ROLES.PUBLIC_ADMIN
      : e.includes('entreprise') || e.includes('biz') ? ROLES.BUSINESS
        : ROLES.CITIZEN;
  return { id: 1, email: e, adresseEmail: e, statutCompte: 'ACTIF', roles: [role], permissions: [] };
}

function clearSession(setUser) {
  tokenStore.clear();
  try {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem('bss_token');
  } catch { /* ignore */ }
  setUser(null);
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return normalizeUser(JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null'), ROLES); } catch { return null; }
  });
  const [loading, setLoading] = useState(() => !appConfig.useMocks && !!tokenStore.get());

  useEffect(() => {
    if (appConfig.useMocks) return;
    const token = tokenStore.get();
    if (!token) {
      clearSession(setUser);
      return;
    }
    let mounted = true;
    (async () => {
      try {
        const me = normalizeUser(await authApi.me(), ROLES);
        if (mounted) { setUser(me); localStorage.setItem(STORAGE_KEY, JSON.stringify(me)); }
      } catch {
        if (mounted) clearSession(setUser);
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    const onUnauthorized = () => clearSession(setUser);
    window.addEventListener('bss:unauthorized', onUnauthorized);
    return () => window.removeEventListener('bss:unauthorized', onUnauthorized);
  }, []);

  const value = useMemo(() => ({
    user,
    loading,
    isAuthenticated: !!user && (appConfig.useMocks || !!tokenStore.get()),
    login: async (payload) => {
      if (appConfig.useMocks) {
        const u = normalizeUser(mockLogin(payload), ROLES);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
        setUser(u);
        return u;
      }
      const data = await authApi.login({ email: payload.email || payload.identifiant, motDePasse: payload.motDePasse });
      const u = normalizeUser(data.utilisateur || data.user || data, ROLES);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
      setUser(u);
      return u;
    },
    logout: async () => {
      if (!appConfig.useMocks) { try { await authApi.logout(); } catch { /* ignore */ } }
      clearSession(setUser);
    },
    refreshMe: async () => {
      if (appConfig.useMocks) return user;
      const me = normalizeUser(await authApi.me(), ROLES);
      setUser(me);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(me));
      return me;
    },
    hasRole: (roles) => !!user && (user.roles || []).some((r) => roles.map((x)=>normalizeRoleCode(x, ROLES)).includes(normalizeRoleCode(r.code || r, ROLES))),
  }), [user, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}




