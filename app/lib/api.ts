// Client-side API helpers for server communication

export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
}

export interface LeadResponse {
  success: boolean
  message: string
  leadId?: string
  timestamp?: string
  error?: string
  details?: string
}

export interface LeadData {
  name: string
  email: string
  phone: string
  message?: string
  propertyId?: string
  propertyType?: "development" | "resale"
  propertyTitle?: string
  source?: string
  contactPreference?: string
  visitDate?: string
  visitTime?: string
}

/**
 * Submit a lead to the server
 * @param data Lead submission data
 * @returns Promise with submission result
 */
export async function submitLead(data: LeadData): Promise<LeadResponse> {
  try {
    const response = await fetch("/api/lead", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    })

    const result = await response.json()

    if (response.ok) {
      return { success: true, message: "Lead submitted successfully", ...result }
    } else {
      return { success: false, message: result.error || "Failed to submit lead" }
    }
  } catch (error) {
    console.error("Error submitting lead:", error)
    return { success: false, message: "Network error occurred" }
  }
}

/**
 * Validate lead data before submission
 * @param lead Lead data to validate
 * @returns Validation result with errors if any
 */
export function validateLead(lead: Partial<LeadData>): {
  isValid: boolean
  errors: Record<string, string>
} {
  const errors: Record<string, string> = {}

  // Required fields
  if (!lead.name?.trim()) {
    errors.name = "Name is required"
  }

  if (!lead.email?.trim()) {
    errors.email = "Email is required"
  } else {
    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(lead.email)) {
      errors.email = "Invalid email format"
    }
  }

  if (!lead.phone?.trim()) {
    errors.phone = "Phone is required"
  }

  // Optional field validations
  if (lead.visitDate) {
    const date = new Date(lead.visitDate)
    if (isNaN(date.getTime())) {
      errors.visitDate = "Invalid date format"
    } else if (date < new Date()) {
      errors.visitDate = "Date must be in the future"
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}

/**
 * Format phone number for display
 * @param phone Raw phone number
 * @returns Formatted phone number
 */
export function formatPhone(phone: string): string {
  // Remove all non-digits
  const digits = phone.replace(/\D/g, "")

  // Portuguese mobile format: +351 9XX XXX XXX
  if (digits.length === 9 && digits.startsWith("9")) {
    return `+351 ${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}`
  }

  // International format fallback
  if (digits.length > 10) {
    return `+${digits.slice(0, -9)} ${digits.slice(-9, -6)} ${digits.slice(-6, -3)} ${digits.slice(-3)}`
  }

  return phone // Return original if can't format
}

/**
 * Get user's preferred language from browser
 * @returns Language code (en, pt, es)
 */
export function getBrowserLanguage(): "en" | "pt" | "es" {
  if (typeof window === "undefined") return "pt"

  const lang = navigator.language.toLowerCase()

  if (lang.startsWith("en")) return "en"
  if (lang.startsWith("es")) return "es"
  return "pt" // Default to Portuguese
}

/**
 * Track lead interaction for analytics
 * @param action Action performed
 * @param properties Additional properties
 */
export function trackLeadAction(
  action: "modal_opened" | "form_started" | "form_submitted" | "form_error",
  properties?: Record<string, any>,
) {
  if (typeof window === "undefined") return

  // Dispatch custom event for analytics systems
  window.dispatchEvent(
    new CustomEvent("lead:action", {
      detail: {
        action,
        timestamp: new Date().toISOString(),
        url: window.location.href,
        ...properties,
      },
    }),
  )

  // Console log for development
  console.log("📊 Lead Action:", action, properties)
}

export async function apiRequest<T = any>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(endpoint, {
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      ...options,
    })

    const data = await response.json()

    if (!response.ok) {
      return {
        success: false,
        error: data.error || "An error occurred",
      }
    }

    return {
      success: true,
      data,
    }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Network error",
    }
  }
}
