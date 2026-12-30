import { ENV_APP_NAME } from "@/common/constants/env"
import { useTranslation } from "react-i18next"

/**
 * Initial splash screen displayed by GuardProvider while the session initializes.
 */
export default function SplashPage() {
  const { t } = useTranslation()
  const appName = ENV_APP_NAME || "Task Pilot"
  const appInitial = appName.charAt(0).toUpperCase()

  return (
    <>
      <title>{t("splash.initializing")}</title>
      <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4 text-foreground antialiased md:p-6">
        <div className="flex flex-col items-center gap-3 md:gap-4">
          <div
            aria-hidden="true"
            className="flex size-16 items-center justify-center bg-primary font-mono text-2xl leading-7.5 font-semibold tracking-[-0.4px] text-primary-foreground"
          >
            {appInitial}
          </div>
          <h1 className="text-[28px] leading-8.5 font-semibold tracking-[-0.5px] text-foreground md:text-[36px] md:leading-10.5 md:tracking-[-0.75px]">
            {appName}
          </h1>
        </div>
      </main>
    </>
  )
}
