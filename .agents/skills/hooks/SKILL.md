---
name: hooks
description: >-
  Use this skill when creating or modifying custom React hooks in
  src/common/hooks/ or component-scoped hooks like src/components/ui/data-grid/.
---

# Hooks Skill (`src/common/hooks/`)

## Directory Structure

- `src/common/hooks/useApp.tsx`: Central app session/browser hook managing auth cookies (`setAppToken`, `clearToken`, `getAppAccessToken`, `getAppRefreshToken`), session cleanup (`clearAll`, `logout`), and i18n locale switching (`changeLocale`).
- `src/components/ui/data-grid/use-data-grid-*.ts`: Data-grid-specific hooks colocated with `data-grid` UI components.

## Conventions & Rules

1. **File & Export Naming**:
   - File name: `use<Name>.ts` or `use<Name>.tsx` (`useApp.tsx`).
   - Named export: `export function use<Name>()`.
2. **Scope Separation**:
   - Put cross-feature/app-wide hooks (cookies, session, locale, shared UI helpers) in `src/common/hooks/`.
   - Keep widget-specific hooks (like `use-data-grid-table.ts`) colocated with their UI folder.
   - Put API query/mutation hooks in `src/common/services/`, **not** in `src/common/hooks/`.
3. **SSR/Window Safety**: Guard `window` / `document` / `localStorage` access with `typeof window === "undefined"` checks where appropriate (as done in `useApp.tsx`).
4. **Constants**: Reuse storage/cookie keys from `@/common/constants/app` and cookie options from `@/common/libs/cookie`.

## Verification

- Run `pnpm typecheck` and `pnpm lint` (which enforces `eslint-plugin-react-hooks`).
