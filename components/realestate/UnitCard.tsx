"use client"

import { Bed, Bath, Square, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Unit } from "../../app/lib/mvp/types/contracts"

interface UnitCardProps {
  unit: Unit
  onContactClick?: () => void
}

export function UnitCard({ unit, onContactClick }: UnitCardProps) {
  const formatPrice = (price: number) =>
    new Intl.NumberFormat("pt-PT", {
      style: "currency",
      currency: "EUR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price)

  const pricePerSqm = Math.round(unit.price / unit.area)

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="font-semibold text-lg text-gray-900">{unit.type}</h3>
            <div className="text-2xl font-bold text-blue-600 mt-1">{formatPrice(unit.price)}</div>
            <div className="text-sm text-gray-600">{formatPrice(pricePerSqm)}/m²</div>
          </div>
          <div className="text-right">
            {unit.floor && (
              <div className="text-sm text-gray-600 mb-1">
                <MapPin className="w-4 h-4 inline mr-1" />
                {unit.floor}º andar
              </div>
            )}
            {unit.orientation && (
              <Badge variant="outline" className="text-xs">
                {unit.orientation}
              </Badge>
            )}
          </div>
        </div>

        <div className="flex items-center gap-6 mb-4 text-gray-600">
          <div className="flex items-center">
            <Bed className="w-4 h-4 mr-2" />
            <span className="text-sm">
              {unit.bedrooms} quarto{unit.bedrooms !== 1 ? "s" : ""}
            </span>
          </div>
          <div className="flex items-center">
            <Bath className="w-4 h-4 mr-2" />
            <span className="text-sm">{unit.bathrooms} WC</span>
          </div>
          <div className="flex items-center">
            <Square className="w-4 h-4 mr-2" />
            <span className="text-sm">{unit.area}m²</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            {unit.balcony && (
              <Badge variant="secondary" className="text-xs">
                Varanda
              </Badge>
            )}
            {unit.parking && (
              <Badge variant="secondary" className="text-xs">
                Estacionamento
              </Badge>
            )}
            {unit.storage && (
              <Badge variant="secondary" className="text-xs">
                Arrumos
              </Badge>
            )}
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={onContactClick}>
              Mais Info
            </Button>
            <Button size="sm" onClick={onContactClick}>
              Contactar
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
