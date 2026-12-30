import { cn } from "@/common/libs/utils"
import { useTranslation } from "react-i18next"
import { toast } from "sonner"

interface IMarketAsset {
  symbol: string
  name: string
  pair: string
  price: string
  change: string
  isPositive: boolean
}

const MARKET_ASSETS: readonly IMarketAsset[] = [
  {
    symbol: "BTC",
    name: "Bitcoin",
    pair: "BTC / USD",
    price: "$98,412.50",
    change: "+2.84%",
    isPositive: true,
  },
  {
    symbol: "ETH",
    name: "Ethereum",
    pair: "ETH / USD",
    price: "$3,482.18",
    change: "+1.92%",
    isPositive: true,
  },
  {
    symbol: "SOL",
    name: "Solana",
    pair: "SOL / USD",
    price: "$194.60",
    change: "-0.74%",
    isPositive: false,
  },
  {
    symbol: "LINK",
    name: "Chainlink",
    pair: "LINK / USD",
    price: "$23.85",
    change: "+4.15%",
    isPositive: true,
  },
] as const

type MarketsSectionProps = React.ComponentProps<"section">

/**
 * Displays top markets watchlist with prices and 24h percentage changes.
 */
export function MarketsSection({ className, ...props }: MarketsSectionProps) {
  const { t } = useTranslation()

  return (
    <section className={cn("flex flex-col gap-3", className)} {...props}>
      <div className="flex items-center justify-between">
        <h2 className="text-xl leading-6.5 font-normal tracking-tight text-foreground">
          {t("home.markets")}
        </h2>
        <button
          type="button"
          onClick={() =>
            toast.info(t("home.actionPreview", { action: t("home.seeAll") }))
          }
          className="text-xs font-medium tracking-wide text-primary hover:underline"
        >
          {t("home.seeAll")}
        </button>
      </div>

      <div className="divide-y divide-border border border-border bg-background">
        {MARKET_ASSETS.map((asset) => (
          <div
            key={asset.symbol}
            className="flex items-center justify-between p-3"
          >
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center border border-border bg-muted">
                <span className="font-mono text-xs font-medium text-foreground">
                  {asset.symbol}
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-base leading-5.5 font-semibold text-foreground">
                  {asset.name}
                </span>
                <span className="font-mono text-xs font-medium text-muted-foreground">
                  {asset.pair}
                </span>
              </div>
            </div>

            <div className="flex flex-col items-end">
              <span className="font-mono text-sm font-semibold text-foreground tabular-nums">
                {asset.price}
              </span>
              <span
                className={cn(
                  "font-mono text-xs font-medium tabular-nums",
                  asset.isPositive ? "text-primary" : "text-destructive"
                )}
              >
                {asset.change}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
