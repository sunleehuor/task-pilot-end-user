---
name: services
description: >-
  Use this skill when creating or updating API service hooks (TanStack Query
  useQuery / useMutation) in src/common/services/.
---

# Services Skill (`src/common/services/`)

## Directory Structure

- `src/common/services/<domain>.ts`: One file per backend API domain (e.g., `src/common/services/auth.ts`).

## Conventions & Rules

1. **File & Function Naming**:
   - File name: `camelCase.ts` matching the API domain (`auth.ts`, `users.ts`, `products.ts`).
   - Exported functions: `PascalCase` domain + action (`AuthLogin`, `AuthMe`), returning `useMutation` or `useQuery` from `@tanstack/react-query`.
2. **HTTP Transport**:
   - Always use `api` from `@/common/libs/api` (never raw `fetch` or a new `ky` instance).
   - Endpoints are relative to `${ENV_API_URL}/api` (e.g., `api.post("/v1/system/auth/login", { json: payload }).json()`).
3. **Typing**:
   - Strongly type `useQuery<IBaseResponse<TData>, IBaseErrorResponse>` and `useMutation<IBaseResponse<TData>, IBaseErrorResponse, TPayload>` using interfaces from `@/common/types/*`.
   - Use `import type` for all type imports.
4. **Query Keys**:
   - Always use `QK.<DOMAIN>` from `@/common/libs/queryClient` in `queryKey` (e.g., `queryKey: [QK.AUTH, "me"]`).
5. **Query Options**:
   - Support an `enabled: boolean = true` parameter on queries that may be triggered imperatively via `refetch()` (as in `AuthMe(enabled: boolean = true)`).

## Verification

- Run `pnpm typecheck` and `pnpm lint` after adding or modifying service hooks.
