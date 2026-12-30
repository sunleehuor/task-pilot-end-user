import { ENV_APP_NAME } from "@/common/constants/env"
import { useApp } from "@/common/hooks/useApp"
import { useAuthMe } from "@/common/services/auth"
import { ChangeInformationDialog } from "@/components/profile/ChangeInformationDialog"
import { ChangePasswordDialog } from "@/components/profile/ChangePasswordDialog"
import {
  LanguageDialog,
  PROFILE_LANGUAGES,
} from "@/components/profile/LanguageDialog"
import { ProfileIdentityCard } from "@/components/profile/ProfileIdentityCard"
import { SignOutDialog } from "@/components/profile/SignOutDialog"
import { ChevronRight, Globe, IdCard, Lock, LogOut } from "lucide-react"
import { useState } from "react"
import { useTranslation } from "react-i18next"
import { useNavigate } from "react-router"

export default function ProfilePage() {
  const { t, i18n } = useTranslation()
  const { data } = useAuthMe(false)
  const { clearAll } = useApp()
  const navigate = useNavigate()

  const [infoOpen, setInfoOpen] = useState(false)
  const [passwordOpen, setPasswordOpen] = useState(false)
  const [languageOpen, setLanguageOpen] = useState(false)
  const [signOutOpen, setSignOutOpen] = useState(false)

  const profile = data?.data
  const activeLanguage =
    PROFILE_LANGUAGES.find(
      (lang) => lang.code === (i18n.resolvedLanguage ?? i18n.language)
    ) ?? PROFILE_LANGUAGES[0]

  const handleLogout = () => {
    clearAll()
    navigate("/login", { replace: true })
  }

  return (
    <div className="flex flex-col gap-6">
      <ProfileIdentityCard profile={profile} />

      <section className="flex flex-col gap-2">
        <h2 className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
          {t("profile.accountSecurity")}
        </h2>
        <div className="divide-y divide-border rounded border border-border bg-background">
          <button
            type="button"
            onClick={() => setInfoOpen(true)}
            className="flex w-full items-center justify-between p-3 text-left transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            <div className="flex items-center gap-3">
              <IdCard className="size-5 text-primary" aria-hidden="true" />
              <span className="text-sm font-semibold text-foreground">
                {t("profile.changeInfo")}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <span className="font-mono text-xs font-medium text-muted-foreground">
                {t("profile.changeInfoHint")}
              </span>
              <ChevronRight
                className="size-4.5 text-muted-foreground"
                aria-hidden="true"
              />
            </div>
          </button>

          <button
            type="button"
            onClick={() => setPasswordOpen(true)}
            className="flex w-full items-center justify-between p-3 text-left transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            <div className="flex items-center gap-3">
              <Lock className="size-5 text-primary" aria-hidden="true" />
              <span className="text-sm font-semibold text-foreground">
                {t("profile.changePassword")}
              </span>
            </div>
            <ChevronRight
              className="size-4.5 text-muted-foreground"
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={() => setLanguageOpen(true)}
            className="flex w-full items-center justify-between p-3 text-left transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            <div className="flex items-center gap-3">
              <Globe className="size-5 text-primary" aria-hidden="true" />
              <span className="text-sm font-semibold text-foreground">
                {t("profile.language")}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <span className="font-mono text-xs font-medium text-muted-foreground">
                {activeLanguage.shortLabel}
              </span>
              <ChevronRight
                className="size-4.5 text-muted-foreground"
                aria-hidden="true"
              />
            </div>
          </button>
        </div>
      </section>

      <button
        type="button"
        onClick={() => setSignOutOpen(true)}
        className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded border border-border bg-background px-6 py-3 text-sm font-semibold text-destructive transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      >
        <LogOut className="size-4.5" aria-hidden="true" />
        <span>{t("profile.signOutOfApp", { appName: ENV_APP_NAME })}</span>
      </button>

      <ChangeInformationDialog
        open={infoOpen}
        onOpenChange={setInfoOpen}
        profile={profile}
      />
      <ChangePasswordDialog
        open={passwordOpen}
        onOpenChange={setPasswordOpen}
      />
      <LanguageDialog open={languageOpen} onOpenChange={setLanguageOpen} />
      <SignOutDialog
        open={signOutOpen}
        onOpenChange={setSignOutOpen}
        onConfirm={handleLogout}
      />
    </div>
  )
}
