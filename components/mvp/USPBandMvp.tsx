import { Users, Eye, Calendar, Award, CheckCircle } from "lucide-react"

const uspItems = [
  {
    icon: Award,
    title: "Curadoria de Qualidade",
    description: "Seleção rigorosa de projetos e propriedades com padrão de excelência",
    color: "text-blue-600",
    bgColor: "bg-blue-100",
  },
  {
    icon: Users,
    title: "Agentes Especializados",
    description: "Profissionais certificados com expertise no mercado imobiliário",
    color: "text-purple-600",
    bgColor: "bg-purple-100",
  },
  {
    icon: Eye,
    title: "Informação Transparente",
    description: "Dados completos e atualizados sobre cada propriedade",
    color: "text-green-600",
    bgColor: "bg-green-100",
  },
  {
    icon: Calendar,
    title: "Agendamento Fácil",
    description: "Marque visitas online de forma rápida e conveniente",
    color: "text-orange-600",
    bgColor: "bg-orange-100",
  },
]

export function USPBandMvp() {
  return (
    <section className="py-20 bg-gradient-to-r from-blue-50 via-purple-50 to-indigo-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <CheckCircle className="w-6 h-6 text-green-600" />
            <span className="text-sm font-semibold text-gray-600 uppercase tracking-wider">Por que escolher-nos</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Sua
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              {" "}
              Confiança
            </span>{" "}
            é Nossa Prioridade
          </h2>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Oferecemos uma experiência completa e segura para encontrar o imóvel perfeito, com transparência total em
            cada etapa do processo.
          </p>
        </div>

        {/* USP Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {uspItems.map((item, index) => (
            <div
              key={index}
              className="group text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-gray-200"
            >
              {/* Icon */}
              <div
                className={`w-16 h-16 ${item.bgColor} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}
              >
                <item.icon className={`w-8 h-8 ${item.color}`} />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors">
                {item.title}
              </h3>

              <p className="text-gray-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 pt-12 border-t border-gray-200">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-3xl font-bold text-gray-900">15+</div>
              <div className="text-gray-600">Anos de Experiência</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-gray-900">1000+</div>
              <div className="text-gray-600">Imóveis Vendidos</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-gray-900">98%</div>
              <div className="text-gray-600">Clientes Satisfeitos</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-gray-900">50+</div>
              <div className="text-gray-600">Especialistas</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
