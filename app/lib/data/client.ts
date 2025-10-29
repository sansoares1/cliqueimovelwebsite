import developmentsData from "@/lib/mvp-data/developments.json"
import resaleData from "@/lib/mvp-data/resale.json"
import { testimonials } from "@/lib/mvp-data/testimonials"

// Types
export interface Property {
  id: string
  title: string
  price: number
  location: string | { city?: string; neighborhood?: string; address?: string }
  city: string
  bedrooms: number
  bathrooms: number
  area: number
  type: string
  status: string
  images?: string[]
  description?: string
  amenities?: string[]
  coordinates?: {
    lat: number
    lng: number
  }
  featured?: boolean
}

export interface Development {
  id: string
  title: string
  name: string
  slug?: string
  developer: string
  location: string | { city?: string; neighborhood?: string }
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
  featured?: boolean
}

export interface Testimonial {
  id: string
  name: string
  role: string
  company?: string
  image: string
  content: string
  rating: number
  property_type?: string
  transaction_type?: "buy" | "sell" | "rent"
  date: string
  is_featured: boolean
}

// Helper function to ensure we always have an array
function ensureArray<T>(data: unknown): T[] {
  if (!data) return []
  if (Array.isArray(data)) return data as T[]
  return []
}

// Helper function to generate slug from title
function generateSlug(title: string): string {
  if (!title) return ""
  return title
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
}

// Get featured properties
export function getFeaturedProperties(limit = 6): Property[] {
  const data = ensureArray<Property>(resaleData)
  return data.filter((p) => p.featured).slice(0, limit)
}

// Featured Resale Properties
export function getFeaturedResale(limit = 6): Property[] {
  return getFeaturedProperties(limit)
}

// Get testimonials
export function getTestimonials(): Testimonial[] {
  return ensureArray<Testimonial>(testimonials)
}

// Get featured testimonials
export function getFeaturedTestimonials(): Testimonial[] {
  const data = ensureArray<Testimonial>(testimonials)
  return data.filter((t) => t.is_featured)
}

// Get featured developments
export function getFeaturedDevelopments(limit = 3): Development[] {
  const data = ensureArray<Development>(developmentsData)
  return data.filter((d) => d.featured).slice(0, limit)
}

// Search Developments
export async function searchDevelopments(filters?: {
  city?: string
  status?: string
  priceMin?: number
  priceMax?: number
  query?: string
}): Promise<Development[]> {
  const data = ensureArray<Development>(developmentsData)
  let filtered = [...data]

  if (filters?.city) {
    filtered = filtered.filter((dev) => dev.city?.toLowerCase().includes(filters.city!.toLowerCase()))
  }

  if (filters?.status) {
    filtered = filtered.filter((dev) => dev.status === filters.status)
  }

  if (filters?.priceMin) {
    filtered = filtered.filter((dev) => dev.priceRange?.min >= filters.priceMin!)
  }

  if (filters?.priceMax) {
    filtered = filtered.filter((dev) => dev.priceRange?.max <= filters.priceMax!)
  }

  if (filters?.query) {
    const query = filters.query.toLowerCase()
    filtered = filtered.filter(
      (dev) =>
        dev.title?.toLowerCase().includes(query) ||
        dev.name?.toLowerCase().includes(query) ||
        (typeof dev.location === "string" ? dev.location : dev.location?.city)?.toLowerCase().includes(query) ||
        dev.developer?.toLowerCase().includes(query),
    )
  }

  return filtered
}

// Search Resale Properties
export async function searchResale(filters?: {
  city?: string
  type?: string
  priceMin?: number
  priceMax?: number
  bedrooms?: number
  query?: string
}): Promise<Property[]> {
  const data = ensureArray<Property>(resaleData)
  let filtered = [...data]

  if (filters?.city) {
    filtered = filtered.filter((prop) => prop.city?.toLowerCase().includes(filters.city!.toLowerCase()))
  }

  if (filters?.type) {
    filtered = filtered.filter((prop) => prop.type === filters.type)
  }

  if (filters?.priceMin) {
    filtered = filtered.filter((prop) => prop.price >= filters.priceMin!)
  }

  if (filters?.priceMax) {
    filtered = filtered.filter((prop) => prop.price <= filters.priceMax!)
  }

  if (filters?.bedrooms) {
    filtered = filtered.filter((prop) => prop.bedrooms >= filters.bedrooms!)
  }

  if (filters?.query) {
    const query = filters.query.toLowerCase()
    filtered = filtered.filter(
      (prop) =>
        prop.title?.toLowerCase().includes(query) ||
        (typeof prop.location === "string" ? prop.location : prop.location?.city)?.toLowerCase().includes(query) ||
        prop.description?.toLowerCase().includes(query),
    )
  }

  return filtered
}

// Get all properties
export async function getAllProperties(): Promise<Property[]> {
  return ensureArray<Property>(resaleData)
}

// Get property by ID
export async function getPropertyById(id: string): Promise<Property | null> {
  const data = ensureArray<Property>(resaleData)
  const property = data.find((p) => p.id === id)
  return property || null
}

// Get development by slug
export async function getDevelopmentBySlug(slug: string): Promise<Development | null> {
  const data = ensureArray<Development>(developmentsData)

  let development = data.find((d) => d.slug === slug)

  if (!development) {
    development = data.find((d) => {
      const generatedSlug = generateSlug(d.title || d.name || "")
      return generatedSlug === slug
    })
  }

  if (!development) {
    development = data.find((d) => d.id === slug)
  }

  return development || null
}

// Get properties by location
export async function getPropertiesByLocation(location: string): Promise<Property[]> {
  const data = ensureArray<Property>(resaleData)
  return data.filter((prop) => {
    const propLocation = typeof prop.location === "string" ? prop.location : prop.location?.city
    return propLocation?.toLowerCase().includes(location.toLowerCase())
  })
}

// Get similar properties
export async function getSimilarProperties(propertyId: string, limit = 4): Promise<Property[]> {
  const data = ensureArray<Property>(resaleData)
  const property = data.find((p) => p.id === propertyId)
  if (!property) return []

  return data.filter((p) => p.id !== propertyId && p.type === property.type).slice(0, limit)
}

// Get similar developments
export async function getSimilarDevelopments(developmentId: string, limit = 3): Promise<Development[]> {
  const data = ensureArray<Development>(developmentsData)
  const development = data.find((d) => d.id === developmentId)
  if (!development) return []

  return data.filter((d) => d.id !== developmentId && d.city === development.city).slice(0, limit)
}

export const developments = ensureArray<Development>(developmentsData)
export const resale = ensureArray<Property>(resaleData)
