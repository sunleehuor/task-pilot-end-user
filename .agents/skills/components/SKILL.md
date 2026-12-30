---
name: components
description: >-
  Use this skill when creating, modifying, or organizing React components in
  src/components/, including shadcn/ui primitives, data-grid components, and
  feature-specific components.
---

# Components Skill (`src/components/`)

## Directory Structure

- `src/components/ui/`: shadcn/ui primitives (`base-nova` style, `@base-ui/react`, `lucide-react` icons). File names are `kebab-case.tsx` (e.g., `button.tsx`, `alert-dialog.tsx`).
- `src/components/ui/data-grid/`: TanStack Table data-grid system (`data-grid.tsx`, `data-grid-table.tsx`, `use-data-grid-*.ts`).
- `src/components/<feature>/`: Feature/domain components (e.g., `auth/LoginForm.tsx`, `dialog/`, `language/`, `sidebar/`, `users/`). File names are `PascalCase.tsx`.
- `src/components/theme-provider.tsx`: App-level theme provider.

## Conventions & Rules

1. **UI Primitives vs Feature Components**:
   - Never edit `src/components/ui/` for business logic. Add new primitives via `npx shadcn add <component>` (configured in `components.json`).
   - Put business/domain UI (forms, tables, modals, widgets) in `src/components/<feature>/<ComponentName>.tsx`.
2. **Exports & Naming**:
   - Feature components use named `PascalCase` exports: `export function LoginForm({ className, ...props }: React.ComponentProps<"div">)`.
   - Extend native element props (`React.ComponentProps<"div">`, etc.) and merge `className` with `cn(...)`.
3. **Forms**:
   - Use `react-hook-form` (`useForm` + `Controller`) with `Field`, `FieldGroup`, `FieldLabel` from `@/components/ui/field`.
   - Use `useTranslation()` (`t(...)`) for labels, placeholders, and validation messages.
   - Use `Spinner` from `@/components/ui/spinner` for loading states on submit buttons.
4. **Data & Side Effects**:
   - Call service hooks from `@/common/services/*` (e.g., `AuthLogin()`, `AuthMe(false)`) and `useApp()` from `@/common/hooks/useApp` rather than calling `api` or `Cookies` directly.
   - Show feedback using `toast.success` / `toast.error` from `sonner`.

## Verification

- Run `pnpm typecheck` and `pnpm lint` after creating or updating components.
