"use client"

import { useState } from "react"
import { MapPin, Bed, Bath, Maximize } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

interface MapViewProps {
  properties: any[]
  onPropertyHover?: (propertyId: string | null) => void
  hoveredPropertyId?: string | null
}

export function MapView({ properties, onPropertyHover, hoveredPropertyId }: MapViewProps) {
  const [selectedProperty, setSelectedProperty] = useState<any>(null)

  // Mock map implementation - in a real app, you'd use Google Maps, Mapbox, etc.
  return (
    <div className="relative w-full h-full bg-gray-100 rounded-lg overflow-hidden">
      {/* Map Background */}
      <div
        className="w-full h-full bg-gradient-to-br from-blue-50 to-green-50 relative"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23e5e7eb' fillOpacity='0.3'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      >
        {/* Property Pins */}
        {properties.map((property, index) => (
          <div
            key={property.id}
            className={`absolute transform -translate-x-1/2 -translate-y-full cursor-pointer transition-all duration-200 ${
              hoveredPropertyId === property.id ? "scale-110 z-20" : "z-10"
            }`}
            style={{
              left: `${20 + (index % 5) * 15}%`,
              top: `${20 + Math.floor(index / 5) * 20}%`,
            }}
            onMouseEnter={() => {
              setSelectedProperty(property)
              onPropertyHover?.(property.id)
            }}
            onMouseLeave={() => {
              setSelectedProperty(null)
              onPropertyHover?.(null)
            }}
          >
            {/* Pin */}
            <div
              className={`w-8 h-8 rounded-full border-2 border-white shadow-lg flex items-center justify-center ${
                hoveredPropertyId === property.id ? "bg-red-500" : "bg-blue-500 hover:bg-blue-600"
              }`}
            >
              <MapPin className="w-4 h-4 text-white" />
            </div>

            {/* Tooltip */}
            {selectedProperty?.id === property.id && (
              <Card className="absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 w-64 shadow-xl z-30">
                <CardContent className="p-3">
                  <div className="flex gap-3">
                    <img
                      src={property.images?.[0] || property.image}
                      alt={property.name || property.title}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-sm truncate" style={{ color: "var(--brand-fg)" }}>
                        {property.name || property.title}
                      </h4>
                      <p className="text-xs mb-1" style={{ color: "var(--brand-muted)" }}>
                        {property.location.city}
                      </p>
                      <div className="flex items-center gap-2 text-xs" style={{ color: "var(--brand-muted)" }}>
                        {property.bedrooms && (
                          <div className="flex items-center gap-1">
                            <Bed className="w-3 h-3" />
                            {property.bedrooms}
                          </div>
                        )}
                        {property.bathrooms && (
                          <div className="flex items-center gap-1">
                            <Bath className="w-3 h-3" />
                            {property.bathrooms}
                          </div>
                        )}
                        {property.area && (
                          <div className="flex items-center gap-1">
                            <Maximize className="w-3 h-3" />
                            {property.area}m²
                          </div>
                        )}
                      </div>
                      <div className="mt-1">
                        <span className="font-bold text-sm" style={{ color: "var(--brand-primary)" }}>
                          €{(property.price || property.startingPrice)?.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        ))}

        {/* Map Controls */}
        <div className="absolute top-4 right-4 flex flex-col gap-2">
          <button className="w-10 h-10 bg-white rounded-lg shadow-md flex items-center justify-center hover:bg-gray-50">
            <span className="text-lg font-bold">+</span>
          </button>
          <button className="w-10 h-10 bg-white rounded-lg shadow-md flex items-center justify-center hover:bg-gray-50">
            <span className="text-lg font-bold">−</span>
          </button>
        </div>

        {/* Map Attribution */}
        <div className="absolute bottom-2 left-2 text-xs text-gray-500 bg-white/80 px-2 py-1 rounded">
          © Mapa simulado para demonstração
        </div>
      </div>
    </div>
  )
}
