# Project Architecture & Agent Rules

This is a React 19 + TypeScript + Vite frontend application (`ecommerce-admin-front`) using Tailwind CSS v4, shadcn/ui (`base-nova` style, `@base-ui/react` + `lucide-react`), React Router v8, TanStack Query v5, `ky`, Zustand v5, React Hook Form + Zod, and `i18next`.

## Commands & Tooling

- Package manager: `pnpm`
- Dev server: `pnpm dev` (port 5000)
- Build: `pnpm build` (`tsc -b && vite build`)
- Typecheck: `pnpm typecheck` (`tsc --noEmit`)
- Lint: `pnpm lint` (`eslint .`)
- Format: `pnpm format` (`prettier --write "**/*.{ts,tsx}"`)
- Translation sync: `pnpm t` (`npx lee-tr t`, configured via `src/common/libs/i18n/config.json`)
- Path alias: `@/*` maps to `./src/*` (configured in `tsconfig.app.json` and `components.json`)

---

## Folder Structure (One by One: Meaning & Why)

```text
src/
├── main.tsx                # App bootstrap: mounts React root with global providers & Toaster
├── App.tsx                 # Root layout shell rendered by the router; wraps GuardProvider
├── index.css               # Global Tailwind v4 styles and CSS theme variables
├── assets/                 # Static bundled assets (SVGs, images) imported by components
├── common/                 # Shared application infrastructure, cross-feature logic, and contracts
│   ├── constants/          # Immutable app-wide config keys, pagination defaults, env wrappers
│   ├── hooks/              # Reusable React hooks (app session, locale, cookies)
│   ├── libs/               # Configured third-party clients, helpers, and i18n setup
│   │   ├── api.ts          # ky HTTP instances (api, refreshApi) with auth & 401 refresh hooks
│   │   ├── cookie.ts       # Cookie domain & security options helpers
│   │   ├── queryClient.ts  # TanStack QueryClient instance and QK query-key registry
│   │   ├── utils.ts        # Re-exported cn() class-merging utility
│   │   └── i18n/           # i18next initialization, config.json, and locale JSON files
│   ├── providers/          # React Context / wrapper components (Query, Router, Auth Guard)
│   ├── routers/            # React Router route tree definition (createBrowserRouter)
│   ├── services/           # TanStack Query hooks (useQuery / useMutation) wrapping api calls
│   ├── stores/             # Zustand persisted client-state stores (e.g. table column state)
│   └── types/              # Shared TypeScript interfaces for API payloads, responses, and models
├── components/             # Reusable UI & feature components
│   ├── ui/                 # shadcn/ui primitives (Button, Card, Field, Input, etc.)
│   │   └── data-grid/      # Reusable TanStack Table data-grid system & grid-specific hooks
│   ├── theme-provider.tsx  # Theme context provider (next-themes / system theme)
│   └── <feature>/          # Domain-specific UI components (e.g. auth/, dialog/, language/, sidebar/, users/)
└── pages/                  # Route-level page components mapped in src/common/routers/index.ts
    ├── Home.tsx            # Top-level route page
    ├── Splash.tsx          # Initial loading screen shown while GuardProvider checks auth
    └── <feature>/          # Feature-grouped route pages (e.g. auth/Login.tsx, users/)
```

### Why `src/common/` Exists

Separating `src/common/` from `src/components/` and `src/pages/` keeps **infrastructure and business logic** decoupled from **presentation**:
- `pages/` compose routes and layout.
- `components/` render UI and handle local form/interaction state.
- `common/` owns API transport, auth state, routing, query caching, stores, constants, and types so any feature or page can import them without circular dependencies.

---

## Naming Conventions (One by One: Meaning & Why)

