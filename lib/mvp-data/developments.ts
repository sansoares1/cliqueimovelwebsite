import developmentsData from "./developments.json"

export interface Development {
  id: string
  title: string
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
  images: string[]
  description: string
  amenities: string[]
  floorPlans: Array<{
    type: string
    bedrooms: number
    bathrooms: number
    area: number
    price: number
    image: string
  }>
  coordinates: {
    lat: number
    lng: number
  }
  energyCertificate?: string // Energy certificate added
}

// Simulate API delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

// Get all developments
export async function getAllDevelopments(): Promise<Development[]> {
  await delay(300)
  return developmentsData.map((dev) => ({
    ...dev,
    priceRange: {
      min: dev.priceRange.min * 0.85, // Convert to EUR
      max: dev.priceRange.max * 0.85, // Convert to EUR
    },
  })) as Development[]
}

// Search developments with filters
export async function searchDevelopments(filters?: {
  city?: string
  status?: string
  priceMin?: number
  priceMax?: number
  query?: string
}): Promise<Development[]> {
  await delay(300)

  let filtered = developmentsData.map((dev) => ({
    ...dev,
    priceRange: {
      min: dev.priceRange.min * 0.85, // Convert to EUR
      max: dev.priceRange.max * 0.85, // Convert to EUR
    },
  })) as Development[]

  if (filters?.city) {
    filtered = filtered.filter((dev) => dev.city.toLowerCase().includes(filters.city!.toLowerCase()))
  }

  if (filters?.status) {
    filtered = filtered.filter((dev) => dev.status === filters.status)
  }

  if (filters?.priceMin) {
    filtered = filtered.filter((dev) => dev.priceRange.min >= filters.priceMin!)
  }

  if (filters?.priceMax) {
    filtered = filtered.filter((dev) => dev.priceRange.max <= filters.priceMax!)
  }

  if (filters?.query) {
    const query = filters.query.toLowerCase()
    filtered = filtered.filter(
      (dev) =>
        dev.title.toLowerCase().includes(query) ||
        dev.location.toLowerCase().includes(query) ||
        dev.developer.toLowerCase().includes(query) ||
        dev.description.toLowerCase().includes(query),
    )
  }

  return filtered
}

// Get development by ID
export async function getDevelopmentById(id: string): Promise<Development | null> {
  await delay(200)
  const development = developmentsData.find((dev) => dev.id === id)
  return development
    ? {
        ...development,
        priceRange: {
          min: development.priceRange.min * 0.85, // Convert to EUR
          max: development.priceRange.max * 0.85, // Convert to EUR
        },
      }
    : null
}

// Get featured developments
export async function getFeaturedDevelopments(): Promise<Development[]> {
  await delay(400)
  return developmentsData.slice(0, 6).map((dev) => ({
    ...dev,
    priceRange: {
      min: dev.priceRange.min * 0.85, // Convert to EUR
      max: dev.priceRange.max * 0.85, // Convert to EUR
    },
  })) as Development[]
}

// Get developments by city
export async function getDevelopmentsByCity(city: string): Promise<Development[]> {
  await delay(300)
  return developmentsData
    .filter((dev) => dev.city.toLowerCase().includes(city.toLowerCase()))
    .map((dev) => ({
      ...dev,
      priceRange: {
        min: dev.priceRange.min * 0.85, // Convert to EUR
        max: dev.priceRange.max * 0.85, // Convert to EUR
      },
    })) as Development[]
}

// Get developments by status
export async function getDevelopmentsByStatus(status: string): Promise<Development[]> {
  await delay(300)
  return developmentsData
    .filter((dev) => dev.status === status)
    .map((dev) => ({
      ...dev,
      priceRange: {
        min: dev.priceRange.min * 0.85, // Convert to EUR
        max: dev.priceRange.max * 0.85, // Convert to EUR
      },
    })) as Development[]
}

// Get available cities
export async function getAvailableCities(): Promise<string[]> {
  await delay(200)
  const cities = [...new Set(developmentsData.map((dev) => dev.city))]
  return cities.sort()
}

// Get price range statistics
export async function getPriceRangeStats(): Promise<{
  min: number
  max: number
  average: number
}> {
  await delay(200)

  const prices = developmentsData.flatMap((dev) => [dev.priceRange.min * 0.85, dev.priceRange.max * 0.85]) // Convert to EUR
  const min = Math.min(...prices)
  const max = Math.max(...prices)
  const average = prices.reduce((sum, price) => sum + price, 0) / prices.length

  return { min, max, average }
}

// Export the raw data as well
export const developments = developmentsData
export default developmentsData
