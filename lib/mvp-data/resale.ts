export interface ResaleProperty {
  id: string
  title: string
  location: string
  city: string
  district: string
  price: number
  bedrooms: number
  bathrooms: number
  area: number
  property_type: "apartment" | "house" | "villa" | "townhouse" | "studio"
  condition: "new" | "excellent" | "good" | "needs_renovation"
  year_built: number
  energy_rating: "A+" | "A" | "B" | "C" | "D" | "E" | "F"
  description: string
  features: string[]
  images: string[]
  coordinates: {
    lat: number
    lng: number
  }
  parking_spaces: number
  storage_room: boolean
  balcony: boolean
  terrace: boolean
  garden: boolean
  pool: boolean
  elevator: boolean
  furnished: boolean
  agent: {
    name: string
    phone: string
    email: string
    photo: string
  }
  created_at: string
  updated_at: string
}

export const mockResaleProperties: ResaleProperty[] = [
  {
    id: "resale-1",
    title: "Apartamento T3 com Vista Mar",
    location: "Avenida da Liberdade, Lisboa",
    city: "Lisboa",
    district: "Lisboa",
    price: 890000,
    bedrooms: 3,
    bathrooms: 2,
    area: 145,
    property_type: "apartment",
    condition: "excellent",
    year_built: 2018,
    energy_rating: "A",
    description:
      "Magnífico apartamento T3 na prestigiada Avenida da Liberdade, com vista parcial para o Tejo. Totalmente remodelado com materiais de primeira qualidade. Localização premium no coração de Lisboa.",
    features: [
      "Vista parcial mar",
      "Totalmente remodelado",
      "Cozinha equipada",
      "Ar condicionado",
      "Aquecimento central",
      "Vidros duplos",
      "Pavimento em madeira",
      "Roupeiros embutidos",
    ],
    images: [
      "/penthouse-terrace-city-view.png",
      "/modern-duplex-living.png",
      "/gourmet-kitchen-island.png",
      "/luxurious-master-suite.png",
      "/luxury-bathroom-bathtub.png",
    ],
    coordinates: {
      lat: 38.7223,
      lng: -9.1393,
    },
    parking_spaces: 2,
    storage_room: true,
    balcony: true,
    terrace: false,
    garden: false,
    pool: false,
    elevator: true,
    furnished: false,
    agent: {
      name: "Ana Silva",
      phone: "+351 912 345 678",
      email: "ana.silva@cliqueimovel.pt",
      photo: "/professional-woman-realtor.png",
    },
    created_at: "2024-11-15T10:00:00Z",
    updated_at: "2024-12-08T14:30:00Z",
  },
  {
    id: "resale-2",
    title: "Moradia V4 com Piscina",
    location: "Quinta da Marinha, Cascais",
    city: "Cascais",
    district: "Lisboa",
    price: 1850000,
    bedrooms: 4,
    bathrooms: 4,
    area: 320,
    property_type: "villa",
    condition: "excellent",
    year_built: 2015,
    energy_rating: "A+",
    description:
      "Deslumbrante moradia V4 na exclusiva Quinta da Marinha. Arquitetura contemporânea, jardim maduro e piscina aquecida. Próxima do campo de golfe e da praia do Guincho.",
    features: [
      "Piscina aquecida",
      "Jardim maduro",
      "Garagem para 3 carros",
      "Escritório",
      "Suite master com closet",
      "Cozinha gourmet",
      "Lareira",
      "Sistema de rega automática",
    ],
    images: [
      "/classic-mansion-exterior.png",
      "/elegant-classic-living-room.png",
      "/formal-dining-room.png",
      "/spacious-living-room-fireplace.png",
      "/rooftop-barbecue.png",
    ],
    coordinates: {
      lat: 38.7071,
      lng: -9.4687,
    },
    parking_spaces: 3,
    storage_room: true,
    balcony: true,
    terrace: true,
    garden: true,
    pool: true,
    elevator: false,
    furnished: false,
    agent: {
      name: "João Santos",
      phone: "+351 913 456 789",
      email: "joao.santos@cliqueimovel.pt",
      photo: "/professional-realtor.png",
    },
    created_at: "2024-10-20T16:00:00Z",
    updated_at: "2024-12-08T12:15:00Z",
  },
  {
    id: "resale-3",
    title: "Apartamento T2 Renovado",
    location: "Rua do Almada, Porto",
    city: "Porto",
    district: "Porto",
    price: 425000,
    bedrooms: 2,
    bathrooms: 2,
    area: 95,
    property_type: "apartment",
    condition: "excellent",
    year_built: 1920,
    energy_rating: "B",
    description:
      "Charmoso apartamento T2 no centro histórico do Porto, completamente renovado mantendo os elementos originais. Tectos altos, azulejos tradicionais e localização privilegiada.",
    features: [
      "Centro histórico",
      "Completamente renovado",
      "Tectos altos",
      "Azulejos originais",
      "Pavimento em madeira",
      "Cozinha moderna",
      "Casas de banho renovadas",
      "Muita luz natural",
    ],
    images: [
      "/compact-studio-apartment.png",
      "/efficient-kitchen.png",
      "/modern-small-bathroom.png",
      "/balcony-city-view.png",
    ],
    coordinates: {
      lat: 41.1496,
      lng: -8.6109,
    },
    parking_spaces: 0,
    storage_room: false,
    balcony: true,
    terrace: false,
    garden: false,
    pool: false,
    elevator: false,
    furnished: true,
    agent: {
      name: "Maria Costa",
      phone: "+351 914 567 890",
      email: "maria.costa@cliqueimovel.pt",
      photo: "/professional-realtor-woman-smiling.png",
    },
    created_at: "2024-09-10T11:30:00Z",
    updated_at: "2024-12-08T09:45:00Z",
  },
  {
    id: "resale-4",
    title: "Penthouse T4 com Terraço",
    location: "Avenidas Novas, Lisboa",
    city: "Lisboa",
    district: "Lisboa",
    price: 1250000,
    bedrooms: 4,
    bathrooms: 3,
    area: 180,
    property_type: "apartment",
    condition: "new",
    year_built: 2022,
    energy_rating: "A+",
    description:
      "Espetacular penthouse T4 nas Avenidas Novas com terraço de 80m². Vista panorâmica sobre Lisboa, acabamentos de luxo e localização central com excelentes acessos.",
    features: [
      "Terraço 80m²",
      "Vista panorâmica",
      "Acabamentos de luxo",
      "Cozinha ilha central",
      "Suite master com closet",
      "Domótica",
      "Ar condicionado",
      "Estores elétricos",
    ],
    images: [
      "/penthouse-terrace-city-view.png",
      "/modern-duplex-living.png",
      "/rooftop-barbecue.png",
      "/luxurious-master-suite.png",
    ],
    coordinates: {
      lat: 38.7436,
      lng: -9.148,
    },
    parking_spaces: 2,
    storage_room: true,
    balcony: false,
    terrace: true,
    garden: false,
    pool: false,
    elevator: true,
    furnished: false,
    agent: {
      name: "Pedro Oliveira",
      phone: "+351 915 678 901",
      email: "pedro.oliveira@cliqueimovel.pt",
      photo: "/professional-man-glasses.png",
    },
    created_at: "2024-08-05T14:20:00Z",
    updated_at: "2024-12-08T16:10:00Z",
  },
  {
    id: "resale-5",
    title: "Moradia T3 com Jardim",
    location: "Parede, Cascais",
    city: "Cascais",
    district: "Lisboa",
    price: 750000,
    bedrooms: 3,
    bathrooms: 3,
    area: 165,
    property_type: "house",
    condition: "good",
    year_built: 2005,
    energy_rating: "C",
    description:
      "Moradia T3 em banda com jardim privativo na Parede. Próxima da estação de comboios e da praia. Ideal para família, com boas áreas e potencial de valorização.",
    features: [
      "Jardim privativo",
      "Próxima da praia",
      "Estação de comboios",
      "Garagem fechada",
      "Sótão aproveitável",
      "Barbecue",
      "Portão automático",
      "Zona calma",
    ],
    images: [
      "/modern-house-exterior.png",
      "/landscaped-gardens.png",
      "/spacious-living-room-fireplace.png",
      "/gourmet-kitchen-island.png",
    ],
    coordinates: {
      lat: 38.6892,
      lng: -9.3547,
    },
    parking_spaces: 2,
    storage_room: true,
    balcony: true,
    terrace: false,
    garden: true,
    pool: false,
    elevator: false,
    furnished: false,
    agent: {
      name: "Sofia Ferreira",
      phone: "+351 916 789 012",
      email: "sofia.ferreira@cliqueimovel.pt",
      photo: "/young-professional-woman.png",
    },
    created_at: "2024-07-12T09:15:00Z",
    updated_at: "2024-12-08T13:25:00Z",
  },
  {
    id: "resale-6",
    title: "Apartamento T1 Moderno",
    location: "Cedofeita, Porto",
    city: "Porto",
    district: "Porto",
    price: 285000,
    bedrooms: 1,
    bathrooms: 1,
    area: 55,
    property_type: "apartment",
    condition: "new",
    year_built: 2023,
    energy_rating: "A",
    description:
      "Moderno apartamento T1 na trendy zona de Cedofeita. Novo, com acabamentos contemporâneos e localização privilegiada perto de galerias, cafés e transportes.",
    features: [
      "Apartamento novo",
      "Zona trendy",
      "Acabamentos modernos",
      "Cozinha equipada",
      "Ar condicionado",
      "Vidros duplos",
      "Isolamento térmico",
      "Perto de transportes",
    ],
    images: [
      "/compact-studio-apartment.png",
      "/efficient-kitchen.png",
      "/modern-small-bathroom.png",
      "/balcony-city-view.png",
    ],
    coordinates: {
      lat: 41.1579,
      lng: -8.6291,
    },
    parking_spaces: 0,
    storage_room: false,
    balcony: true,
    terrace: false,
    garden: false,
    pool: false,
    elevator: true,
    furnished: false,
    agent: {
      name: "Rui Mendes",
      phone: "+351 917 890 123",
      email: "rui.mendes@cliqueimovel.pt",
      photo: "/professional-man-doctor.png",
    },
    created_at: "2024-06-18T15:45:00Z",
    updated_at: "2024-12-08T10:30:00Z",
  },
]
