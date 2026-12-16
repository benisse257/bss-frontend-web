export const appConfig = {
  appName: import.meta.env.VITE_APP_NAME || "Burundi Smart Service",
  apiBaseUrl: (import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api").replace(/\/$/, ""),
  useMocks: String(import.meta.env.VITE_USE_MOCKS ?? "false") === "true",
};

