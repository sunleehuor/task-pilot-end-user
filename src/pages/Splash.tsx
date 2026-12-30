import { ENV_APP_DESCRIPTION, ENV_APP_NAME } from "@/common/constants/env"
import { ShieldCheck } from "lucide-react"
import { useTranslation } from "react-i18next"

/**
 * Initial splash screen displayed by GuardProvider while the session initializes.
 */
export default function SplashPage() {
  const { t } = useTranslation()
  const appName = ENV_APP_NAME || "App"
  const appDescription = ENV_APP_DESCRIPTION || t("splash.tagline")

  return (
    <>
      <title>{t("splash.initializing")}</title>
      <div className="mx-auto flex min-h-screen w-full max-w-97.5 flex-col justify-between border-x border-border bg-background px-5 py-6">
        {/* Top Environment Marker */}
        <header className="flex items-center justify-between pt-2">
          <span className="font-mono text-xs font-medium tracking-wide text-muted-foreground tabular-nums">
            {t("splash.environment")}
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-xs font-medium tracking-wide text-primary tabular-nums">
            <ShieldCheck className="size-4" aria-hidden="true" />
            {t("splash.securityProtocol")}
          </span>
        </header>

        {/* Centered Brand Lockup */}
        <main className="flex flex-col items-center justify-center gap-4 py-8">
          <div className="border border-border bg-muted p-4">
            <div
              aria-hidden="true"
              className="flex size-16 flex-col justify-between bg-primary p-3.5"
            >
              <span className="h-2 w-full bg-primary-foreground" />
              <span className="h-2 w-[72%] bg-chart-1" />
              <span className="h-2 w-full bg-primary-foreground" />
            </div>
          </div>

          <div className="flex max-w-65 flex-col items-center gap-1 text-center">
            <h1 className="text-[28px] leading-8.5 font-normal tracking-tight text-foreground uppercase">
              {appName}
            </h1>
            <p className="text-sm leading-5.25 text-pretty text-muted-foreground">
              {appDescription}
            </p>
          </div>
        </main>

        {/* Bottom Session Initialization */}
        <footer className="flex flex-col items-center gap-3 pb-2">
          <div className="flex w-full max-w-50 flex-col items-center gap-2">
            <span className="font-mono text-xs font-medium tracking-wide text-muted-foreground tabular-nums">
              {t("splash.initializing")}
            </span>
          </div>
        </footer>
      </div>
    </>
  )
}
