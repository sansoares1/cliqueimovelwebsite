import { type NextRequest, NextResponse } from "next/server"
import { cookies } from "next/headers"

// Admin credentials (in production, use proper authentication)
const ADMIN_CREDENTIALS = {
  "admin@cliqueimovel.com": "admin123",
  "maria@cliqueimovel.com": "maria123",
}

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    // Validate credentials
    if (
      !ADMIN_CREDENTIALS[email as keyof typeof ADMIN_CREDENTIALS] ||
      ADMIN_CREDENTIALS[email as keyof typeof ADMIN_CREDENTIALS] !== password
    ) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }

    // Generate admin token (in production, use proper JWT)
    const token = "valid-admin-token"

    // Set secure cookie
    const cookieStore = cookies()
    cookieStore.set("admin-token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 86400, // 24 hours
      path: "/",
    })

    return NextResponse.json({
      success: true,
      token,
      user: {
        email,
        role: "admin",
      },
    })
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
