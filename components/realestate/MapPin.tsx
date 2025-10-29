"use client"

import type React from "react"

import { useState } from "react"
import { MapPinIcon } from "lucide-react"

interface MapProperty {
  id: string
  title: string
  price: string | number
  location: string
  coordinates: { lat: number; lng: number }
  type: "development" | "resale"
}

interface MapPinProps {
  property: MapProperty
  isHovered: boolean
  onHover: (id: string | null) => void
  style?: React.CSSProperties
}

export function MapPin({ property, isHovered, onHover, style }: MapPinProps) {
  const [showTooltip, setShowTooltip] = useState(false)

  const pinColor = property.type === "development" ? "var(--brand-primary)" : "var(--brand-accent)"

  return (
    <div
      style={style}
      className="relative cursor-pointer"
      onMouseEnter={() => {
        onHover(property.id)
        setShowTooltip(true)
      }}
      onMouseLeave={() => {
        onHover(null)
        setShowTooltip(false)
      }}
    >
      {/* Pin */}
      <div
        className={`w-8 h-8 rounded-full border-2 border-white shadow-lg flex items-center justify-center transition-all duration-200 ${
          isHovered ? "scale-110 z-10" : "scale-100"
        }`}
        style={{ backgroundColor: pinColor }}
      >
        <MapPinIcon className="w-4 h-4 text-white" />
      </div>

      {/* Tooltip */}
      {(showTooltip || isHovered) && (
        <div
          className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 p-3 rounded-lg border shadow-lg min-w-48 z-20"
          style={{
            backgroundColor: "var(--brand-card)",
            borderColor: "var(--brand-border)",
          }}
        >
          <div className="text-sm font-semibold mb-1" style={{ color: "var(--brand-fg)" }}>
            {property.title}
          </div>
          <div className="text-xs mb-2" style={{ color: "var(--brand-muted)" }}>
            {property.location}
          </div>
          <div className="text-sm font-bold" style={{ color: pinColor }}>
            {typeof property.price === "string" ? property.price : `R$ ${property.price.toLocaleString()}`}
          </div>

          {/* Arrow */}
          <div
            className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent"
            style={{ borderTopColor: "var(--brand-card)" }}
          />
        </div>
      )}
    </div>
  )
}
