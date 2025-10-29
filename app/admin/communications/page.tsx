"use client"
import { Header } from "@/components/admin/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Mail, Send, Users, TrendingUp, FileText, Settings, Eye, BarChart3 } from "lucide-react"
import Link from "next/link"

export default function CommunicationsPage() {
  const stats = [
    {
      title: "Emails Enviados (Mês)",
      value: "1,234",
      change: "+12%",
      icon: Send,
      color: "text-blue-600",
    },
    {
      title: "Taxa de Abertura",
      value: "68.5%",
      change: "+2.1%",
      icon: Eye,
      color: "text-green-600",
    },
    {
      title: "Templates Ativos",
      value: "8",
      change: "+2",
      icon: FileText,
      color: "text-purple-600",
    },
    {
      title: "Automações Ativas",
      value: "4",
      change: "0",
      icon: Settings,
      color: "text-orange-600",
    },
  ]

  const recentEmails = [
    {
      id: 1,
      type: "Boas-vindas",
      recipient: "João Silva",
      subject: "Obrigado pelo seu interesse - Apartamento Vila Madalena",
      status: "Entregue",
      sentAt: "2024-01-16 14:30",
      opened: true,
    },
    {
      id: 2,
      type: "Confirmação",
      recipient: "Maria Santos",
      subject: "Visita confirmada para 17/01 - Casa Jardins",
      status: "Entregue",
      sentAt: "2024-01-16 13:45",
      opened: true,
    },
    {
      id: 3,
      type: "Lembrete",
      recipient: "Pedro Costa",
      subject: "Lembrete: Sua visita é hoje às 15:00",
      status: "Entregue",
      sentAt: "2024-01-16 13:00",
      opened: false,
    },
    {
      id: 4,
      type: "Contrato",
      recipient: "Ana Oliveira",
      subject: "Proposta Aprovada - Cobertura Moema",
      status: "Pendente",
      sentAt: "2024-01-16 12:15",
      opened: false,
    },
  ]

  return (
    <div className="flex flex-1 flex-col gap-4 p-4">
      <Header title="Comunicações" breadcrumbs={[{ label: "Comunicações" }]} />

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.change} vs mês anterior</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mail className="h-5 w-5" />
              Ações Rápidas
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Link href="/admin/communications/templates">
              <Button className="w-full justify-start bg-transparent" variant="outline">
                <FileText className="mr-2 h-4 w-4" />
                Gerenciar Templates
              </Button>
            </Link>

            <Button className="w-full justify-start bg-transparent" variant="outline">
              <Send className="mr-2 h-4 w-4" />
              Enviar Email Manual
            </Button>

            <Button className="w-full justify-start bg-transparent" variant="outline">
              <Users className="mr-2 h-4 w-4" />
              Gerenciar Listas
            </Button>

            <Button className="w-full justify-start bg-transparent" variant="outline">
              <BarChart3 className="mr-2 h-4 w-4" />
              Ver Relatórios
            </Button>

            <Button className="w-full justify-start bg-transparent" variant="outline">
              <Settings className="mr-2 h-4 w-4" />
              Configurações SMTP
            </Button>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Atividade Recente
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentEmails.map((email) => (
                <div key={email.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant="outline" className="text-xs">
                        {email.type}
                      </Badge>
                      <Badge
                        className={`text-xs ${
                          email.status === "Entregue" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {email.status}
                      </Badge>
                      {email.opened && <Badge className="text-xs bg-blue-100 text-blue-800">Aberto</Badge>}
                    </div>
                    <p className="font-medium text-sm">{email.recipient}</p>
                    <p className="text-xs text-muted-foreground truncate">{email.subject}</p>
                    <p className="text-xs text-muted-foreground">{email.sentAt}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Templates Overview */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Templates de Email</CardTitle>
          <Link href="/admin/communications/templates">
            <Button variant="outline" size="sm">
              Ver Todos
            </Button>
          </Link>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="p-4 border rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium">Boas-vindas</h4>
                <Badge className="bg-green-100 text-green-800">Ativo</Badge>
              </div>
              <p className="text-sm text-muted-foreground mb-2">Template para novos leads</p>
              <p className="text-xs text-muted-foreground">245 usos este mês</p>
            </div>

            <div className="p-4 border rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium">Confirmação</h4>
                <Badge className="bg-green-100 text-green-800">Ativo</Badge>
              </div>
              <p className="text-sm text-muted-foreground mb-2">Confirmação de visitas</p>
              <p className="text-xs text-muted-foreground">189 usos este mês</p>
            </div>

            <div className="p-4 border rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium">Lembrete</h4>
                <Badge className="bg-green-100 text-green-800">Ativo</Badge>
              </div>
              <p className="text-sm text-muted-foreground mb-2">Lembrete de visitas</p>
              <p className="text-xs text-muted-foreground">156 usos este mês</p>
            </div>

            <div className="p-4 border rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium">Contrato</h4>
                <Badge className="bg-green-100 text-green-800">Ativo</Badge>
              </div>
              <p className="text-sm text-muted-foreground mb-2">Atualizações de contrato</p>
              <p className="text-xs text-muted-foreground">78 usos este mês</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
