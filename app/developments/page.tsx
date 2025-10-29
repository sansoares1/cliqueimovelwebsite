import { Suspense } from "react"
import { Search, MapPin, Calendar, Building2, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import { DevelopmentCard } from "@/components/realestate/DevelopmentCard"

// Mock data for developments
const mockDevelopments = [
  {
    id: "dev-001",
    slug: "residencial-premium-lisboa",
    name: "Residencial Premium Lisboa",
    location: "Avenida da República, Lisboa",
    description: "Empreendimento exclusivo no coração de Lisboa com apartamentos de luxo e acabamentos premium.",
    priceFrom: 350000,
    images: ["/modern-apartment-living-room.png", "/modern-kitchen-island.png", "/city-view-bedroom.png"],
    status: "construction" as const,
    deliveryDate: "Q2 2025",
    unitTypes: [
      { type: "T1", bedrooms: 1, area: 65, price: 350000 },
      { type: "T2", bedrooms: 2, area: 85, price: 450000 },
      { type: "T3", bedrooms: 3, area: 120, price: 650000 },
    ],
    amenities: ["Piscina", "Ginásio", "Jardim", "Segurança 24h"],
  },
  {
    id: "dev-002",
    slug: "vila-verde-cascais",
    name: "Vila Verde Cascais",
    location: "Cascais, Lisboa",
    description: "Condomínio fechado com moradias de luxo e vista para o mar.",
    priceFrom: 750000,
    images: ["/luxury-house-exterior-pool.png", "/spacious-living-room-fireplace.png", "/gourmet-kitchen-island.png"],
    status: "planning" as const,
    deliveryDate: "Q4 2025",
    unitTypes: [
      { type: "T3", bedrooms: 3, area: 180, price: 750000 },
      { type: "T4", bedrooms: 4, area: 220, price: 950000 },
      { type: "T5", bedrooms: 5, area: 280, price: 1200000 },
    ],
    amenities: ["Piscina Privada", "Jardim", "Garagem", "Condomínio Fechado"],
  },
  {
    id: "dev-003",
    slug: "torre-moderna-porto",
    name: "Torre Moderna Porto",
    location: "Cedofeita, Porto",
    description: "Torre residencial moderna com vista panorâmica sobre a cidade do Porto.",
    priceFrom: 280000,
    images: ["/penthouse-terrace-city-view.png", "/modern-duplex-living.png", "/luxurious-master-suite.png"],
    status: "completed" as const,
    deliveryDate: "Concluído",
    unitTypes: [
      { type: "T1", bedrooms: 1, area: 55, price: 280000 },
      { type: "T2", bedrooms: 2, area: 75, price: 380000 },
      { type: "T3", bedrooms: 3, area: 110, price: 520000 },
    ],
    amenities: ["Terraço", "Elevador", "Estacionamento", "Vista Cidade"],
  },
]

// Rótulos/cores (apenas visuais nesta página)
const statusLabels = {
  planning: "Planejamento",
  construction: "Em Construção",
  completed: "Concluído",
  "sold-out": "Esgotado",
}

const statusColors = {
  planning: "bg-yellow-100 text-yellow-800",
  construction: "bg-blue-100 text-blue-800",
  completed: "bg-green-100 text-green-800",
  "sold-out": "bg-red-100 text-red-800",
}

// ---------- Normalização para o DevelopmentCard ----------

type CardStatus = "pre-launch" | "selling" | "sold-out"

function mapStatusForCard(s: string): CardStatus {
  switch (s) {
    case "planning":
      return "pre-launch"
    case "construction":
    case "completed":
      return "selling"
    case "sold-out":
      return "sold-out"
    default:
      return "selling"
  }
}

// Tenta extrair a cidade da string "endereço, Cidade"
function extractCity(location: string): string {
  const parts = location.split(",").map((s) => s.trim())
  return parts.length > 1 ? parts[parts.length - 1] : parts[0] || ""
}

// Gera números mock para totals (apenas para demo)
function mockTotals(from: number) {
  const total = Math.max(20, Math.round(from / 25000))
  const available = Math.max(1, Math.floor(total * 0.4))
  return { totalUnits: total, availableUnits: available }
}

/**
 * Adapta o item do mock para o shape esperado pelo DevelopmentCard (type 'Development').
 * Adiciona: title, developer, city, totalUnits, availableUnits, priceRange, status (mapeado).
 */
function normalizeForCard(d: (typeof mockDevelopments)[number]) {
  const city = extractCity(d.location)
  const { totalUnits, availableUnits } = mockTotals(d.priceFrom)

  return {
    ...d,
    title: d.name,
    developer: "Construtora Exemplar, SA",
    city,
    totalUnits,
    availableUnits,
    priceRange: { min: d.priceFrom, max: d.priceFrom },
    status: mapStatusForCard(d.status), // <- aqui faz o cast correto para o Card
  }
}

const normalizedDevelopments = mockDevelopments.map(normalizeForCard)

function DevelopmentFilters() {
  return (
    <Card className="mb-8">
      <CardContent className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input placeholder="Pesquisar empreendimentos..." className="pl-10" />
          </div>

          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Localização" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="lisboa">Lisboa</SelectItem>
              <SelectItem value="porto">Porto</SelectItem>
              <SelectItem value="cascais">Cascais</SelectItem>
              <SelectItem value="sintra">Sintra</SelectItem>
            </SelectContent>
          </Select>

          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Estado" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="planning">Planejamento</SelectItem>
              <SelectItem value="construction">Em Construção</SelectItem>
              <SelectItem value="completed">Concluído</SelectItem>
            </SelectContent>
          </Select>

          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Preço" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="0-300000">Até €300.000</SelectItem>
              <SelectItem value="300000-500000">€300.000 - €500.000</SelectItem>
              <SelectItem value="500000-750000">€500.000 - €750.000</SelectItem>
              <SelectItem value="750000+">Acima de €750.000</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  )
}

function DevelopmentStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
      <Card>
        <CardContent className="p-6 text-center">
          <Building2 className="h-8 w-8 text-[#cf2643] mx-auto mb-2" />
          <div className="text-2xl font-bold text-[#1d2972]">12</div>
          <div className="text-sm text-gray-600">Empreendimentos Ativos</div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6 text-center">
          <Users className="h-8 w-8 text-[#cf2643] mx-auto mb-2" />
          <div className="text-2xl font-bold text-[#1d2972]">847</div>
          <div className="text-sm text-gray-600">Unidades Disponíveis</div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6 text-center">
          <MapPin className="h-8 w-8 text-[#cf2643] mx-auto mb-2" />
          <div className="text-2xl font-bold text-[#1d2972]">8</div>
          <div className="text-sm text-gray-600">Cidades</div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-6 text-center">
          <Calendar className="h-8 w-8 text-[#cf2643] mx-auto mb-2" />
          <div className="text-2xl font-bold text-[#1d2972]">€450K</div>
          <div className="text-sm text-gray-600">Preço Médio</div>
        </CardContent>
      </Card>
    </div>
  )
}

