"use client"

import Image from "next/image"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Calendar } from "lucide-react"
import type { Development } from "@/app/lib/types"

interface DevelopmentCardProps {
  development: Development
}

export function DevelopmentCard({ development }: DevelopmentCardProps) {
  const formatPrice = (min?: number, max?: number): string => {
    if (!min && !max) return "Preço sob consulta"
    if (!max) return formatSinglePrice(min!)
    if (!min) return formatSinglePrice(max!)

    const formatter = new Intl.NumberFormat("pt-PT", {
      style: "currency",
      currency: "EUR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })

    return `${formatter.format(min)} - ${formatter.format(max)}`
  }

  const formatSinglePrice = (price: number): string => {
    return new Intl.NumberFormat("pt-PT", {
      style: "currency",
      currency: "EUR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price)
  }

  const getStatusLabel = (status?: string): string => {
    switch (status) {
      case "pre-launch":
        return "Pré-lançamento"
      case "selling":
        return "À venda"
      case "sold-out":
        return "Esgotado"
      default:
        return "Disponível"
    }
  }

  const getImageUrl = (): string => {
    if (development.images && Array.isArray(development.images) && development.images.length > 0) {
      return development.images[0]
    }
    return "/placeholder.svg?height=200&width=400"
  }

  const getSlug = (): string => {
    if (development.slug) return development.slug
    if (development.id) return development.id
    return ""
  }

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative h-48">
        <Image
          src={getImageUrl() || "/placeholder.svg"}
          alt={development.title || development.name || "Empreendimento"}
          fill
          className="object-cover"
        />
        <Badge className="absolute top-2 right-2">{getStatusLabel(development.status)}</Badge>
      </div>
      <CardHeader>
        <CardTitle className="text-lg line-clamp-1">{development.title || development.name || "Sem título"}</CardTitle>
        <div className="flex items-center text-gray-600">
          <MapPin className="h-4 w-4 mr-1 flex-shrink-0" />
          <span className="text-sm line-clamp-1">
            {development.location || "Localização não disponível"}
            {development.city && `, ${development.city}`}
          </span>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="text-lg font-semibold text-blue-600">
            {formatPrice(development.priceRange?.min, development.priceRange?.max)}
          </div>
          {development.deliveryDate && (
            <div className="flex items-center gap-1 text-sm text-gray-600">
              <Calendar className="h-4 w-4" />
              <span>Entrega: {development.deliveryDate}</span>
            </div>
          )}
          {development.totalUnits != null && development.availableUnits != null && (
            <div className="text-sm text-gray-600">
              {development.availableUnits} de {development.totalUnits} unidades disponíveis
            </div>
          )}
          {development.description && <p className="text-sm text-gray-600 line-clamp-2">{development.description}</p>}
        </div>
        <Link href={`/developments/${getSlug()}`}>
          <Button className="w-full mt-4 bg-transparent" variant="outline">
            Ver Empreendimento
          </Button>
        </Link>
      </CardContent>
    </Card>
  )
}
