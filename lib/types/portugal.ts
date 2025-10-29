// Portuguese Districts (Distritos)
export const PORTUGUESE_DISTRICTS = [
  "Aveiro",
  "Beja",
  "Braga",
  "Bragança",
  "Castelo Branco",
  "Coimbra",
  "Évora",
  "Faro",
  "Guarda",
  "Leiria",
  "Lisboa",
  "Portalegre",
  "Porto",
  "Santarém",
  "Setúbal",
  "Viana do Castelo",
  "Vila Real",
  "Viseu",
  "Região Autónoma dos Açores",
  "Região Autónoma da Madeira",
] as const

// Lisboa Municipalities (Concelhos)
export const LISBOA_CONCELHOS = [
  "Alenquer",
  "Amadora",
  "Arruda dos Vinhos",
  "Azambuja",
  "Cadaval",
  "Cascais",
  "Lisboa",
  "Loures",
  "Lourinhã",
  "Mafra",
  "Odivelas",
  "Oeiras",
  "Sintra",
  "Sobral de Monte Agraço",
  "Torres Vedras",
  "Vila Franca de Xira",
] as const

// Porto Municipalities (Concelhos)
export const PORTO_CONCELHOS = [
  "Amarante",
  "Baião",
  "Felgueiras",
  "Gondomar",
  "Lousada",
  "Maia",
  "Marco de Canaveses",
  "Matosinhos",
  "Paços de Ferreira",
  "Paredes",
  "Penafiel",
  "Porto",
  "Póvoa de Varzim",
  "Santo Tirso",
  "Valongo",
  "Vila do Conde",
  "Vila Nova de Gaia",
  "Trofa",
] as const

// Energy Certificate Ratings
export const ENERGY_CERTIFICATES = ["A+", "A", "B", "B-", "C", "D", "E", "F"] as const

// Portuguese Address Interface
export interface PortugueseAddress {
  street: string // Rua/Avenida
  number: string
  complement?: string // Andar, Porta, etc.
  freguesia?: string // Parish
  concelho: string // Municipality
  distrito: string // District
  postalCode: string // 0000-000 format
}

// Property with Portuguese standards
export interface PortugueseProperty {
  id: string
  title: string
  description: string
  type: "apartamento" | "moradia" | "penthouse" | "terreno" | "comercial" | "escritorio" | "villa"
  purpose: "venda" | "arrendamento" | "ambos"
  price: number // in EUR
  rentPrice?: number // in EUR (if applicable)
  address: PortugueseAddress
  area: number // m²
  usefulArea?: number // Área útil
  bedrooms?: number
  bathrooms?: number
  parkingSpaces?: number
  energyCertificate?: (typeof ENERGY_CERTIFICATES)[number]
  imiAnnual?: number // IMI (property tax)
  condominiumFee?: number // Monthly condominium fee
  yearBuilt?: number
  images: string[]
  amenities: string[]
  featured?: boolean
  status: "disponivel" | "vendido" | "reservado" | "arrendado"
  coordinates?: {
    lat: number
    lng: number
  }
}

// Utility functions for Portuguese formats
export function formatPostalCode(value: string): string {
  // Remove non-numeric characters
  const numbers = value.replace(/\D/g, "")

  // Format as 0000-000
  if (numbers.length <= 4) {
    return numbers
  }
  return `${numbers.slice(0, 4)}-${numbers.slice(4, 7)}`
}

export function formatPortuguesePhone(value: string): string {
  // Remove non-numeric characters
  const numbers = value.replace(/\D/g, "")

  // Format as +351 9X XXX XXXX
  if (numbers.length <= 2) {
    return numbers
  }
  if (numbers.length <= 5) {
    return `${numbers.slice(0, 2)} ${numbers.slice(2)}`
  }
  if (numbers.length <= 8) {
    return `${numbers.slice(0, 2)} ${numbers.slice(2, 5)} ${numbers.slice(5)}`
  }
  return `${numbers.slice(0, 2)} ${numbers.slice(2, 5)} ${numbers.slice(5, 9)}`
}

export function formatEUR(value: number): string {
  return new Intl.NumberFormat("pt-PT", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value)
}

export function formatArea(value: number): string {
  return `${value} m²`
}
