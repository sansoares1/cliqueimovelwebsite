'use client'

import { useState, useMemo } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  ArrowLeft, MapPin, Calendar, Building, Users, Car, Wifi, Dumbbell, Shield, Waves, TreePine,
  Coffee, Phone, MessageSquare, CalendarDays, Video, Mail, Share2, Heart, Download,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { LeadModal } from "@/components/realestate/LeadModal"
import { BookVisitModal } from "@/components/realestate/BookVisitModal"
import { ScheduleCallModal } from "@/components/realestate/ScheduleCallModal"
import { ShareModal } from "@/components/realestate/ShareModal"

type Development = {
  id: string
  slug: string
  name: string
  location: { address: string; city: string; district: string; coordinates?: { lat: number; lng: number } }
  developer: string
  description: string
  status: "planning" | "construction" | "completed" | "sold-out"
  totalUnits: number
  availableUnits: number
  priceRange: { min: number; max: number }
  deliveryDate: string
  images: string[]
  floorPlans: string[]
  amenities: string[]
  unitTypes: Array<{ type: string; area: number; bedrooms: number; bathrooms: number; price: number; available: number }>
  agent: { name: string; phone: string; email: string; photo: string; whatsapp: string }
  features: string[]
  nearbyPlaces: Array<{ name: string; distance: string; type: string }>
}

const amenityIcons: Record<string, any> = {
  Piscina: Waves,
  Ginásio: Dumbbell,
  Jardim: TreePine,
  "Segurança 24h": Shield,
  Garagem: Car,
  Elevador: Building,
  Terraço: Building,
  "Condomínio Fechado": Shield,
  "Wi-Fi": Wifi,
  Café: Coffee,
  Spa: Waves,
  "Sala de Jogos": Users,
  Coworking: Wifi,
  Lavandaria: Building,
}

const statusLabels = {
  planning: "Planejamento",
  construction: "Em Construção",
  completed: "Concluído",
  "sold-out": "Esgotado",
} as const

const statusColors = {
  planning: "bg-yellow-100 text-yellow-800",
  construction: "bg-blue-100 text-blue-800",
  completed: "bg-green-100 text-green-800",
  "sold-out": "bg-red-100 text-red-800",
} as const

function formatPrice(price: number) {
  return new Intl.NumberFormat("pt-PT", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price)
}

function formatDate(dateString: string) {
  const d = new Date(dateString)
  if (isNaN(d.getTime())) return "Data a definir"
  return d.toLocaleDateString("pt-PT", { year: "numeric", month: "long" })
}

