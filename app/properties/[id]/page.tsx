"use client"

import { useState, useEffect } from "react"
import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowLeft,
  MapPin,
  Bed,
  Bath,
  Square,
  Phone,
  Heart,
  ChevronLeft,
  ChevronRight,
  MessageSquare,
  CalendarDays,
  Video,
  Mail,
  Share2,
  Download,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { LeadModal } from "@/components/realestate/LeadModal"
import { BookVisitModal } from "@/components/realestate/BookVisitModal"
import { ScheduleCallModal } from "@/components/realestate/ScheduleCallModal"
import { ShareModal } from "@/components/realestate/ShareModal"
import { getPropertyById, type Property } from "@/app/lib/data/client"

export default function PropertyDetailPage({
  params,
}: {
  params: { id: string }
}) {
  const [property, setProperty] = useState<Property | null>(null)
  const [loading, setLoading] = useState(true)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isFavorite, setIsFavorite] = useState(false)

  useEffect(() => {
    async function loadProperty() {
      try {
        const propertyData = await getPropertyById(params.id)
        setProperty(propertyData)
      } catch (error) {
        console.error("Error loading property:", error)
        setProperty(null)
      } finally {
        setLoading(false)
      }
    }

    loadProperty()
  }, [params.id])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1d2972] mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando propriedade...</p>
        </div>
      </div>
    )
  }

  if (!property) {
    notFound()
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("pt-PT", {
      style: "currency",
      currency: "EUR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price)
  }

  const formatPricePerSqm = (price: number, area: number) => {
    if (!area || area <= 0) return "N/A"
    const pricePerSqm = price / area
    return new Intl.NumberFormat("pt-PT", {
      style: "currency",
      currency: "EUR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(pricePerSqm)
  }

  const getLocationString = (location: Property["location"]) => {
    if (typeof location === "string") {
      return location
    }
    return `${location.address}, ${location.city}`
  }

  const nextImage = () => {
    if (property.images && property.images.length > 0) {
      setCurrentImageIndex((prev) => (prev === property.images.length - 1 ? 0 : prev + 1))
    }
  }

  const prevImage = () => {
    if (property.images && property.images.length > 0) {
      setCurrentImageIndex((prev) => (prev === 0 ? property.images.length - 1 : prev - 1))
    }
  }

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite)
    // Here you would typically call an API to update favorites
  }

  const statusLabels = {
    available: "Disponível",
    sold: "Vendido",
    reserved: "Reservado",
  }

  const statusColors = {
    available: "bg-green-100 text-green-800",
    sold: "bg-red-100 text-red-800",
    reserved: "bg-yellow-100 text-yellow-800",
  }

  const mockFeatures = [
    "Ar Condicionado",
    "Aquecimento Central",
    "Cozinha Equipada",
    "Roupeiros Embutidos",
    "Pavimento Flutuante",
    "Vidros Duplos",
    "Varanda",
    "Orientação Solar",
    "Certificação Energética A",
    "Sistema de Segurança",
  ]

  const mockNearbyPlaces = [
    { name: "Metro", distance: "200m", type: "transport" },
    { name: "Supermercado", distance: "300m", type: "shopping" },
    { name: "Escola", distance: "500m", type: "education" },
    { name: "Hospital", distance: "800m", type: "health" },
    { name: "Parque", distance: "400m", type: "leisure" },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link href="/explore" className="flex items-center text-[#1d2972] hover:text-[#cf2643] transition-colors">
              <ArrowLeft className="h-5 w-5 mr-2" />
              Voltar à pesquisa
            </Link>
            <div className="flex items-center gap-3">
              <Badge className={statusColors[property.status]}>{statusLabels[property.status]}</Badge>
              <ShareModal
                title={property.title}
                url={`/properties/${property.id}`}
                trigger={
                  <Button variant="outline" size="sm">
                    <Share2 className="h-4 w-4 mr-2" />
                    Partilhar
                  </Button>
                }
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Hero Section */}
            <div>
              <h1 className="text-4xl font-bold text-[#1d2972] mb-4">{property.title}</h1>
              <div className="flex items-center text-gray-600 mb-4">
                <MapPin className="h-5 w-5 mr-2" />
                <span className="text-lg">{getLocationString(property.location)}</span>
              </div>
              <div className="flex items-center space-x-6 text-lg">
                <div className="flex items-center text-gray-600">
                  <Bed className="h-5 w-5 mr-2" />
                  <span>{property.bedrooms} quartos</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Bath className="h-5 w-5 mr-2" />
                  <span>{property.bathrooms} casas de banho</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Square className="h-5 w-5 mr-2" />
                  <span>{property.area}m²</span>
                </div>
              </div>
            </div>

            {/* Image Gallery */}
            <Tabs defaultValue="photos" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="photos">Fotografias</TabsTrigger>
                <TabsTrigger value="floorplan">Planta</TabsTrigger>
              </TabsList>

              <TabsContent value="photos" className="space-y-4">
                {property.images && property.images.length > 0 && (
                  <div className="relative">
                    <div className="relative h-96 rounded-lg overflow-hidden">
                      <Image
                        src={property.images[currentImageIndex] || "/placeholder.svg"}
                        alt={property.title}
                        fill
                        className="object-cover"
                      />
                      {property.images.length > 1 && (
                        <>
                          <button
                            onClick={prevImage}
                            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-3 rounded-full hover:bg-black/70 transition-colors"
                          >
                            <ChevronLeft className="h-6 w-6" />
                          </button>
                          <button
                            onClick={nextImage}
                            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-3 rounded-full hover:bg-black/70 transition-colors"
                          >
                            <ChevronRight className="h-6 w-6" />
                          </button>
                        </>
                      )}
                    </div>
                    {property.images.length > 1 && (
                      <div className="flex justify-center mt-4 space-x-2">
                        {property.images.map((_, index) => (
                          <button
                            key={index}
                            onClick={() => setCurrentImageIndex(index)}
                            className={`w-3 h-3 rounded-full transition-colors ${
                              index === currentImageIndex ? "bg-[#cf2643]" : "bg-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                    )}

                    {/* Thumbnail Grid */}
                    {property.images.length > 1 && (
                      <div className="grid grid-cols-4 gap-2 mt-4">
                        {property.images.slice(1, 5).map((image, index) => (
                          <div
                            key={index}
                            className="relative h-20 rounded cursor-pointer overflow-hidden"
                            onClick={() => setCurrentImageIndex(index + 1)}
                          >
                            <Image
                              src={image || "/placeholder.svg"}
                              alt={`${property.title} - ${index + 2}`}
                              fill
                              className="object-cover hover:scale-105 transition-transform"
                            />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </TabsContent>

              <TabsContent value="floorplan" className="space-y-4">
                <div className="relative h-96 rounded-lg overflow-hidden border bg-white">
                  <Image src="/2-bedroom-floor-plan.png" alt="Planta do imóvel" fill className="object-contain p-4" />
                </div>
              </TabsContent>
            </Tabs>

            {/* Description */}
            {property.description && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl text-[#1d2972]">Descrição</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 leading-relaxed text-lg">{property.description}</p>
                </CardContent>
              </Card>
            )}

            {/* Features */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl text-[#1d2972]">Características</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {(property.features || mockFeatures).map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-[#cf2643] rounded-full"></div>
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Nearby Places */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl text-[#1d2972]">Pontos de Interesse</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {mockNearbyPlaces.map((place, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">{place.name}</p>
                        <p className="text-sm text-gray-600 capitalize">{place.type}</p>
                      </div>
                      <Badge variant="secondary">{place.distance}</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle className="text-xl text-[#1d2972]">Ações Rápidas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <ScheduleCallModal
                  propertyId={property.id}
                  propertyTitle={property.title}
                  agentName={property.agent?.name || "Consultor"}
                  agentPhone={property.agent?.phone || "+351 21 123 4567"}
                  trigger={
                    <Button className="w-full bg-gradient-to-r from-[#cf2643] to-[#a91e35] hover:from-[#a91e35] hover:to-[#8b1829] text-white">
                      <Phone className="h-4 w-4 mr-2" />
                      Agendar Chamada
                    </Button>
                  }
                />

                <BookVisitModal
                  propertyId={property.id}
                  propertyTitle={property.title}
                  agentName={property.agent?.name || "Consultor"}
                  trigger={
                    <Button
                      variant="outline"
                      className="w-full border-[#cf2643] text-[#cf2643] hover:bg-[#cf2643] hover:text-white bg-transparent"
                    >
                      <CalendarDays className="h-4 w-4 mr-2" />
                      Marcar Visita
                    </Button>
                  }
                />

                <Button
                  variant="outline"
                  className="w-full bg-transparent"
                  onClick={() =>
                    window.open(
                      `https://wa.me/351911234567?text=Olá! Gostaria de saber mais sobre ${property.title}`,
                      "_blank",
                    )
                  }
                >
                  <MessageSquare className="h-4 w-4 mr-2" />
                  WhatsApp
                </Button>

                <LeadModal
                  propertyId={property.id}
                  propertyTitle={property.title}
                  agentName={property.agent?.name || "Consultor"}
                  agentPhone={property.agent?.phone || "+351 21 123 4567"}
                  trigger={
                    <Button variant="outline" className="w-full bg-transparent">
                      <Mail className="h-4 w-4 mr-2" />
                      Enviar Mensagem
                    </Button>
                  }
                />

                <Button variant="outline" className="w-full bg-transparent">
                  <Video className="h-4 w-4 mr-2" />
                  Tour Virtual
                </Button>

                <Button variant="outline" className="w-full bg-transparent">
                  <Download className="h-4 w-4 mr-2" />
                  Descarregar Ficha
                </Button>
              </CardContent>
            </Card>

            {/* Price Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl text-[#1d2972]">Informações de Preço</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center mb-6 p-4 bg-gradient-to-r from-[#cf2643] to-[#a91e35] text-white rounded-lg">
                  <p className="text-3xl font-bold mb-2">{formatPrice(property.price)}</p>
                  {property.area > 0 && (
                    <p className="opacity-90">{formatPricePerSqm(property.price, property.area)}/m²</p>
                  )}
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Tipo:</span>
                    <span className="font-semibold capitalize">{property.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Área:</span>
                    <span className="font-semibold">{property.area}m²</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Quartos:</span>
                    <span className="font-semibold">{property.bedrooms}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Casas de banho:</span>
                    <span className="font-semibold">{property.bathrooms}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Estado:</span>
                    <Badge className={statusColors[property.status]}>{statusLabels[property.status]}</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Agent Contact */}
            {property.agent && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl text-[#1d2972]">Consultor Responsável</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="relative w-16 h-16 rounded-full overflow-hidden">
                      <Image
                        src={property.agent.photo || "/placeholder.svg"}
                        alt={property.agent.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-semibold text-[#1d2972] text-lg">{property.agent.name}</p>
                      <p className="text-gray-600">Consultor Imobiliário</p>
                      <div className="flex items-center text-sm text-gray-600 mt-1">
                        <Phone className="h-4 w-4 mr-1" />
                        <span>{property.agent.phone}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Button
                      className="w-full bg-green-600 hover:bg-green-700 text-white"
                      onClick={() =>
                        window.open(
                          `https://wa.me/351911234567?text=Olá ${property.agent?.name}! Gostaria de saber mais sobre ${property.title}`,
                          "_blank",
                        )
                      }
                    >
                      <MessageSquare className="h-4 w-4 mr-2" />
                      WhatsApp Direto
                    </Button>

                    <Button
                      variant="outline"
                      className="w-full bg-transparent"
                      onClick={() => window.open(`tel:${property.agent?.phone}`, "_self")}
                    >
                      <Phone className="h-4 w-4 mr-2" />
                      Ligar Agora
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Add to Favorites */}
            <Card>
              <CardContent className="p-4">
                <Button variant="outline" className="w-full bg-transparent" onClick={toggleFavorite}>
                  <Heart className={`h-4 w-4 mr-2 ${isFavorite ? "fill-red-500 text-red-500" : ""}`} />
                  {isFavorite ? "Remover dos Favoritos" : "Adicionar aos Favoritos"}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
