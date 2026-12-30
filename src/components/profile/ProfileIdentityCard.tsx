import { cn } from "@/common/libs/utils"
import type { IProfile } from "@/common/types/profile"
import { useTranslation } from "react-i18next"

interface ProfileIdentityCardProps extends React.ComponentProps<"section"> {
  profile?: IProfile
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return "M"
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

/**
 * Displays the member's initials avatar, display name, and linked phone number.
 */
export function ProfileIdentityCard({
  profile,
  className,
  ...props
}: ProfileIdentityCardProps) {
  const { t } = useTranslation()

  const displayName = profile?.name?.trim() || t("profile.guestName")
  const initials = getInitials(displayName)
  const formattedContact =
    profile?.phoneCode && profile?.phoneNumber
      ? `${profile.phoneCode.startsWith("+") ? profile.phoneCode : `+${profile.phoneCode}`} ${profile.phoneNumber}`
      : profile?.email || t("profile.noPhone")

  return (
    <section
      className={cn(
        "flex items-center justify-between rounded border border-border bg-muted p-4",
        className
      )}
      {...props}
    >
      <div className="flex items-center gap-3">
        <div className="flex size-12 shrink-0 items-center justify-center rounded bg-primary text-primary-foreground">
          <span className="text-xl leading-6.5 font-normal tracking-tight">
            {initials}
          </span>
        </div>
        <div className="flex flex-col gap-1">
          <h1 className="text-xl leading-6.5 font-normal tracking-tight text-foreground">
            {displayName}
          </h1>
          <span className="font-mono text-xs font-medium text-muted-foreground tabular-nums">
            {formattedContact}
          </span>
        </div>
      </div>
    </section>
  )
}
