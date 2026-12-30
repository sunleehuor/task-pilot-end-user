---
name: libs
description: >-
  Use this skill when configuring or modifying shared third-party libraries,
  HTTP clients, cookie helpers, TanStack QueryClient, or i18n setup in
  src/common/libs/.
---

# Libs Skill (`src/common/libs/`)

## Directory Structure

- `src/common/libs/api.ts`: `ky` HTTP clients (`api` and `refreshApi`) with `beforeRequest` (Bearer token injection, default `Content-Type`) and `afterResponse` (401 token refresh & structured error throwing).
- `src/common/libs/cookie.ts`: Cookie domain (`getParentDomain`) and security options (`getCookieOptions`) using `ENV_COOKIE_DOMAIN`.
- `src/common/libs/queryClient.ts`: Shared `queryClient` (`QueryClient` instance) and `QK` query-key registry object.
- `src/common/libs/utils.ts`: Re-exports `cn` from `"cn"`.
- `src/common/libs/i18n/`: `i18next` initialization (`index.ts`), `config.json` (used by `pnpm t`), and `locales/{en,km}/translation.json`.

## Conventions & Rules

1. **File Naming**: Use `camelCase.ts` for library modules (`api.ts`, `cookie.ts`, `queryClient.ts`).
2. **No React UI**: `src/common/libs/` must contain only pure TypeScript utilities and configured client singletons—never JSX or React components.
3. **Query Keys (`QK`)**: Register every new top-level TanStack Query domain key in `QK` inside `src/common/libs/queryClient.ts` (e.g., `AUTH: "auth"`, `USERS: "users"`).
4. **API Client (`api.ts`)**:
   - All authenticated requests use `api` (prefix `${ENV_API_URL}/api`).
   - Endpoints that must bypass 401 refresh loops belong in `REFRESH_TOKEN_IGNORE_ROUTER`.
5. **i18n**: Add new translation keys to both `en/translation.json` and `km/translation.json` (or sync with `pnpm t`).

## Verification

- Run `pnpm typecheck` and `pnpm lint` after modifying any file in `src/common/libs/`.
