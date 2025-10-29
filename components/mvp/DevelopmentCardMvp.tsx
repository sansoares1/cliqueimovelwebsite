import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Calendar, Building } from "lucide-react"
import type { DevelopmentProject } from "@/lib/mvp/types/contracts"

interface DevelopmentCardMvpProps {
  development: DevelopmentProject
}

const statusLabels = {
  launch: "Lançamento",
  under_construction: "Em Construção",
  ready: "Pronto",
}

const statusColors = {
  launch: "bg-green-500",
  under_construction: "bg-yellow-500",
  ready: "bg-blue-500",
}

export function DevelopmentCardMvp({ development }: DevelopmentCardMvpProps) {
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
        {/* Development Image */}
        <Link href={`/mvp-developments/${development.slug}`}>
          <div className="aspect-[4/3] overflow-hidden">
            <img
              src={development.heroImage || "/placeholder.svg"}
              alt={development.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />

            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
        </Link>

        {/* Status Badge */}
        <div className="absolute top-3 left-3">
          <Badge className={`${statusColors[development.status]} text-white font-semibold shadow-lg`}>
            {statusLabels[development.status]}
          </Badge>
        </div>

        {/* Price */}
        <div className="absolute top-3 right-3">
          <div className="bg-white/95 backdrop-blur-sm rounded-lg px-3 py-2 shadow-lg">
            <div className="text-sm text-gray-600">A partir de</div>
            <div className="text-lg font-bold text-gray-900">{formatPrice(development.startingPrice)}</div>
          </div>
        </div>
      </div>

      <CardContent className="p-5">
        <Link href={`/mvp-developments/${development.slug}`}>
          <h3 className="font-semibold text-lg mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors leading-tight">
            {development.name}
          </h3>
        </Link>

        <p className="text-sm text-gray-600 mb-3 line-clamp-1">por {development.builderName}</p>

        <div className="space-y-2 mb-4">
          <div className="flex items-center text-gray-600 text-sm">
            <MapPin className="w-4 h-4 mr-2 text-gray-400" />
            <span>
              {development.city}, {development.district}
            </span>
          </div>

          {development.deliveryQuarter && (
            <div className="flex items-center text-gray-600 text-sm">
              <Calendar className="w-4 h-4 mr-2 text-gray-400" />
              <span>Entrega: {development.deliveryQuarter}</span>
            </div>
          )}

          <div className="flex items-center text-gray-600 text-sm">
            <Building className="w-4 h-4 mr-2 text-gray-400" />
            <span>{development.units.length} unidades disponíveis</span>
          </div>
        </div>

        {/* Amenities Preview */}
        {development.amenities && development.amenities.length > 0 && (
          <div className="mb-4">
            <div className="flex flex-wrap gap-1">
              {development.amenities.slice(0, 3).map((amenity, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {amenity}
                </Badge>
              ))}
              {development.amenities.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{development.amenities.length - 3} mais
                </Badge>
              )}
            </div>
          </div>
        )}

        {/* CTA Button */}
        <Link href={`/mvp-developments/${development.slug}`}>
          <div className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white text-center py-3 rounded-lg font-medium transition-all duration-300 group-hover:shadow-lg">
            Ver Projeto
          </div>
        </Link>
      </CardContent>
    </Card>
  )
}
