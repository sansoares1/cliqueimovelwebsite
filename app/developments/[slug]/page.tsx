import { notFound } from "next/navigation"
import DevelopmentView from "./DevelopmentView"

interface Development {
  id: string
  slug: string
  name: string
  location: {
    address: string
    city: string
    district: string
    coordinates?: { lat: number; lng: number }
  }
  developer: string
  description: string
  status: "planning" | "construction" | "completed" | "sold-out"
  totalUnits: number
  availableUnits: number
  priceRange: { min: number; max: number }
  deliveryDate: string
  images: string[]
  floorPlans: string[]
  amenities: string[]
  unitTypes: Array<{
    type: string
    area: number
    bedrooms: number
    bathrooms: number
    price: number
    available: number
  }>
  agent: {
    name: string
    phone: string
    email: string
    photo: string
    whatsapp: string
  }
  features: string[]
  nearbyPlaces: Array<{ name: string; distance: string; type: string }>
}

async function getDevelopmentBySlug(slug: string): Promise<Development | null> {
  if (!slug || slug === "undefined" || slug === "null" || slug.trim() === "") return null

  if (slug === "residencial-premium-lisboa") {
    return {
      id: "dev-001",
      slug: "residencial-premium-lisboa",
      name: "Residencial Premium Lisboa",
      location: {
        address: "Avenida da República, 1050",
        city: "Lisboa",
        district: "Lisboa",
        coordinates: { lat: 38.7223, lng: -9.1393 },
      },
      developer: "Construtora Premium Lda.",
      description:
        "Um empreendimento exclusivo no coração de Lisboa, oferecendo apartamentos de luxo com acabamentos premium e localização privilegiada. Próximo ao metro, comércio e serviços. Este projeto representa o que há de melhor em arquitetura moderna e sustentabilidade.",
      status: "construction",
      totalUnits: 120,
      availableUnits: 45,
      priceRange: { min: 350000, max: 750000 },
      deliveryDate: "2025-06-30",
      images: [
        "/modern-apartment-living-room.png",
        "/modern-kitchen-island.png",
        "/city-view-bedroom.png",
        "/marble-bathroom.png",
        "/luxury-house-exterior-pool.png",
        "/rooftop-terrace-city-view.png",
        "/modern-lobby.png",
        "/rooftop-pool-deck.png",
      ],
      floorPlans: [
        "/1-bedroom-floor-plan.png",
        "/2-bedroom-floor-plan.png",
        "/3-bedroom-floor-plan.png",
        "/4-bedroom-floor-plan.png",
      ],
      amenities: [
        "Piscina",
        "Ginásio",
        "Jardim",
        "Segurança 24h",
        "Garagem",
        "Elevador",
        "Terraço",
        "Condomínio Fechado",
        "Spa",
        "Sala de Jogos",
        "Coworking",
        "Lavandaria",
      ],
      unitTypes: [
        { type: "T1", area: 65, bedrooms: 1, bathrooms: 1, price: 350000, available: 8 },
        { type: "T2", area: 85, bedrooms: 2, bathrooms: 2, price: 450000, available: 15 },
        { type: "T3", area: 120, bedrooms: 3, bathrooms: 2, price: 650000, available: 18 },
        { type: "T4", area: 150, bedrooms: 4, bathrooms: 3, price: 750000, available: 4 },
      ],
      agent: {
        name: "Ana Silva",
        phone: "+351 21 123 4567",
        email: "ana.silva@cliqueimovel.com",
        photo: "/professional-woman-realtor.png",
        whatsapp: "+351 91 123 4567",
      },
      features: [
        "Ar Condicionado",
        "Aquecimento Central",
        "Cozinha Equipada",
        "Roupeiros Embutidos",
        "Pavimento Flutuante",
        "Vidros Duplos",
        "Varanda",
        "Orientação Solar",
        "Certificação Energética A+",
        "Domótica",
        "Painéis Solares",
        "Sistema de Segurança",
      ],
      nearbyPlaces: [
        { name: "Metro Marquês de Pombal", distance: "300m", type: "transport" },
        { name: "El Corte Inglés", distance: "500m", type: "shopping" },
        { name: "Hospital CUF", distance: "800m", type: "health" },
        { name: "Escola Secundária", distance: "600m", type: "education" },
        { name: "Parque Eduardo VII", distance: "400m", type: "leisure" },
        { name: "Restaurante Eleven", distance: "1.2km", type: "dining" },
      ],
    }
  }

  return null
}

export default async function Page({
  params,
}: {
  // Next 15: params é Promise-like
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  if (!slug) notFound()

  const development = await getDevelopmentBySlug(slug)
  if (!development) notFound()

  return <DevelopmentView development={development} />
}
