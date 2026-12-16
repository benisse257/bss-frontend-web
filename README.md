# BSS Frontend Web

Frontend React (JavaScript) pour **Burundi Smart Service (BSS)**. Ce dépôt contient le squelette complet (layouts, routing, guards, modules/features, services API, i18n) prêt à être branché au backend Spring Boot.

## Stack
- React 19 + JavaScript (JSX)
- Vite
- React Router
- TanStack Query
- Axios
- i18next
- Zod / React Hook Form (installés, à utiliser dans les formulaires)

## Démarrage
```bash
npm install
cp .env.example .env
npm run dev
```

## Scripts
- `npm run dev` : serveur de dev
- `npm run build` : build de production
- `npm run lint` : lint ESLint
- `npm run preview` : preview build
- `npm run test` : vitest (passWithNoTests)

## Structure
Voir `src/` : `app/`, `components/`, `layouts/`, `features/`, `services/api/`, `guards/`, `i18n/`, `styles/`.

## Auth mock (temporaire)
Sans backend, la connexion est simulée :
- email contenant `super` -> `SUPER_ADMINISTRATEUR`
- email contenant `admin` -> `ADMIN_PUBLIC`
- email contenant `entreprise` ou `biz` -> `ENTREPRISE`
- sinon -> `CITOYEN`

Remplacer par les vrais appels API dans `src/app/providers/AuthProvider.jsx` et `src/services/api/` quand le backend sera disponible.

## Notes
- Aucun accès direct DB; tout passe par API backend.
- Les rôles/permissions doivent être validés côté backend.
- `VITE_USE_MOCKS=true` par défaut dans `.env.example`.
