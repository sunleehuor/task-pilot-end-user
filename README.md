# Ecommerce End-User Frontend

A mobile-first React + TypeScript + Vite web application built with Tailwind CSS v4, shadcn/ui (`@base-ui/react`), React Router, TanStack React Query, Zustand, and `i18next`.

## Tech Stack

- **Framework & Build:** React 19, TypeScript, Vite 8
- **Styling & UI:** Tailwind CSS v4, shadcn/ui (`@base-ui/react`), `lucide-react`, `sonner`
- **Routing:** `react-router` (v8)
- **Data Fetching & HTTP:** `@tanstack/react-query`, `ky`
- **State Management:** `zustand`
- **Forms & Validation:** `react-hook-form`, `zod`
- **Internationalization:** `i18next`, `react-i18next` (English `en` and Khmer `km`), `lee-tr`
- **Package Manager & Tooling:** `pnpm`, ESLint, Prettier, Husky + `lint-staged`

## Getting Started

### Prerequisites

- Node.js & `pnpm`

### Environment Variables

Copy `.env.example` to `.env` and configure the values:

```env
VITE_APP_NAME=YourAppName
VITE_APP_DESCRIPTION=Your app description
VITE_COOKIE_DOMAIN=example.com
VITE_API_URL=https://api.example.com
```

### Scripts

```bash
pnpm dev        # Start Vite dev server on port 5000
pnpm build      # Type-check with tsc -b and build for production
pnpm typecheck  # Run TypeScript type checking (tsc --noEmit)
pnpm lint       # Run ESLint across the repository
pnpm format     # Format TypeScript/TSX files with Prettier
pnpm preview    # Preview the production build locally
pnpm t          # Run lee-tr translation helper
```

## Project Structure

```text
.
├── .env.example                 # Environment variable template
├── components.json              # shadcn/ui configuration
├── eslint.config.js             # ESLint configuration
├── index.html                   # HTML entry point
├── package.json                 # Dependencies, scripts, and tooling config
├── vite.config.ts               # Vite configuration with `@` -> `./src` alias
└── src/
    ├── App.tsx                  # Root component rendering GuardProvider
    ├── main.tsx                 # App bootstrap (i18n, React Query, Tooltip, Router, Toaster)
    ├── index.css                # Global styles and Tailwind CSS theme tokens
    ├── assets/                  # Static assets (SVGs, images)
    ├── common/                  # Shared application logic and infrastructure
    │   ├── constants/           # App constants, DataGrid defaults, and env accessors
    │   ├── hooks/               # Reusable hooks (e.g., useApp for auth cookies & storage)
    │   ├── libs/                # Core utilities (ky API client, cookies, queryClient, i18n, cn)
    │   ├── providers/           # Context & route guard providers
    │   ├── routers/             # React Router route definitions
    │   ├── services/            # React Query hooks for backend API endpoints
    │   ├── stores/              # Zustand stores (e.g., table column state)
    │   └── types/               # Shared TypeScript interfaces
    ├── components/              # Feature and UI components
    │   ├── auth/                # Login/Register portal and form fields
    │   ├── home/                # Home dashboard sections (Portfolio, Markets, Activity)
    │   ├── layout/              # Authenticated shell and bottom navigation bar
    │   ├── profile/             # Profile identity card and account/settings dialogs
    │   ├── ui/                  # shadcn/ui primitives and DataGrid components
    │   └── theme-provider.tsx   # Theme provider wrapper
    └── pages/                   # Route-level page components
        ├── auth/
        │   ├── Login.tsx        # Login page
        │   └── Register.tsx     # Registration page
        ├── Home.tsx             # Home dashboard page
        ├── Profile.tsx          # User profile & settings page
        └── Splash.tsx           # Initial session-loading splash screen
```

## Modules Overview

### `src/common/`

Core application plumbing shared across pages and features:

- **`constants/`**
  - `app.ts`: Cookie/localStorage keys (`APP_ACCESS_TOKEN`, `APP_REFRESH_TOKEN`, `APP_STORE`, etc.) and default language settings.
  - `dataGrid.ts`: Default configuration values for the DataGrid component.
  - `env.ts`: Typed wrappers around `import.meta.env` (`ENV_APP_NAME`, `ENV_APP_DESCRIPTION`, `ENV_API_URL`, `ENV_COOKIE_DOMAIN`).
- **`hooks/`**
  - `useApp.tsx`: Manages auth token cookies (`setAppToken`, `clearToken`, `getAppAccessToken`, `getAppRefreshToken`) and clears persisted storage (`clearAll`).
