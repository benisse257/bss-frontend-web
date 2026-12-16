const KEY = 'bss_preferences';
export const preferencesStorage = {
    get: () => {
        try {
            return JSON.parse(localStorage.getItem(KEY) || '{}');
        }
        catch {
            return {};
        }
    },
    set: (value) => localStorage.setItem(KEY, JSON.stringify(value)),
};
