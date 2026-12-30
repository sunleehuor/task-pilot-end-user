import { ENV_APP_NAME } from "@/common/constants/env"
import { cn } from "cn"
import { useTranslation } from "react-i18next"
import { useLocation, useNavigate } from "react-router"
import { LoginForm } from "./LoginForm"
import { RegisterForm } from "./RegisterForm"

export type AuthTab = "login" | "register"

interface AuthPortalProps extends React.ComponentProps<"div"> {
  defaultTab?: AuthTab
}

/**
 * Mobile-first authentication portal with Sign In and Create Account tabs.
 */
export function AuthPortal({
  className,
  defaultTab = "login",
  ...props
}: AuthPortalProps) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const location = useLocation()

  const activeTab: AuthTab =
    location.pathname === "/register"
      ? "register"
      : location.pathname === "/login"
        ? "login"
        : defaultTab

  function handleTabChange(tab: AuthTab) {
    navigate(tab === "login" ? "/login" : "/register")
  }

  const isLogin = activeTab === "login"
  const heading = isLogin
    ? t("auth.loginHeading", { appName: ENV_APP_NAME })
    : t("auth.registerHeading", { appName: ENV_APP_NAME })
  const subheading = isLogin
    ? t("auth.loginSubheading")
    : t("auth.registerSubheadingPhone")

  return (
    <div
      className={cn(
        "mx-auto flex min-h-screen w-full max-w-97.5 flex-col justify-between border-x border-border bg-background px-5 py-6",
        className
      )}
      {...props}
    >
      <div className="flex flex-col gap-6">
        {/* Top Brand Header */}
        <header className="flex items-center border-b border-border pb-3">
          <div className="flex items-center gap-2">
            <div
              aria-hidden="true"
              className="flex size-6 flex-col justify-between bg-primary p-1"
            >
              <span className="h-0.75 w-full bg-primary-foreground" />
              <span className="h-0.75 w-2/3 bg-chart-1" />
              <span className="h-0.75 w-full bg-primary-foreground" />
            </div>
            <span className="text-base font-semibold tracking-tight text-foreground uppercase">
              {ENV_APP_NAME}
            </span>
          </div>
        </header>

        {/* Hero Title */}
        <section className="flex flex-col gap-1">
          <h1 className="text-[28px] leading-8.5 font-normal tracking-tight text-balance text-foreground">
            {heading}
          </h1>
          <p className="text-sm leading-5.25 text-pretty text-muted-foreground">
            {subheading}
          </p>
        </section>

        {/* Main Auth Tabs: Sign In / Create Account */}
        <main className="flex flex-col gap-4">
          <div
            role="tablist"
            aria-label={t("auth.signIn")}
            className="grid grid-cols-2 border border-border bg-muted p-1"
          >
            <button
              role="tab"
              type="button"
              aria-selected={isLogin}
              tabIndex={isLogin ? 0 : -1}
              onClick={() => handleTabChange("login")}
              className={cn(
                "border px-3 py-2 text-center text-sm font-semibold transition-colors",
                isLogin
                  ? "border-border bg-background text-foreground"
                  : "border-transparent bg-transparent text-muted-foreground hover:text-foreground"
              )}
            >
              {t("auth.signIn")}
            </button>
            <button
              role="tab"
              type="button"
              aria-selected={!isLogin}
              tabIndex={!isLogin ? 0 : -1}
              onClick={() => handleTabChange("register")}
              className={cn(
                "border px-3 py-2 text-center text-sm font-semibold transition-colors",
                !isLogin
                  ? "border-border bg-background text-foreground"
                  : "border-transparent bg-transparent text-muted-foreground hover:text-foreground"
              )}
            >
              {t("auth.createAccount")}
            </button>
          </div>

          {isLogin ? <LoginForm /> : <RegisterForm />}
        </main>
      </div>
    </div>
  )
}
