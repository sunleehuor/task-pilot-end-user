import { ENV_APP_NAME } from "@/common/constants/env"
import { useTheme } from "@/components/theme-provider"
import { cn } from "cn"
import { Moon, Sun } from "lucide-react"
import { useTranslation } from "react-i18next"

interface AuthPortalProps extends React.ComponentProps<"div"> {
  title: string
  subtitle: string
  footer?: React.ReactNode
}

/**
 * Responsive authentication shell with top bar, theme toggle, and centered card.
 */
export function AuthPortal({
  className,
  title,
  subtitle,
  footer,
  children,
  ...props
}: AuthPortalProps) {
  const { t } = useTranslation()
  const { theme, setTheme } = useTheme()

  const appName = ENV_APP_NAME || "Task Pilot"
  const appInitial = appName.charAt(0).toUpperCase()
  const isDark =
    theme === "dark" ||
    (theme === "system" &&
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches)

  function handleToggleTheme() {
    setTheme(isDark ? "light" : "dark")
  }

  return (
    <div
      className={cn(
        "flex min-h-screen flex-col bg-background text-foreground antialiased",
        className
      )}
      {...props}
    >
      {/* Auth Top Bar */}
      <header className="flex h-14 items-center justify-between border-b border-border bg-card px-4 sm:px-6">
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="inline-flex size-5 items-center justify-center bg-primary font-mono text-xs font-medium text-primary-foreground"
          >
            {appInitial}
          </span>
          <span className="text-sm font-semibold tracking-tight text-foreground">
            {appName}
          </span>
        </div>

        <button
          type="button"
          onClick={handleToggleTheme}
          aria-label={t("auth.toggleThemeAria")}
          className="inline-flex h-9 w-9 items-center justify-center gap-1.5 rounded-none border border-border bg-card text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring sm:w-auto sm:px-3"
        >
          {isDark ? (
            <Sun className="size-4" aria-hidden="true" />
          ) : (
            <Moon className="size-4" aria-hidden="true" />
          )}
          <span className="hidden text-xs font-medium sm:inline">
            {isDark ? t("auth.lightMode") : t("auth.darkMode")}
          </span>
        </button>
      </header>

      {/* Centered Auth Card */}
      <main className="flex flex-1 flex-col justify-center p-4 sm:items-center sm:p-6">
        <section className="flex w-full flex-col gap-6 rounded-none border border-border bg-card p-4 sm:max-w-[420px] sm:p-6">
          <header className="flex flex-col gap-1">
            <h1 className="text-lg leading-6 font-semibold tracking-tight text-foreground sm:text-2xl sm:leading-7.5">
              {title}
            </h1>
            <p className="text-[13px] leading-[18px] text-muted-foreground">
              {subtitle}
            </p>
          </header>

          {children}

          {footer && (
            <footer className="border-t border-border pt-4 text-center">
              {footer}
            </footer>
          )}
        </section>
      </main>
    </div>
  )
}
