import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Admin panel protection
  if (pathname.startsWith("/admin")) {
    const adminToken = request.cookies.get("admin-token")

    // Allow access to login page
    if (pathname === "/admin/login") {
      // Redirect to dashboard if already authenticated
      if (adminToken) {
        return NextResponse.redirect(new URL("/admin", request.url))
      }
      return NextResponse.next()
    }

    // Require authentication for all other admin pages
    if (!adminToken) {
      return NextResponse.redirect(new URL("/admin/login", request.url))
    }

    // Verify admin token (in a real app, you'd validate against your auth system)
    try {
      // Add your token validation logic here
      const isValidToken = validateAdminToken(adminToken.value)
      if (!isValidToken) {
        const response = NextResponse.redirect(new URL("/admin/login", request.url))
        response.cookies.delete("admin-token")
        return response
      }
    } catch (error) {
      const response = NextResponse.redirect(new URL("/admin/login", request.url))
      response.cookies.delete("admin-token")
      return response
    }
  }

  return NextResponse.next()
}

function validateAdminToken(token: string): boolean {
  // Implement your token validation logic here
  // This is a simplified example
  return token === "valid-admin-token"
}

export const config = {
  matcher: ["/admin/:path*"],
}
