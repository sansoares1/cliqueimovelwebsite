import developmentsData from "./mvp-data/developments.json"
import resaleData from "./mvp-data/resale.json"
import type { DevelopmentProject, ResaleProperty, SearchFilters } from "./mvp/types/contracts"

// Development functions
export function getFeaturedDevelopments(limit = 3): DevelopmentProject[] {
  return developmentsData.slice(0, limit)
}

export function getAllDevelopments(): DevelopmentProject[] {
  return developmentsData
}

export function getDevelopmentBySlug(slug: string): DevelopmentProject | null {
  return developmentsData.find((dev) => dev.slug === slug) || null
}

export function searchDevelopments(filters: SearchFilters): DevelopmentProject[] {
  let results = developmentsData

  if (filters.query) {
    const query = filters.query.toLowerCase()
    results = results.filter(
      (dev) =>
        dev.name.toLowerCase().includes(query) ||
        dev.city.toLowerCase().includes(query) ||
        dev.district.toLowerCase().includes(query) ||
        dev.builder.toLowerCase().includes(query),
    )
  }

  if (filters.city) {
    results = results.filter((dev) => dev.city === filters.city)
  }

  if (filters.district) {
    results = results.filter((dev) => dev.district === filters.district)
  }

  if (filters.status) {
    results = results.filter((dev) => dev.status === filters.status)
  }

  if (filters.minPrice) {
    results = results.filter((dev) => dev.startingPrice >= filters.minPrice!)
  }

  if (filters.maxPrice) {
    results = results.filter((dev) => dev.startingPrice <= filters.maxPrice!)
  }

  if (filters.bedrooms) {
    results = results.filter((dev) => dev.units.some((unit) => unit.bedrooms >= filters.bedrooms!))
  }

  if (filters.amenities && filters.amenities.length > 0) {
    results = results.filter((dev) => filters.amenities!.every((amenity) => dev.amenities.includes(amenity)))
  }

  return results
}

// Resale functions
export function getFeaturedResale(limit = 6): ResaleProperty[] {
  return resaleData.slice(0, limit)
}

export function getAllResaleProperties(): ResaleProperty[] {
  return resaleData
}

export function getResalePropertyById(id: string): ResaleProperty | null {
  return resaleData.find((prop) => prop.id === id) || null
}

export function searchResale(filters: SearchFilters): ResaleProperty[] {
  let results = resaleData

  if (filters.query) {
    const query = filters.query.toLowerCase()
    results = results.filter(
      (prop) =>
        prop.title.toLowerCase().includes(query) ||
        prop.city.toLowerCase().includes(query) ||
        prop.district.toLowerCase().includes(query) ||
        prop.type.toLowerCase().includes(query),
    )
  }

  if (filters.city) {
    results = results.filter((prop) => prop.city === filters.city)
  }

  if (filters.district) {
    results = results.filter((prop) => prop.district === filters.district)
  }

  if (filters.type) {
    results = results.filter((prop) => prop.type === filters.type)
  }

  if (filters.minPrice) {
    results = results.filter((prop) => prop.price >= filters.minPrice!)
  }

  if (filters.maxPrice) {
    results = results.filter((prop) => prop.price <= filters.maxPrice!)
  }

  if (filters.bedrooms) {
    results = results.filter((prop) => prop.bedrooms >= filters.bedrooms!)
  }

  if (filters.features && filters.features.length > 0) {
    results = results.filter((prop) => filters.features!.every((feature) => prop.features.includes(feature)))
  }

  return results
}

// Utility functions
export function getAllCities(): string[] {
  const cities = new Set<string>()
  developmentsData.forEach((dev) => cities.add(dev.city))
  resaleData.forEach((prop) => cities.add(prop.city))
  return Array.from(cities).sort()
}

export function getDistrictsByCity(city: string): string[] {
  const districts = new Set<string>()
  developmentsData.filter((dev) => dev.city === city).forEach((dev) => districts.add(dev.district))
  resaleData.filter((prop) => prop.city === city).forEach((prop) => districts.add(prop.district))
  return Array.from(districts).sort()
}

export function getAllAmenities(): string[] {
  const amenities = new Set<string>()
  developmentsData.forEach((dev) => dev.amenities.forEach((amenity) => amenities.add(amenity)))
  return Array.from(amenities).sort()
}

export function getAllFeatures(): string[] {
  const features = new Set<string>()
  resaleData.forEach((prop) => prop.features.forEach((feature) => features.add(feature)))
  return Array.from(features).sort()
}
