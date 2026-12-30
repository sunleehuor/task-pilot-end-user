import {
  useAuthEmailResendOtp,
  useAuthForgotPassword,
  useAuthResetPassword,
} from "@/common/services/auth"
import { OTP_PURPOSE } from "@/common/types/auth"
import { Button } from "@/components/ui/button"
import { FieldGroup } from "@/components/ui/field"
import { Spinner } from "@/components/ui/spinner"
import { cn } from "cn"
import { useForm } from "react-hook-form"
import { useTranslation } from "react-i18next"
import { useNavigate } from "react-router"
import { toast } from "sonner"
import {
  AuthEmailField,
  AuthOtpSection,
  AuthPasswordField,
  useOtpCountdown,
} from "./AuthFields"

interface ForgotPasswordFormValues {
  email: string
  otp: string
  newPassword: string
  confirmPassword: string
}

/**
 * Forgot-password form integrated with forgot-password, resend OTP, and reset-password endpoints.
 */
export function ForgotPasswordForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const countdown = useOtpCountdown(0)

  const forgotMutation = useAuthForgotPassword()
  const resendMutation = useAuthEmailResendOtp()
  const resetMutation = useAuthResetPassword()

  const form = useForm<ForgotPasswordFormValues>({
    defaultValues: {
      email: "",
      otp: "",
      newPassword: "",
      confirmPassword: "",
    },
  })

  async function handleSendCode() {
    const valid = await form.trigger("email")
    if (!valid) return

    forgotMutation.mutate(
      { email: form.getValues("email").trim() },
      {
        onSuccess: (res) => {
          countdown.start(60)
          toast.success(res.message)
        },
        onError: (err) => {
          toast.error(err.message)
        },
      }
    )
  }

  async function handleResendCode() {
    const valid = await form.trigger("email")
    if (!valid) return

    resendMutation.mutate(
      {
        email: form.getValues("email").trim(),
        purpose: OTP_PURPOSE.FORGOT_PASSWORD,
      },
      {
        onSuccess: (res) => {
          countdown.start(60)
          toast.success(res.message)
        },
        onError: (err) => {
          countdown.start(0)
          toast.error(err.message)
        },
      }
    )
  }

  function onSubmit(values: ForgotPasswordFormValues) {
    resetMutation.mutate(
      {
        email: values.email.trim(),
        otp: values.otp,
        newPassword: values.newPassword,
      },
      {
        onSuccess: (res) => {
          toast.success(res.message)
          navigate("/login", { replace: true })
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
      className={cn("flex flex-col gap-3", className)}
      {...props}
    >
      <FieldGroup className="gap-3">
        <AuthEmailField
          control={form.control}
          name="email"
          id="forgot-email"
          label={t("fields.workEmail")}
          actionLabel={t("auth.sendCode")}
          actionDisabled={forgotMutation.isPending || resendMutation.isPending}
          onAction={handleSendCode}
        />

        <AuthOtpSection
          control={form.control}
          name="otp"
          label={t("auth.otpRecoveryLabel")}
          hint={t("auth.otpExpiresHint")}
          resendSeconds={countdown.seconds}
          resendDisabled={resendMutation.isPending || forgotMutation.isPending}
          onResend={handleResendCode}
          ariaLabel={t("auth.otpRecoveryLabel")}
        />

        <AuthPasswordField
          control={form.control}
          name="newPassword"
          id="forgot-new-password"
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
          id="forgot-confirm-password"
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

        <Button
          type="submit"
          disabled={resetMutation.isPending}
          className="h-10 w-full rounded-none text-[13px] font-medium"
        >
          {resetMutation.isPending && <Spinner className="mr-2 size-4" />}
          {t("auth.resetPassword")}
        </Button>
      </FieldGroup>
    </form>
  )
}
