import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Bed, Bath, Square } from "lucide-react"
import type { ResaleProperty } from "@/lib/mvp/types/contracts"

interface ResaleCardMvpProps {
  property: ResaleProperty
}

const typeLabels = {
  apartment: "Apartamento",
  house: "Moradia",
  loft: "Loft",
  land: "Terreno",
  office: "Escritório",
}

export function ResaleCardMvp({ property }: ResaleCardMvpProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("pt-PT", {
      style: "currency",
      currency: "EUR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price)
  }

  return (
    <Card className="group hover:shadow-xl transition-all duration-300 overflow-hidden border-0 shadow-md bg-white">
      <div className="relative">
        {/* Property Image */}
        <Link href={`/mvp-properties/${property.id}`}>
          <div className="aspect-[4/3] overflow-hidden">
            <img
              src={property.heroImage || "/placeholder.svg"}
              alt={property.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />

            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
        </Link>

        {/* Property Type Badge */}
        <div className="absolute top-3 left-3">
          <Badge variant="secondary" className="bg-white/90 text-gray-800 font-medium">
            {typeLabels[property.type]}
          </Badge>
        </div>

        {/* Energy Rating */}
        {property.energyRating && (
          <div className="absolute top-3 right-3">
            <Badge className="bg-green-500 text-white font-semibold">{property.energyRating}</Badge>
          </div>
        )}

        {/* Price */}
        <div className="absolute bottom-3 right-3">
          <div className="bg-white/95 backdrop-blur-sm rounded-lg px-3 py-2 shadow-lg">
            <div className="text-lg font-bold text-gray-900">{formatPrice(property.price)}</div>
          </div>
        </div>
      </div>

      <CardContent className="p-5">
        <Link href={`/mvp-properties/${property.id}`}>
          <h3 className="font-semibold text-lg mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors leading-tight">
            {property.title}
          </h3>
        </Link>

        <div className="flex items-center text-gray-600 mb-4">
          <MapPin className="w-4 h-4 mr-2 text-gray-400" />
          <span className="text-sm">
            {property.city}, {property.district}
          </span>
        </div>

        {/* Property Details */}
        <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
          <div className="flex items-center gap-4">
            {property.bedrooms > 0 && (
              <div className="flex items-center gap-1">
                <Bed className="w-4 h-4 text-gray-400" />
                <span>{property.bedrooms}</span>
              </div>
            )}

            <div className="flex items-center gap-1">
              <Bath className="w-4 h-4 text-gray-400" />
              <span>{property.bathrooms}</span>
            </div>

            <div className="flex items-center gap-1">
              <Square className="w-4 h-4 text-gray-400" />
              <span>{property.area}m²</span>
            </div>
          </div>
        </div>

        {/* Features Preview */}
        {property.features && property.features.length > 0 && (
          <div className="mb-4">
            <div className="flex flex-wrap gap-1">
              {property.features.slice(0, 3).map((feature, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {feature}
                </Badge>
              ))}
              {property.features.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{property.features.length - 3} mais
                </Badge>
              )}
            </div>
          </div>
        )}

        {/* CTA Button */}
        <Link href={`/mvp-properties/${property.id}`}>
          <div className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white text-center py-3 rounded-lg font-medium transition-all duration-300 group-hover:shadow-lg">
            Ver Detalhes
          </div>
        </Link>
      </CardContent>
    </Card>
  )
}
