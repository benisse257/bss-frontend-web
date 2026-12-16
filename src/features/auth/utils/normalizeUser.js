export function normalizeRoleCode(code, ROLES) {
  const value = String(code || '').toUpperCase();
  if (value === 'PUBLIC_ADMIN' || value === 'ADMIN' || value === 'AGENT_PUBLIC' || value === 'PUBLIC_AGENT') return ROLES.PUBLIC_ADMIN;
  if (value === 'SUPER_ADMIN' || value === 'SUPERADMIN') return ROLES.SUPER_ADMIN;
  if (value === 'BUSINESS' || value === 'ENTREPRISE') return ROLES.BUSINESS;
  if (value === 'CITIZEN' || value === 'CITOYEN') return ROLES.CITIZEN;
  return value;
}

export function normalizeUser(u, ROLES) {
  if (!u) return null;
  const roles = (u.roles || []).map((r, i) =>
    typeof r === 'string'
      ? { id: i + 1, code: normalizeRoleCode(r, ROLES), nom: normalizeRoleCode(r, ROLES) }
      : { ...r, code: normalizeRoleCode(r.code, ROLES), nom: r.nom || normalizeRoleCode(r.code, ROLES) }
  );
  return { ...u, roles, adresseEmail: u.adresseEmail || u.email || '' };
}
