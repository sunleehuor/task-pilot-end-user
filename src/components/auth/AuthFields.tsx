import { PHONE_COUNTRY_CODES } from "@/common/constants/app"
import { Button } from "@/components/ui/button"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Eye, EyeOff, Lock } from "lucide-react"
import { useState } from "react"
import {
  Controller,
  type Control,
  type FieldValues,
  type Path,
  type RegisterOptions,
} from "react-hook-form"
import { useTranslation } from "react-i18next"

interface AuthPhoneFieldProps<
  T extends FieldValues,
  TCountryName extends Path<T> = Path<T>,
  TPhoneName extends Path<T> = Path<T>,
> {
  control: Control<T>
  countryCodeName: TCountryName
  phoneName: TPhoneName
  label: string
  hint?: string
  id: string
}

export function normalizePhoneCode(code: string) {
  return code.replace(/^\+/, "").trim()
}

export function normalizePhoneNumber(phone: string) {
  return phone.replace(/[\s-]/g, "")
}

/**
 * Controlled country-code selector and phone number input
 * used by both Sign In and Create Account forms.
 */
export function AuthPhoneField<
  T extends FieldValues,
  TCountryName extends Path<T> = Path<T>,
  TPhoneName extends Path<T> = Path<T>,
>({
  control,
  countryCodeName,
  phoneName,
  label,
  hint,
  id,
}: AuthPhoneFieldProps<T, TCountryName, TPhoneName>) {
  const { t } = useTranslation()

  return (
    <Controller
      name={phoneName}
      control={control}
      rules={{
        required: t("validations.isRequired", { value: label }),
        validate: (value) =>
          /^[0-9]{6,12}$/.test(normalizePhoneNumber(String(value ?? ""))) ||
          t("validations.invalidPhoneNumber"),
      }}
      render={({ field, fieldState }) => (
        <Field aria-invalid={fieldState.invalid}>
          <FieldLabel htmlFor={id}>{label}</FieldLabel>
          <div className="grid grid-cols-[96px_1fr] gap-1.5">
            <Controller
              name={countryCodeName}
              control={control}
              render={({ field: codeField }) => (
                <Select
                  value={codeField.value}
                  onValueChange={codeField.onChange}
                >
                  <SelectTrigger
                    aria-label={t("auth.countryCodeAria")}
                    className="h-full! w-full bg-muted px-2.5 font-mono text-sm tabular-nums"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {PHONE_COUNTRY_CODES.map((item) => (
                      <SelectItem
                        key={item.value}
                        value={item.value}
                        className="font-mono text-sm tabular-nums"
                      >
                        {item.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            <Input
              {...field}
              id={id}
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              placeholder={t("placeholders.phoneNumber")}
              aria-invalid={fieldState.invalid}
              className="h-10 font-mono text-sm tabular-nums"
            />
          </div>
          {hint && <p className="text-[13px] text-muted-foreground">{hint}</p>}
          {fieldState.error && (
            <p className="text-sm text-destructive">
              {fieldState.error.message}
            </p>
          )}
        </Field>
      )}
    />
  )
}

interface AuthPasswordFieldProps<
  T extends FieldValues,
  TName extends Path<T> = Path<T>,
> {
  control: Control<T>
  name: TName
  id: string
  label: string
  placeholder: string
  autoComplete: string
  rules?: RegisterOptions<T, TName>
  hint?: string
  showForgotPassword?: boolean
  onForgotPassword?: () => void
}

/**
 * Password input with leading lock icon, visibility toggle, and optional forgot-password action.
 */
export function AuthPasswordField<
  T extends FieldValues,
  TName extends Path<T> = Path<T>,
>({
  control,
  name,
  id,
  label,
  placeholder,
  autoComplete,
  rules,
  hint,
  showForgotPassword = false,
  onForgotPassword,
}: AuthPasswordFieldProps<T, TName>) {
  const { t } = useTranslation()
  const [showPassword, setShowPassword] = useState(false)

  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field, fieldState }) => (
        <Field aria-invalid={fieldState.invalid}>
          <div className="flex items-center justify-between">
            <FieldLabel htmlFor={id}>{label}</FieldLabel>
            {showForgotPassword && (
              <button
                type="button"
                onClick={onForgotPassword}
                className="text-xs font-medium text-primary hover:underline"
              >
                {t("auth.forgotPassword")}
              </button>
            )}
          </div>
          <div className="relative flex items-center">
            <Lock
              className="pointer-events-none absolute left-3 size-4 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              {...field}
              id={id}
              type={showPassword ? "text" : "password"}
              autoComplete={autoComplete}
              placeholder={placeholder}
              aria-invalid={fieldState.invalid}
              className="h-10 pr-11 pl-9"
            />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={t("auth.togglePasswordVisibility")}
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-1 size-9 text-muted-foreground hover:text-foreground"
            >
              {showPassword ? (
                <EyeOff className="size-4" aria-hidden="true" />
              ) : (
                <Eye className="size-4" aria-hidden="true" />
              )}
            </Button>
          </div>
          {hint && <p className="text-[13px] text-muted-foreground">{hint}</p>}
          {fieldState.error && (
            <p className="text-sm text-destructive">
              {fieldState.error.message}
            </p>
          )}
        </Field>
      )}
    />
  )
}
