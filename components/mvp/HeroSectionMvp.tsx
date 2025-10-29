"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, MapPin, Euro, Bed } from "lucide-react"
import { getAllCities } from "@/lib/mvp-dataLoader"

export function HeroSectionMvp() {
  const [searchType, setSearchType] = useState<"developments" | "resale">("developments")
  const [location, setLocation] = useState("all")
  const [minPrice, setMinPrice] = useState("")
  const [maxPrice, setMaxPrice] = useState("")
  const [bedrooms, setBedrooms] = useState("any")
  const router = useRouter()

  const cities = getAllCities()

  const handleSearch = () => {
    const params = new URLSearchParams()

    if (location !== "all") params.set("city", location)
    if (minPrice) params.set("minPrice", minPrice)
    if (maxPrice) params.set("maxPrice", maxPrice)
    if (bedrooms !== "any") params.set("bedrooms", bedrooms)

    const targetPath = searchType === "developments" ? "/mvp-developments" : "/mvp-explore"
    router.push(`${targetPath}?${params}`)
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/80 via-purple-900/70 to-indigo-900/80 z-10" />
        <img src="/luxury-cityscape.png" alt="Hero Background" className="w-full h-full object-cover" />
      </div>

      {/* Animated background elements */}
      <div className="absolute inset-0 z-5">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl animate-pulse delay-500" />
      </div>

      {/* Content */}
      <div className="relative z-20 text-center max-w-6xl mx-auto px-4 pt-20">
        <div className="mb-12">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Encontre o seu
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
              Imóvel Perfeito
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed">
            Descubra lançamentos exclusivos e propriedades únicas em Portugal.
            <span className="block mt-2 font-medium">Transparência, qualidade e confiança em cada negócio.</span>
          </p>
        </div>

        {/* Search Form */}
        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-6 md:p-8 max-w-5xl mx-auto mb-12">
          {/* Search Type Tabs */}
          <div className="mb-6">
            <Tabs
              value={searchType}
              onValueChange={(value) => setSearchType(value as "developments" | "resale")}
              className="w-full"
            >
              <TabsList className="grid w-full grid-cols-2 h-12">
                <TabsTrigger value="developments" className="text-base font-medium">
                  Lançamentos
                </TabsTrigger>
                <TabsTrigger value="resale" className="text-base font-medium">
                  Revenda
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          {/* Search Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {/* Location */}
            <div className="space-y-2">
              <label htmlFor="location" className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Localização
              </label>
              <Select value={location} onValueChange={setLocation}>
                <SelectTrigger id="location" className="h-12 border-2 border-gray-200 focus:border-blue-500">
                  <SelectValue placeholder="Escolha a cidade" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas as cidades</SelectItem>
                  {cities.map((city) => (
                    <SelectItem key={city} value={city}>
                      {city}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Min Price */}
            <div className="space-y-2">
              <label htmlFor="minPrice" className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <Euro className="w-4 h-4" />
                Preço Mínimo
              </label>
              <Input
                id="minPrice"
                type="number"
                placeholder="€ 0"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                className="h-12 border-2 border-gray-200 focus:border-blue-500"
              />
            </div>

            {/* Max Price */}
            <div className="space-y-2">
              <label htmlFor="maxPrice" className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <Euro className="w-4 h-4" />
                Preço Máximo
              </label>
              <Input
                id="maxPrice"
                type="number"
                placeholder="€ 1.000.000"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="h-12 border-2 border-gray-200 focus:border-blue-500"
              />
            </div>

            {/* Bedrooms */}
            <div className="space-y-2">
              <label htmlFor="bedrooms" className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <Bed className="w-4 h-4" />
                Quartos
              </label>
              <Select value={bedrooms} onValueChange={setBedrooms}>
                <SelectTrigger id="bedrooms" className="h-12 border-2 border-gray-200 focus:border-blue-500">
                  <SelectValue placeholder="Qualquer" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="any">Qualquer</SelectItem>
                  <SelectItem value="0">Studio</SelectItem>
                  <SelectItem value="1">1 Quarto</SelectItem>
                  <SelectItem value="2">2 Quartos</SelectItem>
                  <SelectItem value="3">3 Quartos</SelectItem>
                  <SelectItem value="4">4+ Quartos</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Search Button */}
          <Button
            onClick={handleSearch}
            className="w-full h-14 text-lg font-semibold bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <Search className="w-5 h-5 mr-2" />
            Pesquisar {searchType === "developments" ? "Lançamentos" : "Imóveis"}
          </Button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
          <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <div className="text-4xl font-bold text-white mb-2">1000+</div>
            <div className="text-gray-200">Imóveis Disponíveis</div>
          </div>
          <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <div className="text-4xl font-bold text-white mb-2">500+</div>
            <div className="text-gray-200">Clientes Satisfeitos</div>
          </div>
          <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <div className="text-4xl font-bold text-white mb-2">15+</div>
            <div className="text-gray-200">Anos de Experiência</div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  )
}
