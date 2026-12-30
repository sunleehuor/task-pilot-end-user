import { useEndUserChangePassword } from "@/common/services/endUser"
import { AuthPasswordField } from "@/components/auth/AuthFields"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { FieldGroup } from "@/components/ui/field"
import { Spinner } from "@/components/ui/spinner"
import { useEffect } from "react"
import { useForm } from "react-hook-form"
import { useTranslation } from "react-i18next"
import { toast } from "sonner"

interface ChangePasswordDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

interface ChangePasswordFormValues {
  currentPassword: string
  newPassword: string
  confirmPassword: string
}

/**
 * Dialog for changing the user's account password via PATCH /api/v1/end-user/password.
 */
export function ChangePasswordDialog({
  open,
  onOpenChange,
}: ChangePasswordDialogProps) {
  const { t } = useTranslation()
  const changePasswordMutation = useEndUserChangePassword()

  const form = useForm<ChangePasswordFormValues>({
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  })

  useEffect(() => {
    if (!open) {
      form.reset()
    }
  }, [open, form])

  function onSubmit(values: ChangePasswordFormValues) {
    changePasswordMutation.mutate(
      {
        oldPassword: values.currentPassword,
        newPassword: values.newPassword,
      },
      {
        onSuccess: (res) => {
          toast.success(res.message)
          form.reset()
          onOpenChange(false)
        },
        onError: (err) => {
          toast.error(err.message)
        },
      }
    )
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[350px] gap-4 rounded-lg border border-border bg-background p-6">
        <DialogHeader>
          <DialogTitle className="text-xl leading-6.5 font-normal tracking-tight text-foreground">
            {t("profile.changePassword")}
          </DialogTitle>
        </DialogHeader>

        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-4"
        >
          <FieldGroup className="gap-3">
            <AuthPasswordField
              control={form.control}
              name="currentPassword"
              id="profile-pw-current"
              label={t("fields.currentPassword")}
              placeholder={t("placeholders.enterCurrentPassword")}
              autoComplete="current-password"
              rules={{
                required: t("validations.isRequired", {
                  value: t("fields.currentPassword"),
                }),
              }}
            />

            <AuthPasswordField
              control={form.control}
              name="newPassword"
              id="profile-pw-new"
              label={t("fields.newPassword")}
              placeholder={t("placeholders.minPassword")}
              autoComplete="new-password"
              rules={{
                required: t("validations.isRequired", {
                  value: t("fields.newPassword"),
                }),
                minLength: {
                  value: 6,
                  message: t("validations.minLength", {
                    value: t("fields.newPassword"),
                    count: 6,
                  }),
                },
              }}
            />

            <AuthPasswordField
              control={form.control}
              name="confirmPassword"
              id="profile-pw-confirm"
              label={t("fields.confirmNewPassword")}
              placeholder={t("placeholders.reenterNewPassword")}
              autoComplete="new-password"
              rules={{
                required: t("validations.isRequired", {
                  value: t("fields.confirmNewPassword"),
                }),
                validate: (value) =>
                  value === form.getValues("newPassword") ||
                  t("validations.passwordsDoNotMatch"),
              }}
            />
          </FieldGroup>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <Button
              type="button"
              variant="secondary"
              className="h-11"
              disabled={changePasswordMutation.isPending}
              onClick={() => onOpenChange(false)}
            >
              {t("common.cancel")}
            </Button>
            <Button
              type="submit"
              className="h-11"
              disabled={changePasswordMutation.isPending}
            >
              {changePasswordMutation.isPending && (
                <Spinner className="mr-2 size-4" />
              )}
              {t("common.update")}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
