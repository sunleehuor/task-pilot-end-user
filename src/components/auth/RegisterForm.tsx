import { useApp } from "@/common/hooks/useApp"
import { QK } from "@/common/libs/queryClient"
import {
  useAuthEmailRegister,
  useAuthEmailResendOtp,
  useAuthEmailVerifyOtp,
} from "@/common/services/auth"
import { OTP_PURPOSE } from "@/common/types/auth"
import { Button } from "@/components/ui/button"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"
import { useQueryClient } from "@tanstack/react-query"
import { cn } from "cn"
import { Controller, useForm, useWatch } from "react-hook-form"
import { useTranslation } from "react-i18next"
import { useNavigate } from "react-router"
import { toast } from "sonner"
import {
  AuthEmailField,
  AuthOtpSection,
  AuthPasswordField,
  useOtpCountdown,
} from "./AuthFields"

interface RegisterFormValues {
  name: string
  email: string
  otp: string
  password: string
}

/**
 * Registration form integrated with email OTP send, resend, and verification endpoints.
 */
export function RegisterForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const { setAppToken } = useApp()
  const countdown = useOtpCountdown(0)

  const registerMutation = useAuthEmailRegister()
  const verifyMutation = useAuthEmailVerifyOtp()
  const resendMutation = useAuthEmailResendOtp()

  const form = useForm<RegisterFormValues>({
    defaultValues: {
      name: "",
      email: "",
      otp: "",
      password: "",
    },
  })

  const watchedEmail = useWatch({ control: form.control, name: "email" })
  const emailValue = watchedEmail.trim() || "name@company.com"

  async function handleSendCode() {
    const valid = await form.trigger(["name", "email", "password"])
    if (!valid) return

    const values = form.getValues()
    const trimmedName = values.name.trim()
    registerMutation.mutate(
      {
        email: values.email.trim(),
        password: values.password,
        name: trimmedName ? trimmedName : null,
      },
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
        purpose: OTP_PURPOSE.REGISTER,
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

  function onSubmit(values: RegisterFormValues) {
    verifyMutation.mutate(
      {
        email: values.email.trim(),
        otp: values.otp,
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
      className={cn("flex flex-col gap-3", className)}
      {...props}
    >
      <FieldGroup className="gap-3">
        <Controller
          name="name"
          control={form.control}
          rules={{
            validate: (value) => {
              const trimmed = value.trim()
              if (!trimmed) return true
              if (trimmed.length < 3) {
                return t("validations.minLength", {
                  value: t("fields.fullName"),
                  count: 3,
                })
              }
              if (trimmed.length > 50) {
                return t("validations.maxLength", {
                  value: t("fields.fullName"),
                  count: 50,
                })
              }
              return true
            },
          }}
          render={({ field, fieldState }) => (
            <Field aria-invalid={fieldState.invalid} className="gap-1">
              <FieldLabel
                htmlFor="register-name"
                className="text-[13px] font-medium"
              >
                {t("fields.fullName")}
              </FieldLabel>
              <Input
                {...field}
                id="register-name"
                type="text"
                autoComplete="name"
                placeholder={t("placeholders.fullName")}
                aria-invalid={fieldState.invalid}
                className="h-10 rounded-none bg-background px-3 text-sm"
              />
              {fieldState.error && (
                <p className="text-xs text-destructive">
                  {fieldState.error.message}
                </p>
              )}
            </Field>
          )}
        />

        <AuthEmailField
          control={form.control}
          name="email"
          id="register-email"
          label={t("fields.workEmail")}
          actionLabel={t("auth.sendCode")}
          actionDisabled={
            registerMutation.isPending || resendMutation.isPending
          }
          onAction={handleSendCode}
        />

        <AuthOtpSection
          control={form.control}
          name="otp"
          label={t("auth.otpLabel")}
          hint={t("auth.otpHint", { email: emailValue })}
          resendSeconds={countdown.seconds}
          resendDisabled={
            resendMutation.isPending || registerMutation.isPending
          }
          onResend={handleResendCode}
          ariaLabel={t("auth.otpLabel")}
        />

        <AuthPasswordField
          control={form.control}
          name="password"
          id="register-password"
          label={t("fields.password")}
          placeholder={t("placeholders.minPassword")}
          autoComplete="new-password"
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
          disabled={verifyMutation.isPending}
          className="h-10 w-full rounded-none text-[13px] font-medium"
        >
          {verifyMutation.isPending && <Spinner className="mr-2 size-4" />}
          {t("auth.createAccount")}
        </Button>
      </FieldGroup>
    </form>
  )
}
