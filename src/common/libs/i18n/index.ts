import i18n from "i18next"
import { initReactI18next } from "react-i18next"

import en from "@/common/libs/i18n/locales/en/translation.json"
import km from "@/common/libs/i18n/locales/km/translation.json"
import { localeKey } from "@/common/constants/app"

const resources = {
  en: {
    translation: en,
  },
  km: {
    translation: km,
  },
}

i18n.use(initReactI18next).init({
  resources,
  lng: localStorage.getItem(localeKey) || "en",
  fallbackLng: "en",

  interpolation: {
    escapeValue: false,
  },
})

export default i18n
