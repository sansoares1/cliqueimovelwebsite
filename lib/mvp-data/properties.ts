export interface Property {
  id: string
  slug: string
  title: string
  description: string
  price: number
  rent_price?: number
  transaction_type: "sale" | "rent" | "both"
  property_type: "apartment" | "house" | "commercial" | "land" | "condo"
  bedrooms: number
  bathrooms: number
  area_total: number
  area_built?: number
  parking_spaces: number
  address_street: string
  address_neighborhood: string
  address_city: string
  address_state: string
  address_zipcode: string
  latitude: number
  longitude: number
  images: string[]
  features: string[]
  is_featured: boolean
  is_available: boolean
  created_at: string
  updated_at: string
  agent_id?: string
  development_id?: string
  energy_certificate?: string
  imi_value?: number
}

export interface Agent {
  id: string
  name: string
  email: string
  phone: string
  whatsapp: string
  photo: string
  bio: string
  specialties: string[]
  rating: number
  total_sales: number
}

const mockAgents: Agent[] = [
  {
    id: "1",
    name: "Ana Silva",
    email: "ana.silva@cliqueimovel.com",
    phone: "(11) 99999-1111",
    whatsapp: "5511999991111",
    photo: "/professional-woman-realtor.png",
    bio: "Especialista em imóveis de alto padrão com mais de 10 anos de experiência no mercado imobiliário de São Paulo.",
    specialties: ["Apartamentos de Luxo", "Coberturas", "Imóveis Comerciais"],
    rating: 4.9,
    total_sales: 150,
  },
  {
    id: "2",
    name: "Carlos Santos",
    email: "carlos.santos@cliqueimovel.com",
    phone: "(11) 99999-2222",
    whatsapp: "5511999992222",
    photo: "/professional-realtor.png",
    bio: "Corretor especializado em casas e condomínios fechados, com foco em famílias que buscam qualidade de vida.",
    specialties: ["Casas", "Condomínios Fechados", "Imóveis Familiares"],
    rating: 4.8,
    total_sales: 120,
  },
  {
    id: "3",
    name: "Marina Costa",
    email: "marina.costa@cliqueimovel.com",
    phone: "(11) 99999-3333",
    whatsapp: "5511999993333",
    photo: "/professional-realtor-woman-smiling.png",
    bio: "Especialista em investimentos imobiliários e imóveis para locação, ajudando clientes a maximizar seus retornos.",
    specialties: ["Investimentos", "Locação", "Imóveis Comerciais"],
    rating: 4.9,
    total_sales: 200,
  },
]

