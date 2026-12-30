import { ENV_APP_NAME } from "@/common/constants/env"
import { AuthPortal } from "@/components/auth/AuthPortal"
import { LoginForm } from "@/components/auth/LoginForm"
import { useTranslation } from "react-i18next"
import { Link } from "react-router"

export default function LoginPage() {
  const { t } = useTranslation()
  const appName = ENV_APP_NAME || "Task Pilot"

  return (
    <AuthPortal
      title={t("auth.loginHeading", { appName })}
      subtitle={t("auth.loginSubheading")}
      footer={
        <p className="text-[13px] text-muted-foreground">
          {t("auth.newToApp", { appName })}{" "}
          <Link
            to="/register"
            className="text-[13px] font-medium text-primary hover:underline"
          >
            {t("auth.createAccount")}
          </Link>
        </p>
      }
    >
      <LoginForm />
    </AuthPortal>
  )
}
