import { useApp } from "@/common/hooks/useApp"
import { QK } from "@/common/libs/queryClient"
import { useAuthEmailLogin } from "@/common/services/auth"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { FieldGroup } from "@/components/ui/field"
import { Spinner } from "@/components/ui/spinner"
import { useQueryClient } from "@tanstack/react-query"
import { cn } from "cn"
import { Code2, KeyRound } from "lucide-react"
import { Controller, useForm } from "react-hook-form"
import { useTranslation } from "react-i18next"
import { useNavigate } from "react-router"
import { toast } from "sonner"
import { AuthEmailField, AuthPasswordField } from "./AuthFields"

interface LoginFormValues {
  email: string
  password: string
  keepSignedIn: boolean
}

/**
 * Sign-in form integrated with POST /api/v1/auth/email/login.
 */
export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const { setAppToken } = useApp()
  const loginMutation = useAuthEmailLogin()

  const form = useForm<LoginFormValues>({
    defaultValues: {
      email: "",
      password: "",
      keepSignedIn: true,
    },
  })

  function onSubmit(values: LoginFormValues) {
    loginMutation.mutate(
      {
        email: values.email.trim(),
        password: values.password,
      },
      {
        onSuccess: async (res) => {
          setAppToken(res.data, new Date(Date.now() + res.data.expiredIn))
          await queryClient.invalidateQueries({ queryKey: [QK.AUTH, "me"] })
          toast.success(res.message)
          navigate("/", { replace: true })
        },
        onError: (err) => {
          toast.error(err.message)
        },
      }
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className={cn("flex flex-col gap-3", className)}
        {...props}
      >
        <FieldGroup className="gap-3">
          <AuthEmailField
            control={form.control}
            name="email"
            id="login-email"
            label={t("fields.workEmail")}
          />

          <AuthPasswordField
            control={form.control}
            name="password"
            id="login-password"
            label={t("fields.password")}
            placeholder={t("placeholders.enterPassword")}
            autoComplete="current-password"
            forgotPasswordTo="/forgot-password"
            rules={{
              required: t("validations.isRequired", {
                value: t("fields.password"),
              }),
              minLength: {
                value: 6,
                message: t("validations.minLength", {
                  value: t("fields.password"),
                  count: 6,
                }),
              },
            }}
          />

          <Controller
            name="keepSignedIn"
            control={form.control}
            render={({ field }) => (
              <label className="hidden cursor-pointer items-center gap-2 sm:inline-flex">
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  className="rounded-none"
                />
                <span className="text-[13px] text-muted-foreground">
                  {t("auth.keepSignedIn")}
                </span>
              </label>
            )}
          />

          <Button
            type="submit"
            disabled={loginMutation.isPending}
            className="h-10 w-full rounded-none text-[13px] font-medium"
          >
            {loginMutation.isPending && <Spinner className="mr-2 size-4" />}
            {t("auth.signIn")}
          </Button>
        </FieldGroup>
      </form>

      <div className="flex items-center gap-3">
        <div className="h-px flex-1 bg-border" />
        <span className="text-xs font-medium text-muted-foreground uppercase">
          {t("auth.orContinueWith")}
        </span>
        <div className="h-px flex-1 bg-border" />
      </div>

      <div className="grid grid-cols-2 gap-2">
        <Button
          type="button"
          variant="outline"
          onClick={() => toast.info(t("auth.uiOnlyNotice"))}
          className="h-10 gap-2 rounded-none text-[13px] font-medium"
        >
          <KeyRound className="size-4" aria-hidden="true" />
          <span>{t("auth.sso")}</span>
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() => toast.info(t("auth.uiOnlyNotice"))}
          className="h-10 gap-2 rounded-none text-[13px] font-medium"
        >
          <Code2 className="size-4" aria-hidden="true" />
          <span>{t("auth.github")}</span>
        </Button>
      </div>
    </div>
  )
}
