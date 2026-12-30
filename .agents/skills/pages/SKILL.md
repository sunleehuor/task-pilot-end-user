---
name: pages
description: >-
  Use this skill when creating or updating route-level pages in src/pages/.
---

# Pages Skill (`src/pages/`)

## Directory Structure

- `src/pages/Home.tsx`: Top-level authenticated home page.
- `src/pages/Splash.tsx`: Initial loading screen rendered by `GuardProvider` while `AuthMe()` resolves.
- `src/pages/<feature>/<Name>.tsx`: Feature-grouped route pages (e.g., `src/pages/auth/Login.tsx`, `src/pages/users/`).

## Conventions & Rules

1. **File & Export Naming**:
   - File name: `PascalCase.tsx` (e.g., `Login.tsx`, `Home.tsx`, `Splash.tsx`).
   - Default export with `Page` suffix: `export default function LoginPage()`, `export default function HomePage()`. The `Page` suffix prevents naming collisions with components (e.g., `LoginPage` vs `LoginForm`).
2. **Thin Composition**:
   - Pages should handle route-level layout, page containers, and composing feature components from `@/components/<feature>/`.
   - Keep complex form logic, table definitions, and reusable UI inside `src/components/<feature>/`, not directly inside `src/pages/`.
3. **Routing Integration**:
   - Every new page (except `Splash.tsx`, which is rendered by `GuardProvider`) must be registered in `src/common/routers/index.ts`.
4. **i18n**: Use `useTranslation()` from `react-i18next` for any page-level text.

## Verification

- Run `pnpm typecheck` and `pnpm lint`, and verify the route renders via `src/common/routers/index.ts`.
