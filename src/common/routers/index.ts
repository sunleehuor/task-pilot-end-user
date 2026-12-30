import App from "@/App"
import { AuthenticatedLayout } from "@/components/layout/AuthenticatedLayout"
import ForgotPasswordPage from "@/pages/auth/ForgotPassword"
import LoginPage from "@/pages/auth/Login"
import RegisterPage from "@/pages/auth/Register"
import HomePage from "@/pages/Home"
import ProfilePage from "@/pages/Profile"
import { createBrowserRouter } from "react-router"

const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      {
        Component: AuthenticatedLayout,
        children: [
          {
            path: "/",
            Component: HomePage,
          },
          {
            path: "/profile",
            Component: ProfilePage,
          },
        ],
      },
      {
        path: "/login",
        Component: LoginPage,
      },
      {
        path: "/register",
        Component: RegisterPage,
      },
      {
        path: "/forgot-password",
        Component: ForgotPasswordPage,
      },
    ],
  },
])

export default router
