import { cn } from "@/common/libs/utils"
import type { LucideIcon } from "lucide-react"
import { ArrowUpDown, Landmark } from "lucide-react"
import { useTranslation } from "react-i18next"

interface IActivityItem {
  id: string
  titleKey: string
  subtitleKey: string
  amount: string
  isPositive: boolean
  icon: LucideIcon
  iconClassName: string
}

const RECENT_ACTIVITIES: readonly IActivityItem[] = [
  {
    id: "buy-btc",
    titleKey: "home.activityBoughtBtc",
    subtitleKey: "home.activityBoughtBtcTime",
    amount: "-$4,428.56",
    isPositive: false,
    icon: ArrowUpDown,
    iconClassName: "text-primary",
  },
  {
    id: "usd-deposit",
    titleKey: "home.activityUsdDeposit",
    subtitleKey: "home.activityUsdDepositTime",
    amount: "+$5,000.00",
    isPositive: true,
    icon: Landmark,
    iconClassName: "text-chart-3",
  },
] as const

type RecentActivitySectionProps = React.ComponentProps<"section">

/**
 * Displays recent account trades and funding activity.
 */
export function RecentActivitySection({
  className,
  ...props
}: RecentActivitySectionProps) {
  const { t } = useTranslation()

  return (
    <section className={cn("flex flex-col gap-3", className)} {...props}>
      <h2 className="text-xl leading-6.5 font-normal tracking-tight text-foreground">
        {t("home.recentActivity")}
      </h2>

      <div className="divide-y divide-border border border-border bg-background">
        {RECENT_ACTIVITIES.map((item) => {
          const Icon = item.icon
          return (
            <div
              key={item.id}
              className="flex items-center justify-between p-3"
            >
              <div className="flex items-center gap-3">
                <Icon
                  className={cn("size-5", item.iconClassName)}
                  aria-hidden="true"
                />
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-foreground">
                    {t(item.titleKey)}
                  </span>
                  <span className="text-[13px] leading-4.75 text-muted-foreground">
                    {t(item.subtitleKey)}
                  </span>
                </div>
              </div>

              <span
                className={cn(
                  "font-mono text-sm font-semibold tabular-nums",
                  item.isPositive ? "text-primary" : "text-foreground"
                )}
              >
                {item.amount}
              </span>
            </div>
          )
        })}
      </div>
    </section>
  )
}