export default function DevelopmentsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-[#1d2972] mb-4">Empreendimentos Imobiliários</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Descubra os melhores empreendimentos imobiliários em Portugal. Apartamentos e moradias de luxo com a
              qualidade que você merece.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <DevelopmentStats />

        {/* Filters */}
        <DevelopmentFilters />

        {/* Results */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-[#1d2972]">
            {normalizedDevelopments.length} Empreendimentos Encontrados
          </h2>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">Ordenar por:</span>
            <Select defaultValue="newest">
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Mais Recentes</SelectItem>
                <SelectItem value="price-low">Menor Preço</SelectItem>
                <SelectItem value="price-high">Maior Preço</SelectItem>
                <SelectItem value="delivery">Data de Entrega</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Development Grid */}
        <Suspense
          fallback={
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="bg-gray-200 aspect-[4/3] rounded-lg mb-4"></div>
                  <div className="space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                  </div>
                </div>
              ))}
            </div>
          }
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {normalizedDevelopments.map((development) => (
              <DevelopmentCard key={development.id} development={development} />
            ))}
          </div>
        </Suspense>

        {/* Load More */}
        <div className="text-center mt-12">
          <Button
            variant="outline"
            size="lg"
            className="border-[#cf2643] text-[#cf2643] hover:bg-[#cf2643] hover:text-white bg-transparent"
          >
            Carregar Mais Empreendimentos
          </Button>
        </div>
      </div>
    </div>
  )
}
