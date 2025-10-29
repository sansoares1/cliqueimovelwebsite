"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/admin/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CalendarView } from "@/components/admin/calendar/calendar-view"
import { CalendarLegend } from "@/components/admin/calendar/calendar-legend"
import { toast } from "@/components/ui/use-toast"
import { Calendar, Search, Users, Clock, CheckCircle, XCircle, Phone, Mail, Edit } from "lucide-react"
import { DashboardSkeleton } from "@/components/admin/loading-skeleton"

interface Visit {
  id: number
  clientName: string
  clientPhone: string
  clientEmail: string
  propertyTitle: string
  propertyAddress: string
  date: string
  time: string
  endTime?: string
  status: "Agendada" | "Confirmada" | "Realizada" | "Cancelada"
  agent: string
  notes?: string
}

export default function VisitsPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [dateFilter, setDateFilter] = useState("all")
  const [viewMode, setViewMode] = useState<"calendar" | "list">("calendar")

  const [visits, setVisits] = useState<Visit[]>([
    {
      id: 1,
      clientName: "Maria Silva",
      clientPhone: "(11) 99999-9999",
      clientEmail: "maria@email.com",
      propertyTitle: "Apartamento Luxuoso em Copacabana",
      propertyAddress: "Rua Atlântica, 1234 - Copacabana",
      date: "2024-01-16",
      time: "14:00",
      endTime: "15:00",
      status: "Confirmada",
      agent: "Pedro Silva",
      notes: "Cliente muito interessada, tem orçamento aprovado",
    },
    {
      id: 2,
      clientName: "João Santos",
      clientPhone: "(11) 88888-8888",
      clientEmail: "joao@email.com",
      propertyTitle: "Casa Moderna em Alphaville",
      propertyAddress: "Alameda das Flores, 567 - Alphaville",
      date: "2024-01-16",
      time: "16:30",
      endTime: "17:30",
      status: "Agendada",
      agent: "Ana Santos",
      notes: "Primeira visita, cliente procura casa para família",
    },
    {
      id: 3,
      clientName: "Ana Costa",
      clientPhone: "(11) 77777-7777",
      clientEmail: "ana@email.com",
      propertyTitle: "Cobertura com Vista para o Mar",
      propertyAddress: "Av. Vieira Souto, 890 - Ipanema",
      date: "2024-01-17",
      time: "10:00",
      endTime: "11:00",
      status: "Realizada",
      agent: "Carlos Mendes",
      notes: "Visita realizada com sucesso, cliente gostou muito",
    },
    {
      id: 4,
      clientName: "Roberto Lima",
      clientPhone: "(11) 66666-6666",
      clientEmail: "roberto@email.com",
      propertyTitle: "Studio no Centro",
      propertyAddress: "Rua XV de Novembro, 123 - Centro",
      date: "2024-01-15",
      time: "09:30",
      endTime: "10:30",
      status: "Cancelada",
      agent: "Pedro Silva",
      notes: "Cliente cancelou por motivos pessoais",
    },
    {
      id: 5,
      clientName: "Lucia Ferreira",
      clientPhone: "(11) 55555-5555",
      clientEmail: "lucia@email.com",
      propertyTitle: "Casa de Campo em Petrópolis",
      propertyAddress: "Rua das Hortênsias, 456 - Petrópolis",
      date: "2024-01-18",
      time: "15:00",
      endTime: "16:00",
      status: "Agendada",
      agent: "Ana Santos",
      notes: "Cliente busca casa para fins de semana",
    },
  ])

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500)
    return () => clearTimeout(timer)
  }, [])

  const handleVisitUpdate = async (visitId: number, newDate: string, newTime: string) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500))

    setVisits((prev) =>
      prev.map((visit) => (visit.id === visitId ? { ...visit, date: newDate, time: newTime } : visit)),
    )
  }

  const handleVisitCreate = async (visitData: Omit<Visit, "id">) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const newVisit: Visit = {
      ...visitData,
      id: Math.max(...visits.map((v) => v.id)) + 1,
    }

    setVisits((prev) => [...prev, newVisit])
  }

  const handlePhoneCall = (visit: Visit) => {
    toast({
      title: "Ligação iniciada",
      description: `Ligando para ${visit.clientName} - ${visit.clientPhone}`,
    })
  }

  const handleSendEmail = (visit: Visit) => {
    toast({
      title: "Email enviado",
      description: `Email enviado para ${visit.clientName} - ${visit.clientEmail}`,
    })
  }

  const filteredVisits = visits.filter((visit) => {
    const matchesSearch =
      visit.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      visit.propertyTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      visit.agent.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || visit.status === statusFilter

    let matchesDate = true
    if (dateFilter === "today") {
      const today = new Date().toISOString().split("T")[0]
      matchesDate = visit.date === today
    } else if (dateFilter === "week") {
      const today = new Date()
      const weekFromNow = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000)
      const visitDate = new Date(visit.date)
      matchesDate = visitDate >= today && visitDate <= weekFromNow
    }

    return matchesSearch && matchesStatus && matchesDate
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Agendada":
        return "bg-blue-100 text-blue-800"
      case "Confirmada":
        return "bg-green-100 text-green-800"
      case "Realizada":
        return "bg-gray-100 text-gray-800"
      case "Cancelada":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Agendada":
        return <Clock className="h-3 w-3" />
      case "Confirmada":
        return <CheckCircle className="h-3 w-3" />
      case "Realizada":
        return <CheckCircle className="h-3 w-3" />
      case "Cancelada":
        return <XCircle className="h-3 w-3" />
      default:
        return <Clock className="h-3 w-3" />
    }
  }

  const getVisitCounts = () => {
    return {
      total: visits.length,
      scheduled: visits.filter((v) => v.status === "Agendada").length,
      confirmed: visits.filter((v) => v.status === "Confirmada").length,
      completed: visits.filter((v) => v.status === "Realizada").length,
      cancelled: visits.filter((v) => v.status === "Cancelada").length,
    }
  }

  const counts = getVisitCounts()

  if (isLoading) {
    return <DashboardSkeleton />
  }

  return (
    <div className="flex flex-1 flex-col min-h-0">
      <Header title="Gestão de Visitas" breadcrumbs={[{ label: "CRM", href: "/admin/crm" }, { label: "Visitas" }]} />

      <div className="flex-1 space-y-4 p-4 overflow-auto">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Visitas</h2>
            <p className="text-muted-foreground">Gerencie todas as visitas agendadas</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center border rounded-lg">
              <Button
                variant={viewMode === "calendar" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("calendar")}
                className="rounded-r-none"
              >
                <Calendar className="mr-2 h-4 w-4" />
                Calendário
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("list")}
                className="rounded-l-none"
              >
                <Users className="mr-2 h-4 w-4" />
                Lista
              </Button>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar visitas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-8"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos</SelectItem>
              <SelectItem value="Agendada">Agendada</SelectItem>
              <SelectItem value="Confirmada">Confirmada</SelectItem>
              <SelectItem value="Realizada">Realizada</SelectItem>
              <SelectItem value="Cancelada">Cancelada</SelectItem>
            </SelectContent>
          </Select>
          <Select value={dateFilter} onValueChange={setDateFilter}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Período" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos</SelectItem>
              <SelectItem value="today">Hoje</SelectItem>
              <SelectItem value="week">Esta Semana</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total de Visitas</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{counts.total}</div>
              <p className="text-xs text-muted-foreground">Todas as visitas</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Agendadas</CardTitle>
              <Clock className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{counts.scheduled}</div>
              <p className="text-xs text-muted-foreground">Aguardando confirmação</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Confirmadas</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{counts.confirmed}</div>
              <p className="text-xs text-muted-foreground">Prontas para acontecer</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Realizadas</CardTitle>
              <CheckCircle className="h-4 w-4 text-gray-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-600">{counts.completed}</div>
              <p className="text-xs text-muted-foreground">Concluídas</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Canceladas</CardTitle>
              <XCircle className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{counts.cancelled}</div>
              <p className="text-xs text-muted-foreground">Não realizadas</p>
            </CardContent>
          </Card>
        </div>

        {viewMode === "calendar" ? (
          <div className="grid gap-4 lg:grid-cols-4">
            <Card className="lg:col-span-3">
              <CardHeader>
                <CardTitle>Calendário de Visitas</CardTitle>
                <CardDescription>Visualize todas as visitas agendadas no calendário</CardDescription>
              </CardHeader>
              <CardContent>
                <CalendarView
                  visits={filteredVisits}
                  onVisitUpdate={handleVisitUpdate}
                  onVisitCreate={handleVisitCreate}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Legenda</CardTitle>
              </CardHeader>
              <CardContent>
                <CalendarLegend />
              </CardContent>
            </Card>
          </div>
        ) : (
          <Card>
            <CardHeader>
              <CardTitle>Lista de Visitas</CardTitle>
              <CardDescription>Todas as visitas organizadas em lista</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredVisits.map((visit) => (
                  <div
                    key={visit.id}
                    className="flex items-center justify-between p-4 border rounded-lg transition-all hover:shadow-sm hover:bg-muted/30"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-medium">{visit.clientName}</h4>
                        <Badge className={getStatusColor(visit.status)}>
                          {getStatusIcon(visit.status)}
                          <span className="ml-1">{visit.status}</span>
                        </Badge>
                      </div>
                      <div className="text-sm text-muted-foreground space-y-1">
                        <div>{visit.propertyTitle}</div>
                        <div>{visit.propertyAddress}</div>
                        <div>Corretor: {visit.agent}</div>
                        {visit.notes && <div className="italic">"{visit.notes}"</div>}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">{visit.date}</div>
                      <div className="text-sm text-muted-foreground">
                        {visit.time}
                        {visit.endTime && ` - ${visit.endTime}`}
                      </div>
                      <div className="text-sm text-muted-foreground">{visit.clientPhone}</div>
                    </div>
                    <div className="flex items-center gap-1 ml-4">
                      <Button variant="outline" size="sm" onClick={() => handlePhoneCall(visit)} title="Ligar">
                        <Phone className="h-3 w-3" />
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => handleSendEmail(visit)} title="Enviar Email">
                        <Mail className="h-3 w-3" />
                      </Button>
                      <Button variant="outline" size="sm" title="Editar">
                        <Edit className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
