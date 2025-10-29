export interface Agent {
  id: string
  name: string
  email: string
  phone: string
  whatsapp?: string
  avatar_url: string
  specialties: string[]
  experience_years: number
  properties_sold: number
  rating: number
  bio: string
  languages: string[]
  certifications: string[]
}

export const mockAgents: Agent[] = [
  {
    id: "1",
    name: "Maria Silva",
    email: "maria@cliqueimovel.com",
    phone: "(11) 99999-9999",
    whatsapp: "5511999999999",
    avatar_url: "/placeholder.svg?height=200&width=200",
    specialties: ["Apartamentos de Luxo", "Investimentos", "Primeira Compra"],
    experience_years: 8,
    properties_sold: 150,
    rating: 4.9,
    bio: "Especialista em imóveis residenciais de alto padrão com mais de 8 anos de experiência no mercado imobiliário paulistano. Formada em Administração e pós-graduada em Negócios Imobiliários.",
    languages: ["Português", "Inglês", "Espanhol"],
    certifications: ["CRECI-SP 123456", "Certificação Internacional CCIM"],
  },
  {
    id: "2",
    name: "João Santos",
    email: "joao@cliqueimovel.com",
    phone: "(11) 88888-8888",
    whatsapp: "5511888888888",
    avatar_url: "/placeholder.svg?height=200&width=200",
    specialties: ["Imóveis Comerciais", "Grandes Investimentos", "Desenvolvimento"],
    experience_years: 12,
    properties_sold: 200,
    rating: 4.8,
    bio: "Consultor imobiliário especializado em imóveis comerciais e grandes investimentos. Mais de uma década ajudando empresas e investidores a encontrar as melhores oportunidades.",
    languages: ["Português", "Inglês"],
    certifications: ["CRECI-SP 654321", "MBA em Real Estate"],
  },
  {
    id: "3",
    name: "Ana Costa",
    email: "ana@cliqueimovel.com",
    phone: "(11) 77777-7777",
    whatsapp: "5511777777777",
    avatar_url: "/placeholder.svg?height=200&width=200",
    specialties: ["Casas de Família", "Condomínios Fechados", "Região Sul"],
    experience_years: 6,
    properties_sold: 120,
    rating: 4.9,
    bio: "Corretora dedicada a famílias em busca do lar ideal. Especialista na zona sul de São Paulo, com foco em casas e condomínios fechados que oferecem qualidade de vida.",
    languages: ["Português", "Italiano"],
    certifications: ["CRECI-SP 789123", "Especialização em Financiamento Habitacional"],
  },
  {
    id: "4",
    name: "Carlos Oliveira",
    email: "carlos@cliqueimovel.com",
    phone: "(11) 66666-6666",
    whatsapp: "5511666666666",
    avatar_url: "/placeholder.svg?height=200&width=200",
    specialties: ["Apartamentos Compactos", "Jovens Profissionais", "Locação"],
    experience_years: 10,
    properties_sold: 180,
    rating: 4.7,
    bio: "Especialista em soluções habitacionais para jovens profissionais. Conhece profundamente o mercado de apartamentos compactos e studios na região central de São Paulo.",
    languages: ["Português", "Inglês"],
    certifications: ["CRECI-SP 456789", "Certificação em Locação Residencial"],
  },
]

export const getAgentById = (id: string) => {
  return mockAgents.find((agent) => agent.id === id)
}

export const getFeaturedAgents = () => {
  return mockAgents.slice(0, 3)
}
