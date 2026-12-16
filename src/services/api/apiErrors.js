export function toApiError(error, t) {
  const tr = (key, fallback) => (typeof t === 'function' ? t(key) : fallback);
  const status = error?.normalized?.status ?? error?.response?.status;
  const backendMessage = error?.normalized?.message || error?.response?.data?.message;

  if (backendMessage) return { message: String(backendMessage), status };

  if (status === 400) return { message: tr('errors.validation', 'Certaines informations sont invalides.'), status };
  if (status === 401) return { message: tr('errors.unauthorized', 'Session expirée. Veuillez vous reconnecter.'), status };
  if (status === 403) return { message: tr('errors.forbidden', "Vous n'avez pas l'autorisation d'effectuer cette action."), status };
  if (status === 404) return { message: tr('errors.notFound', 'Ressource introuvable.'), status };
  if (status >= 500) return { message: tr('errors.server', 'Erreur interne du serveur.'), status };
  if (error?.message === 'Network Error' || error?.code === 'ERR_NETWORK') return { message: tr('errors.network', 'Impossible de contacter le serveur.'), status };
  if (typeof error === 'object' && error && 'message' in error && error.message) {
    return { message: String(error.message), status };
  }
  return { message: tr('errors.unexpected', 'Une erreur inattendue est survenue.'), status };
}
