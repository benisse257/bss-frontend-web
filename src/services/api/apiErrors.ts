import type { ApiError } from './apiTypes'
export function toApiError(error: unknown): ApiError {
  if (typeof error === 'object' && error && 'message' in error) {
    return { message: String((error as { message?: unknown }).message ?? 'Erreur') }
  }
  return { message: 'Une erreur inattendue est survenue' }
}
