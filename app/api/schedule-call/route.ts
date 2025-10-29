import { type NextRequest, NextResponse } from "next/server"
import { z } from "zod"

const callSchema = z.object({
  name: z.string().min(1, "Nome é obrigatório"),
  email: z.string().email("Email inválido"),
  phone: z.string().min(1, "Telefone é obrigatório"),
  callDate: z.string().optional(),
  preferredTime: z.string().optional(),
  callType: z.enum(["phone", "whatsapp", "video"]),
  message: z.string().optional(),
  propertyId: z.string().optional(),
  propertyTitle: z.string().optional(),
  agentName: z.string().optional(),
  agentPhone: z.string().optional(),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = callSchema.parse(body)

    // Here you would typically:
    // 1. Save to database
    // 2. Send notification to agent
    // 3. Send confirmation email to client
    // 4. Create calendar reminder

    console.log("Call scheduling received:", validatedData)

    // Mock response - replace with actual database save
    const callId = `call_${Date.now()}`

    // In a real implementation, you might:
    // - Save to Supabase visits table with type 'call'
    // - Send email via Resend
    // - Create calendar event
    // - Set up automated reminder

    return NextResponse.json({
      success: true,
      callId,
      message: "Chamada agendada com sucesso",
    })
  } catch (error) {
    console.error("Error scheduling call:", error)

    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, error: "Dados inválidos", details: error.errors }, { status: 400 })
    }

    return NextResponse.json({ success: false, error: "Erro interno do servidor" }, { status: 500 })
  }
}
