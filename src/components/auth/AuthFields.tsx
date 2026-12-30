import { Button } from "@/components/ui/button"
import { Field, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { cn } from "cn"
import { Eye, EyeOff } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import {
  Controller,
  type Control,
  type FieldValues,
  type Path,
  type RegisterOptions,
} from "react-hook-form"
import { useTranslation } from "react-i18next"
import { Link } from "react-router"

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

interface AuthEmailFieldProps<
  T extends FieldValues,
  TName extends Path<T> = Path<T>,
> {
  control: Control<T>
  name: TName
  id: string
  label: string
  placeholder?: string
  actionLabel?: string
  onAction?: () => void
  actionDisabled?: boolean
}

/**
 * Controlled work email input with optional inline action button (e.g. Send code).
 */
export function AuthEmailField<
  T extends FieldValues,
  TName extends Path<T> = Path<T>,
>({
  control,
  name,
  id,
  label,
  placeholder = "name@company.com",
  actionLabel,
  onAction,
  actionDisabled = false,
}: AuthEmailFieldProps<T, TName>) {
  const { t } = useTranslation()

  return (
    <Controller
      name={name}
      control={control}
      rules={{
        required: t("validations.isRequired", { value: label }),
        pattern: {
          value: EMAIL_REGEX,
          message: t("validations.invalidEmail"),
        },
      }}
      render={({ field, fieldState }) => (
        <Field aria-invalid={fieldState.invalid} className="gap-1">
          <FieldLabel htmlFor={id} className="text-[13px] font-medium">
            {label}
          </FieldLabel>
          <div className="flex items-stretch gap-1">
            <Input
              {...field}
              id={id}
              type="email"
              autoComplete="email"
              placeholder={placeholder}
              aria-invalid={fieldState.invalid}
              className="h-10 min-w-0 flex-1 rounded-none bg-background px-3 text-sm"
            />
            {actionLabel && onAction && (
              <Button
                type="button"
                variant="outline"
                disabled={actionDisabled}
                onClick={onAction}
                className="h-10 shrink-0 rounded-none px-3 text-[13px] font-medium whitespace-nowrap"
              >
                {actionLabel}
              </Button>
            )}
          </div>
          {fieldState.error && (
            <p className="text-xs text-destructive">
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
  forgotPasswordTo?: string
}

/**
 * Controlled password input with visibility toggle and optional Forgot password link.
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
  forgotPasswordTo,
}: AuthPasswordFieldProps<T, TName>) {
  const { t } = useTranslation()
  const [showPassword, setShowPassword] = useState(false)

  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field, fieldState }) => (
        <Field aria-invalid={fieldState.invalid} className="gap-1">
          <div className="flex items-center justify-between">
            <FieldLabel htmlFor={id} className="text-[13px] font-medium">
              {label}
            </FieldLabel>
            {forgotPasswordTo && (
              <Link
                to={forgotPasswordTo}
                className="text-xs font-medium text-primary hover:underline"
              >
                {t("auth.forgotPassword")}
              </Link>
            )}
          </div>
          <div className="relative">
            <Input
              {...field}
              id={id}
              type={showPassword ? "text" : "password"}
              autoComplete={autoComplete}
              placeholder={placeholder}
              aria-invalid={fieldState.invalid}
              className="h-10 rounded-none bg-background pr-10 pl-3 text-sm"
            />
            <button
              type="button"
              aria-label={t("auth.togglePasswordVisibility")}
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute top-0 right-0 inline-flex size-10 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
            >
              {showPassword ? (
                <EyeOff className="size-4" aria-hidden="true" />
              ) : (
                <Eye className="size-4" aria-hidden="true" />
              )}
            </button>
          </div>
          {fieldState.error && (
            <p className="text-xs text-destructive">
              {fieldState.error.message}
            </p>
          )}
        </Field>
      )}
    />
  )
}

interface AuthOtpSectionProps<
  T extends FieldValues,
  TName extends Path<T> = Path<T>,
> {
  control: Control<T>
  name: TName
  label: string
  hint: string
  resendSeconds: number
  onResend: () => void
  resendDisabled?: boolean
  ariaLabel: string
}

const OTP_LENGTH = 6

function formatCountdown(seconds: number) {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins}:${String(secs).padStart(2, "0")}`
}

/**
 * Manages the resend OTP countdown timer in seconds.
 */
export function useOtpCountdown(initialSeconds = 0) {
  const [seconds, setSeconds] = useState(initialSeconds)

  useEffect(() => {
    if (seconds <= 0) return
    const timer = window.setInterval(() => {
      setSeconds((prev) => (prev <= 1 ? 0 : prev - 1))
    }, 1000)
    return () => window.clearInterval(timer)
  }, [seconds])

  return {
    seconds,
    start: (duration = 60) => setSeconds(duration),
  }
}

/**
 * 6-digit OTP verification input box with paste, keyboard navigation, and resend timer.
 */
export function AuthOtpSection<
  T extends FieldValues,
  TName extends Path<T> = Path<T>,
>({
  control,
  name,
  label,
  hint,
  resendSeconds,
  onResend,
  resendDisabled = false,
  ariaLabel,
}: AuthOtpSectionProps<T, TName>) {
  const { t } = useTranslation()
  const inputRefs = useRef<Array<HTMLInputElement | null>>([])

  return (
    <Controller
      name={name}
      control={control}
      rules={{
        validate: (value) =>
          String(value ?? "").length === OTP_LENGTH ||
          t("validations.otpRequired"),
      }}
      render={({ field, fieldState }) => {
        const digits = String(field.value ?? "")
          .padEnd(OTP_LENGTH, " ")
          .split("")

        function updateDigit(index: number, nextChar: string) {
          const current = String(field.value ?? "")
            .replace(/\D/g, "")
            .slice(0, OTP_LENGTH)
            .split("")
          while (current.length < OTP_LENGTH) current.push("")
          current[index] = nextChar
          field.onChange(current.join(""))
        }

        function handleInputChange(index: number, rawValue: string) {
          const cleaned = rawValue.replace(/\D/g, "")
          if (!cleaned) {
            updateDigit(index, "")
            return
          }
          const digit = cleaned.slice(-1)
          updateDigit(index, digit)
          if (index < OTP_LENGTH - 1) {
            inputRefs.current[index + 1]?.focus()
          }
        }

        function handleKeyDown(
          index: number,
          event: React.KeyboardEvent<HTMLInputElement>
        ) {
          const currentVal = digits[index]?.trim() ?? ""
          if (event.key === "Backspace" && !currentVal && index > 0) {
            inputRefs.current[index - 1]?.focus()
          } else if (event.key === "ArrowLeft" && index > 0) {
            event.preventDefault()
            inputRefs.current[index - 1]?.focus()
          } else if (event.key === "ArrowRight" && index < OTP_LENGTH - 1) {
            event.preventDefault()
            inputRefs.current[index + 1]?.focus()
          }
        }

        function handlePaste(event: React.ClipboardEvent<HTMLInputElement>) {
          const pasted = event.clipboardData
            .getData("text")
            .replace(/\D/g, "")
            .slice(0, OTP_LENGTH)
          if (!pasted) return
          event.preventDefault()
          field.onChange(pasted)
          inputRefs.current[Math.min(pasted.length, OTP_LENGTH - 1)]?.focus()
        }

        return (
          <div className="flex flex-col gap-1.5 border border-border bg-muted/40 p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[13px] font-medium text-foreground">
                {label}
              </span>
              <button
                type="button"
                disabled={resendSeconds > 0 || resendDisabled}
                onClick={onResend}
                className={cn(
                  "text-xs font-medium tabular-nums",
                  resendSeconds > 0
                    ? "cursor-default text-primary"
                    : "text-primary hover:underline"
                )}
              >
                {resendSeconds > 0
                  ? t("auth.resendIn", { time: formatCountdown(resendSeconds) })
                  : t("auth.resend")}
              </button>
            </div>

            <div
              role="group"
              aria-label={ariaLabel}
              className="grid grid-cols-6 gap-1"
            >
              {Array.from({ length: OTP_LENGTH }).map((_, index) => {
                const char = digits[index]?.trim() ?? ""
                return (
                  <input
                    key={index}
                    ref={(el) => {
                      inputRefs.current[index] = el
                    }}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={char}
                    placeholder="·"
                    aria-label={`OTP digit ${index + 1}`}
                    aria-invalid={fieldState.invalid}
                    onChange={(e) => handleInputChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    onPaste={handlePaste}
                    className="h-10 w-full rounded-none border border-border bg-background text-center font-mono text-lg font-semibold text-foreground tabular-nums focus:border-primary focus:outline-none sm:h-11"
                  />
                )
              })}
            </div>

            <span className="text-xs text-muted-foreground">{hint}</span>
            {fieldState.error && (
              <p className="text-xs text-destructive">
                {fieldState.error.message}
              </p>
            )}
          </div>
        )
      }}
    />
  )
}
