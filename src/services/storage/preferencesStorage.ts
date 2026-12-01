const KEY = 'bss_preferences'
export const preferencesStorage = {
  get: () => {
    try { return JSON.parse(localStorage.getItem(KEY) || '{}') as Record<string, unknown> }
    catch { return {} }
  },
  set: (value: Record<string, unknown>) => localStorage.setItem(KEY, JSON.stringify(value)),
}
