---
name: stores
description: >-
  Use this skill when creating or modifying Zustand client-state stores in
  src/common/stores/.
---

# Stores Skill (`src/common/stores/`)

## Directory Structure

- `src/common/stores/columnSizingStore.tsx`: Persisted TanStack Table column sizing state per `tableId`.
- `src/common/stores/columnSortingStore.tsx`: Persisted TanStack Table column sorting state per `tableId`.
- `src/common/stores/columnVisibilityStore.tsx`: Persisted TanStack Table column visibility state per `tableId`.

## Conventions & Rules

1. **File & Hook Naming**:
   - File name: `<camelCaseName>Store.tsx` (or `.ts`).
   - Exported hook: `export const use<Name>Store = createWithEqualityFn<I<Name>Store>()(...)`.
   - Store interface: `interface I<Name>Store { ... }`.
2. **Zustand Pattern**:
   - Use `createWithEqualityFn` from `"zustand/traditional"` paired with `shallow` from `"zustand/shallow"` to minimize unnecessary re-renders.
   - When persisting to `localStorage`, wrap the store creator in `persist(..., { name: APP_<KEY>, storage: createJSONStorage(() => localStorage), partialize: (state) => ({ ... }) })`.
   - Define persistence keys in `src/common/constants/app.ts` (e.g., `APP_COLUMN_SIZING`, `APP_STORE`) and clear them in `useApp().clearAll()` if they are session-scoped.
3. **Server State vs Client State**:
   - Only use Zustand for **client/UI state** (table preferences, UI toggles, draft state). Keep **server/API state** in TanStack Query (`src/common/services/`).

## Verification

- Run `pnpm typecheck` and `pnpm lint` after creating or updating stores.
