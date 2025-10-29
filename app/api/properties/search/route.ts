import { type NextRequest, NextResponse } from "next/server"
import { supabase } from "@/lib/supabase/client"
import type { SearchFilters, PropertyListItem } from "@/lib/types/database"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)

    const filters: SearchFilters = {
      q: searchParams.get("q") || undefined,
      city: searchParams.get("city") || undefined,
      type: (searchParams.get("type") as "resale" | "development" | "all") || "all",
      minPrice: searchParams.get("minPrice") ? Number(searchParams.get("minPrice")) : undefined,
      maxPrice: searchParams.get("maxPrice") ? Number(searchParams.get("maxPrice")) : undefined,
      bedrooms: searchParams.get("bedrooms") ? Number(searchParams.get("bedrooms")) : undefined,
      lat: searchParams.get("lat") ? Number(searchParams.get("lat")) : undefined,
      lng: searchParams.get("lng") ? Number(searchParams.get("lng")) : undefined,
      radiusKm: searchParams.get("radiusKm") ? Number(searchParams.get("radiusKm")) : undefined,
      sort: searchParams.get("sort") || "created_at",
      limit: searchParams.get("limit") ? Number(searchParams.get("limit")) : 24,
      offset: searchParams.get("offset") ? Number(searchParams.get("offset")) : 0,
    }

    // Build query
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

    // Full-text search
    if (filters.q) {
      // Note: FTS would need to be implemented in the view or as a separate query
      query = query.or(`title.ilike.%${filters.q}%,description.ilike.%${filters.q}%,city.ilike.%${filters.q}%`)
    }

    // Geographic search
    if (filters.lat && filters.lng && filters.radiusKm) {
      // This would require PostGIS functions in the query
      // For now, we'll skip this and implement it later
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
    query = query.range(filters.offset!, filters.offset! + filters.limit! - 1)

    const { data, error, count } = await query

    if (error) {
      console.error("Search error:", error)
      return NextResponse.json({ error: "Search failed" }, { status: 500 })
    }

    return NextResponse.json({
      properties: data as PropertyListItem[],
      total: count || 0,
      filters,
    })
  } catch (error) {
    console.error("API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
