"use client"

import { useState } from "react"
import { Header } from "@/components/admin/header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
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
import {
  Plus,
  Search,
  FileText,
  Download,
  Eye,
  Edit,
  MoreHorizontal,
  Calendar,
  DollarSign,
  User,
  CheckCircle,
  Clock,
  AlertCircle,
  XCircle,
  Printer,
} from "lucide-react"

export default function ContractsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [activeTab, setActiveTab] = useState("active")

  const contracts = [
    {
      id: 1,
      contractNumber: "CTR-2024-001",
      client: "Carlos Oliveira",
      property: "Residencial Jardim Paulista",
      propertyAddress: "Rua Augusta, 123 - São Paulo, SP",
      value: "R$ 820.000",
      type: "Compra e Venda",
      status: "Assinado",
      signDate: "2024-01-15",
      deliveryDate: "2024-03-15",
      progress: 75,
      agent: "Pedro Silva",
      documents: ["Contrato", "Escritura", "IPTU", "Certidões"],
      paymentMethod: "Financiamento",
      installments: 12,
      nextPayment: "2024-02-15",
    },
    {
      id: 2,
      contractNumber: "CTR-2024-002",
      client: "Lucia Ferreira",
      property: "Villa Copacabana",
      propertyAddress: "Av. Atlântica, 456 - Rio de Janeiro, RJ",
      value: "R$ 1.150.000",
      type: "Compra e Venda",
      status: "Em análise",
      signDate: "2024-01-12",
      deliveryDate: "2024-04-12",
      progress: 25,
      agent: "Ana Santos",
      documents: ["Contrato", "Proposta"],
      paymentMethod: "À vista",
      installments: 1,
      nextPayment: "2024-04-12",
    },
    {
      id: 3,
      contractNumber: "CTR-2024-003",
      client: "Roberto Lima",
      property: "Condomínio Alphaville",
      propertyAddress: "Alameda dos Anjos, 789 - Barueri, SP",
      value: "R$ 600.000",
      type: "Locação",
      status: "Ativo",
      signDate: "2024-01-10",
      deliveryDate: "2024-01-25",
      progress: 100,
      agent: "Carlos Mendes",
      documents: ["Contrato de Locação", "Fiador", "Seguro"],
      paymentMethod: "Mensal",
      installments: 12,
      nextPayment: "2024-02-10",
    },
    {
      id: 4,
      contractNumber: "CTR-2024-004",
      client: "Marina Costa",
      property: "Edifício Central Plaza",
      propertyAddress: "Rua da Bahia, 321 - Belo Horizonte, MG",
      value: "R$ 430.000",
      type: "Compra e Venda",
      status: "Cancelado",
      signDate: "2024-01-08",
      deliveryDate: "",
      progress: 0,
      agent: "Pedro Silva",
      documents: ["Proposta"],
      paymentMethod: "Financiamento",
      installments: 0,
      nextPayment: "",
    },
    {
      id: 5,
      contractNumber: "CTR-2024-005",
      client: "João Silva",
      property: "Residencial Jardim Paulista",
      propertyAddress: "Rua Augusta, 123 - São Paulo, SP",
      value: "R$ 750.000",
      type: "Compra e Venda",
      status: "Pendente",
      signDate: "",
      deliveryDate: "",
      progress: 10,
      agent: "Ana Santos",
      documents: ["Proposta", "Documentos Pessoais"],
      paymentMethod: "Financiamento",
      installments: 0,
      nextPayment: "",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Assinado":
        return "bg-green-100 text-green-800"
      case "Ativo":
        return "bg-blue-100 text-blue-800"
      case "Em análise":
        return "bg-yellow-100 text-yellow-800"
      case "Pendente":
        return "bg-orange-100 text-orange-800"
      case "Cancelado":
        return "bg-red-100 text-red-800"
      case "Finalizado":
        return "bg-purple-100 text-purple-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Assinado":
        return <CheckCircle className="h-3 w-3" />
      case "Ativo":
        return <CheckCircle className="h-3 w-3" />
      case "Em análise":
        return <Clock className="h-3 w-3" />
      case "Pendente":
        return <AlertCircle className="h-3 w-3" />
      case "Cancelado":
        return <XCircle className="h-3 w-3" />
      case "Finalizado":
        return <CheckCircle className="h-3 w-3" />
      default:
        return <AlertCircle className="h-3 w-3" />
    }
  }

  const getProgressColor = (progress: number) => {
    if (progress >= 80) return "bg-green-500"
    if (progress >= 50) return "bg-yellow-500"
    if (progress >= 25) return "bg-blue-500"
    return "bg-gray-300"
  }

  const filteredContracts = contracts.filter((contract) => {
    const matchesSearch =
      contract.contractNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contract.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contract.property.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === "all" || contract.status === statusFilter

    return matchesSearch && matchesStatus
  })

  const activeContracts = filteredContracts.filter(
    (c) => c.status === "Assinado" || c.status === "Ativo" || c.status === "Em análise",
  )

  const pendingContracts = filteredContracts.filter((c) => c.status === "Pendente")

  const completedContracts = filteredContracts.filter((c) => c.status === "Finalizado" || c.status === "Cancelado")

  return (
    <div className="flex flex-1 flex-col gap-4 p-4">
      <Header
        title="Gestão de Contratos"
        breadcrumbs={[{ label: "CRM", href: "/admin/crm" }, { label: "Contratos" }]}
      />

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar contratos..."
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
              <SelectItem value="Assinado">Assinado</SelectItem>
              <SelectItem value="Ativo">Ativo</SelectItem>
              <SelectItem value="Em análise">Em análise</SelectItem>
              <SelectItem value="Pendente">Pendente</SelectItem>
              <SelectItem value="Cancelado">Cancelado</SelectItem>
              <SelectItem value="Finalizado">Finalizado</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Novo Contrato
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Criar Novo Contrato</DialogTitle>
              <DialogDescription>Preencha as informações do novo contrato</DialogDescription>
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
                <Label htmlFor="type" className="text-right">
                  Tipo
                </Label>
                <Select>
                  <SelectTrigger className="col-span-3">
                    <SelectValue placeholder="Tipo de contrato" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Compra e Venda">Compra e Venda</SelectItem>
                    <SelectItem value="Locação">Locação</SelectItem>
                    <SelectItem value="Permuta">Permuta</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="value" className="text-right">
                  Valor
                </Label>
                <Input id="value" placeholder="R$ 0,00" className="col-span-3" />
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
              <Button>Criar Contrato</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total de Contratos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">156</div>
            <p className="text-xs text-muted-foreground">+8 este mês</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Contratos Ativos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">89</div>
            <p className="text-xs text-muted-foreground">57% do total</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Valor Total</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">R$ 12.5M</div>
            <p className="text-xs text-muted-foreground">+15% este mês</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Taxa de Conversão</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">78%</div>
            <p className="text-xs text-muted-foreground">Proposta → Contrato</p>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1">
        <TabsList className="grid w-full grid-cols-3 max-w-[500px]">
          <TabsTrigger value="active">Ativos ({activeContracts.length})</TabsTrigger>
          <TabsTrigger value="pending">Pendentes ({pendingContracts.length})</TabsTrigger>
          <TabsTrigger value="completed">Finalizados ({completedContracts.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Contratos Ativos</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Contrato</TableHead>
                    <TableHead>Cliente</TableHead>
                    <TableHead>Imóvel</TableHead>
                    <TableHead>Valor</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Progresso</TableHead>
                    <TableHead>Próximo Pagamento</TableHead>
                    <TableHead>Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {activeContracts.map((contract) => (
                    <TableRow key={contract.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{contract.contractNumber}</div>
                          <div className="text-sm text-muted-foreground">{contract.type}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <User className="h-3 w-3 text-muted-foreground" />
                          {contract.client}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{contract.property}</div>
                          <div className="text-sm text-muted-foreground">{contract.propertyAddress}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="font-medium text-green-600">{contract.value}</div>
                        <div className="text-sm text-muted-foreground">{contract.paymentMethod}</div>
                      </TableCell>
                      <TableCell>
                        <Badge className={`${getStatusColor(contract.status)} flex items-center gap-1`}>
                          {getStatusIcon(contract.status)}
                          {contract.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="flex justify-between text-sm">
                            <span>Progresso</span>
                            <span>{contract.progress}%</span>
                          </div>
                          <Progress value={contract.progress} className="h-2" />
                        </div>
                      </TableCell>
                      <TableCell>
                        {contract.nextPayment && (
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3 text-muted-foreground" />
                            {new Date(contract.nextPayment).toLocaleDateString("pt-BR")}
                          </div>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button variant="outline" size="sm">
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Download className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Printer className="h-3 w-3" />
                          </Button>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" className="h-8 w-8 p-0">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>
                                <Edit className="mr-2 h-4 w-4" />
                                Editar
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <FileText className="mr-2 h-4 w-4" />
                                Adicionar Documento
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <DollarSign className="mr-2 h-4 w-4" />
                                Registrar Pagamento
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

        <TabsContent value="pending" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Contratos Pendentes</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Contrato</TableHead>
                    <TableHead>Cliente</TableHead>
                    <TableHead>Imóvel</TableHead>
                    <TableHead>Valor</TableHead>
                    <TableHead>Documentos</TableHead>
                    <TableHead>Corretor</TableHead>
                    <TableHead>Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pendingContracts.map((contract) => (
                    <TableRow key={contract.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{contract.contractNumber}</div>
                          <div className="text-sm text-muted-foreground">{contract.type}</div>
                        </div>
                      </TableCell>
                      <TableCell>{contract.client}</TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{contract.property}</div>
                          <div className="text-sm text-muted-foreground">{contract.propertyAddress}</div>
                        </div>
                      </TableCell>
                      <TableCell className="font-medium text-green-600">{contract.value}</TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {contract.documents.map((doc, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {doc}
                            </Badge>
                          ))}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <User className="h-3 w-3 text-muted-foreground" />
                          {contract.agent}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button variant="outline" size="sm">
                            <Edit className="h-3 w-3" />
                          </Button>
                          <Button size="sm">Aprovar</Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="completed" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Contratos Finalizados</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Contrato</TableHead>
                    <TableHead>Cliente</TableHead>
                    <TableHead>Imóvel</TableHead>
                    <TableHead>Valor</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Data de Conclusão</TableHead>
                    <TableHead>Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {completedContracts.map((contract) => (
                    <TableRow key={contract.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{contract.contractNumber}</div>
                          <div className="text-sm text-muted-foreground">{contract.type}</div>
                        </div>
                      </TableCell>
                      <TableCell>{contract.client}</TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{contract.property}</div>
                          <div className="text-sm text-muted-foreground">{contract.propertyAddress}</div>
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">{contract.value}</TableCell>
                      <TableCell>
                        <Badge className={`${getStatusColor(contract.status)} flex items-center gap-1`}>
                          {getStatusIcon(contract.status)}
                          {contract.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {contract.deliveryDate && (
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3 text-muted-foreground" />
                            {new Date(contract.deliveryDate).toLocaleDateString("pt-BR")}
                          </div>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button variant="outline" size="sm">
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Download className="h-3 w-3" />
                          </Button>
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
    </div>
  )
}
