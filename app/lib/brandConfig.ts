export interface BrandConfig {
  id: string
  name: string
  tagline: string
  contact: {
    phone: string
    email: string
    address: string
  }
  colors: {
    primary: string
    primaryHover: string
    secondary: string
    accent: string
  }
  fonts: {
    heading: string
    body: string
  }
  theme: string
}

export const brandConfigs: Record<string, BrandConfig> = {
  default: {
    id: "default",
    name: "CliqueImóvel",
    tagline: "Encontre o Seu Imóvel Ideal",
    contact: {
      phone: "+351 210 123 456",
      email: "info@cliqueimovel.pt",
      address: "Lisboa, Portugal",
    },
    colors: {
      primary: "hsl(220, 70%, 50%)",
      primaryHover: "hsl(220, 70%, 45%)",
      secondary: "hsl(220, 14.3%, 95.9%)",
      accent: "hsl(220, 14.3%, 95.9%)",
    },
    fonts: {
      heading: "Inter",
      body: "Inter",
    },
    theme: "default",
  },
  luxury: {
    id: "luxury",
    name: "Luxury Properties",
    tagline: "Propriedades de Luxo Exclusivas",
    contact: {
      phone: "+351 210 987 654",
      email: "luxury@cliqueimovel.pt",
      address: "Cascais, Portugal",
    },
    colors: {
      primary: "hsl(47, 100%, 50%)",
      primaryHover: "hsl(47, 100%, 45%)",
      secondary: "hsl(47, 100%, 96%)",
      accent: "hsl(47, 100%, 96%)",
    },
    fonts: {
      heading: "Playfair Display",
      body: "Inter",
    },
    theme: "luxury",
  },
  modern: {
    id: "modern",
    name: "Modern Realty",
    tagline: "Imobiliário Moderno e Inovador",
    contact: {
      phone: "+351 220 456 789",
      email: "modern@cliqueimovel.pt",
      address: "Porto, Portugal",
    },
    colors: {
      primary: "hsl(142, 76%, 36%)",
      primaryHover: "hsl(142, 76%, 31%)",
      secondary: "hsl(142, 30%, 95%)",
      accent: "hsl(142, 30%, 95%)",
    },
    fonts: {
      heading: "Poppins",
      body: "Inter",
    },
    theme: "modern",
  },
  classic: {
    id: "classic",
    name: "Classic Estates",
    tagline: "Propriedades Clássicas de Prestígio",
    contact: {
      phone: "+351 210 654 321",
      email: "classic@cliqueimovel.pt",
      address: "Sintra, Portugal",
    },
    colors: {
      primary: "hsl(221, 39%, 11%)",
      primaryHover: "hsl(221, 39%, 6%)",
      secondary: "hsl(210, 40%, 96%)",
      accent: "hsl(210, 40%, 96%)",
    },
    fonts: {
      heading: "Crimson Text",
      body: "Inter",
    },
    theme: "classic",
  },
}

export function getBrandById(brandId: string): BrandConfig | null {
  return brandConfigs[brandId] || null
}

export function getCurrentBrand(): BrandConfig {
  if (typeof window !== "undefined") {
    const savedBrand = localStorage.getItem("brand-preference")
    if (savedBrand && brandConfigs[savedBrand]) {
      return brandConfigs[savedBrand]
    }
  }
  return brandConfigs.default
}

export function getAllBrands(): BrandConfig[] {
  return Object.values(brandConfigs)
}

export function applyBrand(brandId: string): void {
  const brand = getBrandById(brandId)
  if (!brand) return

  if (typeof document !== "undefined") {
    const root = document.documentElement

    // Apply brand colors as CSS custom properties
    root.style.setProperty("--brand-primary", brand.colors.primary)
    root.style.setProperty("--brand-primary-hover", brand.colors.primaryHover)
    root.style.setProperty("--brand-secondary", brand.colors.secondary)
    root.style.setProperty("--brand-accent", brand.colors.accent)

    // Store current brand
    localStorage.setItem("brand-preference", brandId)
  }
}
