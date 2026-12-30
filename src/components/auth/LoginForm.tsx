import { PHONE_COUNTRY_CODES } from "@/common/constants/app"
import { ENV_APP_NAME } from "@/common/constants/env"
import { useApp } from "@/common/hooks/useApp"
import { QK } from "@/common/libs/queryClient"
import { useAuthLogin } from "@/common/services/auth"
import { Button } from "@/components/ui/button"
import { FieldGroup } from "@/components/ui/field"
import { Spinner } from "@/components/ui/spinner"
import { useQueryClient } from "@tanstack/react-query"
import { cn } from "cn"
import { useForm } from "react-hook-form"
import { useTranslation } from "react-i18next"
import { useNavigate } from "react-router"
import { toast } from "sonner"
import {
  AuthPasswordField,
  AuthPhoneField,
  normalizePhoneCode,
  normalizePhoneNumber,
} from "./AuthFields"

interface LoginFormValues {
  countryCode: string
  phone: string
  password: string
}

/**
 * Sign-in form supporting phone number and password.
 */
export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const { setAppToken } = useApp()
  const loginMutation = useAuthLogin()

  const form = useForm<LoginFormValues>({
    defaultValues: {
      countryCode: PHONE_COUNTRY_CODES[0].value,
      phone: "",
      password: "",
    },
  })

  function onSubmit(values: LoginFormValues) {
    loginMutation.mutate(
      {
        phoneCode: normalizePhoneCode(values.countryCode),
        phoneNumber: normalizePhoneNumber(values.phone),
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
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className={cn("flex flex-col gap-4", className)}
      {...props}
    >
      <FieldGroup className="gap-4">
        <AuthPhoneField
          control={form.control}
          countryCodeName="countryCode"
          phoneName="phone"
          label={t("fields.phoneNumber")}
          id="login-phone"
        />

        <AuthPasswordField
          control={form.control}
          name="password"
          id="login-password"
          label={t("fields.password")}
          placeholder={t("placeholders.enterPassword")}
          autoComplete="current-password"
          showForgotPassword
          onForgotPassword={() => toast.info(t("auth.uiOnlyNotice"))}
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

        <Button
          type="submit"
          disabled={loginMutation.isPending}
          className="h-12 w-full text-sm font-semibold"
        >
          {loginMutation.isPending && <Spinner className="mr-2 size-4" />}
          {t("auth.signInButton", { appName: ENV_APP_NAME })}
        </Button>
      </FieldGroup>
    </form>
  )
}
