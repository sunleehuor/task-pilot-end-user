---
name: utils
description: >-
  Use this skill when adding or using shared utility helpers such as class
  name merging (cn) or pure helper functions in src/common/libs/utils.ts and
  src/common/constants/.
---

# Utils Skill (`src/common/libs/utils.ts` & `src/common/constants/`)

## Locations

- `src/common/libs/utils.ts`: Exports `cn` (`export { cn } from "cn"`) for Tailwind CSS class merging (configured as the `utils` alias in `components.json`).
- `src/common/libs/cookie.ts`: Cookie domain and option helpers (`getParentDomain`, `getCookieOptions`).
- `src/common/constants/app.ts`: Storage/cookie keys (`APP_ACCESS_TOKEN`, `APP_REFRESH_TOKEN`, `localeKey`, `APP_COLUMN_*`), pagination defaults (`DEFAULT_LIMIT`, `DEFAULT_ROW_PER_PAGES`), and `DEBOUNCE_TIMER`.
- `src/common/constants/env.ts`: Typed wrappers around `import.meta.env.VITE_*` (`ENV_API_URL`, `ENV_COOKIE_DOMAIN`, `ENV_APP_NAME`, `ENV_APP_DESCRIPTION`).
- `src/common/constants/dataGrid.ts`: `DATA_GRID_TABLE_IDS` (`as const` object) and `DataGridTableId` type.

## Conventions & Rules

1. **Class Merging**: Import `cn` from `"cn"` or `@/common/libs/utils` whenever combining conditional Tailwind classes.
2. **Environment Variables**: Never read `import.meta.env.*` directly in components or services. Always expose them as `ENV_*` constants in `src/common/constants/env.ts`.
3. **Constants Naming**: Use `SCREAMING_SNAKE_CASE` for exported constants (e.g., `DEFAULT_LIMIT`, `DATA_GRID_TABLE_IDS`).
4. **Pure Functions**: Keep utility helpers stateless and framework-agnostic inside `src/common/libs/`. If a helper needs React state or browser session logic, put it in `src/common/hooks/`.

## Verification

- Run `pnpm typecheck` and `pnpm lint` after adding or updating utilities or constants.
