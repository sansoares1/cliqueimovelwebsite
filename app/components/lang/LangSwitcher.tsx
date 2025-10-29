"use client"

import { usePathname, useRouter } from "next/navigation"
import { locales, type Locale } from "../../lib/i18n/locales"
import { getPathWithoutLocale, getLocalizedPath } from "../../lib/i18n/paths"
import { useI18n } from "./LangProvider"

const languageNames = {
  en: "English",
  pt: "Português",
  es: "Español",
}

export function LangSwitcher() {
  const { locale } = useI18n()
  const pathname = usePathname()
  const router = useRouter()

  const handleLanguageChange = (newLocale: Locale) => {
    const pathWithoutLocale = getPathWithoutLocale(pathname)
    const newPath = getLocalizedPath(pathWithoutLocale, newLocale)
    router.push(newPath)
  }

  return (
    <div className="relative">
      <select
        value={locale}
        onChange={(e) => handleLanguageChange(e.target.value as Locale)}
        className="bg-white border border-gray-300 rounded-md px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        {locales.map((loc) => (
          <option key={loc} value={loc}>
            {languageNames[loc]}
          </option>
        ))}
      </select>
    </div>
  )
}
