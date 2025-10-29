export interface LeadPayload {
  name: string
  email: string
  phone: string
  preferredDate?: string
  preferredTime?: string
  message?: string
  propertyId?: string
  propertyType?: "development" | "resale"
  source: string
}

export async function submitLead(payload: LeadPayload): Promise<{ success: boolean; message: string }> {
  // Mock implementation - replace with actual API call
  console.log("Lead submitted:", payload)

  // Dispatch custom event for analytics/tracking
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("lead:submitted", { detail: payload }))
  }

  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000))

  return {
    success: true,
    message: "Obrigado! Entraremos em contacto em breve.",
  }
}
