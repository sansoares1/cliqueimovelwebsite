"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, Users, Home, Award, MapPin, Clock } from "lucide-react"

interface StatItem {
  icon: React.ElementType
  value: number
  suffix: string
  label: string
  description: string
  color: string
}

const stats: StatItem[] = [
  {
    icon: Home,
    value: 1000,
    suffix: "+",
    label: "Imóveis Disponíveis",
    description: "Em nossa plataforma",
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: Users,
    value: 500,
    suffix: "+",
    label: "Clientes Satisfeitos",
    description: "Realizaram seus sonhos",
    color: "from-purple-500 to-purple-600",
  },
  {
    icon: Award,
    value: 98,
    suffix: "%",
    label: "Taxa de Satisfação",
    description: "Avaliação dos clientes",
    color: "from-green-500 to-green-600",
  },
  {
    icon: MapPin,
    value: 50,
    suffix: "+",
    label: "Bairros Atendidos",
    description: "Em São Paulo e região",
    color: "from-orange-500 to-orange-600",
  },
  {
    icon: TrendingUp,
    value: 15,
    suffix: " anos",
    label: "Experiência no Mercado",
    description: "Tradição e confiança",
    color: "from-indigo-500 to-indigo-600",
  },
  {
    icon: Clock,
    value: 24,
    suffix: "h",
    label: "Atendimento",
    description: "Suporte via WhatsApp",
    color: "from-pink-500 to-pink-600",
  },
]

function AnimatedCounter({ value, duration = 2000 }: { value: number; duration?: number }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let startTime: number
    let animationFrame: number

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / duration, 1)

      setCount(Math.floor(progress * value))

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame)
      }
    }
  }, [value, duration])

  return <span>{count}</span>
}

export function StatsSectionMvp() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <TrendingUp className="w-6 h-6 text-blue-600" />
            <span className="text-sm font-semibold text-gray-600 uppercase tracking-wider">Nossos Números</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Resultados que
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              {" "}
              Falam por Si
            </span>
          </h2>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Mais de uma década conectando pessoas aos seus imóveis dos sonhos. Confira os números que comprovam nossa
            excelência e dedicação.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <Card
              key={index}
              className="group hover:shadow-xl transition-all duration-500 border-0 shadow-lg hover:-translate-y-2"
            >
              <CardContent className="p-8 text-center">
                {/* Icon */}
                <div className="relative mb-6">
                  <div
                    className={`w-20 h-20 bg-gradient-to-r ${stat.color} rounded-2xl flex items-center justify-center mx-auto shadow-lg group-hover:scale-110 transition-transform duration-300`}
                  >
                    <stat.icon className="w-10 h-10 text-white" />
                  </div>

                  {/* Decorative ring */}
                  <div
                    className={`absolute inset-0 w-20 h-20 bg-gradient-to-r ${stat.color} rounded-2xl mx-auto opacity-20 scale-125 group-hover:scale-150 transition-transform duration-500`}
                  />
                </div>

                {/* Value */}
                <div className="mb-4">
                  <div className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
                    <AnimatedCounter value={stat.value} />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                      {stat.suffix}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">{stat.label}</h3>
                  <p className="text-gray-600 text-sm">{stat.description}</p>
                </div>

                {/* Progress bar animation */}
                <div className="w-full bg-gray-200 rounded-full h-1 overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${stat.color} rounded-full transform -translate-x-full group-hover:translate-x-0 transition-transform duration-1000 ease-out`}
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Faça Parte Dessas Estatísticas</h3>
            <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
              Junte-se aos milhares de clientes que já realizaram seus sonhos imobiliários conosco. Sua história de
              sucesso pode ser a próxima!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">⭐ 4.9/5</div>
                <div className="text-sm text-gray-600">Avaliação Google</div>
              </div>
              <div className="hidden sm:block w-px bg-gray-300 mx-4" />
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">🏆 #1</div>
                <div className="text-sm text-gray-600">Imobiliária SP</div>
              </div>
              <div className="hidden sm:block w-px bg-gray-300 mx-4" />
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">✅ 100%</div>
                <div className="text-sm text-gray-600">Transparência</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
