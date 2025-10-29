"use client"

import { useState } from "react"
import { Header } from "@/components/admin/header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Plus, Mail, Edit, Eye, Copy, Settings, FileText, Search } from "lucide-react"

interface EmailTemplate {
  id: string
  name: string
  subject: string
  type: "welcome" | "visit-confirmation" | "visit-reminder" | "contract-update" | "follow-up"
  status: "active" | "draft" | "archived"
  lastModified: string
  usageCount: number
  description: string
}

export default function EmailTemplatesPage() {
  const [activeTab, setActiveTab] = useState("templates")
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState("all")
  const [filterStatus, setFilterStatus] = useState("all")

  const templates: EmailTemplate[] = [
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
    {
      id: "3",
      name: "Lembrete de Visita",
      subject: "Lembrete: Sua visita é hoje às {{visitTime}}",
      type: "visit-reminder",
      status: "active",
      lastModified: "2024-01-13",
      usageCount: 156,
      description: "Lembrete enviado 2 horas antes da visita agendada",
    },
    {
      id: "4",
      name: "Atualização de Contrato",
      subject: "Atualização da sua proposta - {{propertyTitle}}",
      type: "contract-update",
      status: "active",
      lastModified: "2024-01-12",
      usageCount: 78,
      description: "Notificação sobre mudanças no status do contrato",
    },
    {
      id: "5",
      name: "Follow-up Pós-Visita",
      subject: "Como foi sua visita ao {{propertyTitle}}?",
      type: "follow-up",
      status: "draft",
      lastModified: "2024-01-10",
      usageCount: 0,
      description: "Follow-up enviado 24 horas após a visita",
    },
  ]

  const getTypeLabel = (type: string) => {
    const types = {
      welcome: "Boas-vindas",
      "visit-confirmation": "Confirmação",
      "visit-reminder": "Lembrete",
      "contract-update": "Contrato",
      "follow-up": "Follow-up",
    }
    return types[type as keyof typeof types] || type
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800"
      case "draft":
        return "bg-yellow-100 text-yellow-800"
      case "archived":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const filteredTemplates = templates.filter((template) => {
    const matchesSearch =
      template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      template.subject.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === "all" || template.type === filterType
    const matchesStatus = filterStatus === "all" || template.status === filterStatus

    return matchesSearch && matchesType && matchesStatus
  })

  return (
    <div className="flex flex-1 flex-col gap-4 p-4">
      <Header
        title="Templates de Email"
        breadcrumbs={[{ label: "Comunicações", href: "/admin/communications" }, { label: "Templates" }]}
      />

      <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="templates" className="flex items-center gap-2">
            <Mail className="h-4 w-4" />
            Templates
          </TabsTrigger>
          <TabsTrigger value="automation" className="flex items-center gap-2">
            <Settings className="h-4 w-4" />
            Automação
          </TabsTrigger>
          <TabsTrigger value="analytics" className="flex items-center gap-2">
            <FileText className="h-4 w-4" />
            Analytics
          </TabsTrigger>
          <TabsTrigger value="settings" className="flex items-center gap-2">
            <Settings className="h-4 w-4" />
            Configurações
          </TabsTrigger>
        </TabsList>

        <TabsContent value="templates" className="mt-6">
          <div className="flex flex-col gap-6">
            {/* Header Actions */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Buscar templates..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 w-80"
                  />
                </div>

                <Select value={filterType} onValueChange={setFilterType}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos os tipos</SelectItem>
                    <SelectItem value="welcome">Boas-vindas</SelectItem>
                    <SelectItem value="visit-confirmation">Confirmação</SelectItem>
                    <SelectItem value="visit-reminder">Lembrete</SelectItem>
                    <SelectItem value="contract-update">Contrato</SelectItem>
                    <SelectItem value="follow-up">Follow-up</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos</SelectItem>
                    <SelectItem value="active">Ativo</SelectItem>
                    <SelectItem value="draft">Rascunho</SelectItem>
                    <SelectItem value="archived">Arquivado</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Dialog>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Novo Template
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Criar Novo Template</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="templateName">Nome do Template</Label>
                        <Input id="templateName" placeholder="Ex: Boas-vindas para Leads" />
                      </div>
                      <div>
                        <Label htmlFor="templateType">Tipo</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Selecione o tipo" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="welcome">Boas-vindas</SelectItem>
                            <SelectItem value="visit-confirmation">Confirmação de Visita</SelectItem>
                            <SelectItem value="visit-reminder">Lembrete de Visita</SelectItem>
                            <SelectItem value="contract-update">Atualização de Contrato</SelectItem>
                            <SelectItem value="follow-up">Follow-up</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="subject">Assunto</Label>
                      <Input id="subject" placeholder="Use {{variáveis}} para personalização" />
                    </div>

                    <div>
                      <Label htmlFor="description">Descrição</Label>
                      <Textarea id="description" placeholder="Descreva quando este template será usado" />
                    </div>

                    <div className="flex justify-end gap-2">
                      <Button variant="outline">Cancelar</Button>
                      <Button>Criar Template</Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            {/* Templates Grid */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredTemplates.map((template) => (
                <Card key={template.id} className="hover:shadow-md transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-lg">{template.name}</CardTitle>
                        <p className="text-sm text-muted-foreground mt-1">{template.description}</p>
                      </div>
                      <Badge className={getStatusColor(template.status)}>
                        {template.status === "active"
                          ? "Ativo"
                          : template.status === "draft"
                            ? "Rascunho"
                            : "Arquivado"}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm font-medium text-gray-600">Assunto:</p>
                        <p className="text-sm text-gray-900 truncate">{template.subject}</p>
                      </div>

                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <span>Tipo: {getTypeLabel(template.type)}</span>
                        <span>{template.usageCount} usos</span>
                      </div>

                      <div className="text-xs text-gray-400">
                        Modificado em {new Date(template.lastModified).toLocaleDateString("pt-BR")}
                      </div>

                      <div className="flex items-center gap-2 pt-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-3 w-3 mr-1" />
                          Preview
                        </Button>
                        <Button variant="outline" size="sm">
                          <Edit className="h-3 w-3 mr-1" />
                          Editar
                        </Button>
                        <Button variant="outline" size="sm">
                          <Copy className="h-3 w-3 mr-1" />
                          Duplicar
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="automation" className="mt-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Regras de Automação</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">Novo Lead Capturado</p>
                    <p className="text-sm text-muted-foreground">Enviar template de boas-vindas</p>
                  </div>
                  <Badge className="bg-green-100 text-green-800">Ativo</Badge>
                </div>

                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">Visita Agendada</p>
                    <p className="text-sm text-muted-foreground">Enviar confirmação imediatamente</p>
                  </div>
                  <Badge className="bg-green-100 text-green-800">Ativo</Badge>
                </div>

                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">Lembrete de Visita</p>
                    <p className="text-sm text-muted-foreground">Enviar 2 horas antes da visita</p>
                  </div>
                  <Badge className="bg-green-100 text-green-800">Ativo</Badge>
                </div>

                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">Follow-up Pós-Visita</p>
                    <p className="text-sm text-muted-foreground">Enviar 24 horas após a visita</p>
                  </div>
                  <Badge className="bg-yellow-100 text-yellow-800">Pausado</Badge>
                </div>

                <Button className="w-full">
                  <Plus className="mr-2 h-4 w-4" />
                  Nova Regra de Automação
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Configurações de Envio</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Horário de Envio</Label>
                  <p className="text-sm text-muted-foreground mb-2">
                    Emails automáticos serão enviados apenas neste horário
                  </p>
                  <div className="flex gap-2">
                    <Select defaultValue="08">
                      <SelectTrigger className="w-20">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {Array.from({ length: 24 }, (_, i) => (
                          <SelectItem key={i} value={i.toString().padStart(2, "0")}>
                            {i.toString().padStart(2, "0")}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <span className="self-center">às</span>
                    <Select defaultValue="18">
                      <SelectTrigger className="w-20">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {Array.from({ length: 24 }, (_, i) => (
                          <SelectItem key={i} value={i.toString().padStart(2, "0")}>
                            {i.toString().padStart(2, "0")}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label>Limite de Emails por Hora</Label>
                  <Input type="number" defaultValue="50" className="mt-1" />
                  <p className="text-xs text-muted-foreground mt-1">Para evitar ser marcado como spam</p>
                </div>

                <div>
                  <Label>Email de Resposta</Label>
                  <Input defaultValue="noreply@cliqueimovel.com" className="mt-1" />
                </div>

                <Button>Salvar Configurações</Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="mt-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Emails Enviados</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">1,234</div>
                <p className="text-xs text-muted-foreground">+12% vs mês anterior</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Taxa de Abertura</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">68.5%</div>
                <p className="text-xs text-muted-foreground">+2.1% vs mês anterior</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Taxa de Clique</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">24.3%</div>
                <p className="text-xs text-muted-foreground">+1.8% vs mês anterior</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Taxa de Conversão</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">8.7%</div>
                <p className="text-xs text-muted-foreground">+0.5% vs mês anterior</p>
              </CardContent>
            </Card>
          </div>

          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Performance por Template</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {templates
                  .filter((t) => t.status === "active")
                  .map((template) => (
                    <div key={template.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">{template.name}</p>
                        <p className="text-sm text-muted-foreground">{template.usageCount} envios</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">72% abertura</p>
                        <p className="text-xs text-muted-foreground">28% clique</p>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="mt-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Configurações SMTP</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="smtpHost">Servidor SMTP</Label>
                  <Input id="smtpHost" defaultValue="smtp.gmail.com" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="smtpPort">Porta</Label>
                    <Input id="smtpPort" defaultValue="587" />
                  </div>
                  <div>
                    <Label htmlFor="smtpSecurity">Segurança</Label>
                    <Select defaultValue="tls">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="tls">TLS</SelectItem>
                        <SelectItem value="ssl">SSL</SelectItem>
                        <SelectItem value="none">Nenhuma</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="smtpUser">Usuário</Label>
                  <Input id="smtpUser" defaultValue="noreply@cliqueimovel.com" />
                </div>

                <div>
                  <Label htmlFor="smtpPass">Senha</Label>
                  <Input id="smtpPass" type="password" placeholder="••••••••" />
                </div>

                <Button>Testar Conexão</Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Configurações Gerais</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="fromName">Nome do Remetente</Label>
                  <Input id="fromName" defaultValue="cliqueimovel.com" />
                </div>

                <div>
                  <Label htmlFor="fromEmail">Email do Remetente</Label>
                  <Input id="fromEmail" defaultValue="noreply@cliqueimovel.com" />
                </div>

                <div>
                  <Label htmlFor="replyTo">Email de Resposta</Label>
                  <Input id="replyTo" defaultValue="contato@cliqueimovel.com" />
                </div>

                <div>
                  <Label htmlFor="signature">Assinatura Padrão</Label>
                  <Textarea
                    id="signature"
                    defaultValue="Atenciosamente,&#10;Equipe cliqueimovel.com&#10;(11) 3456-7890"
                    rows={4}
                  />
                </div>

                <Button>Salvar Configurações</Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
