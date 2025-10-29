export interface Location {
  street?: string
  number?: string
  complement?: string
  postalCode?: string
  freguesia?: string
  concelho?: string
  district?: string
  city: string
  country?: string
  coordinates?: {
    lat: number
    lng: number
  }
}

export interface Property {
  id: string
  title: string
  description?: string
  type: string
  status: "available" | "sold" | "reserved"
  price: number
  location: Location | string
  bedrooms: number
  bathrooms: number
  area: number
  images?: string[]
  amenities?: string[]
  coordinates?: {
    lat: number
    lng: number
  }
  energyCertificate?: string
  buildYear?: number
  updatedAt?: Date | string
  createdAt?: Date | string
}

export interface Development {
  id: string
  title: string
  name?: string
  slug?: string
  developer: string
  location: string
  city: string
  status: "pre-launch" | "selling" | "sold-out"
  deliveryDate: string
  totalUnits: number
  availableUnits: number
  priceRange: {
    min: number
    max: number
  }
  images?: string[]
  description?: string
  amenities?: string[]
  floorPlans?: Array<{
    type: string
    bedrooms: number
    bathrooms: number
    area: number
    price: number
    image?: string
  }>
  coordinates?: {
    lat: number
    lng: number
  }
}

export interface Testimonial {
  id: string
  name: string
  rating: number
  comment: string
  image?: string
  date: Date | string
}

export interface SearchFilters {
  query?: string
  city?: string
  type?: string
  priceMin?: number
  priceMax?: number
  bedrooms?: number
  status?: string
}

export interface Agent {
  id: string
  name: string
  email: string
  phone: string
  image: string
  specialties?: string[]
  experience?: number
  languages?: string[]
}
