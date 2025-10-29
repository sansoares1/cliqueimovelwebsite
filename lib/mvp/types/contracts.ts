export interface DevelopmentProject {
  id: string
  slug: string
  name: string
  builder: string
  city: string
  district: string
  status: "launch" | "under_construction" | "ready"
  deliveryQuarter: string
  heroImage: string
  gallery: string[]
  amenities: string[]
  description: string
  startingPrice: number
  units: Unit[]
}

export interface Unit {
  id: string
  typology: string
  area: number
  bedrooms: number
  bathrooms: number
  price: number
  available: boolean
}

export interface ResaleProperty {
  id: string
  slug: string
  title: string
  type: "apartment" | "house" | "loft" | "penthouse"
  city: string
  district: string
  price: number
  bedrooms: number
  bathrooms: number
  area: number
  condition: "new" | "renovated" | "good" | "needs_renovation"
  energyRating: string
  heroImage: string
  gallery: string[]
  description: string
  features: string[]
  agent: {
    name: string
    phone: string
    email: string
    photo: string
  }
}

export interface SearchFilters {
  query?: string
  city?: string
  district?: string
  minPrice?: number
  maxPrice?: number
  bedrooms?: number
  type?: string
  status?: string
  amenities?: string[]
  features?: string[]
}
