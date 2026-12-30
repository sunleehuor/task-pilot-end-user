import { useQueryClient } from "@tanstack/react-query"
import { useEffect } from "react"
import { useNavigate } from "react-router"
import { toast } from "sonner"
import { useApp } from "../hooks/useApp"
import type { IBaseErrorResponse } from "../types/request"

export default function GlobalQueryErrorHandler() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()
  const { logout } = useApp()

  useEffect(() => {
    const unsubscribe = queryClient.getQueryCache().subscribe((event) => {
      if (event.type !== "updated" || event.action.type !== "error") {
        return
      }

      const error = event.query.state.error as any
      const baseError = error as IBaseErrorResponse
      const isNoInternetError = error?.name === "NetworkError"
      if (isNoInternetError) return

      const isUnauthorized = baseError?.error === "UNAUTHORIZED"

      if (isUnauthorized) {
        toast.error(baseError.message)
        logout(false)

        setTimeout(() => {
          navigate("/login", {
            replace: true,
          })
        }, 500)
      }
    })

    return unsubscribe
  }, [queryClient, toast, logout])

  return null
}