- **`libs/`**
  - `api.ts`: Configured `ky` HTTP client (`api` and `refreshApi`) that attaches `Bearer` tokens and `Accept-Language` headers, and handles `401` token refresh via `/v1/auth/refresh`.
  - `cookie.ts`: Cookie option helpers (`getCookieOptions`).
  - `queryClient.ts`: TanStack React Query client and query key constants (`QK`).
  - `utils.ts`: Tailwind class merging helper (`cn`).
  - `i18n/`: `i18next` initialization (`index.ts`), `lee-tr` config (`config.json`), and translation JSON files under `locales/en/` and `locales/km/`.
- **`providers/`**
  - `GuardProvider.tsx`: Checks session status via `useAuthMe()`, shows `SplashPage` while initializing, redirects authenticated users away from `/login` and `/register` to `/`, and redirects unauthenticated users on protected routes to `/login`.
  - `RouterProvider.tsx`: Mounts React Router's `RouterProvider` with the app router.
  - `CustomQueryProvider.tsx`: Wraps the app in TanStack React Query's `QueryClientProvider`.
- **`routers/`**
  - `index.ts`: Defines the route tree using `createBrowserRouter`, separating public auth routes (`/login`, `/register`) from routes wrapped in `AuthenticatedLayout` (`/`, `/profile`).
- **`services/`**
  - `auth.ts`: React Query mutations/queries for authentication (`useAuthLogin`, `useAuthRegister`, `useAuthMe`).
  - `endUser.ts`: React Query mutations for end-user account updates (`useEndUserUpdateProfile`, `useEndUserChangePassword`).
- **`stores/`**
  - `columnSizingStore.tsx`, `columnSortingStore.tsx`, `columnVisibilityStore.tsx`: Zustand stores for persisting DataGrid column state.
- **`types/`**
  - `auth.ts`, `profile.ts`, `request.ts`: TypeScript types for auth payloads/responses, user profiles, and base API response/error envelopes.

### `src/components/`

- **`auth/`**: `AuthPortal.tsx` (tabbed login/register container), `LoginForm.tsx`, `RegisterForm.tsx`, and `AuthFields.tsx`.
- **`home/`**: Sections rendered on the Home dashboard (`PortfolioSection.tsx`, `MarketsSection.tsx`, `RecentActivitySection.tsx`).
- **`layout/`**: `AuthenticatedLayout.tsx` (mobile-first `max-w-97.5` shell with brand header, notification button, page `<Outlet />`, and `BottomBar.tsx` navigation).
- **`profile/`**: `ProfileIdentityCard.tsx` and interactive dialogs (`ChangeInformationDialog.tsx`, `ChangePasswordDialog.tsx`, `LanguageDialog.tsx`, `SignOutDialog.tsx`).
- **`ui/`**: Reusable shadcn/ui primitives (buttons, dialogs, inputs, tabs, tables, etc.) and `data-grid/` components built on `@tanstack/react-table`.

## Pages & Routes

| Route | Page Component | Access | Description |
| :--- | :--- | :--- | :--- |
| *(Loading)* | [`SplashPage`](src/pages/Splash.tsx) | Guarded | Displayed by `GuardProvider` while the initial `/v1/auth/me` session check completes. Shows app branding, environment/security markers, and initialization status. |
| `/login` | [`LoginPage`](src/pages/auth/Login.tsx) | Public | Renders `AuthPortal` with the **Login** tab active so users can sign in. Authenticated users are automatically redirected to `/`. |
| `/register` | [`RegisterPage`](src/pages/auth/Register.tsx) | Public | Renders `AuthPortal` with the **Register** tab active so new users can create an account. Authenticated users are automatically redirected to `/`. |
| `/` | [`HomePage`](src/pages/Home.tsx) | Authenticated | Main mobile-first dashboard inside `AuthenticatedLayout`. Displays portfolio value & quick actions (`PortfolioSection`), market asset prices (`MarketsSection`), and recent account activity (`RecentActivitySection`). |
| `/profile` | [`ProfilePage`](src/pages/Profile.tsx) | Authenticated | User account & settings page inside `AuthenticatedLayout`. Displays the user's identity card (`ProfileIdentityCard`), links to edit profile info (`ChangeInformationDialog`), change password (`ChangePasswordDialog`), switch language (`LanguageDialog`), and sign out (`SignOutDialog`). |
