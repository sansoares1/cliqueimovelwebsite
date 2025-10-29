"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/admin/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Building2,
  Users,
  Calendar,
  TrendingUp,
  Eye,
  Phone,
  Mail,
  MapPin,
  DollarSign,
  CheckCircle,
  XCircle,
  Clock,
  AlertCircle,
} from "lucide-react"
import { DashboardSkeleton } from "@/components/admin/loading-skeleton"
import { Overview } from "@/components/admin/overview"
import { RecentSales } from "@/components/admin/recent-sales"
import { CalendarDateRangePicker } from "@/components/admin/date-range-picker"

export default function AdminDashboard() {
  const [isLoading, setIsLoading] = useState(true)
  const [activeTab, setActiveTab] = useState("dashboard")
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [metrics, setMetrics] = useState({
    totalProperties: 247,
    newLeads: 34,
    scheduledVisits: 18,
    activeProposals: 12,
  })

  // Simulate real-time data updates
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500)

    const interval = setInterval(() => {
      setMetrics((prev) => ({
        ...prev,
        newLeads: prev.newLeads + Math.floor(Math.random() * 3),
        scheduledVisits: prev.scheduledVisits + Math.floor(Math.random() * 2),
      }))
    }, 10000)

    return () => {
      clearTimeout(timer)
      clearInterval(interval)
    }
  }, [])

  // Sample data
  const properties = [
    {
      id: 1,
      title: "Apartamento Luxuoso em Copacabana",
      type: "Apartamento",
      price: 1200000,
      location: "Copacabana, Rio de Janeiro",
      bedrooms: 3,
      bathrooms: 2,
      parking: 1,
      area: 120,
      status: "Disponível",
      featured: true,
      createdAt: "2024-01-15",
    },
    {
      id: 2,
      title: "Casa Moderna em Alphaville",
      type: "Casa",
      price: 850000,
      location: "Alphaville, São Paulo",
      bedrooms: 4,
      bathrooms: 3,
      parking: 2,
      area: 200,
      status: "Vendido",
      featured: false,
      createdAt: "2024-01-14",
    },
    {
      id: 3,
      title: "Cobertura com Vista para o Mar",
      type: "Cobertura",
      price: 2500000,
      location: "Barra da Tijuca, Rio de Janeiro",
      bedrooms: 4,
      bathrooms: 4,
      parking: 3,
      area: 300,
      status: "Reservado",
      featured: true,
      createdAt: "2024-01-13",
    },
  ]

  const leads = [
    {
      id: 1,
      name: "Maria Silva",
      email: "maria@email.com",
      phone: "(11) 99999-9999",
      property: "Residencial Jardim Paulista",
      status: "Novo",
      source: "Website",
      score: 85,
      agent: "Pedro Silva",
      created: "2024-01-15",
      lastContact: "2024-01-15",
      notes: "Interessada em apartamento de 3 quartos",
    },
    {
      id: 2,
      name: "João Santos",
      email: "joao@email.com",
      phone: "(11) 88888-8888",
      property: "Villa Copacabana",
      status: "Contatado",
      source: "Referência",
      score: 92,
      agent: "Ana Santos",
      created: "2024-01-14",
      lastContact: "2024-01-15",
      notes: "Cliente qualificado, tem orçamento aprovado",
    },
  ]

  const visits = [
    {
      id: 1,
      client: "Carlos Oliveira",
      clientPhone: "(11) 99999-9999",
      property: "Residencial Jardim Paulista",
      propertyAddress: "Rua Augusta, 123 - São Paulo, SP",
      date: "2024-01-16",
      time: "14:00",
      endTime: "15:30",
      agent: "Pedro Silva",
      status: "Agendada",
      notes: "Cliente interessado em financiamento",
      feedback: "",
    },
    {
      id: 2,
      client: "Lucia Ferreira",
      clientPhone: "(11) 88888-8888",
      property: "Villa Copacabana",
      propertyAddress: "Av. Atlântica, 456 - Rio de Janeiro, RJ",
      date: "2024-01-16",
      time: "16:30",
      endTime: "17:30",
      agent: "Ana Santos",
      status: "Confirmada",
      notes: "Visita com família completa",
      feedback: "",
    },
  ]

  const proposals = [
    {
      id: 1,
      client: "Carlos Oliveira",
      property: "Residencial Jardim Paulista",
      proposedPrice: "R$ 820.000",
      originalPrice: "R$ 850.000",
      status: "Enviada",
      agent: "Pedro Silva",
      created: "2024-01-15",
      validUntil: "2024-01-30",
      notes: "Cliente interessado em financiamento FGTS",
    },
  ]

  const contracts = [
    {
      id: 1,
      contractNumber: "CTR-2024-001",
      client: "Carlos Oliveira",
      property: "Residencial Jardim Paulista",
      value: "R$ 820.000",
      type: "Compra e Venda",
      status: "Assinado",
      signDate: "2024-01-15",
      deliveryDate: "2024-03-15",
      progress: 75,
      agent: "Pedro Silva",
    },
  ]

  const contacts = [
    {
      id: 1,
      name: "Carlos Oliveira",
      email: "carlos@email.com",
      phone: "(11) 99999-9999",
      type: "Cliente",
      status: "Ativo",
      source: "Website",
      lastContact: "2024-01-15",
      totalInteractions: 12,
      properties: ["Residencial Jardim Paulista"],
      notes: "Cliente interessado em apartamentos de 3 quartos",
      avatar: "/placeholder.svg?height=40&width=40",
      rating: 5,
      agent: "Pedro Silva",
    },
  ]

  const launches = [
    {
      id: 1,
      name: "Residencial Vista Verde",
      location: "Alphaville, Barueri - SP",
      developer: "Construtora ABC",
      launchDate: "2024-03-15",
      deliveryDate: "2026-12-31",
      totalUnits: 120,
      soldUnits: 45,
      availableUnits: 75,
      priceRange: "R$ 450.000 - R$ 850.000",
      status: "Pré-lançamento",
      progress: 15,
      leads: 89,
      visits: 34,
    },
  ]

  const emailTemplates = [
    {
      id: "1",
      name: "Boas-vindas para Leads",
      subject: "Obrigado pelo seu interesse - {{propertyTitle}}",
      type: "welcome",
      status: "active",
      lastModified: "2024-01-15",
      usageCount: 245,
      description: "Template enviado automaticamente quando um novo lead é capturado",
    },
    {
      id: "2",
      name: "Confirmação de Visita",
      subject: "Visita confirmada para {{visitDate}} - {{propertyTitle}}",
      type: "visit-confirmation",
      status: "active",
      lastModified: "2024-01-14",
      usageCount: 189,
      description: "Confirmação automática quando uma visita é agendada",
    },
  ]

  const recentLeads = [
    {
      id: 1,
      name: "Maria Silva",
      email: "maria@email.com",
      phone: "(11) 99999-9999",
      property: "Residencial Jardim Paulista",
      status: "Novo",
      source: "Website",
      date: "2024-01-15",
    },
    {
      id: 2,
      name: "João Santos",
      email: "joao@email.com",
      phone: "(11) 88888-8888",
      property: "Villa Copacabana",
      status: "Contatado",
      source: "Referência",
      date: "2024-01-14",
    },
    {
      id: 3,
      name: "Ana Costa",
      email: "ana@email.com",
      phone: "(11) 77777-7777",
      property: "Condomínio Alphaville",
      status: "Qualificado",
      source: "Facebook",
      date: "2024-01-13",
    },
  ]

  const upcomingVisits = [
    {
      id: 1,
      client: "Carlos Oliveira",
      property: "Residencial Jardim Paulista",
      date: "2024-01-16",
      time: "14:00",
      agent: "Pedro Silva",
    },
    {
      id: 2,
      client: "Lucia Ferreira",
      property: "Villa Copacabana",
      date: "2024-01-16",
      time: "16:30",
      agent: "Ana Santos",
    },
    {
      id: 3,
      client: "Roberto Lima",
      property: "Condomínio Alphaville",
      date: "2024-01-17",
      time: "10:00",
      agent: "Carlos Mendes",
    },
  ]

  // Helper functions
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
      minimumFractionDigits: 0,
    }).format(price)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Disponível":
      case "Ativo":
      case "Assinado":
      case "Confirmada":
      case "Qualificado":
        return "bg-green-100 text-green-800"
      case "Vendido":
      case "Cancelada":
      case "Rejeitada":
        return "bg-red-100 text-red-800"
      case "Reservado":
      case "Agendada":
      case "Enviada":
        return "bg-yellow-100 text-yellow-800"
      case "Novo":
      case "Contatado":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Confirmada":
      case "Assinado":
        return <CheckCircle className="h-3 w-3" />
      case "Cancelada":
      case "Rejeitada":
        return <XCircle className="h-3 w-3" />
      case "Agendada":
      case "Enviada":
        return <Clock className="h-3 w-3" />
      default:
        return <AlertCircle className="h-3 w-3" />
    }
  }

  if (isLoading) {
    return <DashboardSkeleton />
  }

  return (
    <div className="flex flex-1 flex-col min-h-0">
      <Header title="Dashboard" />

      <div className="flex-1 space-y-4 p-4 overflow-auto">
        <div className="flex items-center justify-between space-y-2">
          <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
          <div className="flex items-center space-x-2">
            <CalendarDateRangePicker />
            <Button size="sm">
              <DollarSign className="mr-2 h-4 w-4" />
              Download
            </Button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total de Leads</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1,234</div>
              <p className="text-xs text-muted-foreground">+20.1% em relação ao mês passado</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Imóveis Ativos</CardTitle>
              <Building2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">456</div>
              <p className="text-xs text-muted-foreground">+12.5% em relação ao mês passado</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Vendas do Mês</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">89</div>
              <p className="text-xs text-muted-foreground">+8.2% em relação ao mês passado</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Receita Total</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">R$ 2.4M</div>
              <p className="text-xs text-muted-foreground">+15.3% em relação ao mês passado</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
          <Card className="col-span-4">
            <CardHeader>
              <CardTitle>Visão Geral</CardTitle>
            </CardHeader>
            <CardContent className="pl-2">
              <Overview />
            </CardContent>
          </Card>

          <Card className="col-span-3">
            <CardHeader>
              <CardTitle>Vendas Recentes</CardTitle>
              <CardDescription>Você fez 265 vendas este mês.</CardDescription>
            </CardHeader>
            <CardContent>
              <RecentSales />
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Card className="transition-all duration-200 hover:shadow-md">
            <CardHeader>
              <CardTitle>Leads Recentes</CardTitle>
              <CardDescription>Novos leads capturados nos últimos dias</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Cliente</TableHead>
                    <TableHead>Imóvel</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentLeads.map((lead) => (
                    <TableRow key={lead.id} className="transition-colors hover:bg-muted/50">
                      <TableCell>
                        <div>
                          <div className="font-medium">{lead.name}</div>
                          <div className="text-sm text-muted-foreground flex items-center gap-1">
                            <Mail className="h-3 w-3" />
                            {lead.email}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm">{lead.property}</TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(lead.status)}>{lead.status}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button variant="outline" size="sm" className="transition-all hover:scale-105 bg-transparent">
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm" className="transition-all hover:scale-105 bg-transparent">
                            <Phone className="h-3 w-3" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="transition-all duration-200 hover:shadow-md">
            <CardHeader>
              <CardTitle>Próximas Visitas</CardTitle>
              <CardDescription>Visitas agendadas para os próximos dias</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingVisits.map((visit) => (
                  <div
                    key={visit.id}
                    className="flex items-center justify-between p-3 border rounded-lg transition-all hover:shadow-sm hover:bg-muted/30"
                  >
                    <div>
                      <div className="font-medium">{visit.client}</div>
                      <div className="text-sm text-muted-foreground flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {visit.property}
                      </div>
                      <div className="text-sm text-muted-foreground">Corretor: {visit.agent}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">{visit.date}</div>
                      <div className="text-sm text-muted-foreground">{visit.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card className="transition-all duration-200 hover:shadow-md">
            <CardHeader>
              <CardTitle>Ações Rápidas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button className="w-full justify-start bg-transparent transition-all hover:scale-105" variant="outline">
                <Building2 className="mr-2 h-4 w-4" />
                Adicionar Imóvel
              </Button>
              <Button className="w-full justify-start bg-transparent transition-all hover:scale-105" variant="outline">
                <Users className="mr-2 h-4 w-4" />
                Novo Lead
              </Button>
              <Button className="w-full justify-start bg-transparent transition-all hover:scale-105" variant="outline">
                <Calendar className="mr-2 h-4 w-4" />
                Agendar Visita
              </Button>
            </CardContent>
          </Card>

          <Card className="transition-all duration-200 hover:shadow-md">
            <CardHeader>
              <CardTitle>Atividades Recentes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="text-sm">
                  <span className="font-medium">Pedro Silva</span> contatou lead Maria Silva
                  <div className="text-muted-foreground">há 2 horas</div>
                </div>
                <div className="text-sm">
                  <span className="font-medium">Ana Santos</span> agendou visita
                  <div className="text-muted-foreground">há 4 horas</div>
                </div>
                <div className="text-sm">
                  <span className="font-medium">Carlos Mendes</span> enviou proposta
                  <div className="text-muted-foreground">há 6 horas</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="transition-all duration-200 hover:shadow-md">
            <CardHeader>
              <CardTitle>Metas do Mês</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm">
                    <span>Vendas</span>
                    <span>8/15</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                      style={{ width: "53%" }}
                    ></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm">
                    <span>Novos Leads</span>
                    <span>34/50</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-green-600 h-2 rounded-full transition-all duration-500"
                      style={{ width: "68%" }}
                    ></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm">
                    <span>Visitas</span>
                    <span>18/25</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-orange-600 h-2 rounded-full transition-all duration-500"
                      style={{ width: "72%" }}
                    ></div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
