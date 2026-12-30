import { ENV_APP_NAME } from "@/common/constants/env"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { AlertTriangle } from "lucide-react"
import { useTranslation } from "react-i18next"

interface SignOutDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onConfirm: () => void
}

/**
 * Confirmation dialog before signing out of the current session.
 */
export function SignOutDialog({
  open,
  onOpenChange,
  onConfirm,
}: SignOutDialogProps) {
  const { t } = useTranslation()

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="max-w-[350px] rounded-lg border border-border bg-background p-6">
        <AlertDialogHeader>
          <AlertDialogMedia className="border border-border bg-muted text-destructive">
            <AlertTriangle className="size-5" aria-hidden="true" />
          </AlertDialogMedia>
          <AlertDialogTitle className="text-xl leading-6.5 font-normal tracking-tight text-foreground">
            {t("profile.signOutTitle", { appName: ENV_APP_NAME })}
          </AlertDialogTitle>
          <AlertDialogDescription className="text-[13px] leading-4.75 text-muted-foreground">
            {t("profile.signOutDescription")}
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter className="-mx-6 -mb-6 grid grid-cols-2 gap-2 rounded-b-lg border-t border-border bg-muted/50 p-4">
          <AlertDialogCancel className="h-11 w-full">
            {t("common.cancel")}
          </AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            className="h-11 w-full"
            onClick={onConfirm}
          >
            {t("profile.logout")}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
