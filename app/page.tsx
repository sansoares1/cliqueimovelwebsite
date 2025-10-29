import { Header } from "./components/Header"
import { SearchBar } from "../components/realestate/SearchBar"
import { Footer } from "../components/Footer"
import { getFeaturedProperties, getFeaturedDevelopments, getTestimonials } from "./lib/data/client"
import { PropertyCard } from "../components/realestate/PropertyCard"
import { DevelopmentCard } from "../components/realestate/DevelopmentCard"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Star, Users, Home, Award, TrendingUp, MapPin, Phone, Mail } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

// ===== Helpers de data robustos =====
const TZ = "Europe/Lisbon"

function parseDateSafe(value: unknown): Date | null {
  if (value instanceof Date) return isNaN(value.getTime()) ? null : value

  if (typeof value === "number") {
    const d = new Date(value)
    return isNaN(d.getTime()) ? null : d
  }

  if (typeof value === "string") {
    let s = value.trim()
    if (!s) return null

    // ISO só com dia
    if (/^\d{4}-\d{2}-\d{2}$/.test(s)) s += "T00:00:00"

    // ISO com espaço em vez de T
    if (/^\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}/.test(s)) s = s.replace(" ", "T")

    // dd/mm/yyyy
    const m = s.match(/^(\d{2})\/(\d{2})\/(\d{4})$/)
    if (m) {
      const [, dd, mm, yyyy] = m
      const d = new Date(Number(yyyy), Number(mm) - 1, Number(dd))
      return isNaN(d.getTime()) ? null : d
    }

    const d = new Date(s)
    return isNaN(d.getTime()) ? null : d
  }

  return null
}

function formatDate(value: unknown, locale = "pt-PT", opts?: Intl.DateTimeFormatOptions) {
  const d = parseDateSafe(value)
  if (!d) return "—"
  return new Intl.DateTimeFormat(locale, {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: TZ,
    ...opts,
  }).format(d)
}

