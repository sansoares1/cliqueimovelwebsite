import { HeroSectionMvp } from "@/components/mvp/HeroSectionMvp"
import { FeaturedDevelopmentsMvp } from "@/components/mvp/FeaturedDevelopmentsMvp"
import { FeaturedResaleMvp } from "@/components/mvp/FeaturedResaleMvp"
import { ServicesSectionMvp } from "@/components/mvp/ServicesSectionMvp"
import { TestimonialsMvp } from "@/components/mvp/TestimonialsMvp"
import { StatsSectionMvp } from "@/components/mvp/StatsSectionMvp"
import { USPBandMvp } from "@/components/mvp/USPBandMvp"
import { ContactSectionMvp } from "@/components/mvp/ContactSectionMvp"
import { HeaderMvp } from "@/components/mvp/HeaderMvp"
import { FooterMvp } from "@/components/mvp/FooterMvp"
import { getFeaturedDevelopments, getFeaturedProperties } from "@/app/lib/data/client"
import type { Locale } from "../lib/i18n/locales"

interface PageProps {
  params: Promise<{ lang: Locale }> | { lang: Locale }
}

export default async function LocalizedHomePage({ params }: PageProps) {
  const resolvedParams = await Promise.resolve(params)

  // Fetch data
  const featuredDevelopments = getFeaturedDevelopments(3)
  const featuredProperties = getFeaturedProperties(6)

  return (
    <div className="min-h-screen bg-background">
      <HeaderMvp />
      <main>
        <HeroSectionMvp />
        <USPBandMvp />

        {featuredDevelopments && featuredDevelopments.length > 0 && (
          <section className="py-16 bg-muted/30">
            <div className="container">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold tracking-tight mb-4">Empreendimentos em Destaque</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Descubra os melhores novos empreendimentos em Portugal
                </p>
              </div>
              <FeaturedDevelopmentsMvp />
            </div>
          </section>
        )}

        {featuredProperties && featuredProperties.length > 0 && (
          <section className="py-16">
            <div className="container">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold tracking-tight mb-4">Imóveis em Destaque</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">Propriedades selecionadas para si</p>
              </div>
              <FeaturedResaleMvp />
            </div>
          </section>
        )}

        <ServicesSectionMvp />
        <StatsSectionMvp />
        <TestimonialsMvp />
        <ContactSectionMvp />
      </main>
      <FooterMvp />
    </div>
  )
}
