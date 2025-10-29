import { HeaderMvp } from "@/components/mvp/HeaderMvp"
import { HeroSectionMvp } from "@/components/mvp/HeroSectionMvp"
import { FeaturedDevelopmentsMvp } from "@/components/mvp/FeaturedDevelopmentsMvp"
import { FeaturedResaleMvp } from "@/components/mvp/FeaturedResaleMvp"
import { USPBandMvp } from "@/components/mvp/USPBandMvp"
import { FooterMvp } from "@/components/mvp/FooterMvp"
import { getFeaturedDevelopments, getFeaturedResale } from "@/lib/mvp-dataLoader"

export const metadata = {
  title: "Clique Imóvel - Encontre o seu Imóvel Perfeito em Portugal",
  description:
    "Descubra lançamentos exclusivos e propriedades premium em Portugal. Transparência, qualidade e confiança em cada negócio. Apartamentos, moradias e investimentos.",
  keywords: "imóveis Portugal, lançamentos, apartamentos, moradias, investimento imobiliário, Lisboa, Porto",
  openGraph: {
    title: "Clique Imóvel - Encontre o seu Imóvel Perfeito",
    description: "Lançamentos exclusivos e propriedades premium em Portugal com transparência total.",
    images: ["/placeholder-pfpvr.png"],
  },
}

export default function MvpHomePage() {
  const featuredDevelopments = getFeaturedDevelopments(6)
  const featuredResale = getFeaturedResale(6)

  return (
    <main className="min-h-screen">
      <HeaderMvp />
      <HeroSectionMvp />
      <FeaturedDevelopmentsMvp developments={featuredDevelopments} />
      <FeaturedResaleMvp properties={featuredResale} />
      <USPBandMvp />
      <FooterMvp />
    </main>
  )
}