export default async function HomePage() {
  const [featuredPropertiesRaw, featuredDevelopmentsRaw, testimonialsRaw] = await Promise.all([
    getFeaturedProperties(),
    getFeaturedDevelopments(),
    getTestimonials(),
  ])

  // Fallbacks seguros para evitar crash se alguma chamada retornar null/undefined
  const featuredProperties = Array.isArray(featuredPropertiesRaw) ? featuredPropertiesRaw : []
  const featuredDevelopments = Array.isArray(featuredDevelopmentsRaw) ? featuredDevelopmentsRaw : []
  const testimonials = Array.isArray(testimonialsRaw) ? testimonialsRaw : []

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#1d2972] via-[#2a3a8f] to-[#1d2972] text-white py-20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-[#cf2643] hover:bg-[#b91c3c] text-white px-4 py-2">
              🏠 Mais de 10.000 imóveis disponíveis
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              O seu imóvel ideal está a <span className="text-[#cf2643]">um clique</span> de distância
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200 leading-relaxed">
              Descubra milhares de propriedades em Portugal com a maior plataforma imobiliária do país. Apartamentos,
              casas, empreendimentos e muito mais.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-[#cf2643] to-[#e63946] hover:from-[#b91c3c] hover:to-[#cf2643] text-white font-semibold px-8 py-4 text-lg"
                asChild
              >
                <Link href="/explore">Explorar Imóveis</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-[#1d2972] px-8 py-4 text-lg bg-transparent"
                asChild
              >
                <Link href="/developments">Ver Empreendimentos</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Search Bar Section */}
      <section className="py-12 -mt-16 relative z-20">
        <div className="container mx-auto px-4">
          <SearchBar />
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-[#1d2972] mb-2">10.000+</div>
              <div className="text-gray-600">Imóveis Disponíveis</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-[#1d2972] mb-2">5.000+</div>
              <div className="text-gray-600">Clientes Satisfeitos</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-[#1d2972] mb-2">50+</div>
              <div className="text-gray-600">Cidades Cobertas</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-[#1d2972] mb-2">15</div>
              <div className="text-gray-600">Anos de Experiência</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-[#cf2643] hover:bg-[#b91c3c] text-white">Propriedades em Destaque</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1d2972] mb-4">Imóveis Selecionados para Si</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Descubra nossa seleção cuidadosa dos melhores imóveis disponíveis no mercado português.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredProperties.map((property: any) => (
              <PropertyCard key={property?.id ?? Math.random()} property={property} />
            ))}
          </div>

          <div className="text-center">
            <Button
              size="lg"
              className="bg-gradient-to-r from-[#cf2643] to-[#e63946] hover:from-[#b91c3c] hover:to-[#cf2643] text-white font-semibold"
              asChild
            >
              <Link href="/explore">Ver Todos os Imóveis</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Developments */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-[#cf2643] hover:bg-[#b91c3c] text-white">Novos Empreendimentos</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1d2972] mb-4">Projetos Exclusivos</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Invista no futuro com nossos empreendimentos de luxo em construção nas melhores localizações.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {featuredDevelopments.map((development: any) => (
              <DevelopmentCard key={development?.id ?? Math.random()} development={development} />
            ))}
          </div>

          <div className="text-center">
            <Button
              size="lg"
              variant="outline"
              className="border-[#1d2972] text-[#1d2972] hover:bg-[#1d2972] hover:text-white font-semibold bg-transparent"
              asChild
            >
              <Link href="/developments">Ver Todos los Empreendimentos</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1d2972] mb-4">Porque Escolher a CliqueImóvel?</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Somos líderes no mercado imobiliário português, oferecendo o melhor serviço e as melhores oportunidades.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center p-6 hover:shadow-lg transition-shadow border-2 hover:border-[#cf2643]">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-gradient-to-br from-[#cf2643] to-[#e63946] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Home className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-[#1d2972] mb-2">Maior Portfólio</h3>
                <p className="text-gray-600">Mais de 10.000 imóveis disponíveis em todo o país</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow border-2 hover:border-[#cf2643]">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-gradient-to-br from-[#cf2643] to-[#e63946] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-[#1d2972] mb-2">Equipe Especializada</h3>
                <p className="text-gray-600">Consultores experientes e certificados</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow border-2 hover:border-[#cf2643]">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-gradient-to-br from-[#cf2643] to-[#e63946] rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-[#1d2972] mb-2">Melhor Preço</h3>
                <p className="text-gray-600">Garantimos os melhores preços do mercado</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow border-2 hover:border-[#cf2643]">
              <CardContent className="pt-6">
                <div className="w-16 h-16 bg-gradient-to-br from-[#cf2643] to-[#e63946] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-[#1d2972] mb-2">Atendimento 5 Estrelas</h3>
                <p className="text-gray-600">Suporte personalizado do início ao fim</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-[#cf2643] hover:bg-[#b91c3c] text-white">Testemunhos</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1d2972] mb-4">O que dizem os nossos clientes</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Milhares de famílias já encontraram o seu lar ideal connosco. Veja o que dizem sobre a nossa experiência.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial: any) => {
              const safeRating = Math.max(0, Math.min(5, Math.round(Number(testimonial?.rating ?? 0))))
              return (
                <Card key={testimonial?.id ?? Math.random()} className="p-6 hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <div className="flex items-center mb-4">
                      <Image
                        src={testimonial?.image || "/placeholder.svg"}
                        alt={testimonial?.name || "Cliente"}
                        width={60}
                        height={60}
                        className="rounded-full mr-4"
                      />
                      <div>
                        <h4 className="font-semibold text-[#1d2972]">{testimonial?.name ?? "Cliente"}</h4>
                        <div className="flex text-[#cf2643]">
                          {Array.from({ length: safeRating }).map((_, i) => (
                            <Star key={i} className="h-4 w-4 fill-current" />
                          ))}
                        </div>
                        <div className="text-xs text-gray-500 mt-1">{formatDate(testimonial?.date)}</div>
                      </div>
                    </div>
                    <p className="text-gray-600 italic">"{testimonial?.comment ?? ""}"</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-[#1d2972] to-[#2a3a8f] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Pronto para encontrar o seu imóvel ideal?</h2>
          <p className="text-xl mb-8 text-gray-200 max-w-2xl mx-auto">
            Junte-se a milhares de pessoas que já encontraram o lar dos seus sonhos através da nossa plataforma.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-gradient-to-r from-[#cf2643] to-[#e63946] hover:from-[#b91c3c] hover:to-[#cf2643] text-white font-semibold px-8 py-4"
              asChild
            >
              <Link href="/explore">Começar Agora</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-[#1d2972] px-8 py-4 bg-transparent"
              asChild
            >
              <Link href="/contact">Falar com Especialista</Link>
            </Button>
          </div>

          <div className="mt-12 flex flex-col md:flex-row items-center justify-center gap-8 text-sm">
            <div className="flex items-center">
              <Phone className="h-5 w-5 mr-2 text-[#cf2643]" />
              <span>+351 21 123 4567</span>
            </div>
            <div className="flex items-center">
              <Mail className="h-5 w-5 mr-2 text-[#cf2643]" />
              <span>info@cliqueimovel.com</span>
            </div>
            <div className="flex items-center">
              <MapPin className="h-5 w-5 mr-2 text-[#cf2643]" />
              <span>Lisboa, Porto, Cascais e mais</span>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
