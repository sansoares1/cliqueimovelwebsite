"use client"

import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Bed, Bath, Square } from "lucide-react"
import type { Property } from "@/app/lib/types"

interface PropertyCardProps {
  property: Property
  onViewDetails?: () => void
}

export function PropertyCard({ property, onViewDetails }: PropertyCardProps) {
  const getLocationString = (location: any): string => {
    if (!location) return "Localização não disponível"

    if (typeof location === "string") {
      return location
    }

    if (typeof location === "object") {
      const parts = []
      if (location.city) parts.push(location.city)
      if (location.district) parts.push(location.district)
      return parts.length > 0 ? parts.join(", ") : "Localização não disponível"
    }

    return "Localização não disponível"
  }

  const formatPrice = (price?: number): string => {
    if (!price || price === 0) return "Preço sob consulta"

    return new Intl.NumberFormat("pt-PT", {
      style: "currency",
      currency: "EUR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price)
  }

  const getImageUrl = (): string => {
    if (property.images && Array.isArray(property.images) && property.images.length > 0) {
      return property.images[0]
    }
    return "/placeholder.svg?height=200&width=400"
  }

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative h-48">
        <Image
          src={getImageUrl() || "/placeholder.svg"}
          alt={property.title || "Propriedade"}
          fill
          className="object-cover"
        />
        {property.status && (
          <Badge className="absolute top-2 right-2 capitalize">
            {property.status === "available" ? "Disponível" : property.status === "sold" ? "Vendido" : "Reservado"}
          </Badge>
        )}
      </div>
      <CardHeader>
        <CardTitle className="text-lg line-clamp-1">{property.title || "Sem título"}</CardTitle>
        <div className="flex items-center text-gray-600">
          <MapPin className="h-4 w-4 mr-1 flex-shrink-0" />
          <span className="text-sm line-clamp-1">{getLocationString(property.location)}</span>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="text-xl font-bold text-blue-600">{formatPrice(property.price)}</div>
          <div className="flex items-center gap-4 text-sm text-gray-600">
            {property.bedrooms != null && (
              <div className="flex items-center gap-1">
                <Bed className="h-4 w-4" />
                <span>{property.bedrooms}</span>
              </div>
            )}
            {property.bathrooms != null && (
              <div className="flex items-center gap-1">
                <Bath className="h-4 w-4" />
                <span>{property.bathrooms}</span>
              </div>
            )}
            {property.area != null && (
              <div className="flex items-center gap-1">
                <Square className="h-4 w-4" />
                <span>{property.area}m²</span>
              </div>
            )}
          </div>
          {property.description && <p className="text-sm text-gray-600 line-clamp-2">{property.description}</p>}
        </div>
        <Button className="w-full mt-4 bg-transparent" variant="outline" onClick={onViewDetails}>
          Ver Detalhes
        </Button>
      </CardContent>
    </Card>
  )
}
