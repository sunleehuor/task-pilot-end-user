import { useApp } from "@/common/hooks/useApp"
import { cn } from "@/common/libs/utils"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Check } from "lucide-react"
import { useTranslation } from "react-i18next"

interface LanguageDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export const PROFILE_LANGUAGES = [
  { code: "en", label: "English", shortLabel: "ENGLISH" },
  { code: "km", label: "ភាសាខ្មែរ", shortLabel: "ភាសាខ្មែរ" },
] as const

/**
 * Dialog for selecting the active application language.
 */
export function LanguageDialog({ open, onOpenChange }: LanguageDialogProps) {
  const { t, i18n } = useTranslation()
  const { changeLocale } = useApp()

  const activeCode = i18n.resolvedLanguage ?? i18n.language

  function handleSelect(code: string) {
    changeLocale(i18n, code)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-87.5 gap-4 rounded-lg border border-border bg-background p-6">
        <DialogHeader>
          <DialogTitle className="text-xl leading-6.5 font-normal tracking-tight text-foreground">
            {t("profile.language")}
          </DialogTitle>
        </DialogHeader>

        <div className="divide-y divide-border rounded border border-border bg-background">
          {PROFILE_LANGUAGES.map((lang) => {
            const isSelected = activeCode === lang.code
            return (
              <button
                key={lang.code}
                type="button"
                onClick={() => handleSelect(lang.code)}
                aria-pressed={isSelected}
                className="flex w-full items-center justify-between p-3 text-left transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                <span className="text-sm font-semibold text-foreground">
                  {lang.label}
                </span>
                <Check
                  className={cn(
                    "size-5 text-primary",
                    !isSelected && "invisible"
                  )}
                  aria-hidden="true"
                />
              </button>
            )
          })}
        </div>
      </DialogContent>
    </Dialog>
  )
}
