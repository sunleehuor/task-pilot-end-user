import { ENV_COOKIE_DOMAIN } from "../constants/env"

const COOKIE_DOMAIN = ENV_COOKIE_DOMAIN

function isSecureContextForCookie(): boolean {
  if (typeof window === "undefined") return false
  return window.isSecureContext || window.location.protocol === "https:"
}

export function getParentDomain(hostname?: string) {
  if (typeof window === "undefined") return ""
  if (COOKIE_DOMAIN) return COOKIE_DOMAIN
  const host =
    hostname || (typeof window !== "undefined" ? window.location.hostname : "")
  if (host === "localhost" || /^\d+\.\d+\.\d+\.\d+$/.test(host)) {
    return host
  }
  const parts = host.split(".")
  if (parts.length >= 2) {
    return `.${parts.slice(-2).join(".")}`
  }
  return host
}

export function getCookieOptions() {
  return {
    domain: getParentDomain(),
    path: "/",
    secure: isSecureContextForCookie(),
    sameSite: "lax",
  } as const
}
