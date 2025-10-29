"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { NavigationMvp } from "@/components/mvp/NavigationMvp"
import { FooterMvp } from "@/components/mvp/FooterMvp"
import { PropertyCardMvp } from "@/components/mvp/PropertyCardMvp"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Map, Grid3X3, SlidersHorizontal, MapPin, Home, Building, Store, TreePine, X } from "lucide-react"
import { searchProperties, getAllProperties } from "@/lib/mvp-data/properties"
import { searchDevelopments, getAllDevelopments } from "@/lib/mvp-data/developments"

export default function ExplorePage() {
  const searchParams = useSearchParams()
  const [activeTab, setActiveTab] = useState("resale")
  const [viewMode, setViewMode] = useState<"grid" | "map">("grid")
  const [searchQuery, setSearchQuery] = useState(searchParams.get("q") || "")
  const [propertyType, setPropertyType] = useState(searchParams.get("type") || "")
  const [transactionType, setTransactionType] = useState(searchParams.get("transaction") || "sale")
  const [priceRange, setPriceRange] = useState("")
  const [bedrooms, setBedrooms] = useState("")
  const [neighborhood, setNeighborhood] = useState("")
  const [showFilters, setShowFilters] = useState(false)

  const [properties, setProperties] = useState(getAllProperties())
  const [developments, setDevelopments] = useState(getAllDevelopments())
  const [filteredProperties, setFilteredProperties] = useState(properties)
  const [filteredDevelopments, setFilteredDevelopments] = useState(developments)

  const propertyTypes = [
    { value: "apartment", label: "Apartamento", icon: Building },
    { value: "house", label: "Casa", icon: Home },
    { value: "commercial", label: "Comercial", icon: Store },
    { value: "land", label: "Terreno", icon: TreePine },
  ]

  const priceRanges = {
    sale: [
      { value: "0-500000", label: "Até R$ 500 mil" },
      { value: "500000-1000000", label: "R$ 500 mil - R$ 1 milhão" },
      { value: "1000000-2000000", label: "R$ 1 milhão - R$ 2 milhões" },
      { value: "2000000-", label: "Acima de R$ 2 milhões" },
    ],
    rent: [
      { value: "0-2000", label: "Até R$ 2 mil" },
      { value: "2000-5000", label: "R$ 2 mil - R$ 5 mil" },
      { value: "5000-10000", label: "R$ 5 mil - R$ 10 mil" },
      { value: "10000-", label: "Acima de R$ 10 mil" },
    ],
  }

  const bedroomOptions = [
    { value: "1", label: "1+ quarto" },
    { value: "2", label: "2+ quartos" },
    { value: "3", label: "3+ quartos" },
    { value: "4", label: "4+ quartos" },
  ]

  useEffect(() => {
    applyFilters()
  }, [searchQuery, propertyType, transactionType, priceRange, bedrooms, neighborhood, activeTab])

  const applyFilters = () => {
    const filters = {
      query: searchQuery,
      type: propertyType,
      transaction: transactionType,
      bedrooms: bedrooms ? Number.parseInt(bedrooms) : undefined,
      neighborhood,
      minPrice: undefined as number | undefined,
      maxPrice: undefined as number | undefined,
    }

    if (priceRange) {
      const [min, max] = priceRange.split("-")
      if (min) filters.minPrice = Number.parseInt(min)
      if (max) filters.maxPrice = Number.parseInt(max)
    }

    if (activeTab === "resale") {
      setFilteredProperties(searchProperties(filters))
    } else {
      const devFilters = {
        query: searchQuery,
        neighborhood,
        priceFrom: filters.minPrice,
        priceTo: filters.maxPrice,
      }
      setFilteredDevelopments(searchDevelopments(devFilters))
    }
  }

  const clearFilters = () => {
    setSearchQuery("")
    setPropertyType("")
    setTransactionType("sale")
    setPriceRange("")
    setBedrooms("")
    setNeighborhood("")
  }

  const activeFiltersCount = [searchQuery, propertyType, priceRange, bedrooms, neighborhood].filter(Boolean).length

  return (
    <div className="min-h-screen bg-gray-50">
      <NavigationMvp />

      {/* Header */}
      <div className="pt-20 pb-8 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container mx-auto px-4">
          <div className="text-center text-white mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Explore Imóveis</h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Encontre o imóvel perfeito entre milhares de opções
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-4xl mx-auto">
            <Card className="shadow-xl">
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <Input
                      placeholder="Busque por localização, tipo de imóvel..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="h-12 pl-12 text-lg"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <Select value={transactionType} onValueChange={setTransactionType}>
                      <SelectTrigger className="h-12 w-full sm:w-36">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="sale">Comprar</SelectItem>
                        <SelectItem value="rent">Alugar</SelectItem>
                      </SelectContent>
                    </Select>

                    <Button
                      variant="outline"
                      onClick={() => setShowFilters(!showFilters)}
                      className="h-12 px-6 relative"
                    >
                      <SlidersHorizontal className="w-5 h-5 mr-2" />
                      Filtros
                      {activeFiltersCount > 0 && (
                        <Badge className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs">
                          {activeFiltersCount}
                        </Badge>
                      )}
                    </Button>
                  </div>
                </div>

                {/* Advanced Filters */}
                {showFilters && (
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      <Select value={propertyType} onValueChange={setPropertyType}>
                        <SelectTrigger>
                          <SelectValue placeholder="Tipo de Imóvel" />
                        </SelectTrigger>
                        <SelectContent>
                          {propertyTypes.map((type) => (
                            <SelectItem key={type.value} value={type.value}>
                              <div className="flex items-center gap-2">
                                <type.icon className="w-4 h-4" />
                                {type.label}
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>

                      <Select value={priceRange} onValueChange={setPriceRange}>
                        <SelectTrigger>
                          <SelectValue placeholder="Faixa de Preço" />
                        </SelectTrigger>
                        <SelectContent>
                          {priceRanges[transactionType as keyof typeof priceRanges].map((range) => (
                            <SelectItem key={range.value} value={range.value}>
                              {range.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>

                      <Select value={bedrooms} onValueChange={setBedrooms}>
                        <SelectTrigger>
                          <SelectValue placeholder="Quartos" />
                        </SelectTrigger>
                        <SelectContent>
                          {bedroomOptions.map((option) => (
                            <SelectItem key={option.value} value={option.value}>
                              {option.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>

                      <Input
                        placeholder="Bairro"
                        value={neighborhood}
                        onChange={(e) => setNeighborhood(e.target.value)}
                      />
                    </div>

                    {activeFiltersCount > 0 && (
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center gap-2 flex-wrap">
                          {searchQuery && (
                            <Badge variant="secondary" className="flex items-center gap-1">
                              Busca: {searchQuery}
                              <X className="w-3 h-3 cursor-pointer" onClick={() => setSearchQuery("")} />
                            </Badge>
                          )}
                          {propertyType && (
                            <Badge variant="secondary" className="flex items-center gap-1">
                              {propertyTypes.find((t) => t.value === propertyType)?.label}
                              <X className="w-3 h-3 cursor-pointer" onClick={() => setPropertyType("")} />
                            </Badge>
                          )}
                          {priceRange && (
                            <Badge variant="secondary" className="flex items-center gap-1">
                              {
                                priceRanges[transactionType as keyof typeof priceRanges].find(
                                  (r) => r.value === priceRange,
                                )?.label
                              }
                              <X className="w-3 h-3 cursor-pointer" onClick={() => setPriceRange("")} />
                            </Badge>
                          )}
                        </div>
                        <Button variant="ghost" size="sm" onClick={clearFilters}>
                          Limpar Filtros
                        </Button>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Tabs and View Toggle */}
        <div className="flex items-center justify-between mb-8">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-auto">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="resale">Imóveis Usados</TabsTrigger>
              <TabsTrigger value="developments">Lançamentos</TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="flex items-center gap-2">
            <Button variant={viewMode === "grid" ? "default" : "outline"} size="sm" onClick={() => setViewMode("grid")}>
              <Grid3X3 className="w-4 h-4" />
            </Button>
            <Button variant={viewMode === "map" ? "default" : "outline"} size="sm" onClick={() => setViewMode("map")}>
              <Map className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Results */}
        <Tabs value={activeTab} className="w-full">
          <TabsContent value="resale">
            {viewMode === "grid" ? (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <p className="text-gray-600">{filteredProperties.length} imóveis encontrados</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProperties.map((property) => (
                    <PropertyCardMvp key={property.id} property={property} />
                  ))}
                </div>

                {filteredProperties.length === 0 && (
                  <div className="text-center py-12">
                    <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Search className="w-12 h-12 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Nenhum imóvel encontrado</h3>
                    <p className="text-gray-600 mb-4">Tente ajustar os filtros ou fazer uma nova busca</p>
                    <Button onClick={clearFilters}>Limpar Filtros</Button>
                  </div>
                )}
              </div>
            ) : (
              <div className="h-96 bg-gray-200 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <Map className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">Visualização do mapa em desenvolvimento</p>
                </div>
              </div>
            )}
          </TabsContent>

          <TabsContent value="developments">
            <div>
              <div className="flex items-center justify-between mb-6">
                <p className="text-gray-600">{filteredDevelopments.length} lançamentos encontrados</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredDevelopments.map((development) => (
                  <Card key={development.id} className="group hover:shadow-xl transition-all duration-300">
                    <CardContent className="p-0">
                      <div className="aspect-[4/3] overflow-hidden rounded-t-lg">
                        <img
                          src={development.images[0] || "/placeholder.svg"}
                          alt={development.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-6">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="outline">{development.developer}</Badge>
                          <Badge className="bg-green-100 text-green-800">
                            {development.status === "launching" ? "Lançamento" : "Em Construção"}
                          </Badge>
                        </div>
                        <h3 className="font-semibold text-lg mb-2">{development.name}</h3>
                        <div className="flex items-center text-gray-600 mb-4">
                          <MapPin className="w-4 h-4 mr-2" />
                          <span className="text-sm">
                            {development.address_neighborhood}, {development.address_city}
                          </span>
                        </div>
                        <div className="text-lg font-bold text-gray-900 mb-4">
                          A partir de{" "}
                          {new Intl.NumberFormat("pt-BR", {
                            style: "currency",
                            currency: "BRL",
                            minimumFractionDigits: 0,
                          }).format(development.price_from)}
                        </div>
                        <Button className="w-full">Ver Detalhes</Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <FooterMvp />
    </div>
  )
}
