export const APP_ACCESS_TOKEN = "auth-access-token"
export const APP_REFRESH_TOKEN = "auth-refresh-token"
export type supportLangType = "en" | "km"
export const supportLang: supportLangType[] = ["en", "km"]
export const defaultLang = "en"
export const localeKey = "LOCALE_KEY"
export const DEFAULT_LIMIT = 20
export const DEFAULT_ROW_PER_PAGES = [20, 50, 100]
export const DEBOUNCE_TIMER = 300
export const APP_ROUTE_HISTORY = "app-router"
export const APP_STORE = "app-store"
export const APP_COLUMN_SIZING = "app-column-sizing"
export const APP_COLUMN_SORTING = "app-column-sorting"
export const APP_COLUMN_VISIBILITY = "app-column-visibility"
export const PHONE_COUNTRY_CODES = [
  { value: "+855", label: "KH +855" },
] as const
