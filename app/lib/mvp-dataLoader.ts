import developmentsData from "@/lib/mvp-data/developments.json"
import resaleData from "@/lib/mvp-data/resale.json"
import type { DevelopmentProject, ResaleProperty } from "./mvp/types/contracts"

// Type the imported JSON data
const developments = developmentsData as DevelopmentProject[]
const resaleProperties = resaleData as ResaleProperty[]

export function getAllDevelopments(): DevelopmentProject[] {
  return developments
}

export function getAllResaleProperties(): ResaleProperty[] {
  return resaleProperties
}

export function getDevelopmentById(id: string): DevelopmentProject | undefined {
  return developments.find((dev) => dev.id === id)
}

export function getDevelopmentBySlug(slug: string): DevelopmentProject | undefined {
  return developments.find((dev) => dev.slug === slug)
}

export function getResalePropertyById(id: string): ResaleProperty | undefined {
  return resaleProperties.find((prop) => prop.id === id)
}

export function searchDevelopments(filters: {
  query?: string
  location?: string
  minPrice?: number
  maxPrice?: number
  bedrooms?: string
  amenities?: string[]
  status?: string[]
}): DevelopmentProject[] {
  let filtered = [...developments]

  if (filters.query) {
    const query = filters.query.toLowerCase()
    filtered = filtered.filter(
      (dev) =>
        dev.title.toLowerCase().includes(query) ||
        dev.location.toLowerCase().includes(query) ||
        dev.description.toLowerCase().includes(query),
    )
  }

  if (filters.location) {
    filtered = filtered.filter((dev) => dev.location.toLowerCase().includes(filters.location!.toLowerCase()))
  }

  if (filters.minPrice !== undefined) {
    filtered = filtered.filter((dev) => {
      const price = typeof dev.price === "string" ? Number.parseInt(dev.price.replace(/\D/g, "")) : dev.price
      return price >= filters.minPrice!
    })
  }

  if (filters.maxPrice !== undefined) {
    filtered = filtered.filter((dev) => {
      const price = typeof dev.price === "string" ? Number.parseInt(dev.price.replace(/\D/g, "")) : dev.price
      return price <= filters.maxPrice!
    })
  }

  if (filters.bedrooms) {
    filtered = filtered.filter((dev) => {
      if (!dev.units) return false
      return dev.units.some((unit) => unit.bedrooms.toString() === filters.bedrooms)
    })
  }

  if (filters.amenities && filters.amenities.length > 0) {
    filtered = filtered.filter((dev) => {
      if (!dev.amenities) return false
      return filters.amenities!.some((amenity) => dev.amenities!.includes(amenity))
    })
  }

  if (filters.status && filters.status.length > 0) {
    filtered = filtered.filter((dev) => filters.status!.includes(dev.status))
  }

  return filtered
}

export function searchResaleProperties(filters: {
  query?: string
  location?: string
  minPrice?: number
  maxPrice?: number
  bedrooms?: string
  minArea?: number
  maxArea?: number
}): ResaleProperty[] {
  let filtered = [...resaleProperties]

  if (filters.query) {
    const query = filters.query.toLowerCase()
    filtered = filtered.filter(
      (prop) =>
        prop.title.toLowerCase().includes(query) ||
        prop.location.toLowerCase().includes(query) ||
        prop.description.toLowerCase().includes(query),
    )
  }

  if (filters.location) {
    filtered = filtered.filter((prop) => prop.location.toLowerCase().includes(filters.location!.toLowerCase()))
  }

  if (filters.minPrice !== undefined) {
    filtered = filtered.filter((prop) => {
      const price = typeof prop.price === "string" ? Number.parseInt(prop.price.replace(/\D/g, "")) : prop.price
      return price >= filters.minPrice!
    })
  }

  if (filters.maxPrice !== undefined) {
    filtered = filtered.filter((prop) => {
      const price = typeof prop.price === "string" ? Number.parseInt(prop.price.replace(/\D/g, "")) : prop.price
      return price <= filters.maxPrice!
    })
  }

  if (filters.bedrooms) {
    filtered = filtered.filter((prop) => prop.bedrooms.toString() === filters.bedrooms)
  }

  if (filters.minArea !== undefined) {
    filtered = filtered.filter((prop) => prop.area >= filters.minArea!)
  }

  if (filters.maxArea !== undefined) {
    filtered = filtered.filter((prop) => prop.area <= filters.maxArea!)
  }

  return filtered
}

// Featured content functions
export function getFeaturedDevelopments(limit = 6): DevelopmentProject[] {
  return developments.filter((dev) => dev.featured).slice(0, limit)
}

export function getFeaturedResaleProperties(limit = 6): ResaleProperty[] {
  return resaleProperties.filter((prop) => prop.featured).slice(0, limit)
}

// Related content functions
export function getRelatedDevelopments(currentId: string, limit = 3): DevelopmentProject[] {
  const current = getDevelopmentById(currentId)
  if (!current) return []

  return developments.filter((dev) => dev.id !== currentId && dev.location === current.location).slice(0, limit)
}

export function getRelatedResaleProperties(currentId: string, limit = 3): ResaleProperty[] {
  const current = getResalePropertyById(currentId)
  if (!current) return []

  return resaleProperties.filter((prop) => prop.id !== currentId && prop.location === current.location).slice(0, limit)
}
