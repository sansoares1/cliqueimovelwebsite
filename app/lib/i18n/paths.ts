import { locales, type Locale } from "./locales"

export function getLocalizedPath(path: string, locale: Locale): string {
  // Remove leading slash if present
  const cleanPath = path.startsWith("/") ? path.slice(1) : path

  // If it's the default locale (pt), don't add locale prefix
  if (locale === "pt") {
    return `/${cleanPath}`
  }

  // For other locales, add the locale prefix
  return `/${locale}/${cleanPath}`
}

export function getPathWithoutLocale(path: string): string {
  const segments = path.split("/").filter(Boolean)

  // If first segment is a locale, remove it
  if (segments.length > 0 && locales.includes(segments[0] as Locale)) {
    return "/" + segments.slice(1).join("/")
  }

  return path
}

export function getLocaleFromPath(path: string): Locale {
  const segments = path.split("/").filter(Boolean)

  if (segments.length > 0 && locales.includes(segments[0] as Locale)) {
    return segments[0] as Locale
  }

  return "pt" // default locale
}
