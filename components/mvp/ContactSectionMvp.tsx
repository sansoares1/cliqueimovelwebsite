"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { Phone, Mail, MapPin, MessageCircle, Send, CheckCircle } from "lucide-react"

const contactSchema = z.object({
  name: z.string().min(2, "Nome é obrigatório"),
  email: z.string().email("Email inválido"),
  phone: z.string().min(10, "Telefone é obrigatório"),
  subject: z.string().min(5, "Assunto é obrigatório"),
  message: z.string().min(10, "Mensagem deve ter pelo menos 10 caracteres"),
  interest_type: z.enum(["buy", "rent", "sell", "evaluate", "other"]),
})

type ContactForm = z.infer<typeof contactSchema>

export function ContactSectionMvp() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      interest_type: "buy",
    },
  })

  const onSubmit = async (data: ContactForm) => {
    setIsSubmitting(true)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))

      console.log("Contact form submitted:", data)
      setIsSubmitted(true)
      reset()
    } catch (error) {
      console.error("Error submitting form:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const contactInfo = [
    {
      icon: Phone,
      title: "Telefone",
      value: "(11) 3000-0000",
      link: "tel:+551130000000",
      description: "Seg à Sex, 8h às 18h",
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      value: "(11) 99999-9999",
      link: "https://wa.me/5511999999999",
      description: "Atendimento 24/7",
    },
    {
      icon: Mail,
      title: "Email",
      value: "contato@cliqueimovel.com",
      link: "mailto:contato@cliqueimovel.com",
      description: "Resposta em até 2h",
    },
    {
      icon: MapPin,
      title: "Endereço",
      value: "Av. Paulista, 1000",
      link: "https://maps.google.com",
      description: "São Paulo, SP",
    },
  ]

  const interestTypes = [
    { value: "buy", label: "Quero Comprar" },
    { value: "rent", label: "Quero Alugar" },
    { value: "sell", label: "Quero Vender" },
    { value: "evaluate", label: "Quero Avaliar" },
    { value: "other", label: "Outros Assuntos" },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <MessageCircle className="w-6 h-6 text-blue-600" />
            <span className="text-sm font-semibold text-gray-600 uppercase tracking-wider">Entre em Contato</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Vamos Conversar sobre
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              {" "}
              seu Próximo Imóvel
            </span>
          </h2>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Nossa equipe de especialistas está pronta para ajudá-lo a encontrar a solução perfeita para suas
            necessidades imobiliárias.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Form */}
          <Card className="shadow-xl border-0">
            <CardContent className="p-8">
              {isSubmitted ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-semibold text-gray-900 mb-4">Mensagem Enviada com Sucesso!</h3>
                  <p className="text-gray-600 mb-6">
                    Obrigado pelo seu contato. Nossa equipe entrará em contato em breve para ajudá-lo com suas
                    necessidades imobiliárias.
                  </p>
                  <Button variant="outline" onClick={() => setIsSubmitted(false)} className="border-2">
                    Enviar Nova Mensagem
                  </Button>
                </div>
              ) : (
                <>
                  <div className="mb-8">
                    <h3 className="text-2xl font-semibold text-gray-900 mb-2">Envie sua Mensagem</h3>
                    <p className="text-gray-600">Preencha o formulário abaixo e entraremos em contato rapidamente.</p>
                  </div>

                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Input
                          placeholder="Seu nome completo"
                          {...register("name")}
                          className={`h-12 ${errors.name ? "border-red-500" : "border-gray-300"}`}
                        />
                        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
                      </div>

                      <div>
                        <Input
                          type="email"
                          placeholder="Seu email"
                          {...register("email")}
                          className={`h-12 ${errors.email ? "border-red-500" : "border-gray-300"}`}
                        />
                        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Input
                          placeholder="Seu telefone/WhatsApp"
                          {...register("phone")}
                          className={`h-12 ${errors.phone ? "border-red-500" : "border-gray-300"}`}
                        />
                        {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>}
                      </div>

                      <div>
                        <select
                          {...register("interest_type")}
                          className="w-full h-12 px-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        >
                          {interestTypes.map((type) => (
                            <option key={type.value} value={type.value}>
                              {type.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <Input
                        placeholder="Assunto da mensagem"
                        {...register("subject")}
                        className={`h-12 ${errors.subject ? "border-red-500" : "border-gray-300"}`}
                      />
                      {errors.subject && <p className="text-red-500 text-sm mt-1">{errors.subject.message}</p>}
                    </div>

                    <div>
                      <Textarea
                        placeholder="Conte-nos mais sobre o que você está procurando..."
                        rows={5}
                        {...register("message")}
                        className={`${errors.message ? "border-red-500" : "border-gray-300"}`}
                      />
                      {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>}
                    </div>

                    <Button
                      type="submit"
                      className="w-full h-12 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-lg font-semibold"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2" />
                          Enviando...
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5 mr-2" />
                          Enviar Mensagem
                        </>
                      )}
                    </Button>
                  </form>
                </>
              )}
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">Outras Formas de Contato</h3>
              <p className="text-gray-600 mb-8">
                Escolha a forma mais conveniente para entrar em contato conosco. Estamos sempre prontos para atendê-lo.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {contactInfo.map((info, index) => (
                <Card
                  key={index}
                  className="group hover:shadow-lg transition-all duration-300 border-2 border-gray-100 hover:border-blue-200"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-100 to-purple-100 rounded-lg flex items-center justify-center group-hover:from-blue-200 group-hover:to-purple-200 transition-colors duration-300">
                        <info.icon className="w-6 h-6 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900 mb-1">{info.title}</h4>
                        <a
                          href={info.link}
                          className="text-blue-600 hover:text-blue-700 font-medium block mb-1"
                          target={info.link.startsWith("http") ? "_blank" : undefined}
                          rel={info.link.startsWith("http") ? "noopener noreferrer" : undefined}
                        >
                          {info.value}
                        </a>
                        <p className="text-sm text-gray-600">{info.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Map placeholder */}
            <Card className="overflow-hidden">
              <div className="aspect-video bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Nossa Localização</h4>
                  <p className="text-gray-600">
                    Av. Paulista, 1000 - Bela Vista
                    <br />
                    São Paulo, SP - CEP: 01310-100
                  </p>
                </div>
              </div>
            </Card>

            {/* Business Hours */}
            <Card>
              <CardContent className="p-6">
                <h4 className="font-semibold text-gray-900 mb-4">Horário de Funcionamento</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Segunda à Sexta</span>
                    <span className="font-medium">8:00 - 18:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Sábado</span>
                    <span className="font-medium">9:00 - 14:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Domingo</span>
                    <span className="font-medium">Fechado</span>
                  </div>
                  <div className="pt-2 border-t border-gray-200">
                    <div className="flex justify-between">
                      <span className="text-gray-600">WhatsApp</span>
                      <span className="font-medium text-green-600">24/7</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
