import type React from "react"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Home, TrendingUp, Key, Calculator, FileText, Users, ArrowRight, CheckCircle, Star } from "lucide-react"

interface Service {
  icon: React.ElementType
  title: string
  description: string
  features: string[]
  color: string
  badge?: string
  cta: string
  href: string
}

const services: Service[] = [
  {
    icon: Home,
    title: "Compra de Imóveis",
    description: "Encontre o imóvel perfeito para você e sua família com nossa assessoria completa e personalizada.",
    features: [
      "Busca personalizada",
      "Visitas agendadas",
      "Análise de documentação",
      "Negociação de preços",
      "Acompanhamento jurídico",
    ],
    color: "from-blue-500 to-blue-600",
    badge: "Mais Popular",
    cta: "Quero Comprar",
    href: "/mvp-explore?transaction=sale",
  },
  {
    icon: TrendingUp,
    title: "Venda de Imóveis",
    description: "Venda seu imóvel pelo melhor preço com nossa estratégia de marketing digital e rede de contatos.",
    features: [
      "Avaliação gratuita",
      "Marketing profissional",
      "Tour virtual 360°",
      "Qualificação de leads",
      "Suporte jurídico",
    ],
    color: "from-green-500 to-green-600",
    cta: "Quero Vender",
    href: "/mvp-contact",
  },
  {
    icon: Key,
    title: "Locação de Imóveis",
    description: "Alugue ou coloque seu imóvel para locação com segurança e agilidade em todo o processo.",
    features: [
      "Análise de inquilinos",
      "Contratos seguros",
      "Gestão de locação",
      "Manutenção preventiva",
      "Cobrança automatizada",
    ],
    color: "from-purple-500 to-purple-600",
    cta: "Quero Alugar",
    href: "/mvp-explore?transaction=rent",
  },
  {
    icon: Calculator,
    title: "Avaliação Imobiliária",
    description: "Descubra o valor real do seu imóvel com nossa avaliação técnica baseada em dados de mercado.",
    features: [
      "Análise comparativa",
      "Relatório detalhado",
      "Tendências do mercado",
      "Sugestões de melhorias",
      "Certificado técnico",
    ],
    color: "from-orange-500 to-orange-600",
    cta: "Avaliar Imóvel",
    href: "/mvp-contact",
  },
  {
    icon: FileText,
    title: "Consultoria Jurídica",
    description: "Tenha segurança em todas as suas transações imobiliárias com nossa equipe jurídica especializada.",
    features: [
      "Análise de contratos",
      "Due diligence",
      "Regularização documental",
      "Assessoria tributária",
      "Suporte em litígios",
    ],
    color: "from-indigo-500 to-indigo-600",
    cta: "Falar com Advogado",
    href: "/mvp-contact",
  },
  {
    icon: Users,
    title: "Investimentos Imobiliários",
    description: "Maximize seus investimentos com nossa consultoria especializada em oportunidades do mercado.",
    features: [
      "Análise de rentabilidade",
      "Portfólio diversificado",
      "Acompanhamento de mercado",
      "Estratégias personalizadas",
      "Relatórios mensais",
    ],
    color: "from-pink-500 to-pink-600",
    badge: "Premium",
    cta: "Quero Investir",
    href: "/mvp-contact",
  },
]

export function ServicesSectionMvp() {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Star className="w-6 h-6 text-blue-600" />
            <span className="text-sm font-semibold text-gray-600 uppercase tracking-wider">Nossos Serviços</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Soluções Completas
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              {" "}
              para Você
            </span>
          </h2>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Do sonho da casa própria aos melhores investimentos imobiliários, oferecemos um portfólio completo de
            serviços para atender todas as suas necessidades.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group hover:shadow-2xl transition-all duration-500 border-0 shadow-lg hover:-translate-y-2 overflow-hidden"
            >
              <CardContent className="p-0">
                {/* Header */}
                <div className={`bg-gradient-to-r ${service.color} p-6 relative overflow-hidden`}>
                  {/* Badge */}
                  {service.badge && (
                    <Badge className="absolute top-4 right-4 bg-white/20 text-white border-white/30">
                      {service.badge}
                    </Badge>
                  )}

                  {/* Icon */}
                  <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <service.icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
                  <p className="text-white/90 text-sm leading-relaxed">{service.description}</p>

                  {/* Decorative elements */}
                  <div className="absolute -top-4 -right-4 w-24 h-24 bg-white/10 rounded-full" />
                  <div className="absolute -bottom-2 -left-2 w-16 h-16 bg-white/10 rounded-full" />
                </div>

                {/* Content */}
                <div className="p-6">
                  {/* Features */}
                  <div className="space-y-3 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                        <span className="text-gray-700 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <Link href={service.href}>
                    <Button
                      className={`w-full bg-gradient-to-r ${service.color} hover:shadow-lg transition-all duration-300 group-hover:scale-105`}
                    >
                      {service.cta}
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA Section */}
        <div className="text-center">
          <Card className="bg-gradient-to-r from-blue-600 to-purple-600 border-0 shadow-2xl overflow-hidden">
            <CardContent className="p-8 md:p-12 relative">
              {/* Background decoration */}
              <div className="absolute inset-0 bg-[url('/abstract-geometric-pattern.png')] opacity-10" />

              <div className="relative z-10">
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">Não Encontrou o que Procura?</h3>
                <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                  Nossa equipe está pronta para criar uma solução personalizada para suas necessidades específicas.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/mvp-contact">
                    <Button size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-100 px-8">
                      Falar com Especialista
                      <Users className="w-5 h-5 ml-2" />
                    </Button>
                  </Link>

                  <Link href="https://wa.me/5511999999999" target="_blank">
                    <Button
                      size="lg"
                      variant="outline"
                      className="border-white text-white hover:bg-white hover:text-blue-600 px-8 bg-transparent"
                    >
                      WhatsApp Direto
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
