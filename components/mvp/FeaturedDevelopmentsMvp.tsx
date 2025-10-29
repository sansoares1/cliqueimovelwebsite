"use client"

import { useRef } from "react"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Building, Star } from "lucide-react"
import { DevelopmentCardMvp } from "./DevelopmentCardMvp"
import type { DevelopmentProject } from "@/lib/mvp/types/contracts"

interface FeaturedDevelopmentsMvpProps {
  developments: DevelopmentProject[]
}

export function FeaturedDevelopmentsMvp({ developments }: FeaturedDevelopmentsMvpProps) {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 320 // Card width + gap
      const newScrollLeft = scrollRef.current.scrollLeft + (direction === "left" ? -scrollAmount : scrollAmount)
      scrollRef.current.scrollTo({ left: newScrollLeft, behavior: "smooth" })
    }
  }

  if (developments.length === 0) {
    return (
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
              <Building className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">Nenhum lançamento disponível</h3>
            <p className="text-gray-600">Novos projetos em breve. Fique atento às nossas novidades!</p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Star className="w-6 h-6 text-yellow-500 fill-current" />
              <span className="text-sm font-semibold text-gray-600 uppercase tracking-wider">Lançamentos</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Novos
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                {" "}
                Projetos
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl">
              Descubra os mais recentes lançamentos imobiliários com as melhores localizações e acabamentos premium.
            </p>
          </div>

          {/* Navigation Buttons */}
          <div className="hidden md:flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll("left")}
              className="rounded-full w-12 h-12 border-2"
            >
              <ChevronLeft className="w-5 h-5" />
              <span className="sr-only">Anterior</span>
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll("right")}
              className="rounded-full w-12 h-12 border-2"
            >
              <ChevronRight className="w-5 h-5" />
              <span className="sr-only">Próximo</span>
            </Button>
          </div>
        </div>

        {/* Carousel */}
        <div className="relative">
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide pb-4"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {developments.map((development) => (
              <div key={development.id} className="flex-none w-80">
                <DevelopmentCardMvp development={development} />
              </div>
            ))}
          </div>

          {/* Mobile Navigation */}
          <div className="flex md:hidden items-center justify-center gap-2 mt-6">
            <Button variant="outline" size="icon" onClick={() => scroll("left")} className="rounded-full w-10 h-10">
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="icon" onClick={() => scroll("right")} className="rounded-full w-10 h-10">
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Button
            size="lg"
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-lg px-8 py-4 h-auto"
            asChild
          >
            <a href="/mvp-developments">
              Ver Todos os Lançamentos
              <Building className="w-5 h-5 ml-2" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
