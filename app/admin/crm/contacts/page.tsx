"use client"

import type React from "react"

import { useState } from "react"
import { Header } from "@/components/admin/header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { toast } from "@/components/ui/use-toast"
import {
  Plus,
  Search,
  Phone,
  Mail,
  MessageSquare,
  Calendar,
  MoreHorizontal,
  User,
  Building2,
  Star,
  Edit,
  Trash2,
  UserPlus,
  Filter,
  Save,
} from "lucide-react"

interface Contact {
  id: number
  name: string
  email: string
  phone: string
  type: string
  status: string
  source: string
  lastContact: string
  totalInteractions: number
  properties: string[]
  notes: string
  avatar: string
  rating: number
  agent: string
}

export default function ContactsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [typeFilter, setTypeFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [activeTab, setActiveTab] = useState("all")
  const [newContactOpen, setNewContactOpen] = useState(false)
  const [editContactOpen, setEditContactOpen] = useState(false)
  const [scheduleVisitOpen, setScheduleVisitOpen] = useState(false)
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const [contacts, setContacts] = useState<Contact[]>([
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
    {
      id: 2,
      name: "Lucia Ferreira",
      email: "lucia@email.com",
      phone: "(11) 88888-8888",
      type: "Lead",
      status: "Qualificado",
      source: "Facebook",
      lastContact: "2024-01-14",
      totalInteractions: 8,
      properties: ["Villa Copacabana"],
      notes: "Procura imóvel com vista para o mar",
      avatar: "/placeholder.svg?height=40&width=40",
      rating: 4,
      agent: "Ana Santos",
    },
    {
      id: 3,
      name: "Roberto Lima",
      email: "roberto@email.com",
      phone: "(11) 77777-7777",
      type: "Cliente",
      status: "Inativo",
      source: "Referência",
      lastContact: "2024-01-10",
      totalInteractions: 15,
      properties: ["Condomínio Alphaville", "Edifício Central Plaza"],
      notes: "Cliente fidelizado, já comprou 2 imóveis",
      avatar: "/placeholder.svg?height=40&width=40",
      rating: 5,
      agent: "Carlos Mendes",
    },
    {
      id: 4,
      name: "Marina Costa",
      email: "marina@email.com",
      phone: "(11) 66666-6666",
      type: "Prospect",
      status: "Novo",
      source: "Google Ads",
      lastContact: "2024-01-16",
      totalInteractions: 3,
      properties: [],
      notes: "Primeiro contato, demonstrou interesse",
      avatar: "/placeholder.svg?height=40&width=40",
      rating: 3,
      agent: "Pedro Silva",
    },
    {
      id: 5,
      name: "João Silva",
      email: "joao@email.com",
      phone: "(11) 55555-5555",
      type: "Cliente",
      status: "Ativo",
      source: "Indicação",
      lastContact: "2024-01-16",
      totalInteractions: 6,
      properties: ["Residencial Jardim Paulista"],
      notes: "Cliente em processo de compra",
      avatar: "/placeholder.svg?height=40&width=40",
      rating: 4,
      agent: "Ana Santos",
    },
  ])

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Cliente":
        return "bg-green-100 text-green-800"
      case "Lead":
        return "bg-blue-100 text-blue-800"
      case "Prospect":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Ativo":
        return "bg-green-100 text-green-800"
      case "Qualificado":
        return "bg-blue-100 text-blue-800"
      case "Novo":
        return "bg-yellow-100 text-yellow-800"
      case "Inativo":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star key={i} className={`h-3 w-3 ${i < rating ? "text-yellow-400 fill-current" : "text-gray-300"}`} />
    ))
  }

  const handlePhoneCall = (contact: Contact) => {
    toast({
      title: "Ligação iniciada",
      description: `Ligando para ${contact.name} - ${contact.phone}`,
    })

    // Update last contact date and increment interactions
    setContacts((prev) =>
      prev.map((c) =>
        c.id === contact.id
          ? {
              ...c,
              lastContact: new Date().toISOString().split("T")[0],
              totalInteractions: c.totalInteractions + 1,
            }
          : c,
      ),
    )
  }

  const handleSendEmail = (contact: Contact) => {
    toast({
      title: "Email enviado",
      description: `Email enviado para ${contact.name} - ${contact.email}`,
    })

    // Update last contact date and increment interactions
    setContacts((prev) =>
      prev.map((c) =>
        c.id === contact.id
          ? {
              ...c,
              lastContact: new Date().toISOString().split("T")[0],
              totalInteractions: c.totalInteractions + 1,
            }
          : c,
      ),
    )
  }

  const handleSendWhatsApp = (contact: Contact) => {
    const phoneNumber = contact.phone.replace(/\D/g, "")
    const message = `Olá ${contact.name}, como posso ajudá-lo hoje?`

    toast({
      title: "WhatsApp enviado",
      description: `Mensagem enviada para ${contact.name}`,
    })

    // Update last contact date and increment interactions
    setContacts((prev) =>
      prev.map((c) =>
        c.id === contact.id
          ? {
              ...c,
              lastContact: new Date().toISOString().split("T")[0],
              totalInteractions: c.totalInteractions + 1,
            }
          : c,
      ),
    )
  }

  const handleEditContact = (contact: Contact) => {
    setSelectedContact(contact)
    setEditContactOpen(true)
  }

  const handleScheduleVisit = (contact: Contact) => {
    setSelectedContact(contact)
    setScheduleVisitOpen(true)
  }

  const handleConvertToClient = (contact: Contact) => {
    setContacts((prev) => prev.map((c) => (c.id === contact.id ? { ...c, type: "Cliente", status: "Ativo" } : c)))

    toast({
      title: "Contato convertido",
      description: `${contact.name} foi convertido para Cliente`,
    })
  }

  const handleDeleteContact = (contact: Contact) => {
    if (confirm(`Tem certeza que deseja excluir ${contact.name}?`)) {
      setContacts((prev) => prev.filter((c) => c.id !== contact.id))
      toast({
        title: "Contato excluído",
        description: `${contact.name} foi removido da lista`,
      })
    }
  }

  const handleUpdateContact = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedContact) return

    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    toast({
      title: "Contato atualizado",
      description: "As informações do contato foram atualizadas com sucesso.",
    })

    setIsLoading(false)
    setEditContactOpen(false)
    setSelectedContact(null)
  }

  const handleScheduleVisitSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedContact) return

    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    toast({
      title: "Visita agendada",
      description: `Visita agendada para ${selectedContact.name}`,
    })

    setIsLoading(false)
    setScheduleVisitOpen(false)
    setSelectedContact(null)
  }

  const filteredContacts = contacts.filter((contact) => {
    const matchesSearch =
      contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.phone.includes(searchTerm)

    const matchesType = typeFilter === "all" || contact.type === typeFilter
    const matchesStatus = statusFilter === "all" || contact.status === statusFilter

    return matchesSearch && matchesType && matchesStatus
  })

  const getContactsByTab = (tab: string) => {
    switch (tab) {
      case "clients":
        return filteredContacts.filter((c) => c.type === "Cliente")
      case "leads":
        return filteredContacts.filter((c) => c.type === "Lead")
      case "prospects":
        return filteredContacts.filter((c) => c.type === "Prospect")
      default:
        return filteredContacts
    }
  }

  return (
    <div className="flex flex-1 flex-col gap-4 p-4">
      <Header title="Gestão de Contatos" breadcrumbs={[{ label: "CRM", href: "/admin/crm" }, { label: "Contatos" }]} />

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar contatos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-[300px] pl-8"
            />
          </div>
          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Tipo" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos</SelectItem>
              <SelectItem value="Cliente">Cliente</SelectItem>
              <SelectItem value="Lead">Lead</SelectItem>
              <SelectItem value="Prospect">Prospect</SelectItem>
            </SelectContent>
          </Select>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos</SelectItem>
              <SelectItem value="Ativo">Ativo</SelectItem>
              <SelectItem value="Qualificado">Qualificado</SelectItem>
              <SelectItem value="Novo">Novo</SelectItem>
              <SelectItem value="Inativo">Inativo</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Filter className="mr-2 h-4 w-4" />
            Filtros
          </Button>
        </div>
        <Dialog open={newContactOpen} onOpenChange={setNewContactOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Novo Contato
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Adicionar Novo Contato</DialogTitle>
              <DialogDescription>Preencha as informações do novo contato</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">
                  Nome
                </Label>
                <Input id="name" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="email" className="text-right">
                  Email
                </Label>
                <Input id="email" type="email" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="phone" className="text-right">
                  Telefone
                </Label>
                <Input id="phone" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="type" className="text-right">
                  Tipo
                </Label>
                <Select>
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Selecione o tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Cliente">Cliente</SelectItem>
                    <SelectItem value="Lead">Lead</SelectItem>
                    <SelectItem value="Prospect">Prospect</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="notes" className="text-right">
                  Observações
                </Label>
                <Textarea id="notes" className="col-span-3" />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline">Cancelar</Button>
              <Button>Salvar Contato</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total de Contatos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{contacts.length}</div>
            <p className="text-xs text-muted-foreground">+23 esta semana</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Clientes Ativos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {contacts.filter((c) => c.type === "Cliente" && c.status === "Ativo").length}
            </div>
            <p className="text-xs text-muted-foreground">
              {Math.round(
                (contacts.filter((c) => c.type === "Cliente" && c.status === "Ativo").length / contacts.length) * 100,
              )}
              % do total
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Novos Leads</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{contacts.filter((c) => c.type === "Lead").length}</div>
            <p className="text-xs text-muted-foreground">+12% este mês</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Taxa de Conversão</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">28%</div>
            <p className="text-xs text-muted-foreground">Lead → Cliente</p>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1">
        <TabsList className="grid w-full grid-cols-4 max-w-[600px]">
          <TabsTrigger value="all">Todos ({filteredContacts.length})</TabsTrigger>
          <TabsTrigger value="clients">Clientes ({getContactsByTab("clients").length})</TabsTrigger>
          <TabsTrigger value="leads">Leads ({getContactsByTab("leads").length})</TabsTrigger>
          <TabsTrigger value="prospects">Prospects ({getContactsByTab("prospects").length})</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Lista de Contatos</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Contato</TableHead>
                    <TableHead>Tipo</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Imóveis de Interesse</TableHead>
                    <TableHead>Corretor</TableHead>
                    <TableHead>Último Contato</TableHead>
                    <TableHead>Avaliação</TableHead>
                    <TableHead>Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {getContactsByTab(activeTab).map((contact) => (
                    <TableRow key={contact.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="h-10 w-10">
                            <AvatarImage src={contact.avatar || "/placeholder.svg"} alt={contact.name} />
                            <AvatarFallback>
                              {contact.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="font-medium">{contact.name}</div>
                            <div className="text-sm text-muted-foreground flex items-center gap-2">
                              <Mail className="h-3 w-3" />
                              {contact.email}
                            </div>
                            <div className="text-sm text-muted-foreground flex items-center gap-2">
                              <Phone className="h-3 w-3" />
                              {contact.phone}
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={getTypeColor(contact.type)}>{contact.type}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(contact.status)}>{contact.status}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="max-w-xs">
                          {contact.properties.length > 0 ? (
                            <div className="space-y-1">
                              {contact.properties.slice(0, 2).map((property, index) => (
                                <div key={index} className="text-sm flex items-center gap-1">
                                  <Building2 className="h-3 w-3 text-muted-foreground" />
                                  {property}
                                </div>
                              ))}
                              {contact.properties.length > 2 && (
                                <div className="text-xs text-muted-foreground">
                                  +{contact.properties.length - 2} mais
                                </div>
                              )}
                            </div>
                          ) : (
                            <span className="text-sm text-muted-foreground">Nenhum imóvel</span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <User className="h-3 w-3 text-muted-foreground" />
                          {contact.agent}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">{new Date(contact.lastContact).toLocaleDateString("pt-BR")}</div>
                        <div className="text-xs text-muted-foreground">{contact.totalInteractions} interações</div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">{renderStars(contact.rating)}</div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button variant="outline" size="sm" onClick={() => handlePhoneCall(contact)} title="Ligar">
                            <Phone className="h-3 w-3" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleSendEmail(contact)}
                            title="Enviar Email"
                          >
                            <Mail className="h-3 w-3" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleSendWhatsApp(contact)}
                            title="WhatsApp"
                          >
                            <MessageSquare className="h-3 w-3" />
                          </Button>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" className="h-8 w-8 p-0">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => handleEditContact(contact)}>
                                <Edit className="mr-2 h-4 w-4" />
                                Editar
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleScheduleVisit(contact)}>
                                <Calendar className="mr-2 h-4 w-4" />
                                Agendar Visita
                              </DropdownMenuItem>
                              {contact.type !== "Cliente" && (
                                <DropdownMenuItem onClick={() => handleConvertToClient(contact)}>
                                  <UserPlus className="mr-2 h-4 w-4" />
                                  Converter em Cliente
                                </DropdownMenuItem>
                              )}
                              <DropdownMenuItem className="text-red-600" onClick={() => handleDeleteContact(contact)}>
                                <Trash2 className="mr-2 h-4 w-4" />
                                Excluir
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Edit Contact Dialog */}
      <Dialog open={editContactOpen} onOpenChange={setEditContactOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Editar Contato</DialogTitle>
            <DialogDescription>Atualize as informações do contato</DialogDescription>
          </DialogHeader>
          {selectedContact && (
            <form onSubmit={handleUpdateContact} className="space-y-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="edit-name" className="text-right">
                  Nome
                </Label>
                <Input id="edit-name" defaultValue={selectedContact.name} className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="edit-email" className="text-right">
                  Email
                </Label>
                <Input id="edit-email" type="email" defaultValue={selectedContact.email} className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="edit-phone" className="text-right">
                  Telefone
                </Label>
                <Input id="edit-phone" defaultValue={selectedContact.phone} className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="edit-type" className="text-right">
                  Tipo
                </Label>
                <Select defaultValue={selectedContact.type}>
                  <SelectTrigger className="col-span-3">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Cliente">Cliente</SelectItem>
                    <SelectItem value="Lead">Lead</SelectItem>
                    <SelectItem value="Prospect">Prospect</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="edit-status" className="text-right">
                  Status
                </Label>
                <Select defaultValue={selectedContact.status}>
                  <SelectTrigger className="col-span-3">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Ativo">Ativo</SelectItem>
                    <SelectItem value="Qualificado">Qualificado</SelectItem>
                    <SelectItem value="Novo">Novo</SelectItem>
                    <SelectItem value="Inativo">Inativo</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="edit-notes" className="text-right">
                  Observações
                </Label>
                <Textarea id="edit-notes" defaultValue={selectedContact.notes} className="col-span-3" />
              </div>
              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setEditContactOpen(false)}>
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

      {/* Schedule Visit Dialog */}
      <Dialog open={scheduleVisitOpen} onOpenChange={setScheduleVisitOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Agendar Visita</DialogTitle>
            <DialogDescription>{selectedContact && `Agendar visita para ${selectedContact.name}`}</DialogDescription>
          </DialogHeader>
          {selectedContact && (
            <form onSubmit={handleScheduleVisitSubmit} className="space-y-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="visit-property" className="text-right">
                  Imóvel
                </Label>
                <Select>
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Selecione o imóvel" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">Residencial Jardim Paulista</SelectItem>
                    <SelectItem value="2">Villa Copacabana</SelectItem>
                    <SelectItem value="3">Condomínio Alphaville</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="visit-date" className="text-right">
                  Data
                </Label>
                <Input
                  id="visit-date"
                  type="date"
                  className="col-span-3"
                  min={new Date().toISOString().split("T")[0]}
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="visit-time" className="text-right">
                  Horário
                </Label>
                <Input id="visit-time" type="time" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="visit-agent" className="text-right">
                  Corretor
                </Label>
                <Select>
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Selecione o corretor" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pedro">Pedro Silva</SelectItem>
                    <SelectItem value="ana">Ana Santos</SelectItem>
                    <SelectItem value="carlos">Carlos Mendes</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="visit-notes" className="text-right">
                  Observações
                </Label>
                <Textarea id="visit-notes" placeholder="Observações sobre a visita..." className="col-span-3" />
              </div>
              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setScheduleVisitOpen(false)}>
                  Cancelar
                </Button>
                <Button type="submit" disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-gray-300 border-t-gray-600" />
                      Agendando...
                    </>
                  ) : (
                    <>
                      <Calendar className="mr-2 h-4 w-4" />
                      Agendar Visita
                    </>
                  )}
                </Button>
              </div>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
