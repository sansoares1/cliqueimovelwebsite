"use client"

import { useState } from "react"
import { Header } from "@/components/admin/header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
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
import { toast } from "@/components/ui/use-toast"
import { Plus, Search, Calendar, User, Download, Send, Eye } from "lucide-react"

interface Proposal {
  id: number
  client: string
  property: string
  proposedPrice: string
  originalPrice: string
  status: string
  agent: string
  created: string
  validUntil: string
  notes: string
  documents: string[]
}

export default function ProposalsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [viewProposalOpen, setViewProposalOpen] = useState(false)
  const [selectedProposal, setSelectedProposal] = useState<Proposal | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const [proposals, setProposals] = useState<Proposal[]>([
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
      documents: ["proposta.pdf", "simulacao_financiamento.pdf"],
    },
    {
      id: 2,
      client: "Lucia Ferreira",
      property: "Villa Copacabana",
      proposedPrice: "R$ 1.150.000",
      originalPrice: "R$ 1.200.000",
      status: "Aceita",
      agent: "Ana Santos",
      created: "2024-01-12",
      validUntil: "2024-01-27",
      notes: "Proposta aceita, aguardando documentação",
      documents: ["proposta_aceita.pdf", "contrato_preliminar.pdf"],
    },
    {
      id: 3,
      client: "Roberto Lima",
      property: "Condomínio Alphaville",
      proposedPrice: "R$ 600.000",
      originalPrice: "R$ 650.000",
      status: "Rejeitada",
      agent: "Carlos Mendes",
      created: "2024-01-10",
      validUntil: "2024-01-25",
      notes: "Cliente rejeitou por questões de localização",
      documents: ["proposta_rejeitada.pdf"],
    },
    {
      id: 4,
      client: "Marina Costa",
      property: "Edifício Central Plaza",
      proposedPrice: "R$ 430.000",
      originalPrice: "R$ 450.000",
      status: "Negociando",
      agent: "Pedro Silva",
      created: "2024-01-14",
      validUntil: "2024-01-29",
      notes: "Em negociação - cliente quer incluir móveis",
      documents: ["proposta_inicial.pdf", "contraproposta.pdf"],
    },
  ])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Enviada":
        return "bg-blue-100 text-blue-800"
      case "Aceita":
        return "bg-green-100 text-green-800"
      case "Rejeitada":
        return "bg-red-100 text-red-800"
      case "Negociando":
        return "bg-yellow-100 text-yellow-800"
      case "Expirada":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const handleViewProposal = (proposal: Proposal) => {
    setSelectedProposal(proposal)
    setViewProposalOpen(true)
  }

  const handleDownloadProposal = (proposal: Proposal) => {
    toast({
      title: "Download iniciado",
      description: `Baixando proposta de ${proposal.client}`,
    })

    // Simulate file download
    const link = document.createElement("a")
    link.href = "#"
    link.download = `proposta_${proposal.id}.pdf`
    link.click()
  }

  const handleSendProposal = (proposal: Proposal) => {
    toast({
      title: "Proposta enviada",
      description: `Proposta enviada para ${proposal.client}`,
    })

    // Update proposal status if it was draft
    if (proposal.status === "Rascunho") {
      setProposals((prev) => prev.map((p) => (p.id === proposal.id ? { ...p, status: "Enviada" } : p)))
    }
  }

  const filteredProposals = proposals.filter((proposal) => {
    const matchesSearch =
      proposal.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
      proposal.property.toLowerCase().includes(searchTerm.toLowerCase()) ||
      proposal.agent.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || proposal.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <div className="flex flex-1 flex-col gap-4 p-4">
      <Header
        title="Gestão de Propostas"
        breadcrumbs={[{ label: "CRM", href: "/admin/crm" }, { label: "Propostas" }]}
      />

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar propostas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-[300px] pl-8"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos</SelectItem>
              <SelectItem value="Enviada">Enviada</SelectItem>
              <SelectItem value="Aceita">Aceita</SelectItem>
              <SelectItem value="Rejeitada">Rejeitada</SelectItem>
              <SelectItem value="Negociando">Negociando</SelectItem>
              <SelectItem value="Expirada">Expirada</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Nova Proposta
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Criar Nova Proposta</DialogTitle>
              <DialogDescription>Preencha as informações da proposta</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="client" className="text-right">
                  Cliente
                </Label>
                <Select>
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Selecione um cliente" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">Carlos Oliveira</SelectItem>
                    <SelectItem value="2">Lucia Ferreira</SelectItem>
                    <SelectItem value="3">Roberto Lima</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="property" className="text-right">
                  Imóvel
                </Label>
                <Select>
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Selecione um imóvel" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">Residencial Jardim Paulista</SelectItem>
                    <SelectItem value="2">Villa Copacabana</SelectItem>
                    <SelectItem value="3">Condomínio Alphaville</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="proposedPrice" className="text-right">
                  Valor Proposto
                </Label>
                <Input id="proposedPrice" placeholder="R$ 0,00" className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="validUntil" className="text-right">
                  Válida até
                </Label>
                <Input id="validUntil" type="date" className="col-span-3" />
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
              <Button>Criar Proposta</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total de Propostas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{proposals.length}</div>
            <p className="text-xs text-muted-foreground">Este mês</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Aceitas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {proposals.filter((p) => p.status === "Aceita").length}
            </div>
            <p className="text-xs text-muted-foreground">
              {Math.round((proposals.filter((p) => p.status === "Aceita").length / proposals.length) * 100)}% do total
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Em Negociação</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">
              {proposals.filter((p) => p.status === "Negociando").length}
            </div>
            <p className="text-xs text-muted-foreground">
              {Math.round((proposals.filter((p) => p.status === "Negociando").length / proposals.length) * 100)}% do
              total
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Valor Médio</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">R$ 750k</div>
            <p className="text-xs text-muted-foreground">+12% este mês</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Lista de Propostas</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Cliente</TableHead>
                <TableHead>Imóvel</TableHead>
                <TableHead>Valores</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Corretor</TableHead>
                <TableHead>Validade</TableHead>
                <TableHead>Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProposals.map((proposal) => (
                <TableRow key={proposal.id}>
                  <TableCell>
                    <div className="font-medium">{proposal.client}</div>
                  </TableCell>
                  <TableCell>
                    <div className="font-medium">{proposal.property}</div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium text-green-600">{proposal.proposedPrice}</div>
                      <div className="text-sm text-muted-foreground line-through">{proposal.originalPrice}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(proposal.status)}>{proposal.status}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <User className="h-3 w-3 text-muted-foreground" />
                      {proposal.agent}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3 text-muted-foreground" />
                      {proposal.validUntil}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleViewProposal(proposal)}
                        title="Visualizar"
                      >
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDownloadProposal(proposal)}
                        title="Download"
                      >
                        <Download className="h-3 w-3" />
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => handleSendProposal(proposal)} title="Enviar">
                        <Send className="h-3 w-3" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* View Proposal Dialog */}
      <Dialog open={viewProposalOpen} onOpenChange={setViewProposalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Detalhes da Proposta</DialogTitle>
            <DialogDescription>Informações completas da proposta</DialogDescription>
          </DialogHeader>
          {selectedProposal && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-500">Cliente</Label>
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4 text-gray-400" />
                    <span>{selectedProposal.client}</span>
                  </div>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-500">Status</Label>
                  <div>
                    <Badge className={getStatusColor(selectedProposal.status)}>{selectedProposal.status}</Badge>
                  </div>
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-500">Imóvel</Label>
                <div className="font-medium">{selectedProposal.property}</div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-500">Valor Original</Label>
                  <div className="text-lg font-medium line-through text-gray-500">{selectedProposal.originalPrice}</div>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-500">Valor Proposto</Label>
                  <div className="text-lg font-medium text-green-600">{selectedProposal.proposedPrice}</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-500">Data de Criação</Label>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-gray-400" />
                    <span>{new Date(selectedProposal.created).toLocaleDateString("pt-BR")}</span>
                  </div>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-500">Válida até</Label>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-gray-400" />
                    <span>{new Date(selectedProposal.validUntil).toLocaleDateString("pt-BR")}</span>
                  </div>
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-500">Corretor Responsável</Label>
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-gray-400" />
                  <span>{selectedProposal.agent}</span>
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-500">Documentos</Label>
                <div className="flex flex-wrap gap-2 mt-1">
                  {selectedProposal.documents.map((doc, index) => (
                    <Badge key={index} variant="outline" className="cursor-pointer hover:bg-gray-100">
                      {doc}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-500">Observações</Label>
                <div className="mt-1 p-3 bg-gray-50 rounded-md">{selectedProposal.notes || "Nenhuma observação"}</div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
