---
name: providers
description: >-
  Use this skill when creating or modifying React context/wrapper providers in
  src/common/providers/ (Query, Router, Auth Guard) or wiring providers in
  src/main.tsx and src/App.tsx.
---

# Providers Skill (`src/common/providers/`)

## Directory Structure

- `src/common/providers/CustomQueryProvider.tsx`: Wraps the app in TanStack `QueryClientProvider` with `queryClient` from `@/common/libs/queryClient`.
- `src/common/providers/RouterProvider.tsx`: Wraps React Router's `RouterProvider` with `router` from `@/common/routers`.
- `src/common/providers/GuardProvider.tsx`: Root route guard rendered by `src/App.tsx`. Calls `AuthMe()`, shows `SplashPage` during initial load, redirects authenticated users away from `/login` to `/`, and redirects unauthenticated users on error to `/login` after `clearAll()`.

## Conventions & Rules

1. **File & Export Naming**:
   - File name: `<Name>Provider.tsx` (`PascalCase` ending in `Provider`).
   - Default export: `export default function <Name>Provider(...)`.
2. **Provider Hierarchy**:
   - Global app-level providers (`I18nextProvider`, `CustomerQueryProvider`, `TooltipProvider`, `CustomRouterProvider`, `Toaster`) are mounted in `src/main.tsx`.
   - Route-aware providers (requiring `useLocation`, `useNavigate`, `<Outlet />`, like `GuardProvider`) are mounted inside `src/App.tsx` (the root route component in `src/common/routers/index.ts`).
3. **Props Typing**: Prefer `React.PropsWithChildren` (avoid `any` for new providers).

## Verification

- Run `pnpm typecheck` and `pnpm lint` after modifying providers or `src/main.tsx` / `src/App.tsx`.