export default function DevelopmentView({ development }: { development: Development }) {
  // Estado do LeadModal (controlado)
  const [leadOpen, setLeadOpen] = useState(false)
  const [leadCtx, setLeadCtx] = useState<{
    propertyId: string
    propertyTitle: string
    propertyType: "development" | "resale"
  }>({
    propertyId: development.id,
    propertyTitle: development.name,
    propertyType: "development",
  })

  const units = useMemo(() => development?.unitTypes ?? [], [development?.unitTypes])

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link
              href="/developments"
              className="flex items-center text-[#1d2972] hover:text-[#cf2643] transition-colors"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Voltar aos empreendimentos
            </Link>
            <div className="flex items-center gap-3">
              <Badge className={statusColors[development.status]}>{statusLabels[development.status]}</Badge>
              <ShareModal
                title={development.name}
                url={`/developments/${development.slug}`}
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
              <h1 className="text-4xl font-bold text-[#1d2972] mb-4">{development.name}</h1>
              <div className="flex items-center text-gray-600 mb-4">
                <MapPin className="h-5 w-5 mr-2" />
                <span className="text-lg">
                  {development.location.address}, {development.location.city}
                </span>
              </div>
              <div className="flex items-center space-x-6 text-gray-600">
                <span className="text-lg">Por {development.developer}</span>
                <span>•</span>
                <div className="flex items-center">
                  <Calendar className="h-5 w-5 mr-2" />
                  <span className="text-lg">Entrega: {formatDate(development.deliveryDate)}</span>
                </div>
              </div>
            </div>

            {/* Image Gallery */}
            <Tabs defaultValue="photos" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="photos">Fotografias</TabsTrigger>
                <TabsTrigger value="floorplans">Plantas</TabsTrigger>
              </TabsList>

              <TabsContent value="photos" className="space-y-4">
                {development.images && development.images.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                      <div className="relative h-96 rounded-lg overflow-hidden">
                        <Image
                          src={development.images[0] || "/placeholder.svg"}
                          alt={development.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                    </div>
                    {development.images.slice(1, 7).map((image, index) => (
                      <div key={index} className="relative h-48 rounded-lg overflow-hidden">
                        <Image
                          src={image || "/placeholder.svg"}
                          alt={`${development.name} - Imagem ${index + 2}`}
                          fill
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </TabsContent>

              <TabsContent value="floorplans" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {development.floorPlans.map((plan, index) => (
                    <div key={index} className="relative h-64 rounded-lg overflow-hidden border">
                      <Image
                        src={plan || "/placeholder.svg"}
                        alt={`Planta ${index + 1}`}
                        fill
                        className="object-contain p-4"
                      />
                    </div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>

            {/* Description */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl text-[#1d2972]">Sobre o Empreendimento</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed text-lg">{development.description}</p>
              </CardContent>
            </Card>

            {/* Features */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl text-[#1d2972]">Características</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {development.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-[#cf2643] rounded-full"></div>
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Amenities */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl text-[#1d2972]">Comodidades</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {development.amenities.map((amenity, index) => {
                    const IconComponent = (amenityIcons as any)[amenity] || Building
                    return (
                      <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                        <IconComponent className="h-6 w-6 text-[#cf2643]" />
                        <span className="text-gray-700 font-medium">{amenity}</span>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Unit Types */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl text-[#1d2972]">Tipologias Disponíveis</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {units.map((unit, index) => (
                    <Card key={index} className="border-l-4 border-l-[#cf2643]">
                      <CardContent className="p-6">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h3 className="text-xl font-semibold text-[#1d2972]">{unit.type}</h3>
                            <p className="text-gray-600">{unit.area}m²</p>
                          </div>
                          <div className="text-right">
                            <p className="text-xl font-bold text-[#cf2643]">{formatPrice(unit.price)}</p>
                            <p className="text-sm text-gray-600">{unit.available} disponíveis</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                          <div className="flex items-center">
                            <Users className="h-4 w-4 mr-1" />
                            <span>{unit.bedrooms} quartos</span>
                          </div>
                          <div className="flex items-center">
                            <Building className="h-4 w-4 mr-1" />
                            <span>{unit.bathrooms} casas de banho</span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          {/* Abre LeadModal controlado */}
                          <Button
                            size="sm"
                            className="flex-1 bg-[#cf2643] hover:bg-[#a91e35]"
                            onClick={() => {
                              setLeadCtx({
                                propertyId: development.id,
                                propertyTitle: `${development.name} - ${unit.type}`,
                                propertyType: "development",
                              })
                              setLeadOpen(true)
                            }}
                          >
                            Mais Info
                          </Button>

                          <BookVisitModal
                            propertyId={development.id}
                            propertyTitle={`${development.name} - ${unit.type}`}
                            agentName={development.agent.name}
                            trigger={
                              <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                                Visitar
                              </Button>
                            }
                          />
                        </div>
                      </CardContent>
                    </Card>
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
                  {development.nearbyPlaces.map((place, index) => (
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
                  propertyId={development.id}
                  propertyTitle={development.name}
                  agentName={development.agent.name}
                  agentPhone={development.agent.phone}
                  trigger={
                    <Button className="w-full bg-gradient-to-r from-[#cf2643] to-[#a91e35] hover:from-[#a91e35] hover:to-[#8b1829] text-white">
                      <Phone className="h-4 w-4 mr-2" />
                      Agendar Chamada
                    </Button>
                  }
                />

                <BookVisitModal
                  propertyId={development.id}
                  propertyTitle={development.name}
                  agentName={development.agent.name}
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
                      `https://wa.me/${development.agent.whatsapp.replace(/\D/g, "")}?text=Olá! Gostaria de saber mais sobre o ${development.name}`,
                      "_blank",
                    )
                  }
                >
                  <MessageSquare className="h-4 w-4 mr-2" />
                  WhatsApp
                </Button>

                {/* Abre o LeadModal controlado */}
                <Button
                  variant="outline"
                  className="w-full bg-transparent"
                  onClick={() => {
                    setLeadCtx({
                      propertyId: development.id,
                      propertyTitle: development.name,
                      propertyType: "development",
                    })
                    setLeadOpen(true)
                  }}
                >
                  <Mail className="h-4 w-4 mr-2" />
                  Enviar Mensagem
                </Button>

                <Button variant="outline" className="w-full bg-transparent">
                  <Video className="h-4 w-4 mr-2" />
                  Tour Virtual
                </Button>

                <Button variant="outline" className="w-full bg-transparent">
                  <Download className="h-4 w-4 mr-2" />
                  Descarregar Brochura
                </Button>
              </CardContent>
            </Card>

            {/* Price Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl text-[#1d2972]">Resumo de Preços</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center p-4 bg-gradient-to-r from-[#cf2643] to-[#a91e35] text-white rounded-lg">
                    <p className="text-sm opacity-90">A partir de</p>
                    <p className="text-3xl font-bold">{formatPrice(development.priceRange.min)}</p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Preço máximo:</span>
                      <span className="font-semibold">{formatPrice(development.priceRange.max)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Unidades totais:</span>
                      <span className="font-semibold">{development.totalUnits}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Disponíveis:</span>
                      <span className="font-semibold text-green-600">{development.availableUnits}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Entrega:</span>
                      <span className="font-semibold">{formatDate(development.deliveryDate)}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Agent Contact */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl text-[#1d2972]">Consultor Especializado</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-4 mb-4">
                  <div className="relative w-16 h-16 rounded-full overflow-hidden">
                    <Image
                      src={development.agent.photo || "/placeholder.svg"}
                      alt={development.agent.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-semibold text-[#1d2972] text-lg">{development.agent.name}</p>
                    <p className="text-gray-600">Especialista em Empreendimentos</p>
                    <div className="flex items-center text-sm text-gray-600 mt-1">
                      <Phone className="h-4 w-4 mr-1" />
                      <span>{development.agent.phone}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Button
                    className="w-full bg-green-600 hover:bg-green-700 text-white"
                    onClick={() =>
                      window.open(
                        `https://wa.me/${development.agent.whatsapp.replace(/\D/g, "")}?text=Olá ${development.agent.name}! Gostaria de saber mais sobre o ${development.name}`,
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
                    onClick={() => window.open(`tel:${development.agent.phone}`, "_self")}
                  >
                    <Phone className="h-4 w-4 mr-2" />
                    Ligar Agora
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Add to Favorites */}
            <Card>
              <CardContent className="p-4">
                <Button variant="outline" className="w-full bg-transparent">
                  <Heart className="h-4 w-4 mr-2" />
                  Adicionar aos Favoritos
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Lead Modal (controlado e único) */}
      <LeadModal
        isOpen={leadOpen}
        onClose={() => setLeadOpen(false)}
        propertyId={leadCtx.propertyId}
        propertyType={leadCtx.propertyType}
        propertyTitle={leadCtx.propertyTitle}
        source="development-page"
      />
    </div>
  )
}
