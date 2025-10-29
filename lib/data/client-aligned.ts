import { supabase } from "@/lib/supabase/client"
import type { PropertyListItem, SearchFilters, Testimonial } from "@/lib/types/database"

// Get properties using the property_search view
export async function getProperties(filters: SearchFilters = {}): Promise<PropertyListItem[]> {
  let query = supabase.from("property_search").select("*").eq("is_published", true).eq("status", "published")

  // Apply filters
  if (filters.city) {
    query = query.eq("city", filters.city)
  }

  if (filters.type && filters.type !== "all") {
    query = query.eq("kind", filters.type)
  }

  if (filters.minPrice) {
    query = query.gte("price_min", filters.minPrice)
  }

  if (filters.maxPrice) {
    query = query.lte("price_max", filters.maxPrice)
  }

  if (filters.bedrooms) {
    query = query.eq("bedrooms", filters.bedrooms)
  }

  // Full-text search (simplified)
  if (filters.q) {
    query = query.or(`title.ilike.%${filters.q}%,description.ilike.%${filters.q}%,city.ilike.%${filters.q}%`)
  }

  // Sorting
  switch (filters.sort) {
    case "price_asc":
      query = query.order("price_min", { ascending: true, nullsFirst: false })
      break
    case "price_desc":
      query = query.order("price_max", { ascending: false, nullsFirst: false })
      break
    case "newest":
      query = query.order("created_at", { ascending: false })
      break
    default:
      query = query.order("created_at", { ascending: false })
  }

  // Pagination
  if (filters.limit) {
    const offset = filters.offset || 0
    query = query.range(offset, offset + filters.limit - 1)
  }

  const { data, error } = await query

  if (error) {
    console.error("Error fetching properties:", error)
    return []
  }

  return data as PropertyListItem[]
}

// Get resale properties
export async function getResaleProperties(filters: SearchFilters = {}): Promise<PropertyListItem[]> {
  return getProperties({ ...filters, type: "resale" })
}

// Get developments
export async function getDevelopments(filters: SearchFilters = {}): Promise<PropertyListItem[]> {
  return getProperties({ ...filters, type: "development" })
}

// Get property by ID with full details
export async function getPropertyById(id: string) {
  const { data: property, error } = await supabase
    .from("properties")
    .select(`
      *,
      property_images (
        id,
        url,
        position
      ),
      property_units (
        id,
        typology,
        area_m2,
        bedrooms,
        bathrooms,
        parking,
        floor,
        price,
        available
      )
    `)
    .eq("id", id)
    .eq("is_published", true)
    .eq("status", "published")
    .single()

  if (error) {
    console.error("Error fetching property:", error)
    return null
  }

  return property
}

// Get development by slug
export async function getDevelopmentBySlug(slug: string) {
  const { data: property, error } = await supabase
    .from("properties")
    .select(`
      *,
      property_images (
        id,
        url,
        position
      ),
      property_units (
        id,
        typology,
        area_m2,
        bedrooms,
        bathrooms,
        parking,
        floor,
        price,
        available
      )
    `)
    .eq("slug", slug)
    .eq("kind", "development")
    .eq("is_published", true)
    .eq("status", "published")
    .single()

  if (error) {
    console.error("Error fetching development:", error)
    return null
  }

  return property
}

// Get featured properties
export async function getFeaturedProperties(limit = 6): Promise<PropertyListItem[]> {
  const { data, error } = await supabase
    .from("property_search")
    .select("*")
    .eq("is_published", true)
    .eq("status", "published")
    .order("created_at", { ascending: false })
    .limit(limit)

  if (error) {
    console.error("Error fetching featured properties:", error)
    return []
  }

  return data as PropertyListItem[]
}

// Get testimonials
export async function getTestimonials(): Promise<Testimonial[]> {
  const { data, error } = await supabase
    .from("testimonials")
    .select("*")
    .eq("approved", true)
    .order("created_at", { ascending: false })

  if (error) {
    console.error("Error fetching testimonials:", error)
    return []
  }

  return data
}

// Submit lead (client-side wrapper for API)
export async function submitLead(leadData: {
  fullName: string
  email?: string
  phone?: string
  message?: string
  propertyId?: string
  unitId?: string
  source?: string
  utm?: Record<string, string>
}) {
  const response = await fetch("/api/lead", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(leadData),
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || "Failed to submit lead")
  }

  return response.json()
}

// Toggle favorite (client-side wrapper for API)
export async function toggleFavorite(data: {
  propertyId: string
  userId?: string
  anonSession?: string
}) {
  const response = await fetch("/api/favorites/toggle", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.message || "Failed to toggle favorite")
  }

  return response.json()
}

// Get user's favorites
export async function getUserFavorites(userId?: string, anonSession?: string): Promise<PropertyListItem[]> {
  if (!userId && !anonSession) {
    return []
  }

  let query = supabase.from("favorites").select(`
      property_id,
      created_at,
      property_search (*)
    `)

  if (userId) {
    query = query.eq("user_id", userId)
  } else if (anonSession) {
    query = query.eq("anon_session", anonSession)
  }

  const { data, error } = await query.order("created_at", { ascending: false })

  if (error) {
    console.error("Error fetching favorites:", error)
    return []
  }

  return data.map((fav) => fav.property_search).filter(Boolean) as PropertyListItem[]
}
