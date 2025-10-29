import { type NextRequest, NextResponse } from "next/server"
import { z } from "zod"

const visitSchema = z.object({
  name: z.string().min(1, "Nome é obrigatório"),
  email: z.string().email("Email inválido"),
  phone: z.string().min(1, "Telefone é obrigatório"),
  visitDate: z.string().optional(),
  preferredTime: z.string().optional(),
  visitType: z.enum(["presencial", "virtual", "video"]),
  message: z.string().optional(),
  propertyId: z.string().optional(),
  propertyTitle: z.string().optional(),
  agentName: z.string().optional(),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = visitSchema.parse(body)

    // Here you would typically:
    // 1. Save to database
    // 2. Send notification to agent
    // 3. Send confirmation email to client
    // 4. Integrate with calendar system

    console.log("Visit booking received:", validatedData)

    // Mock response - replace with actual database save
    const visitId = `visit_${Date.now()}`

    // In a real implementation, you might:
    // - Save to Supabase visits table
    // - Send email via Resend
    // - Create calendar event
    // - Notify agent via webhook

    return NextResponse.json({
      success: true,
      visitId,
      message: "Visita agendada com sucesso",
    })
  } catch (error) {
    console.error("Error booking visit:", error)

    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, error: "Dados inválidos", details: error.errors }, { status: 400 })
    }

    return NextResponse.json({ success: false, error: "Erro interno do servidor" }, { status: 500 })
  }
}
