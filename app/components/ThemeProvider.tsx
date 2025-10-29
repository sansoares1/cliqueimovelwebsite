"use client"

import { createContext, useContext, useState, useEffect } from "react"
import { ThemeProvider as NextThemesProvider } from "next-themes"
import type { ThemeProviderProps } from "next-themes"

interface Brand {
  name: string
  logo?: string
  tagline?: string
  contact?: {
    phone?: string
    email?: string
  }
  ami?: string
  features?: {
    darkMode?: boolean
  }
}

interface ThemeContextType {
  theme: "light" | "dark"
  setTheme: (theme: "light" | "dark") => void
  brand: Brand | null
  setBrand: (brand: Brand) => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  const [theme, setTheme] = useState<"light" | "dark">("light")
  const [brand, setBrand] = useState<Brand | null>({
    name: "CliqueImóvel",
    tagline: "Encontre o seu imóvel ideal",
    contact: {
      phone: "+351 21 123 4567",
      email: "info@cliqueimovel.pt",
    },
    ami: "AMI 12345",
    features: {
      darkMode: true,
    },
  })

  useEffect(() => {
    const root = window.document.documentElement
    root.classList.remove("light", "dark")
    root.classList.add(theme)
  }, [theme])

  return <NextThemesProvider {...props}>{children}</NextThemesProvider>
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider")
  }
  return context
}
