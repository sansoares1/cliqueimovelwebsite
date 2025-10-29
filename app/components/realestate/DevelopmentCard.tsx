"use client"

import type React from "react"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "../../../components/ui/card"
import { Button } from "../../../components/ui/button"
import { Badge } from "../../../components/ui/badge"
import { Heart, MapPin, Calendar, Users, ChevronLeft, ChevronRight } from "lucide-react"

interface Development {
  id: string
  name: string
  location: string
  description: string
  priceFrom: number
  images: string[]
  status: string
  deliveryDate?: string
  unitTypes: Array<{
    type: string
    bedrooms: number
    area: number
    price: number
  }>
  amenities: string[]
  slug: string
}

interface DevelopmentCardProps {
  development: Development
}

export function DevelopmentCard({ development }: DevelopmentCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isFavorite, setIsFavorite] = useState(false)

  const nextImage = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setCurrentImageIndex((prev) => (prev === development.images.length - 1 ? 0 : prev + 1))
  }

  const prevImage = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setCurrentImageIndex((prev) => (prev === 0 ? development.images.length - 1 : prev - 1))
  }

  const toggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsFavorite(!isFavorite)
  }

  return (
    <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={development.images?.[currentImageIndex] || "/placeholder.svg?height=300&width=400"}
          alt={development.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {/* Image Navigation */}
        {development.images && development.images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/50 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/70"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/50 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/70"
              aria-label="Next image"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            {/* Image Indicators */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
              {development.images.map((_, index) => (
                <div
                  key={index}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index === currentImageIndex ? "bg-white" : "bg-white/50"
                  }`}
                />
              ))}
            </div>
          </>
        )}

        {/* Status Badge */}
        <div className="absolute top-4 left-4">
          <Badge
            className={
              development.status === "available"
                ? "bg-green-500 text-white"
                : development.status === "coming-soon"
                  ? "bg-blue-500 text-white"
                  : "bg-orange-500 text-white"
            }
          >
            {development.status === "available"
              ? "Disponível"
              : development.status === "coming-soon"
                ? "Em Breve"
                : "Vendido"}
          </Badge>
        </div>

        {/* Favorite Button */}
        <button
          onClick={toggleFavorite}
          className="absolute top-4 right-4 w-8 h-8 bg-white/80 rounded-full flex items-center justify-center hover:bg-white transition-colors"
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
        >
          <Heart className={`w-4 h-4 ${isFavorite ? "fill-red-500 text-red-500" : "text-gray-600"}`} />
        </button>
      </div>

      <CardContent className="p-6">
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
          <MapPin className="w-4 h-4" />
          {development.location}
        </div>

        <h3 className="text-xl font-semibold text-gray-900 mb-2 line-clamp-1">{development.name}</h3>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{development.description}</p>

        {/* Unit Types */}
        <div className="flex items-center gap-2 mb-4">
          <Users className="w-4 h-4 text-gray-400" />
          <span className="text-sm text-gray-600">
            {development.unitTypes?.map((unit) => `T${unit.bedrooms}`).join(", ") || "Vários tipos"}
          </span>
        </div>

        {/* Delivery Date */}
        {development.deliveryDate && (
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-600">Entrega: {development.deliveryDate}</span>
          </div>
        )}

        <div className="flex items-center justify-between">
          <div>
            <div className="text-2xl font-bold text-gray-900">€{development.priceFrom?.toLocaleString()}</div>
            <div className="text-sm text-gray-600">A partir de</div>
          </div>
          <Link href={`/developments/${development.slug}`}>
            <Button size="sm">Ver detalhes</Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
