import { type NextRequest, NextResponse } from "next/server"
import { supabaseAdmin } from "@/lib/supabase/client"
import { z } from "zod"

// Validation schema
const favoriteSchema = z.object({
  propertyId: z.string().uuid("Invalid property ID"),
  userId: z.string().uuid().optional(),
  anonSession: z.string().optional(),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate input
    const validatedData = favoriteSchema.parse(body)

    // Must have either userId or anonSession
    if (!validatedData.userId && !validatedData.anonSession) {
      return NextResponse.json(
        {
          error: "Either userId or anonSession is required",
        },
        { status: 400 },
      )
    }

    // Get company ID (for multi-tenant)
    const companyId = "550e8400-e29b-41d4-a716-446655440000" // Default company

    // Check if favorite already exists
    let existingQuery = supabaseAdmin
      .from("favorites")
      .select("id")
      .eq("company_id", companyId)
      .eq("property_id", validatedData.propertyId)

    if (validatedData.userId) {
      existingQuery = existingQuery.eq("user_id", validatedData.userId)
    } else {
      existingQuery = existingQuery.eq("anon_session", validatedData.anonSession!)
    }

    const { data: existing, error: checkError } = await existingQuery.single()

    if (checkError && checkError.code !== "PGRST116") {
      // PGRST116 = no rows returned
      console.error("Favorite check error:", checkError)
      return NextResponse.json({ error: "Failed to check favorite" }, { status: 500 })
    }

    let isFavorited = false

    if (existing) {
      // Remove favorite
      const { error: deleteError } = await supabaseAdmin.from("favorites").delete().eq("id", existing.id)

      if (deleteError) {
        console.error("Favorite deletion error:", deleteError)
        return NextResponse.json({ error: "Failed to remove favorite" }, { status: 500 })
      }

      isFavorited = false
    } else {
      // Add favorite
      const { error: insertError } = await supabaseAdmin.from("favorites").insert({
        company_id: companyId,
        property_id: validatedData.propertyId,
        user_id: validatedData.userId,
        anon_session: validatedData.anonSession,
      })

      if (insertError) {
        console.error("Favorite creation error:", insertError)
        return NextResponse.json({ error: "Failed to add favorite" }, { status: 500 })
      }

      isFavorited = true
    }

    return NextResponse.json({
      isFavorited,
      propertyId: validatedData.propertyId,
      status: "success",
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          error: "Validation failed",
          details: error.errors,
        },
        { status: 400 },
      )
    }

    console.error("API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
