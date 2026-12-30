import { ENV_APP_NAME } from "@/common/constants/env"
import { cn } from "@/common/libs/utils"
import { Bell } from "lucide-react"
import { useTranslation } from "react-i18next"
import { Outlet } from "react-router"
import { toast } from "sonner"
import { BottomBar } from "./BottomBar"

type AuthenticatedLayoutProps = React.ComponentProps<"div">

/**
 * Mobile-first authenticated shell with top brand header, page outlet, and reusable bottom bar.
 */
export function AuthenticatedLayout({
  className,
  ...props
}: AuthenticatedLayoutProps) {
  const { t } = useTranslation()

  return (
    <div
      className={cn(
        "mx-auto flex min-h-screen w-full max-w-97.5 flex-col justify-between border-x border-border bg-background",
        className
      )}
      {...props}
    >
      <div className="flex flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-border bg-background px-5 py-3">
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

          <button
            type="button"
            aria-label={t("home.notificationsAria")}
            onClick={() => toast.info(t("home.noNewNotifications"))}
            className="inline-flex size-10 items-center justify-center border border-border bg-background text-foreground transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            <Bell className="size-5" aria-hidden="true" />
          </button>
        </header>

        <main className="flex flex-1 flex-col px-5 py-6">
          <Outlet />
        </main>
      </div>

      <BottomBar />
    </div>
  )
}
