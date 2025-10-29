import type React from "react"
import { Badge } from "../../components/ui/badge"

interface MockBadgeProps {
  children: React.ReactNode
  variant?: "default" | "secondary" | "destructive" | "outline"
  className?: string
}

export function MockBadge({ children, variant = "default", className = "" }: MockBadgeProps) {
  return (
    <Badge variant={variant} className={className}>
      {children}
    </Badge>
  )
}