const mockProperties: Property[] = [
  {
    id: "1",
    slug: "apartamento-luxo-jardins-3-suites",
    title: "Apartamento de Luxo nos Jardins - 3 Suítes com Vista Panorâmica",
    description:
      "Magnífico apartamento de 180m² localizado no coração dos Jardins, com acabamentos de primeira linha, 3 suítes amplas, living integrado com varanda gourmet e vista deslumbrante da cidade. Condomínio com infraestrutura completa incluindo piscina, academia, salão de festas e segurança 24h.",
    price: 2500000,
    rent_price: 12000,
    transaction_type: "both",
    property_type: "apartment",
    bedrooms: 3,
    bathrooms: 4,
    area_total: 180,
    area_built: 160,
    parking_spaces: 2,
    address_street: "Rua Augusta, 1500",
    address_neighborhood: "Jardins",
    address_city: "São Paulo",
    address_state: "SP",
    address_zipcode: "01305-100",
    latitude: -23.5629,
    longitude: -46.6544,
    images: [
      "/modern-apartment-living-room.png",
      "/modern-kitchen-island.png",
      "/city-view-bedroom.png",
      "/marble-bathroom.png",
    ],
    features: [
      "Vista Panorâmica",
      "Varanda Gourmet",
      "Piscina",
      "Academia",
      "Salão de Festas",
      "Segurança 24h",
      "Ar Condicionado",
      "Aquecimento Central",
      "Lareira",
      "Closet",
    ],
    is_featured: true,
    is_available: true,
    created_at: "2024-01-15T10:00:00Z",
    updated_at: "2024-01-20T15:30:00Z",
    agent_id: "1",
    energy_certificate: "A",
    imi_value: 1000,
  },
  {
    id: "2",
    slug: "casa-condominio-alphaville-4-suites-piscina",
    title: "Casa em Condomínio Fechado Alphaville - 4 Suítes com Piscina",
    description:
      "Espetacular casa de 350m² em condomínio de alto padrão em Alphaville. Possui 4 suítes, sala de estar e jantar integradas, cozinha gourmet, área de lazer completa com piscina, churrasqueira e jardim. Condomínio com segurança, clube e área verde.",
    price: 1800000,
    transaction_type: "sale",
    property_type: "house",
    bedrooms: 4,
    bathrooms: 5,
    area_total: 500,
    area_built: 350,
    parking_spaces: 4,
    address_street: "Alameda dos Jurupis, 200",
    address_neighborhood: "Alphaville",
    address_city: "Barueri",
    address_state: "SP",
    address_zipcode: "06454-010",
    latitude: -23.5129,
    longitude: -46.8419,
    images: [
      "/luxury-house-exterior-pool.png",
      "/spacious-living-room-fireplace.png",
      "/gourmet-kitchen-island.png",
      "/luxurious-master-suite.png",
    ],
    features: [
      "Piscina Privativa",
      "Churrasqueira",
      "Jardim",
      "Cozinha Gourmet",
      "Closet",
      "Lareira",
      "Ar Condicionado",
      "Aquecimento",
      "Segurança 24h",
      "Área de Lazer",
    ],
    is_featured: true,
    is_available: true,
    created_at: "2024-01-10T09:00:00Z",
    updated_at: "2024-01-18T14:20:00Z",
    agent_id: "2",
    energy_certificate: "B",
    imi_value: 800,
  },
  {
    id: "3",
    slug: "cobertura-duplex-vila-madalena-terraço",
    title: "Cobertura Duplex na Vila Madalena - Terraço com Vista 360°",
    description:
      "Exclusiva cobertura duplex de 220m² na Vila Madalena, com terraço de 100m² e vista 360° da cidade. Possui 3 suítes, living amplo, cozinha integrada, área gourmet no terraço com churrasqueira e jardim suspenso. Localização privilegiada próxima a bares, restaurantes e vida noturna.",
    price: 3200000,
    rent_price: 15000,
    transaction_type: "both",
    property_type: "apartment",
    bedrooms: 3,
    bathrooms: 4,
    area_total: 320,
    area_built: 220,
    parking_spaces: 3,
    address_street: "Rua Harmonia, 800",
    address_neighborhood: "Vila Madalena",
    address_city: "São Paulo",
    address_state: "SP",
    address_zipcode: "05435-000",
    latitude: -23.5361,
    longitude: -46.6914,
    images: [
      "/penthouse-terrace-city-view.png",
      "/modern-duplex-living.png",
      "/rooftop-barbecue.png",
      "/luxury-bathroom-bathtub.png",
    ],
    features: [
      "Terraço 100m²",
      "Vista 360°",
      "Churrasqueira",
      "Jardim Suspenso",
      "Duplex",
      "Closet",
      "Banheira",
      "Ar Condicionado",
      "Lareira",
      "Área Gourmet",
    ],
    is_featured: true,
    is_available: true,
    created_at: "2024-01-12T11:30:00Z",
    updated_at: "2024-01-19T16:45:00Z",
    agent_id: "3",
    energy_certificate: "A",
    imi_value: 1200,
  },
  {
    id: "4",
    slug: "studio-centro-investimento-aluguel",
    title: "Studio no Centro - Excelente Investimento para Aluguel",
    description:
      "Moderno studio de 35m² no centro de São Paulo, totalmente mobiliado e equipado. Localização estratégica próxima ao metrô, universidades e centros empresariais. Ideal para investimento em locação ou moradia de jovens profissionais.",
    price: 350000,
    rent_price: 2500,
    transaction_type: "both",
    property_type: "apartment",
    bedrooms: 0,
    bathrooms: 1,
    area_total: 35,
    area_built: 35,
    parking_spaces: 0,
    address_street: "Rua do Arouche, 150",
    address_neighborhood: "Centro",
    address_city: "São Paulo",
    address_state: "SP",
    address_zipcode: "01219-070",
    latitude: -23.5431,
    longitude: -46.6291,
    images: [
      "/compact-studio-apartment.png",
      "/efficient-kitchen.png",
      "/modern-small-bathroom.png",
      "/balcony-city-view.png",
    ],
    features: [
      "Mobiliado",
      "Próximo ao Metrô",
      "Ar Condicionado",
      "Internet",
      "Segurança",
      "Portaria 24h",
      "Elevador",
      "Varanda",
    ],
    is_featured: false,
    is_available: true,
    created_at: "2024-01-08T08:15:00Z",
    updated_at: "2024-01-17T12:10:00Z",
    agent_id: "1",
    energy_certificate: "C",
    imi_value: 400,
  },
  {
    id: "5",
    slug: "mansao-morumbi-alto-padrao-piscina-tenis",
    title: "Mansão no Morumbi - Alto Padrão com Piscina e Quadra de Tênis",
    description:
      "Imponente mansão de 800m² no Morumbi, em terreno de 2000m². Possui 6 suítes, salas múltiplas, cozinha profissional, adega climatizada, cinema, spa, piscina olímpica, quadra de tênis e casa de caseiro. Arquitetura clássica com jardins paisagísticos.",
    price: 8500000,
    transaction_type: "sale",
    property_type: "house",
    bedrooms: 6,
    bathrooms: 8,
    area_total: 2000,
    area_built: 800,
    parking_spaces: 8,
    address_street: "Rua dos Bem-te-vis, 500",
    address_neighborhood: "Morumbi",
    address_city: "São Paulo",
    address_state: "SP",
    address_zipcode: "05653-070",
    latitude: -23.6181,
    longitude: -46.7019,
    images: [
      "/classic-mansion-exterior.png",
      "/elegant-classic-living-room.png",
      "/formal-dining-room.png",
      "/luxury-bathroom-bathtub.png",
    ],
    features: [
      "Piscina Olímpica",
      "Quadra de Tênis",
      "Cinema",
      "Spa",
      "Adega Climatizada",
      "Casa de Caseiro",
      "Jardim Paisagístico",
      "Cozinha Profissional",
      "Elevador",
      "Segurança Privada",
    ],
    is_featured: true,
    is_available: true,
    created_at: "2024-01-05T14:00:00Z",
    updated_at: "2024-01-16T10:30:00Z",
    agent_id: "2",
    energy_certificate: "B",
    imi_value: 1600,
  },
]

