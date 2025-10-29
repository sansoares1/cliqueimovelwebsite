import { type NextRequest, NextResponse } from "next/server"
import { supabaseAdmin } from "@/lib/supabase/client"
import { z } from "zod"

// Validation schema
const leadSchema = z.object({
  fullName: z.string().min(2, "Nome deve ter pelo menos 2 caracteres"),
  email: z.string().email("Email inválido").optional(),
  phone: z.string().optional(),
  message: z.string().optional(),
  propertyId: z.string().uuid().optional(),
  unitId: z.string().uuid().optional(),
  source: z.string().default("website"),
  utm: z.record(z.string()).optional(),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate input
    const validatedData = leadSchema.parse(body)

    // Get company ID (for multi-tenant)
    // In a real app, this would be determined by domain or other means
    const companyId = "550e8400-e29b-41d4-a716-446655440000" // Default company

    // Insert lead using Service Role (bypasses RLS)
    const { data: lead, error } = await supabaseAdmin
      .from("leads")
      .insert({
        company_id: companyId,
        full_name: validatedData.fullName,
        email: validatedData.email,
        phone: validatedData.phone,
        message: validatedData.message,
        property_id: validatedData.propertyId,
        unit_id: validatedData.unitId,
        source: validatedData.source,
        utm: validatedData.utm || {},
        status: "new",
        score: 0,
      })
      .select()
      .single()

    if (error) {
      console.error("Lead creation error:", error)
      return NextResponse.json({ error: "Failed to create lead" }, { status: 500 })
    }

    // Optional: Trigger external integrations (n8n, email, etc.)
    // This would be done via webhooks or direct API calls

    return NextResponse.json({
      id: lead.id,
      status: "success",
      message: "Lead created successfully",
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
