"use client"

import { useState } from "react"
import { useRouter, useSearchParams, usePathname } from "next/navigation"
import { Search, MapPin, Home, Euro, Bed, SlidersHorizontal } from "lucide-react"
import { Button } from "../../../components/ui/button"
import { Input } from "../../../components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../../components/ui/select"
import { Card, CardContent } from "../../../components/ui/card"
import { useI18n } from "../lang/LangProvider"

type Filters = {
  query?: string
  city?: string
  type?: "all" | "development" | "resale"
  minPrice?: number
  maxPrice?: number
  bedrooms?: number
}

export default function SearchBar({ className = "" }: { className?: string }) {
  const { t, lang } = useI18n()
  const router = useRouter()
  const params = useSearchParams()
  const pathname = usePathname()

  const [f, setF] = useState<Filters>({
    type: (params.get("type") as Filters["type"]) ?? "all",
    city: params.get("city") ?? "",
    query: params.get("q") ?? "",
    minPrice: Number(params.get("minPrice") ?? 0) || 0,
    maxPrice: Number(params.get("maxPrice") ?? 0) || 0,
    bedrooms: Number(params.get("bedrooms") ?? 0) || 0,
  })

  const set = (k: keyof Filters, v: string | number) => setF((p) => ({ ...p, [k]: v }))

  const go = () => {
    const q = new URLSearchParams()
    if (f.query) q.set("q", f.query)
    if (f.city) q.set("city", f.city)
    if (f.type && f.type !== "all") q.set("type", f.type)
    if (f.minPrice) q.set("minPrice", String(f.minPrice))
    if (f.maxPrice) q.set("maxPrice", String(f.maxPrice))
    if (f.bedrooms) q.set("bedrooms", String(f.bedrooms))
    const base =
      pathname.startsWith("/pt") || pathname.startsWith("/en") || pathname.startsWith("/es")
        ? `/${lang}/explore`
        : "/explore"
    router.push(`${base}?${q.toString()}`)
  }

  // Anti-overlay click shield: stop any bubbling to background links
  const stop = (e: any) => {
    e.stopPropagation?.()
  }

  const cities = ["Lisboa", "Porto", "Cascais", "Sintra", "Oeiras", "Braga", "Coimbra"]
  const prices = [
    { value: "0-300000", label: "Até €300k" },
    { value: "300000-500000", label: "€300k - €500k" },
    { value: "500000-750000", label: "€500k - €750k" },
    { value: "750000-1000000", label: "€750k - €1M" },
    { value: "1000000-", label: "Acima de €1M" },
  ]

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        go()
      }}
      // High z-index + pointer events + event shield to defeat any background Link overlays
      onClick={stop}
      onMouseDown={stop}
      onTouchStart={stop}
      className={`relative z-50 pointer-events-auto ${className}`}
      aria-label="Property search"
    >
      <Card className="w-full shadow-md rounded-2xl">
        <CardContent className="p-4 md:p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-3 md:gap-4">
            {/* Query */}
            <label className="lg:col-span-2 relative block">
              <span className="sr-only">{t("home.cta_search") || "Search"}</span>
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" aria-hidden />
              <Input
                value={f.query ?? ""}
                onChange={(e) => set("query", e.target.value)}
                placeholder={t("home.cta_search") || "Location, property type…"}
                className="pl-10 h-12"
              />
            </label>

            {/* City */}
            <label className="block">
              <span className="sr-only">{t("explore.filters") || "City"}</span>
              <Select value={f.city || "all"} onValueChange={(v) => set("city", v === "all" ? "" : v)}>
                <SelectTrigger className="h-12">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-gray-400" aria-hidden />
                    <SelectValue placeholder={t("explore.all_cities") || "All cities"} />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t("explore.all_cities") || "All cities"}</SelectItem>
                  {cities.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </label>

            {/* Type */}
            <label className="block">
              <span className="sr-only">Type</span>
              <Select value={f.type || "all"} onValueChange={(v) => set("type", v as any)}>
                <SelectTrigger className="h-12">
                  <div className="flex items-center gap-2">
                    <Home className="w-4 h-4 text-gray-400" aria-hidden />
                    <SelectValue />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t("explore.all") || "All"}</SelectItem>
                  <SelectItem value="development">{t("explore.seg_developments") || "Developments"}</SelectItem>
                  <SelectItem value="resale">{t("explore.seg_resale") || "Resale"}</SelectItem>
                </SelectContent>
              </Select>
            </label>

            {/* Price */}
            <label className="block">
              <span className="sr-only">{t("explore.price") || "Price"}</span>
              <Select
                value={f.minPrice && f.maxPrice ? `${f.minPrice}-${f.maxPrice}` : "all"}
                onValueChange={(v) => {
                  if (v === "all") {
                    set("minPrice", 0)
                    set("maxPrice", 0)
                    return
                  }
                  const [min, max] = v.split("-")
                  set("minPrice", min ? Number.parseInt(min) : 0)
                  set("maxPrice", max ? Number.parseInt(max) : 0)
                }}
              >
                <SelectTrigger className="h-12">
                  <div className="flex items-center gap-2">
                    <Euro className="w-4 h-4 text-gray-400" aria-hidden />
                    <SelectValue placeholder={t("explore.price") || "Price"} />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t("explore.any_price") || "Any price"}</SelectItem>
                  {prices.map((r) => (
                    <SelectItem key={r.value} value={r.value}>
                      {r.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </label>

            {/* Bedrooms */}
            <label className="block">
              <span className="sr-only">{t("cards.bedrooms") || "Bedrooms"}</span>
              <Select
                value={String(f.bedrooms ?? "all")}
                onValueChange={(v) => set("bedrooms", v === "all" ? 0 : Number.parseInt(v))}
              >
                <SelectTrigger className="h-12">
                  <div className="flex items-center gap-2">
                    <Bed className="w-4 h-4 text-gray-400" aria-hidden />
                    <SelectValue placeholder={t("cards.bedrooms") || "Bedrooms"} />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t("explore.any") || "Any"}</SelectItem>
                  <SelectItem value="0">Studio</SelectItem>
                  <SelectItem value="1">1+</SelectItem>
                  <SelectItem value="2">2+</SelectItem>
                  <SelectItem value="3">3+</SelectItem>
                  <SelectItem value="4">4+</SelectItem>
                </SelectContent>
              </Select>
            </label>

            {/* Go */}
            <div className="flex">
              <Button type="submit" className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-medium">
                <Search className="w-4 h-4 mr-2" aria-hidden /> {t("home.cta_search") || "Search"}
              </Button>
            </div>
          </div>

          {/* Advanced (placeholder to extend later) */}
          <div className="mt-3 flex justify-end">
            <button type="button" className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900">
              <SlidersHorizontal className="w-4 h-4" /> {t("explore.filters") || "Advanced filters"}
            </button>
          </div>
        </CardContent>
      </Card>
    </form>
  )
}
