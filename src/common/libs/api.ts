// lib/api.ts
import { defaultLang, localeKey } from "@/common/constants/app"
import { useApp } from "@/common/hooks/useApp"
import ky from "ky"
import { ENV_API_URL } from "../constants/env"
import type { IAUthLoginRes, IAuthRefreshForm } from "../types/auth"
import type { IBaseResponse } from "../types/request"

export const REFRESH_TOKEN_IGNORE_ROUTER = [
  "/api/v1/auth/login",
  "/api/v1/auth/email/",
  "/api/v1/auth/refresh",
]

export const refreshApi = ky.create({
  prefix: ENV_API_URL + "/api",
  retry: 0,
})
export const api = ky.create({
  prefix: ENV_API_URL + "/api",
  retry: 0,
  hooks: {
    beforeRequest: [
      (request) => {
        const { getAppAccessToken } = useApp()
        const token = typeof window !== "undefined" ? getAppAccessToken() : null

        if (token) {
          request.request.headers.set("Authorization", `Bearer ${token}`)
        }
        const locale =
          typeof window !== "undefined"
            ? localStorage.getItem(localeKey) || defaultLang
            : defaultLang
        request.request.headers.set("Accept-Language", locale)

        const method = request.request.method
        if (
          !["GET", "HEAD"].includes(method) &&
          !request.request.headers.get("Content-Type")
        ) {
          request.request.headers.set(
            "Content-Type",
            "application/x-www-form-urlencoded"
          )
        }
      },
    ],

    afterResponse: [
      async (response) => {
        const { getAppRefreshToken, setAppToken, clearAll } = useApp()
        // Global error logging (optional)
        if (!response.response.ok) {
          // Invalid token

          const isValid = REFRESH_TOKEN_IGNORE_ROUTER.some((d) =>
            response.request.url.includes(d)
          )
          if (response.response.status == 401 && !isValid) {
            try {
              const res = await refreshApi
                .post("/v1/auth/refresh", {
                  json: {
                    refreshToken: getAppRefreshToken() ?? "",
                  } as IAuthRefreshForm,
                })
                .json<IBaseResponse<IAUthLoginRes>>()
              setAppToken(res.data, new Date(Date.now() + res.data.expiredIn))
            } catch {
              clearAll()
            }
          }

          const res = await response.response.json()
          if (!res) {
            const text = await response.response.text()
            throw new Error(text || "Something went wrong")
          }
          throw res
        }
      },
    ],
  },
})