| Area | File Naming | Export / Symbol Naming | Meaning & Why |
| :--- | :--- | :--- | :--- |
| **Constants** | `camelCase.ts` by domain (`app.ts`, `env.ts`, `dataGrid.ts`) | `SCREAMING_SNAKE_CASE` (`APP_ACCESS_TOKEN`, `ENV_API_URL`, `DATA_GRID_TABLE_IDS`) | Instantly distinguishes compile-time/env constants from runtime variables. `ENV_*` wraps `import.meta.env.VITE_*` in one place. |
| **Hooks** | `use<Name>.ts(x)` (`useApp.tsx`) | `use<Name>` (`export function useApp()`) | Follows React's Rules of Hooks convention so ESLint (`eslint-plugin-react-hooks`) and developers recognize hook behavior immediately. |
| **Libs** | `camelCase.ts` (`api.ts`, `cookie.ts`, `queryClient.ts`, `utils.ts`) | Descriptive camelCase (`api`, `refreshApi`, `queryClient`, `QK`, `cn`, `getCookieOptions`) | Houses configured singletons and pure utilities with no React UI, keeping third-party setup centralized. |
| **Providers** | `<Name>Provider.tsx` (`GuardProvider.tsx`, `CustomQueryProvider.tsx`, `RouterProvider.tsx`) | `export default function <Name>Provider` | Makes wrapper/context components self-documenting at the app root (`main.tsx` / `App.tsx`). |
| **Routers** | `index.ts` inside `src/common/routers/` | `export default router` (`createBrowserRouter(...)`) | Centralizes route definitions and links `App` (with `GuardProvider`) to `pages/`. |
| **Services** | `<domain>.ts` (`auth.ts`) | `PascalCase` verbs/nouns (`AuthLogin`, `AuthMe`) | Groups API endpoints by backend domain. Each exported function returns a `useQuery` or `useMutation` hook bound to `api` and `QK`. |
| **Stores** | `<name>Store.tsx` (`columnSizingStore.tsx`, `columnSortingStore.tsx`, `columnVisibilityStore.tsx`) | `use<Name>Store` (`useColumnSizingStore`) | Zustand stores use the `use*Store` hook naming convention with `persist` + `createWithEqualityFn` for selective re-renders. |
| **Types** | `<domain>.ts` (`auth.ts`, `profile.ts`, `request.ts`) | `I<Name>` (`IAuthLoginForm`, `IProfile`, `IBaseResponse<TData>`, `IBaseErrorResponse`) | The `I` prefix clearly marks TypeScript interfaces representing API contracts and domain models, separate from component props or Zod schemas. |
| **UI Primitives** | `kebab-case.tsx` (`button.tsx`, `alert-dialog.tsx`, `data-grid-table.tsx`) | `PascalCase` (`Button`, `Card`, `Field`) | Matches shadcn/ui CLI conventions (`components.json`) so `npx shadcn add` updates files cleanly without conflicts. |
| **Feature Components** | `PascalCase.tsx` inside `src/components/<feature>/` (`auth/LoginForm.tsx`) | Named `PascalCase` (`export function LoginForm`) | Distinguishes custom domain components from shadcn `ui/` primitives. |
| **Pages** | `PascalCase.tsx` inside `src/pages/` or `src/pages/<feature>/` (`Home.tsx`, `Splash.tsx`, `auth/Login.tsx`) | `export default function <Name>Page` | The `Page` suffix avoids name collisions with domain components (e.g. `LoginPage` vs `LoginForm`) and simplifies lazy/route imports. |

---

## Coding & Architecture Rules

1. **TypeScript Strictness**: `strict`, `noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax`, and `erasableSyntaxOnly` are enabled in `tsconfig.app.json`. Always use `import type` for type-only imports and avoid TS `enum` (use `as const` objects + union types instead).
2. **Imports**: Prefer `@/` path aliases (`@/common/...`, `@/components/...`, `@/pages/...`) over deep relative paths (`../../`).
3. **HTTP & Data Fetching**: Never call `fetch` or `ky` directly inside components or pages. Define `useQuery` / `useMutation` hooks in `src/common/services/<domain>.ts` using `api` from `@/common/libs/api` and query keys from `QK` in `@/common/libs/queryClient`.
4. **Forms & Validation**: Use `react-hook-form` (`Controller` + `useForm`) with shadcn `Field` / `FieldGroup` / `FieldLabel` primitives and `react-i18next` translation keys for labels, placeholders, and validation messages.
5. **Styling**: Use Tailwind CSS v4 utility classes and `cn` from `"cn"` (or `@/common/libs/utils`) for conditional class merging.
6. **i18n**: Never hardcode user-facing copy when a translation key belongs in `src/common/libs/i18n/locales/{en,km}/translation.json`. Use `useTranslation()` (`t(...)`).
7. **Verification**: Before finishing code changes, run `pnpm typecheck` and `pnpm lint` (or `pnpm build`).
