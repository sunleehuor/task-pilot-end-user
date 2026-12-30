import { MarketsSection } from "@/components/home/MarketsSection"
import { PortfolioSection } from "@/components/home/PortfolioSection"
import { RecentActivitySection } from "@/components/home/RecentActivitySection"

export default function HomePage() {
  return (
    <div className="flex flex-col gap-6">
      <PortfolioSection />
      <MarketsSection />
      <RecentActivitySection />
    </div>
  )
}
