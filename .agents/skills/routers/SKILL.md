---
name: routers
description: >-
  Use this skill when adding, updating, or nesting routes in
  src/common/routers/index.ts.
---

# Routers Skill (`src/common/routers/`)

## Directory Structure

- `src/common/routers/index.ts`: Defines `router` using `createBrowserRouter` from `"react-router"` and exports it as default.

## Conventions & Rules

1. **Root Layout Shell**:
   - The top-level route `{ path: "/", Component: App, children: [...] }` renders `App` (`GuardProvider` + `<Outlet />`), ensuring all child routes are protected/handled by the auth guard.
2. **Page Components**:
   - Import route components from `@/pages/...` (e.g., `HomePage` from `@/pages/Home`, `LoginPage` from `@/pages/auth/Login`).
   - Attach them using `Component: <Name>Page`.
3. **Public vs Protected Paths**:
   - If you add a new public route (like `/login`, `/forgot-password`), also update `isPublicPath` in `src/common/providers/GuardProvider.tsx` so unauthenticated users are not redirected away from it.

## Verification

- Run `pnpm typecheck`, `pnpm lint`, and verify route navigation in `pnpm dev`.