export function getAllProperties(): Property[] {
  return mockProperties
}

export function getFeaturedProperties(): Property[] {
  return mockProperties.filter((property) => property.is_featured)
}

export function getPropertyBySlug(slug: string): Property | undefined {
  return mockProperties.find((property) => property.slug === slug)
}

export function getPropertyById(id: string): Property | undefined {
  return mockProperties.find((property) => property.id === id)
}

export function getAgentById(id: string): Agent | undefined {
  return mockAgents.find((agent) => agent.id === id)
}

export function searchProperties(filters: {
  query?: string
  type?: string
  transaction?: string
  minPrice?: number
  maxPrice?: number
  bedrooms?: number
  neighborhood?: string
}): Property[] {
  let filtered = mockProperties

  if (filters.query) {
    const query = filters.query.toLowerCase()
    filtered = filtered.filter(
      (property) =>
        property.title.toLowerCase().includes(query) ||
        property.description.toLowerCase().includes(query) ||
        property.address_neighborhood.toLowerCase().includes(query) ||
        property.address_city.toLowerCase().includes(query),
    )
  }

  if (filters.type) {
    filtered = filtered.filter((property) => property.property_type === filters.type)
  }

  if (filters.transaction) {
    filtered = filtered.filter(
      (property) => property.transaction_type === filters.transaction || property.transaction_type === "both",
    )
  }

  if (filters.minPrice) {
    filtered = filtered.filter((property) => {
      const price = filters.transaction === "rent" ? property.rent_price || 0 : property.price
      return price >= filters.minPrice!
    })
  }

  if (filters.maxPrice) {
    filtered = filtered.filter((property) => {
      const price = filters.transaction === "rent" ? property.rent_price || 0 : property.price
      return price <= filters.maxPrice!
    })
  }

  if (filters.bedrooms) {
    filtered = filtered.filter((property) => property.bedrooms >= filters.bedrooms!)
  }

  if (filters.neighborhood) {
    filtered = filtered.filter((property) =>
      property.address_neighborhood.toLowerCase().includes(filters.neighborhood!.toLowerCase()),
    )
  }

  return filtered
}
