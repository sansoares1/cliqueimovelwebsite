"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { toast } from "@/components/ui/use-toast"
import { Plus, Search, Phone, Mail, MessageSquare, Eye, Edit, Save, Calendar, User } from "lucide-react"

interface Lead {
  id: number
  name: string
  email: string
  phone: string
  property: string
  status: string
  source: string
  createdAt: string
  notes: string
}

export default function LeadsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [newLeadOpen, setNewLeadOpen] = useState(false)
  const [viewLeadOpen, setViewLeadOpen] = useState(false)
  const [editLeadOpen, setEditLeadOpen] = useState(false)
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const [leads, setLeads] = useState<Lead[]>([
    {
      id: 1,
      name: "João Silva",
      email: "joao@email.com",
      phone: "(11) 99999-9999",
      property: "Apartamento Luxuoso em Copacabana",
      status: "Novo",
      source: "Website",
      createdAt: "2024-01-15",
      notes: "Interessado em apartamento de 3 quartos",
    },
    {
      id: 2,
      name: "Maria Santos",
      email: "maria@email.com",
      phone: "(11) 88888-8888",
      property: "Casa Moderna em Alphaville",
      status: "Contatado",
      source: "Facebook",
      createdAt: "2024-01-14",
      notes: "Procura casa com jardim para família",
    },
    {
      id: 3,
      name: "Pedro Costa",
      email: "pedro@email.com",
      phone: "(11) 77777-7777",
      property: "Não especificado",
      status: "Qualificado",
      source: "Google Ads",
      createdAt: "2024-01-13",
      notes: "Orçamento até R$ 800.000",
    },
  ])

  const properties = [
    { id: 1, title: "Apartamento Luxuoso em Copacabana" },
    { id: 2, title: "Casa Moderna em Alphaville" },
    { id: 3, title: "Cobertura com Vista para o Mar" },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Novo":
        return "bg-blue-100 text-blue-800"
      case "Contatado":
        return "bg-yellow-100 text-yellow-800"
      case "Qualificado":
        return "bg-green-100 text-green-800"
      case "Perdido":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getSourceColor = (source: string) => {
    switch (source) {
      case "Website":
        return "bg-purple-100 text-purple-800"
      case "Facebook":
        return "bg-blue-100 text-blue-800"
      case "Google Ads":
        return "bg-green-100 text-green-800"
      case "Referência":
        return "bg-orange-100 text-orange-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const handleNewLead = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    toast({
      title: "Lead criado com sucesso!",
      description: "O novo lead foi adicionado à lista.",
    })

    setIsLoading(false)
    setNewLeadOpen(false)
  }

  const handlePhoneCall = (lead: Lead) => {
    // Simulate phone call
    toast({
      title: "Ligação iniciada",
      description: `Ligando para ${lead.name} - ${lead.phone}`,
    })

    // Update lead status to "Contatado" if it was "Novo"
    if (lead.status === "Novo") {
      setLeads((prev) => prev.map((l) => (l.id === lead.id ? { ...l, status: "Contatado" } : l)))
    }
  }

  const handleSendEmail = (lead: Lead) => {
    // Simulate email sending
    toast({
      title: "Email enviado",
      description: `Email enviado para ${lead.name} - ${lead.email}`,
    })

    // Update lead status to "Contatado" if it was "Novo"
    if (lead.status === "Novo") {
      setLeads((prev) => prev.map((l) => (l.id === lead.id ? { ...l, status: "Contatado" } : l)))
    }
  }

  const handleSendWhatsApp = (lead: Lead) => {
    // Simulate WhatsApp message
    const phoneNumber = lead.phone.replace(/\D/g, "")
    const message = `Olá ${lead.name}, vi seu interesse no imóvel ${lead.property}. Gostaria de agendar uma visita?`

    toast({
      title: "WhatsApp enviado",
      description: `Mensagem enviada para ${lead.name}`,
    })

    // In a real app, you would open WhatsApp Web or use WhatsApp Business API
    // window.open(`https://wa.me/55${phoneNumber}?text=${encodeURIComponent(message)}`)

    // Update lead status to "Contatado" if it was "Novo"
    if (lead.status === "Novo") {
      setLeads((prev) => prev.map((l) => (l.id === lead.id ? { ...l, status: "Contatado" } : l)))
    }
  }

  const handleViewLead = (lead: Lead) => {
    setSelectedLead(lead)
    setViewLeadOpen(true)
  }

  const handleEditLead = (lead: Lead) => {
    setSelectedLead(lead)
    setEditLeadOpen(true)
  }

  const handleUpdateLead = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedLead) return

    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    toast({
      title: "Lead atualizado",
      description: "As informações do lead foram atualizadas com sucesso.",
    })

    setIsLoading(false)
    setEditLeadOpen(false)
    setSelectedLead(null)
  }

  const filteredLeads = leads.filter((lead) => {
    const matchesSearch =
      lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.property.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === "all" || lead.status === statusFilter

    return matchesSearch && matchesStatus
  })

  return (
    <div className="flex flex-1 flex-col min-h-0">
      <div className="flex-1 space-y-4 p-4 overflow-auto">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Gestão de Leads</h2>
            <p className="text-muted-foreground">Gerencie todos os leads e oportunidades</p>
          </div>
          <Dialog open={newLeadOpen} onOpenChange={setNewLeadOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Novo Lead
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Adicionar Novo Lead</DialogTitle>
                <DialogDescription>Preencha as informações do novo lead</DialogDescription>
              </DialogHeader>
              <form onSubmit={handleNewLead} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="lead-name">Nome Completo</Label>
                    <Input id="lead-name" placeholder="Nome do lead" required />
                  </div>
                  <div>
                    <Label htmlFor="lead-email">Email</Label>
                    <Input id="lead-email" type="email" placeholder="email@exemplo.com" required />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="lead-phone">Telefone</Label>
                    <Input id="lead-phone" placeholder="(11) 99999-9999" />
                  </div>
                  <div>
                    <Label htmlFor="lead-source">Origem</Label>
                    <Select required>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione a origem" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="website">Website</SelectItem>
                        <SelectItem value="facebook">Facebook</SelectItem>
                        <SelectItem value="google-ads">Google Ads</SelectItem>
                        <SelectItem value="referencia">Referência</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="lead-property">Imóvel de Interesse</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione o imóvel" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="nao-especificado">Não especificado</SelectItem>
                        {properties.map((property) => (
                          <SelectItem key={property.id} value={property.id.toString()}>
                            {property.title}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="lead-status">Status</Label>
                    <Select defaultValue="novo" required>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="novo">Novo</SelectItem>
                        <SelectItem value="contatado">Contatado</SelectItem>
                        <SelectItem value="qualificado">Qualificado</SelectItem>
                        <SelectItem value="perdido">Perdido</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label htmlFor="lead-notes">Observações</Label>
                  <Textarea id="lead-notes" placeholder="Observações sobre o lead..." rows={3} />
                </div>
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="outline" onClick={() => setNewLeadOpen(false)}>
                    Cancelar
                  </Button>
                  <Button type="submit" disabled={isLoading}>
                    {isLoading ? (
                      <>
                        <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-gray-300 border-t-gray-600" />
                        Salvando...
                      </>
                    ) : (
                      <>
                        <Save className="mr-2 h-4 w-4" />
                        Salvar Lead
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Total de Leads</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{leads.length}</div>
              <p className="text-xs text-muted-foreground">+12% este mês</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Novos Leads</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{leads.filter((l) => l.status === "Novo").length}</div>
              <p className="text-xs text-muted-foreground">últimos 7 dias</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Qualificados</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {leads.filter((l) => l.status === "Qualificado").length}
              </div>
              <p className="text-xs text-muted-foreground">
                {Math.round((leads.filter((l) => l.status === "Qualificado").length / leads.length) * 100)}% do total
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Taxa de Conversão</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">24%</div>
              <p className="text-xs text-muted-foreground">+3% este mês</p>
            </CardContent>
          </Card>
        </div>

        <div className="flex items-center space-x-2">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar leads..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-8"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos</SelectItem>
              <SelectItem value="Novo">Novo</SelectItem>
              <SelectItem value="Contatado">Contatado</SelectItem>
              <SelectItem value="Qualificado">Qualificado</SelectItem>
              <SelectItem value="Perdido">Perdido</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Lista de Leads</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Lead</TableHead>
                  <TableHead>Contato</TableHead>
                  <TableHead>Imóvel</TableHead>
                  <TableHead>Origem</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Data</TableHead>
                  <TableHead>Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredLeads.map((lead) => (
                  <TableRow key={lead.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{lead.name}</div>
                        <div className="text-sm text-muted-foreground">{lead.notes}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div className="text-sm">{lead.email}</div>
                        <div className="text-sm text-muted-foreground">{lead.phone}</div>
                      </div>
                    </TableCell>
                    <TableCell className="max-w-[200px]">
                      <div className="truncate">{lead.property}</div>
                    </TableCell>
                    <TableCell>
                      <Badge className={getSourceColor(lead.source)}>{lead.source}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(lead.status)}>{lead.status}</Badge>
                    </TableCell>
                    <TableCell>{new Date(lead.createdAt).toLocaleDateString("pt-BR")}</TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-1">
                        <Button variant="outline" size="sm" onClick={() => handlePhoneCall(lead)} title="Ligar">
                          <Phone className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleSendEmail(lead)} title="Enviar Email">
                          <Mail className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleSendWhatsApp(lead)} title="WhatsApp">
                          <MessageSquare className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleViewLead(lead)} title="Visualizar">
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleEditLead(lead)} title="Editar">
                          <Edit className="h-3 w-3" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* View Lead Dialog */}
        <Dialog open={viewLeadOpen} onOpenChange={setViewLeadOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Detalhes do Lead</DialogTitle>
              <DialogDescription>Informações completas do lead</DialogDescription>
            </DialogHeader>
            {selectedLead && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium text-gray-500">Nome</Label>
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-gray-400" />
                      <span>{selectedLead.name}</span>
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-500">Status</Label>
                    <div>
                      <Badge className={getStatusColor(selectedLead.status)}>{selectedLead.status}</Badge>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium text-gray-500">Email</Label>
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-gray-400" />
                      <span>{selectedLead.email}</span>
                    </div>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-500">Telefone</Label>
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-gray-400" />
                      <span>{selectedLead.phone}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-500">Imóvel de Interesse</Label>
                  <div className="font-medium">{selectedLead.property}</div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium text-gray-500">Origem</Label>
                    <Badge className={getSourceColor(selectedLead.source)}>{selectedLead.source}</Badge>
                  </div>
                  <div>
                    <Label className="text-sm font-medium text-gray-500">Data de Criação</Label>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-gray-400" />
                      <span>{new Date(selectedLead.createdAt).toLocaleDateString("pt-BR")}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-500">Observações</Label>
                  <div className="mt-1 p-3 bg-gray-50 rounded-md">{selectedLead.notes || "Nenhuma observação"}</div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Edit Lead Dialog */}
        <Dialog open={editLeadOpen} onOpenChange={setEditLeadOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Editar Lead</DialogTitle>
              <DialogDescription>Atualize as informações do lead</DialogDescription>
            </DialogHeader>
            {selectedLead && (
              <form onSubmit={handleUpdateLead} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="edit-name">Nome Completo</Label>
                    <Input id="edit-name" defaultValue={selectedLead.name} required />
                  </div>
                  <div>
                    <Label htmlFor="edit-email">Email</Label>
                    <Input id="edit-email" type="email" defaultValue={selectedLead.email} required />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="edit-phone">Telefone</Label>
                    <Input id="edit-phone" defaultValue={selectedLead.phone} />
                  </div>
                  <div>
                    <Label htmlFor="edit-status">Status</Label>
                    <Select defaultValue={selectedLead.status.toLowerCase()}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="novo">Novo</SelectItem>
                        <SelectItem value="contatado">Contatado</SelectItem>
                        <SelectItem value="qualificado">Qualificado</SelectItem>
                        <SelectItem value="perdido">Perdido</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label htmlFor="edit-property">Imóvel de Interesse</Label>
                  <Select defaultValue={selectedLead.property}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="nao-especificado">Não especificado</SelectItem>
                      {properties.map((property) => (
                        <SelectItem key={property.id} value={property.title}>
                          {property.title}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="edit-notes">Observações</Label>
                  <Textarea id="edit-notes" defaultValue={selectedLead.notes} rows={3} />
                </div>
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="outline" onClick={() => setEditLeadOpen(false)}>
                    Cancelar
                  </Button>
                  <Button type="submit" disabled={isLoading}>
                    {isLoading ? (
                      <>
                        <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-gray-300 border-t-gray-600" />
                        Salvando...
                      </>
                    ) : (
                      <>
                        <Save className="mr-2 h-4 w-4" />
                        Salvar Alterações
                      </>
                    )}
                  </Button>
                </div>
              </form>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
