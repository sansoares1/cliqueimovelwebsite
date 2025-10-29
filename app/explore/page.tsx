import { Suspense } from "react"
import { searchDevelopments, searchResale } from "../lib/data/client"
import { DevelopmentCard } from "../components/realestate/DevelopmentCard"
import { PropertyCard } from "../components/realestate/PropertyCard"
import { Button } from "../../components/ui/button"
import { Badge } from "../../components/ui/badge"
import { Grid, List, SlidersHorizontal } from "lucide-react"

function pick<T = string>(obj: Record<string, any>, k: string, d?: T) {
  const v = obj?.[k]
  return Array.isArray(v) ? ((v[0] as T) ?? d) : ((v as T) ?? d)
}

function toNumber(x: unknown, fallback = 0) {
  const n = Number(x)
  return Number.isFinite(n) ? n : fallback
}

export default async function Explore({
  searchParams,
}: {
  // 👇 Next 15: searchParams é Promise-like e deve ser aguardado
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const sp = await searchParams

  const type = (pick(sp, "type", "development") as "development" | "resale")

  const filters = {
    q: pick(sp, "q", "") as string,
    city: pick(sp, "city", "") as string,
    minPrice: toNumber(pick(sp, "minPrice", "0")),
    maxPrice: toNumber(pick(sp, "maxPrice", "0")),
    bedrooms: toNumber(pick(sp, "bedrooms", "0")),
    limit: 24,
    offset: 0,
  }

  const results = type === "resale" ? await searchResale(filters) : await searchDevelopments(filters)

  const totalCount = results.length
  const hasFilters =
    !!filters.q || !!filters.city || !!filters.minPrice || !!filters.maxPrice || !!filters.bedrooms

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {type === "resale" ? "Propriedades para Venda" : "Novos Empreendimentos"}
            </h1>
            <div className="flex items-center gap-4 text-sm text-gray-600">
              <span>{totalCount} propriedades encontradas</span>
              {hasFilters && (
                <Badge variant="secondary" className="text-xs">
                  Filtros aplicados
                </Badge>
              )}
            </div>
          </div>

          {/* View Controls */}
          <div className="flex items-center gap-2 mt-4 md:mt-0">
            <Button variant="outline" size="sm" className="hidden md:flex items-center gap-2 bg-transparent">
              <SlidersHorizontal className="w-4 h-4" />
              Filtros
            </Button>
            <div className="flex border rounded-lg">
              <Button variant="ghost" size="sm" className="rounded-r-none">
                <Grid className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="rounded-l-none">
                <List className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Results */}
        <Suspense
          fallback={
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="bg-white rounded-lg shadow-sm animate-pulse">
                  <div className="aspect-[4/3] bg-gray-200 rounded-t-lg" />
                  <div className="p-6 space-y-3">
                    <div className="h-4 bg-gray-200 rounded w-3/4" />
                    <div className="h-6 bg-gray-200 rounded w-1/2" />
                    <div className="h-4 bg-gray-200 rounded w-full" />
                  </div>
                </div>
              ))}
            </div>
          }
        >
          {results.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {results.map((item: any) =>
                type === "resale" ? (
                  <PropertyCard key={item?.id ?? Math.random()} property={item} />
                ) : (
                  <DevelopmentCard key={item?.id ?? Math.random()} development={item} />
                ),
              )}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <SlidersHorizontal className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Nenhuma propriedade encontrada</h3>
              <p className="text-gray-600 mb-6">Tente ajustar os seus filtros de pesquisa para ver mais resultados.</p>
              <Button asChild variant="outline">
                <a href="/explore">Limpar filtros</a>
              </Button>
            </div>
          )}
        </Suspense>

        {/* Load More */}
        {results.length >= 24 && (
          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              Carregar mais propriedades
            </Button>
          </div>
        )}
      </div>
    </main>
  )
}
