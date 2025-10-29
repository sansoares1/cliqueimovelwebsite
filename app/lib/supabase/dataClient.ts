import type { DevelopmentProject, ResaleProperty, ProjectStatus } from "../mvp/types/contracts"

export interface Pagination {
  limit?: number
  offset?: number
}

export interface DevelopmentFilters extends Pagination {
  q?: string
  city?: string
  district?: string
  status?: ProjectStatus | ProjectStatus[]
  minPrice?: number
  maxPrice?: number
  bedrooms?: number
  minArea?: number
  maxArea?: number
  amenities?: string[]
  sort?: "price_asc" | "price_desc"
}

export interface ResaleFilters extends Pagination {
  q?: string
  city?: string
  district?: string
  type?: ResaleProperty["type"] | ResaleProperty["type"][]
  minPrice?: number
  maxPrice?: number
  bedrooms?: number
  bathrooms?: number
  minArea?: number
  maxArea?: number
  condition?: ResaleProperty["condition"] | ResaleProperty["condition"][]
  energyRating?: string | string[]
  features?: string[]
  sort?: "price_asc" | "price_desc" | "area_asc" | "area_desc"
}

export function getFeaturedDevelopments(n: number): DevelopmentProject[] {
  throw new Error("Supabase not implemented - using mock data")
}

export function getFeaturedResale(n: number): ResaleProperty[] {
  throw new Error("Supabase not implemented - using mock data")
}

export function getDevelopmentBySlug(slug: string): DevelopmentProject | undefined {
  throw new Error("Supabase not implemented - using mock data")
}

export function getPropertyById(id: string): ResaleProperty | undefined {
  throw new Error("Supabase not implemented - using mock data")
}

export function searchDevelopments(filters: DevelopmentFilters = {}): DevelopmentProject[] {
  throw new Error("Supabase not implemented - using mock data")
}

export function searchResale(filters: ResaleFilters = {}): ResaleProperty[] {
  throw new Error("Supabase not implemented - using mock data")
}
