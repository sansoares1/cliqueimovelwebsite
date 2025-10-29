export interface Testimonial {
  id: string
  name: string
  role: string
  company?: string
  image: string
  content: string
  rating: number
  property_type?: string
  transaction_type?: "buy" | "sell" | "rent"
  date: string
  is_featured: boolean
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Maria Silva",
    role: "Empresária",
    company: "Silva & Associados",
    image: "/professional-woman-smiling.png",
    content:
      "Excelente serviço! A equipa da Clique Imóvel ajudou-me a encontrar o apartamento perfeito em Lisboa. Processo rápido e transparente.",
    rating: 5,
    property_type: "apartment",
    transaction_type: "buy",
    date: "2024-01-15",
    is_featured: true,
  },
  {
    id: "2",
    name: "João Santos",
    role: "Diretor de TI",
    company: "Tech Solutions",
    image: "/professional-man-glasses.png",
    content:
      "Comprei a minha casa através da Clique Imóvel e não poderia estar mais satisfeito. Profissionalismo exemplar em todas as etapas.",
    rating: 5,
    property_type: "house",
    transaction_type: "buy",
    date: "2024-01-10",
    is_featured: true,
  },
  {
    id: "3",
    name: "Ana Costa",
    role: "Arquiteta",
    image: "/young-professional-woman.png",
    content:
      "Vendi o meu apartamento muito rapidamente e pelo preço justo. A comunicação foi sempre clara e eficiente.",
    rating: 5,
    property_type: "apartment",
    transaction_type: "sell",
    date: "2024-01-05",
    is_featured: true,
  },
  {
    id: "4",
    name: "Pedro Oliveira",
    role: "Médico",
    image: "/professional-man-doctor.png",
    content: "Aluguei um studio no centro. O processo foi simples e sem complicações. Recomendo vivamente!",
    rating: 4,
    property_type: "apartment",
    transaction_type: "rent",
    date: "2023-12-20",
    is_featured: false,
  },
  {
    id: "5",
    name: "Carla Mendes",
    role: "Advogada",
    company: "Mendes Advocacia",
    image: "/professional-woman-lawyer.png",
    content:
      "Investimento certeiro! Comprei um apartamento para locação e já estou tendo ótimos retornos. Equipa muito profissional.",
    rating: 5,
    property_type: "apartment",
    transaction_type: "buy",
    date: "2023-12-15",
    is_featured: true,
  },
  {
    id: "6",
    name: "Miguel Ferreira",
    role: "Engenheiro",
    company: "Ferreira Engenharia",
    image: "/professional-engineer.png",
    content: "Comprei um lançamento e estou muito satisfeito. Acompanhamento excelente durante toda a obra.",
    rating: 5,
    property_type: "apartment",
    transaction_type: "buy",
    date: "2023-12-10",
    is_featured: false,
  },
]
