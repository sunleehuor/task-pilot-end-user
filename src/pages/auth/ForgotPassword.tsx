import { AuthPortal } from "@/components/auth/AuthPortal"
import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm"
import { ArrowLeft } from "lucide-react"
import { useTranslation } from "react-i18next"
import { Link } from "react-router"

export default function ForgotPasswordPage() {
  const { t } = useTranslation()

  return (
    <AuthPortal
      title={t("auth.forgotHeading")}
      subtitle={t("auth.forgotSubheading")}
      footer={
        <Link
          to="/login"
          className="inline-flex items-center gap-1 text-[13px] font-medium text-primary hover:underline"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          <span>{t("auth.backToSignIn")}</span>
        </Link>
      }
    >
      <ForgotPasswordForm />
    </AuthPortal>
  )
}
