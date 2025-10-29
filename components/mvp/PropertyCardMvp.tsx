import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Bed, Bath, Square, MapPin, Heart, Share2, Eye } from "lucide-react"
import type { Property } from "@/lib/mvp-data/properties"

interface PropertyCardMvpProps {
  property: Property
  showActions?: boolean
}

export function PropertyCardMvp({ property, showActions = true }: PropertyCardMvpProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price)
  }

  const getDisplayPrice = () => {
    if (property.transaction_type === "rent" && property.rent_price) {
      return `${formatPrice(property.rent_price)}/mês`
    }
    if (property.transaction_type === "both") {
      return (
        <div className="space-y-1">
          <div className="font-bold">{formatPrice(property.price)}</div>
          {property.rent_price && <div className="text-sm text-gray-600">{formatPrice(property.rent_price)}/mês</div>}
        </div>
      )
    }
    return formatPrice(property.price)
  }

  const getPropertyTypeLabel = (type: string) => {
    const labels = {
      apartment: "Apartamento",
      house: "Casa",
      commercial: "Comercial",
      land: "Terreno",
      condo: "Condomínio",
    }
    return labels[type as keyof typeof labels] || type
  }

  const getTransactionTypeLabel = (type: string) => {
    const labels = {
      sale: "Venda",
      rent: "Aluguel",
      both: "Venda/Aluguel",
    }
    return labels[type as keyof typeof labels] || type
  }

  return (
    <Card className="group hover:shadow-xl transition-all duration-300 overflow-hidden border-0 shadow-md">
      <div className="relative">
        {/* Property Image */}
        <Link href={`/mvp-properties/${property.slug}`}>
          <div className="aspect-[4/3] overflow-hidden">
            <img
              src={property.images?.[0] || "/placeholder.svg?height=300&width=400&query=modern property exterior"}
              alt={property.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />

            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
        </Link>

        {/* Top badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          {property.is_featured && (
            <Badge className="bg-yellow-500 text-white font-semibold shadow-lg">⭐ Destaque</Badge>
          )}
          <Badge variant="secondary" className="bg-white/90 text-gray-800 font-medium">
            {getPropertyTypeLabel(property.property_type)}
          </Badge>
          <Badge variant="outline" className="bg-white/90 text-gray-700 border-gray-300">
            {getTransactionTypeLabel(property.transaction_type)}
          </Badge>
        </div>

        {/* Price */}
        <div className="absolute top-3 right-3">
          <div className="bg-white/95 backdrop-blur-sm rounded-lg px-3 py-2 shadow-lg">
            <div className="text-lg font-bold text-gray-900">{getDisplayPrice()}</div>
          </div>
        </div>

        {/* Action buttons */}
        {showActions && (
          <div className="absolute bottom-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <Button size="sm" variant="secondary" className="bg-white/90 hover:bg-white">
              <Heart className="w-4 h-4" />
            </Button>
            <Button size="sm" variant="secondary" className="bg-white/90 hover:bg-white">
              <Share2 className="w-4 h-4" />
            </Button>
          </div>
        )}

        {/* Image count indicator */}
        {property.images && property.images.length > 1 && (
          <div className="absolute bottom-3 left-3 bg-black/70 text-white px-2 py-1 rounded-md text-sm flex items-center gap-1">
            <Eye className="w-3 h-3" />
            {property.images.length} fotos
          </div>
        )}
      </div>

      <CardContent className="p-5">
        <Link href={`/mvp-properties/${property.slug}`}>
          <h3 className="font-semibold text-lg mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors leading-tight">
            {property.title}
          </h3>
        </Link>

        <div className="flex items-center text-gray-600 mb-4">
          <MapPin className="w-4 h-4 mr-2 text-gray-400" />
          <span className="text-sm">
            {property.address_neighborhood}, {property.address_city}
          </span>
        </div>

        {/* Property details */}
        <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
          <div className="flex items-center gap-4">
            {property.bedrooms > 0 && (
              <div className="flex items-center gap-1">
                <Bed className="w-4 h-4 text-gray-400" />
                <span>
                  {property.bedrooms} {property.bedrooms === 1 ? "quarto" : "quartos"}
                </span>
              </div>
            )}

            {property.bathrooms > 0 && (
              <div className="flex items-center gap-1">
                <Bath className="w-4 h-4 text-gray-400" />
                <span>
                  {property.bathrooms} {property.bathrooms === 1 ? "banheiro" : "banheiros"}
                </span>
              </div>
            )}

            {property.area_total > 0 && (
              <div className="flex items-center gap-1">
                <Square className="w-4 h-4 text-gray-400" />
                <span>{property.area_total}m²</span>
              </div>
            )}
          </div>
        </div>

        {/* Features preview */}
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
        <Link href={`/mvp-properties/${property.slug}`}>
          <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-300">
            Ver Detalhes
          </Button>
        </Link>
      </CardContent>
    </Card>
  )
}
