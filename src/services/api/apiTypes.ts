export type ApiError = { message: string; status?: number; code?: string }
export type Paginated<T> = { items: T[]; total: number; page: number; size: number }

export interface BackendEnvelope<T> {
  data: T
  message?: string
  success?: boolean
}
