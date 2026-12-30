import { useEffect, useState } from "react"
import { Outlet, useLocation, useNavigate } from "react-router"
import { toast } from "sonner"
import { useApp } from "../hooks/useApp"
import { useAuthMe } from "../services/auth"
import SplashPage from "@/pages/Splash"
import { ENV_APP_NAME } from "../constants/env"
import GlobalQueryErrorHandler from "./GlobalQueryErrorHandler"

export default function GuardProvider() {
  const [isShowSplash, setShowSplash] = useState(true)

  const { clearAll } = useApp()
  const { data, error, isPending } = useAuthMe(true)

  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    if (isPending) return

    const isAuthenticated = !!data?.data && !error?.message
    const isPublicPath =
      location.pathname === "/login" ||
      location.pathname === "/register" ||
      location.pathname === "/forgot-password"

    if (isAuthenticated) {
      if (isPublicPath) navigate("/", { replace: true })
    } else if (error?.message) {
      clearAll()
      if (data?.data) toast.error(error?.message ?? "Authentication required")

      if (!isPublicPath) navigate("/login", { replace: true })
    }

    const timer = setTimeout(() => setShowSplash(false), 300)
    return () => clearTimeout(timer)
  }, [data, error?.path, isPending])

  if (isShowSplash) return <SplashPage />
  return (
    <>
      <title>{ENV_APP_NAME}</title>
      <GlobalQueryErrorHandler />
      <Outlet />
    </>
  )
}
