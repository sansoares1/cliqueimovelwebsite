"use client"

import { useEffect, useRef, useState } from "react"
import { MapPin } from "./MapPin"

interface MapProperty {
  id: string
  title: string
  price: string | number
  location: string
  coordinates: { lat: number; lng: number }
  type: "development" | "resale"
}

interface MapViewProps {
  properties: MapProperty[]
  hoveredProperty: string | null
  onPropertyHover: (id: string | null) => void
  className?: string
}

export function MapView({ properties, hoveredProperty, onPropertyHover, className }: MapViewProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const [mapCenter, setMapCenter] = useState({ lat: -23.5505, lng: -46.6333 }) // São Paulo default

  useEffect(() => {
    if (properties.length > 0) {
      // Calculate center based on properties
      const avgLat = properties.reduce((sum, prop) => sum + prop.coordinates.lat, 0) / properties.length
      const avgLng = properties.reduce((sum, prop) => sum + prop.coordinates.lng, 0) / properties.length
      setMapCenter({ lat: avgLat, lng: avgLng })
    }
  }, [properties])

  return (
    <div
      ref={mapRef}
      className={`relative bg-gray-100 rounded-lg overflow-hidden ${className}`}
      style={{ backgroundColor: "var(--brand-bg)" }}
    >
      {/* Map Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-green-50" />

      {/* Grid Pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(var(--brand-border) 1px, transparent 1px),
            linear-gradient(90deg, var(--brand-border) 1px, transparent 1px)
          `,
          backgroundSize: "20px 20px",
        }}
      />

      {/* Map Pins */}
      <div className="absolute inset-0">
        {properties.map((property, index) => {
          // Simple positioning based on index for demo
          // In a real implementation, you'd use actual map coordinates
          const x = 20 + (index % 4) * 25 + Math.random() * 10
          const y = 20 + Math.floor(index / 4) * 25 + Math.random() * 10

          return (
            <MapPin
              key={property.id}
              property={property}
              isHovered={hoveredProperty === property.id}
              onHover={onPropertyHover}
              style={{
                position: "absolute",
                left: `${x}%`,
                top: `${y}%`,
                transform: "translate(-50%, -100%)",
              }}
            />
          )
        })}
      </div>

      {/* Map Controls */}
      <div className="absolute top-4 right-4 flex flex-col gap-2">
        <button
          className="w-8 h-8 rounded border flex items-center justify-center text-sm font-bold hover:bg-gray-50 transition-colors"
          style={{
            backgroundColor: "var(--brand-card)",
            borderColor: "var(--brand-border)",
            color: "var(--brand-fg)",
          }}
          onClick={() => {
            /* Zoom in logic */
          }}
        >
          +
        </button>
        <button
          className="w-8 h-8 rounded border flex items-center justify-center text-sm font-bold hover:bg-gray-50 transition-colors"
          style={{
            backgroundColor: "var(--brand-card)",
            borderColor: "var(--brand-border)",
            color: "var(--brand-fg)",
          }}
          onClick={() => {
            /* Zoom out logic */
          }}
        >
          −
        </button>
      </div>

      {/* Map Legend */}
      <div
        className="absolute bottom-4 left-4 p-3 rounded-lg border"
        style={{
          backgroundColor: "var(--brand-card)",
          borderColor: "var(--brand-border)",
        }}
      >
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "var(--brand-primary)" }} />
            <span style={{ color: "var(--brand-fg)" }}>Lançamentos</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "var(--brand-accent)" }} />
            <span style={{ color: "var(--brand-fg)" }}>Revenda</span>
          </div>
        </div>
      </div>
    </div>
  )
}
