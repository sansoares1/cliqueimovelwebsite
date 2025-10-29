"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Search, MapPin, Euro, Bed, Home, Filter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"

type QuickParamKey = "type" | "bedrooms" | "city" | "minPrice" | "maxPrice"
type QuickParams = Partial<Record<QuickParamKey, string>>

// === classes reutilizáveis para manter tudo igual ===
const PILL =
  "w-full min-h-[48px] rounded-xl bg-white border border-gray-200 focus:ring-[#cf2643] focus:border-[#cf2643]"
const INPUT = `pl-10 ${PILL}`
const TRIGGER = `pl-10 ${PILL} flex items-center` // força alinhamento vertical
const BTN =
  "min-h-[48px] rounded-xl bg-gradient-to-r from-[#cf2643] to-[#e63946] hover:from-[#b91c3c] hover:to-[#cf2643] text-white font-semibold"

// === helpers ===
function setPriceParams(sp: URLSearchParams, range: string) {
  if (!range) return
  if (range.endsWith("+")) {
    sp.set("minPrice", range.replace("+", ""))
    sp.delete("maxPrice")
    return
  }
  const [min, max] = range.split("-")
  if (min) sp.set("minPrice", String(min))
  if (max) sp.set("maxPrice", String(max))
}

export function SearchBar() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")
  const [location, setLocation] = useState("")
  const [priceRange, setPriceRange] = useState("")
  const [bedrooms, setBedrooms] = useState("")
  const [propertyType, setPropertyType] = useState("")

  const handleSearch = () => {
    const params = new URLSearchParams()
    if (searchQuery) params.set("q", searchQuery)
    if (location) params.set("city", location)
    if (bedrooms) params.set("bedrooms", bedrooms)
    if (propertyType) params.set("type", propertyType)
    setPriceParams(params, priceRange)
    router.push(`/explore?${params.toString()}`)
  }

  const quickFilters: Array<{ label: string; params: QuickParams }> = [
    { label: "Apartamentos T2", params: { type: "apartment", bedrooms: "2" } },
    { label: "Casas T3", params: { type: "house", bedrooms: "3" } },
    { label: "Lisboa Centro", params: { city: "lisboa" } },
    { label: "Porto", params: { city: "porto" } },
    { label: "Até 300k", params: { minPrice: "0", maxPrice: "300000" } },
  ]

  const handleQuickFilter = (params: QuickParams) => {
    const sp = new URLSearchParams()
    Object.entries(params).forEach(([k, v]) => v && sp.set(k, v))
    router.push(`/explore?${sp.toString()}`)
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
      {/* Desktop */}
      <div className="hidden lg:flex items-center gap-3 mb-4">
        {/* livre (cresce mais) */}
        <div className="relative flex-[2] min-w-[260px]">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
          <Input
            placeholder="Pesquisar por localização, tipo..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={INPUT}
          />
        </div>

        <div className="relative w-[220px]">
          <MapPin className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5 z-10" />
          <Select value={location} onValueChange={setLocation}>
            <SelectTrigger className={TRIGGER}>
              <SelectValue placeholder="Localização" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="lisboa">Lisboa</SelectItem>
              <SelectItem value="porto">Porto</SelectItem>
              <SelectItem value="cascais">Cascais</SelectItem>
              <SelectItem value="sintra">Sintra</SelectItem>
              <SelectItem value="oeiras">Oeiras</SelectItem>
              <SelectItem value="braga">Braga</SelectItem>
              <SelectItem value="coimbra">Coimbra</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="relative w-[180px]">
          <Euro className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5 z-10" />
          <Select value={priceRange} onValueChange={setPriceRange}>
            <SelectTrigger className={TRIGGER}>
              <SelectValue placeholder="Preço" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="0-200000">Até €200.000</SelectItem>
              <SelectItem value="200000-400000">€200.000 - €400.000</SelectItem>
              <SelectItem value="400000-600000">€400.000 - €600.000</SelectItem>
              <SelectItem value="600000-800000">€600.000 - €800.000</SelectItem>
              <SelectItem value="800000-1000000">€800.000 - €1.000.000</SelectItem>
              <SelectItem value="1000000+">Mais de €1.000.000</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="relative w-[160px]">
          <Bed className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5 z-10" />
          <Select value={bedrooms} onValueChange={setBedrooms}>
            <SelectTrigger className={TRIGGER}>
              <SelectValue placeholder="Quartos" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">1 Quarto</SelectItem>
              <SelectItem value="2">2 Quartos</SelectItem>
              <SelectItem value="3">3 Quartos</SelectItem>
              <SelectItem value="4">4 Quartos</SelectItem>
              <SelectItem value="5+">5+ Quartos</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="relative w-[150px]">
          <Home className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5 z-10" />
          <Select value={propertyType} onValueChange={setPropertyType}>
            <SelectTrigger className={TRIGGER}>
              <SelectValue placeholder="Tipo" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="apartment">Apartamento</SelectItem>
              <SelectItem value="house">Casa</SelectItem>
              <SelectItem value="penthouse">Penthouse</SelectItem>
              <SelectItem value="studio">Estúdio</SelectItem>
              <SelectItem value="commercial">Comercial</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* botão mais largo */}
        <Button onClick={handleSearch} className={`${BTN} px-6 min-w-[180px]`}>
          <Search className="h-5 w-5 mr-2" />
          Pesquisar
        </Button>
      </div>

      {/* Mobile/Tablet (empilhado) */}
      <div className="grid gap-3 mb-4 lg:hidden">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
          <Input
            placeholder="Pesquisar por localização, tipo..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={INPUT}
          />
        </div>

        <div className="relative">
          <MapPin className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
          <Select value={location} onValueChange={setLocation}>
            <SelectTrigger className={TRIGGER}>
              <SelectValue placeholder="Localização" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="lisboa">Lisboa</SelectItem>
              <SelectItem value="porto">Porto</SelectItem>
              <SelectItem value="cascais">Cascais</SelectItem>
              <SelectItem value="sintra">Sintra</SelectItem>
              <SelectItem value="oeiras">Oeiras</SelectItem>
              <SelectItem value="braga">Braga</SelectItem>
              <SelectItem value="coimbra">Coimbra</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="relative">
          <Euro className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
          <Select value={priceRange} onValueChange={setPriceRange}>
            <SelectTrigger className={TRIGGER}>
              <SelectValue placeholder="Preço" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="0-200000">Até €200.000</SelectItem>
              <SelectItem value="200000-400000">€200.000 - €400.000</SelectItem>
              <SelectItem value="400000-600000">€400.000 - €600.000</SelectItem>
              <SelectItem value="600000-800000">€600.000 - €800.000</SelectItem>
              <SelectItem value="800000-1000000">€800.000 - €1.000.000</SelectItem>
              <SelectItem value="1000000+">Mais de €1.000.000</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="relative">
          <Bed className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
          <Select value={bedrooms} onValueChange={setBedrooms}>
            <SelectTrigger className={TRIGGER}>
              <SelectValue placeholder="Quartos" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">1 Quarto</SelectItem>
              <SelectItem value="2">2 Quartos</SelectItem>
              <SelectItem value="3">3 Quartos</SelectItem>
              <SelectItem value="4">4 Quartos</SelectItem>
              <SelectItem value="5+">5+ Quartos</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="relative">
          <Home className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
          <Select value={propertyType} onValueChange={setPropertyType}>
            <SelectTrigger className={TRIGGER}>
              <SelectValue placeholder="Tipo" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="apartment">Apartamento</SelectItem>
              <SelectItem value="house">Casa</SelectItem>
              <SelectItem value="penthouse">Penthouse</SelectItem>
              <SelectItem value="studio">Estúdio</SelectItem>
              <SelectItem value="commercial">Comercial</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button onClick={handleSearch} className={`${BTN} w-full`}>
          <Search className="h-5 w-5 mr-2" />
          Pesquisar
        </Button>
      </div>

      {/* Filtros rápidos */}
      <div className="flex flex-wrap gap-2">
        <span className="text-sm text-gray-600 flex items-center mr-3">
          <Filter className="h-4 w-4 mr-1" />
          Filtros rápidos:
        </span>
        {quickFilters.map((filter, index) => (
          <Badge
            key={index}
            variant="outline"
            className="cursor-pointer hover:bg-[#cf2643] hover:text-white hover:border-[#cf2643] transition-colors"
            onClick={() => handleQuickFilter(filter.params)}
          >
            {filter.label}
          </Badge>
        ))}
      </div>
    </div>
  )
}
