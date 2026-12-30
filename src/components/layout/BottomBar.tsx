import { cn } from "@/common/libs/utils"
import type { LucideIcon } from "lucide-react"
import { Home, User } from "lucide-react"
import { useTranslation } from "react-i18next"
import { NavLink } from "react-router"

export interface IBottomBarItem {
  to: string
  labelKey: string
  icon: LucideIcon
  end?: boolean
}

const DEFAULT_BOTTOM_BAR_ITEMS: readonly IBottomBarItem[] = [
  {
    to: "/",
    labelKey: "nav.home",
    icon: Home,
    end: true,
  },
  {
    to: "/profile",
    labelKey: "nav.profile",
    icon: User,
  },
] as const

interface BottomBarProps extends React.ComponentProps<"nav"> {
  items?: readonly IBottomBarItem[]
}

/**
 * Reusable bottom navigation bar for authenticated mobile-first routes.
 */
export function BottomBar({
  className,
  items = DEFAULT_BOTTOM_BAR_ITEMS,
  ...props
}: BottomBarProps) {
  const { t } = useTranslation()

  return (
    <nav
      aria-label={t("nav.primaryAria")}
      className={cn(
        "sticky bottom-0 z-10 grid border-t border-border bg-background px-1 py-2",
        className
      )}
      style={{
        gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))`,
      }}
      {...props}
    >
      {items.map((item) => {
        const Icon = item.icon
        return (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              cn(
                "flex flex-col items-center gap-1 py-1 text-xs font-medium tracking-wide transition-colors",
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              )
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  className="size-5.5"
                  strokeWidth={isActive ? 2.25 : 1.75}
                  aria-hidden="true"
                />
                <span>{t(item.labelKey)}</span>
              </>
            )}
          </NavLink>
        )
      })}
    </nav>
  )
}
