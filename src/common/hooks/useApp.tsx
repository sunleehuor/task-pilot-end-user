"use client"

import {
  APP_ACCESS_TOKEN,
  APP_COLUMN_SIZING,
  APP_COLUMN_SORTING,
  APP_REFRESH_TOKEN,
  APP_ROUTE_HISTORY,
  APP_STORE,
  localeKey,
} from "@/common/constants/app"
import { getCookieOptions } from "@/common/libs/cookie"
import Cookies from "js-cookie"
import type { IAUthLoginRes } from "../types/auth"
import type { i18n } from "i18next"

export function useApp() {
  function setAppToken(token: IAUthLoginRes, expiredAt: Date) {
    Cookies.set(APP_ACCESS_TOKEN, token.accessToken, {
      ...getCookieOptions(),
      expires: expiredAt,
    })
    Cookies.set(APP_REFRESH_TOKEN, token.refreshToken, {
      ...getCookieOptions(),
      expires: expiredAt,
    })
  }

  function clearToken() {
    Cookies.remove(APP_ACCESS_TOKEN, {
      ...getCookieOptions(),
    })
    Cookies.remove(APP_REFRESH_TOKEN, {
      ...getCookieOptions(),
    })
  }

  function getAppAccessToken() {
    if (typeof window === "undefined") return undefined
    return Cookies.get(APP_ACCESS_TOKEN)
  }

  function getAppRefreshToken() {
    if (typeof window === "undefined") return undefined
    return Cookies.get(APP_REFRESH_TOKEN)
  }

  function clearAll() {
    console.info("Clearing all cookies.")
    Cookies.remove(APP_ACCESS_TOKEN, {
      ...getCookieOptions(),
    })
    Cookies.remove(APP_REFRESH_TOKEN, {
      ...getCookieOptions(),
    })
    localStorage.removeItem(APP_ROUTE_HISTORY)
    localStorage.removeItem(APP_STORE)
    localStorage.removeItem(APP_COLUMN_SIZING)
    localStorage.removeItem(APP_COLUMN_SORTING)
  }

  function logout(forceToLogin: boolean = true) {
    clearAll()
    if (forceToLogin && typeof window !== "undefined") {
      window.location.href = "/login"
    }
  }

  function changeLocaleState(language: string) {
    localStorage.setItem(localeKey, language)
  }

  function changeLocale(instance: i18n, language: string) {
    instance.changeLanguage(language)
    changeLocaleState(language)
  }

  return {
    clearToken,
    setAppToken,
    getAppAccessToken,
    getAppRefreshToken,
    clearAll,
    logout,
    changeLocale,
  }
}
