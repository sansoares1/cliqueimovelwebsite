import type React from "react"
import { Inter } from "next/font/google"
import "@/app/globals.css"
import { locales, type Locale, defaultLocale } from "@/app/lib/i18n/locales"
import { LangProvider } from "@/app/components/lang/LangProvider"

const inter = Inter({ subsets: ["latin"] })

export async function generateStaticParams() {
  return locales.map((locale) => ({ lang: locale }))
}

interface RootLayoutProps {
  children: React.ReactNode
  params: Promise<{ lang: Locale }> | { lang: Locale }
}

export default async function LocaleLayout({ children, params }: RootLayoutProps) {
  const resolvedParams = await Promise.resolve(params)
  const lang = resolvedParams.lang || defaultLocale

  // Validate that the lang is a valid locale, if not use default
  const validLang = locales.includes(lang) ? lang : defaultLocale

  return (
    <html lang={validLang} suppressHydrationWarning>
      <body className={inter.className}>
        <LangProvider lang={validLang}>{children}</LangProvider>
      </body>
    </html>
  )
}
