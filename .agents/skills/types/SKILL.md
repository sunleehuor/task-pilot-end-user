---
name: types
description: >-
  Use this skill when defining or updating TypeScript interfaces and API
  contracts in src/common/types/.
---

# Types Skill (`src/common/types/`)

## Directory Structure

- `src/common/types/request.ts`: Generic API response envelopes (`IBaseResponse<TData>`, `IBaseResponseList<TData>`, `IMetaData`, `IBaseListResponse`, `IBaseErrorResponse`).
- `src/common/types/<domain>.ts`: Domain-specific interfaces (e.g., `auth.ts`, `profile.ts`).

## Conventions & Rules

1. **File Naming**: `camelCase.ts` named after the domain (`auth.ts`, `profile.ts`, `request.ts`).
2. **Interface Naming**: Prefix domain/API interfaces with `I` in `PascalCase`:
   - Entity/model: `IProfile`, `IAuth`
   - Form/request payload: `IAuthLoginForm`, `IAuthRefreshForm`
   - Response payload: `IAUthLoginRes` (prefer `I<Domain><Action>Res`)
3. **TypeScript Compiler Constraints (`tsconfig.app.json`)**:
   - `verbatimModuleSyntax: true` is enabled: always import types using `import type { ... } from "@/common/types/..."`.
   - `erasableSyntaxOnly: true` is enabled: do **not** use TypeScript `enum`. Use `as const` objects and union types instead (see `src/common/constants/dataGrid.ts`).
4. **Reuse Base Envelopes**: Wrap all API service responses in `IBaseResponse<TData>` or `IBaseResponseList<TData>` and errors in `IBaseErrorResponse` from `@/common/types/request`.

## Verification

- Run `pnpm typecheck` to ensure all `import type` and strict type rules pass.
