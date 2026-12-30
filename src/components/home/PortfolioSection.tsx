import { cn } from "@/common/libs/utils"
import {
  ArrowDownLeft,
  ArrowLeftRight,
  ArrowUpRight,
  TrendingUp,
} from "lucide-react"
import { useTranslation } from "react-i18next"
import { toast } from "sonner"

type PortfolioSectionProps = React.ComponentProps<"section">

/**
 * Displays total portfolio balance, 24h performance, and quick action buttons.
 */
export function PortfolioSection({
  className,
  ...props
}: PortfolioSectionProps) {
  const { t } = useTranslation()

  const handleAction = (label: string) => {
    toast.info(t("home.actionPreview", { action: label }))
  }

  return (
    <section className={cn("flex flex-col gap-4", className)} {...props}>
      <div className="flex flex-col gap-1">
        <span className="font-mono text-xs font-medium tracking-wide text-muted-foreground uppercase">
          {t("home.totalPortfolioValue")}
        </span>
        <h1 className="text-[28px] leading-8.5 font-normal tracking-tight text-foreground tabular-nums">
          $42,819.45
        </h1>
        <div className="flex items-center gap-1">
          <TrendingUp className="size-4 text-chart-3" aria-hidden="true" />
          <span className="font-mono text-xs font-medium text-primary tabular-nums">
            +$1,284.10 (+3.09%) 24h
          </span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={() => handleAction(t("home.deposit"))}
          className="inline-flex min-h-11 items-center justify-center gap-1 border border-primary bg-primary px-2 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          <ArrowDownLeft className="size-4.5" aria-hidden="true" />
          <span>{t("home.deposit")}</span>
        </button>
        <button
          type="button"
          onClick={() => handleAction(t("home.withdraw"))}
          className="inline-flex min-h-11 items-center justify-center gap-1 border border-border bg-secondary px-2 py-3 text-sm font-semibold text-secondary-foreground transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          <ArrowUpRight className="size-4.5" aria-hidden="true" />
          <span>{t("home.withdraw")}</span>
        </button>
        <button
          type="button"
          onClick={() => handleAction(t("home.convert"))}
          className="inline-flex min-h-11 items-center justify-center gap-1 border border-border bg-secondary px-2 py-3 text-sm font-semibold text-secondary-foreground transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          <ArrowLeftRight className="size-4.5" aria-hidden="true" />
          <span>{t("home.convert")}</span>
        </button>
      </div>
    </section>
  )
}
