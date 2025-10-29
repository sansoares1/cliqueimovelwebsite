"use client"
import { useRouter } from "next/navigation"
import { AdminLogin } from "@/components/admin/auth/admin-login"

export default function AdminLoginPage() {
  const router = useRouter()

  const handleLogin = async (credentials: { email: string; password: string }) => {
    try {
      // Simulate API call for admin authentication
      const response = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(credentials),
      })

      if (response.ok) {
        const { token } = await response.json()

        // Set admin token cookie
        document.cookie = `admin-token=${token}; path=/; max-age=86400; secure; samesite=strict`

        // Redirect to admin dashboard
        router.push("/admin")
        return true
      } else {
        return false
      }
    } catch (error) {
      console.error("Login error:", error)
      return false
    }
  }

  return <AdminLogin onLogin={handleLogin} />
}
