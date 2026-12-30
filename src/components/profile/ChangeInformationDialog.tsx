import { QK } from "@/common/libs/queryClient"
import { cn } from "@/common/libs/utils"
import { useEndUserUpdateProfile } from "@/common/services/endUser"
import type { IProfile } from "@/common/types/profile"
import type { IBaseResponse } from "@/common/types/request"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Spinner } from "@/components/ui/spinner"
import { useQueryClient } from "@tanstack/react-query"
import { CalendarIcon, X } from "lucide-react"
import { useEffect, useState } from "react"
import { Controller, useForm } from "react-hook-form"
import { useTranslation } from "react-i18next"
import { toast } from "sonner"

interface ChangeInformationDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  profile?: IProfile
}

interface ChangeInfoFormValues {
  name: string
  dob: string
}

function formatDateToIso(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  return `${year}-${month}-${day}`
}

function parseIsoDate(iso?: string | null): Date | undefined {
  if (!iso) return undefined
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso)
  if (!match) return undefined
  const date = new Date(
    Number(match[1]),
    Number(match[2]) - 1,
    Number(match[3])
  )
  return Number.isNaN(date.getTime()) ? undefined : date
}

function getStartOfToday(): Date {
  const now = new Date()
  now.setHours(0, 0, 0, 0)
  return now
}

function formatPhoneDisplay(profile?: IProfile): string {
  if (!profile) return ""
  if (!profile.phoneCode || !profile.phoneNumber) {
    return profile.email ?? ""
  }
  const prefix = profile.phoneCode.startsWith("+")
    ? profile.phoneCode
    : `+${profile.phoneCode}`
  return `${prefix} ${profile.phoneNumber}`
}

/**
 * Dialog for updating the user's display name and date of birth via PUT /api/v1/end-user/profile.
 */
export function ChangeInformationDialog({
  open,
  onOpenChange,
  profile,
}: ChangeInformationDialogProps) {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const updateProfileMutation = useEndUserUpdateProfile()
  const [dobPopoverOpen, setDobPopoverOpen] = useState(false)

  const form = useForm<ChangeInfoFormValues>({
    defaultValues: {
      name: profile?.name ?? "",
      dob: profile?.dob ?? "",
    },
  })

  useEffect(() => {
    if (open) {
      form.reset({
        name: profile?.name ?? "",
        dob: profile?.dob ?? "",
      })
    }
  }, [open, profile, form])

  function onSubmit(values: ChangeInfoFormValues) {
    const trimmedName = values.name.trim()
    updateProfileMutation.mutate(
      {
        name: trimmedName.length > 0 ? trimmedName : null,
        dob: values.dob || null,
      },
      {
        onSuccess: (res) => {
          queryClient.setQueryData<IBaseResponse<IProfile>>(
            [QK.AUTH, "me"],
            (prev) => (prev ? { ...prev, data: res.data } : res)
          )
          toast.success(res.message)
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
            {t("profile.changeInfo")}
          </DialogTitle>
        </DialogHeader>

        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-4"
        >
          <FieldGroup className="gap-3">
            <Controller
              name="name"
              control={form.control}
              rules={{
                validate: (value) => {
                  const trimmed = value.trim()
                  if (!trimmed) return true
                  if (trimmed.length < 3 || trimmed.length > 50) {
                    return t("validations.invalidNameLength", {
                      value: t("fields.name"),
                      min: 3,
                      max: 50,
                    })
                  }
                  return true
                },
              }}
              render={({ field, fieldState }) => (
                <Field aria-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="profile-info-name">
                    {t("fields.name")}
                  </FieldLabel>
                  <Input
                    {...field}
                    id="profile-info-name"
                    type="text"
                    autoComplete="name"
                    placeholder={t("placeholders.fullName")}
                    aria-invalid={fieldState.invalid}
                    className="h-11"
                  />
                  {fieldState.error && (
                    <p className="text-sm text-destructive">
                      {fieldState.error.message}
                    </p>
                  )}
                </Field>
              )}
            />

            <Controller
              name="dob"
              control={form.control}
              rules={{
                validate: (value) => {
                  if (!value) return true
                  const parsed = parseIsoDate(value)
                  if (!parsed || parsed >= getStartOfToday()) {
                    return t("validations.dateMustBeInPast", {
                      value: t("fields.dob"),
                    })
                  }
                  return true
                },
              }}
              render={({ field, fieldState }) => {
                const selectedDate = parseIsoDate(field.value)
                const today = getStartOfToday()
                return (
                  <Field aria-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="profile-info-dob">
                      {t("fields.dob")}
                    </FieldLabel>
                    <div className="flex items-center gap-1.5">
                      <Popover
                        open={dobPopoverOpen}
                        onOpenChange={setDobPopoverOpen}
                      >
                        <PopoverTrigger
                          render={
                            <Button
                              id="profile-info-dob"
                              type="button"
                              variant="outline"
                              aria-invalid={fieldState.invalid}
                              className={cn(
                                "h-11 flex-1 justify-between px-3 font-mono text-sm font-normal tabular-nums",
                                !field.value && "text-muted-foreground"
                              )}
                            />
                          }
                        >
                          <span>
                            {field.value || t("placeholders.selectDate")}
                          </span>
                          <CalendarIcon
                            className="size-4 text-muted-foreground"
                            aria-hidden="true"
                          />
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            captionLayout="dropdown"
                            selected={selectedDate}
                            defaultMonth={selectedDate}
                            disabled={(date) => date >= today}
                            onSelect={(date) => {
                              field.onChange(date ? formatDateToIso(date) : "")
                              setDobPopoverOpen(false)
                            }}
                          />
                        </PopoverContent>
                      </Popover>
                      {field.value && (
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          aria-label={t("common.cancel")}
                          onClick={() => field.onChange("")}
                          className="size-11 shrink-0 text-muted-foreground hover:text-foreground"
                        >
                          <X className="size-4" aria-hidden="true" />
                        </Button>
                      )}
                    </div>
                    {fieldState.error && (
                      <p className="text-sm text-destructive">
                        {fieldState.error.message}
                      </p>
                    )}
                  </Field>
                )
              }}
            />

            <Field>
              <FieldLabel htmlFor="profile-info-phone">
                {t("fields.phoneNumber")}
              </FieldLabel>
              <Input
                id="profile-info-phone"
                type="tel"
                value={formatPhoneDisplay(profile)}
                readOnly
                disabled
                className="h-11 font-mono text-sm tabular-nums"
              />
            </Field>
          </FieldGroup>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <Button
              type="button"
              variant="secondary"
              className="h-11"
              disabled={updateProfileMutation.isPending}
              onClick={() => onOpenChange(false)}
            >
              {t("common.cancel")}
            </Button>
            <Button
              type="submit"
              className="h-11"
              disabled={updateProfileMutation.isPending}
            >
              {updateProfileMutation.isPending && (
                <Spinner className="mr-2 size-4" />
              )}
              {t("common.save")}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
