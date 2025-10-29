export interface SearchFilters {
  q?: string
  city?: string
  type?: "all" | "development" | "resale"
  minPrice?: number
  maxPrice?: number
  bedrooms?: number
  minArea?: number
  maxArea?: number
  amenities?: string[]
  status?: string[]
  limit?: number
  offset?: number
}

export interface Lead {
  id?: string
  name: string
  email: string
  phone?: string
  message?: string
  contactMethod: "email" | "phone" | "whatsapp"
  propertyId?: string
  propertyTitle?: string
  createdAt?: Date
}

export interface Agent {
  id: string
  name: string
  email: string
  phone: string
  avatar?: string
  specialties: string[]
  languages: string[]
  experience: number
  rating: number
  totalSales: number
}

export interface Visit {
  id: string
  propertyId: string
  propertyType: "development" | "resale"
  leadId: string
  agentId: string
  scheduledDate: string
  duration: number
  status: "scheduled" | "confirmed" | "completed" | "cancelled" | "no-show"
  notes?: string
  feedback?: {
    rating: number
    comments: string
  }
}

export interface Contract {
  id: string
  propertyId: string
  propertyType: "development" | "resale"
  buyerId: string
  sellerId: string
  agentId: string
  price: number
  status: "draft" | "pending" | "signed" | "completed" | "cancelled"
  signedDate?: string
  completionDate?: string
  terms: string[]
  documents: {
    name: string
    url: string
    type: string
  }[]
}

export interface Unit {
  id: string
  type: string
  bedrooms: number
  bathrooms: number
  area: number
  price: number
  floor?: number
  orientation?: string
  balcony?: boolean
  parking?: boolean
  storage?: boolean
}

export interface UnitType {
  id: string
  name: string
  bedrooms: number
  bathrooms: number
  area: number
  price: number
  available: number
  total: number
  floorPlans: string[]
}

export interface Development {
  id: string
  name: string
  location: string
  description: string
  priceFrom: number
  images: string[]
  status: string
  deliveryDate?: string
  unitTypes: Array<{
    type: string
    bedrooms: number
    area: number
    price: number
  }>
  amenities: string[]
  slug: string
}

export interface ResaleProperty {
  id: string
  title: string
  location: string
  description: string
  images: string[]
  price: number
  pricePerSqm?: number
  bedrooms: number
  bathrooms: number
  area: number
  status: "available" | "reserved" | "sold"
  features: string[]
  energyRating?: string
  yearBuilt?: number
  coordinates?: {
    lat: number
    lng: number
  }
}

export interface Property {
  id: string
  title: string
  location: string
  price: number
  bedrooms: number
  bathrooms: number
  area: number
  images: string[]
  type: string
  description?: string
}
