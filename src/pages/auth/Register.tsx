import { ENV_APP_NAME } from "@/common/constants/env"
import { AuthPortal } from "@/components/auth/AuthPortal"
import { RegisterForm } from "@/components/auth/RegisterForm"
import { useTranslation } from "react-i18next"
import { Link } from "react-router"

export default function RegisterPage() {
  const { t } = useTranslation()
  const appName = ENV_APP_NAME || "Task Pilot"

  return (
    <AuthPortal
      title={t("auth.registerHeading")}
      subtitle={t("auth.registerSubheadingEmail", { appName })}
      footer={
        <p className="text-[13px] text-muted-foreground">
          {t("auth.alreadyHaveAccount")}{" "}
          <Link
            to="/login"
            className="text-[13px] font-medium text-primary hover:underline"
          >
            {t("auth.signIn")}
          </Link>
        </p>
      }
    >
      <RegisterForm />
    </AuthPortal>
  )
}
