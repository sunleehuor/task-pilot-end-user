import { PHONE_COUNTRY_CODES } from "@/common/constants/app"
import { ENV_APP_NAME } from "@/common/constants/env"
import { useApp } from "@/common/hooks/useApp"
import { QK } from "@/common/libs/queryClient"
import { useAuthRegister } from "@/common/services/auth"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"
import { useQueryClient } from "@tanstack/react-query"
import { cn } from "cn"
import { Controller, useForm } from "react-hook-form"
import { useTranslation } from "react-i18next"
import { useNavigate } from "react-router"
import { toast } from "sonner"
import {
  AuthPasswordField,
  AuthPhoneField,
  normalizePhoneCode,
  normalizePhoneNumber,
} from "./AuthFields"

interface RegisterFormValues {
  name: string
  countryCode: string
  phone: string
  password: string
  acceptTerms: boolean
}

/**
 * Create-account form supporting optional name, phone number registration,
 * password rules, and terms consent.
 */
export function RegisterForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const { setAppToken } = useApp()
  const registerMutation = useAuthRegister()

  const form = useForm<RegisterFormValues>({
    defaultValues: {
      name: "",
      countryCode: PHONE_COUNTRY_CODES[0].value,
      phone: "",
      password: "",
      acceptTerms: true,
    },
  })

  function onSubmit(values: RegisterFormValues) {
    const trimmedName = values.name.trim()
    registerMutation.mutate(
      {
        phoneCode: normalizePhoneCode(values.countryCode),
        phoneNumber: normalizePhoneNumber(values.phone),
        password: values.password,
        name: trimmedName ? trimmedName : null,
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
            <Field aria-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="register-name">
                {t("fields.fullName")}
              </FieldLabel>
              <Input
                {...field}
                id="register-name"
                type="text"
                autoComplete="name"
                placeholder={t("placeholders.fullName")}
                aria-invalid={fieldState.invalid}
                className="h-10"
              />
              {fieldState.error && (
                <p className="text-sm text-destructive">
                  {fieldState.error.message}
                </p>
              )}
            </Field>
          )}
        />

        <AuthPhoneField
          control={form.control}
          countryCodeName="countryCode"
          phoneName="phone"
          label={t("fields.mobileNumber")}
          hint={t("auth.phoneVerifyHint")}
          id="register-phone"
        />

        <AuthPasswordField
          control={form.control}
          name="password"
          id="register-password"
          label={t("fields.createPassword")}
          placeholder={t("placeholders.minPassword")}
          autoComplete="new-password"
          hint={t("auth.passwordRequirements")}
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
          name="acceptTerms"
          control={form.control}
          rules={{
            validate: (value) => value || t("validations.acceptTerms"),
          }}
          render={({ field, fieldState }) => (
            <Field aria-invalid={fieldState.invalid}>
              <label className="flex cursor-pointer items-start gap-2.5">
                <Checkbox
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  className="mt-0.5"
                />
                <span className="text-[13px] leading-snug text-muted-foreground">
                  {t("auth.termsPrefix", { appName: ENV_APP_NAME })}{" "}
                  <span className="text-foreground underline">
                    {t("auth.termsOfService")}
                  </span>{" "}
                  {t("auth.and")}{" "}
                  <span className="text-foreground underline">
                    {t("auth.privacyPolicy")}
                  </span>
                  .
                </span>
              </label>
              {fieldState.error && (
                <p className="text-sm text-destructive">
                  {fieldState.error.message}
                </p>
              )}
            </Field>
          )}
        />

        <Button
          type="submit"
          disabled={registerMutation.isPending}
          className="h-12 w-full text-sm font-semibold"
        >
          {registerMutation.isPending && <Spinner className="mr-2 size-4" />}
          {t("auth.registerPhoneButton")}
        </Button>
      </FieldGroup>
    </form>
  )
}
