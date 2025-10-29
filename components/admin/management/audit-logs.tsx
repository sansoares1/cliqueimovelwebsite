"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"
import {
  Search,
  Download,
  CalendarIcon,
  User,
  Database,
  FileText,
  Settings,
  Trash2,
  Edit,
  Plus,
  AlertTriangle,
  CheckCircle,
  XCircle,
} from "lucide-react"
import { format } from "date-fns"
import { ptBR } from "date-fns/locale"

interface AuditLog {
  id: number
  timestamp: string
  user: {
    id: number
    name: string
    email: string
    avatar?: string
  }
  action: string
  resource: string
  resourceId?: string
  details: string
  ipAddress: string
  userAgent: string
  status: "success" | "warning" | "error"
  severity: "low" | "medium" | "high" | "critical"
}

export function AuditLogs() {
  const [searchTerm, setSearchTerm] = useState("")
  const [actionFilter, setActionFilter] = useState("all")
  const [resourceFilter, setResourceFilter] = useState("all")
  const [severityFilter, setSeverityFilter] = useState("all")
  const [dateRange, setDateRange] = useState<{ from?: Date; to?: Date }>({})

  const auditLogs: AuditLog[] = [
    {
      id: 1,
      timestamp: "2024-01-16T15:30:00Z",
      user: {
        id: 1,
        name: "Maria Oliveira",
        email: "maria@cliqueimovel.com",
        avatar: "/placeholder.svg?height=32&width=32",
      },
      action: "DELETE",
      resource: "User",
      resourceId: "user_123",
      details: "Usuário 'João Silva' foi removido do sistema",
      ipAddress: "192.168.1.100",
      userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      status: "success",
      severity: "high",
    },
    {
      id: 2,
      timestamp: "2024-01-16T14:45:00Z",
      user: {
        id: 2,
        name: "Pedro Silva",
        email: "pedro@cliqueimovel.com",
        avatar: "/placeholder.svg?height=32&width=32",
      },
      action: "UPDATE",
      resource: "Property",
      resourceId: "prop_456",
      details: "Propriedade 'Apartamento Vila Madalena' foi atualizada",
      ipAddress: "192.168.1.101",
      userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36",
      status: "success",
      severity: "medium",
    },
    {
      id: 3,
      timestamp: "2024-01-16T13:20:00Z",
      user: {
        id: 3,
        name: "Ana Santos",
        email: "ana@cliqueimovel.com",
        avatar: "/placeholder.svg?height=32&width=32",
      },
      action: "LOGIN_FAILED",
      resource: "Authentication",
      details: "Tentativa de login falhada - senha incorreta",
      ipAddress: "203.0.113.45",
      userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15",
      status: "error",
      severity: "medium",
    },
    {
      id: 4,
      timestamp: "2024-01-16T12:15:00Z",
      user: {
        id: 1,
        name: "Maria Oliveira",
        email: "maria@cliqueimovel.com",
        avatar: "/placeholder.svg?height=32&width=32",
      },
      action: "CREATE",
      resource: "Contract",
      resourceId: "contract_789",
      details: "Novo contrato criado para cliente 'Carlos Lima'",
      ipAddress: "192.168.1.100",
      userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
      status: "success",
      severity: "low",
    },
    {
      id: 5,
      timestamp: "2024-01-16T11:30:00Z",
      user: {
        id: 4,
        name: "Carlos Mendes",
        email: "carlos@cliqueimovel.com",
        avatar: "/placeholder.svg?height=32&width=32",
      },
      action: "EXPORT",
      resource: "Report",
      details: "Relatório de vendas exportado",
      ipAddress: "192.168.1.102",
      userAgent: "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36",
      status: "success",
      severity: "low",
    },
    {
      id: 6,
      timestamp: "2024-01-16T10:45:00Z",
      user: {
        id: 2,
        name: "Pedro Silva",
        email: "pedro@cliqueimovel.com",
        avatar: "/placeholder.svg?height=32&width=32",
      },
      action: "SYSTEM_CONFIG",
      resource: "Settings",
      details: "Configurações de email SMTP atualizadas",
      ipAddress: "192.168.1.101",
      userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36",
      status: "warning",
      severity: "high",
    },
  ]

  const actions = ["CREATE", "UPDATE", "DELETE", "LOGIN", "LOGIN_FAILED", "EXPORT", "SYSTEM_CONFIG"]
  const resources = ["User", "Property", "Contract", "Lead", "Authentication", "Report", "Settings"]
  const severities = ["low", "medium", "high", "critical"]

  const getActionColor = (action: string) => {
    switch (action) {
      case "CREATE":
        return "bg-green-100 text-green-800"
      case "UPDATE":
        return "bg-blue-100 text-blue-800"
      case "DELETE":
        return "bg-red-100 text-red-800"
      case "LOGIN":
        return "bg-purple-100 text-purple-800"
      case "LOGIN_FAILED":
        return "bg-red-100 text-red-800"
      case "EXPORT":
        return "bg-yellow-100 text-yellow-800"
      case "SYSTEM_CONFIG":
        return "bg-orange-100 text-orange-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "success":
        return "bg-green-100 text-green-800"
      case "warning":
        return "bg-yellow-100 text-yellow-800"
      case "error":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "low":
        return "bg-gray-100 text-gray-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "high":
        return "bg-orange-100 text-orange-800"
      case "critical":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getActionIcon = (action: string) => {
    switch (action) {
      case "CREATE":
        return <Plus className="h-3 w-3" />
      case "UPDATE":
        return <Edit className="h-3 w-3" />
      case "DELETE":
        return <Trash2 className="h-3 w-3" />
      case "LOGIN":
        return <User className="h-3 w-3" />
      case "LOGIN_FAILED":
        return <XCircle className="h-3 w-3" />
      case "EXPORT":
        return <Download className="h-3 w-3" />
      case "SYSTEM_CONFIG":
        return <Settings className="h-3 w-3" />
      default:
        return <FileText className="h-3 w-3" />
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "success":
        return <CheckCircle className="h-3 w-3" />
      case "warning":
        return <AlertTriangle className="h-3 w-3" />
      case "error":
        return <XCircle className="h-3 w-3" />
      default:
        return <FileText className="h-3 w-3" />
    }
  }

  const filteredLogs = auditLogs.filter((log) => {
    const matchesSearch =
      log.user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.details.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.resource.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesAction = actionFilter === "all" || log.action === actionFilter
    const matchesResource = resourceFilter === "all" || log.resource === resourceFilter
    const matchesSeverity = severityFilter === "all" || log.severity === severityFilter
    return matchesSearch && matchesAction && matchesResource && matchesSeverity
  })

  const exportLogs = () => {
    console.log("Exporting audit logs...")
    // Implement export logic
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Logs de Auditoria</h2>
          <p className="text-muted-foreground">Monitore todas as atividades e alterações do sistema</p>
        </div>
        <Button onClick={exportLogs}>
          <Download className="mr-2 h-4 w-4" />
          Exportar Logs
        </Button>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4 flex-wrap">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar logs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-8"
          />
        </div>

        <Select value={actionFilter} onValueChange={setActionFilter}>
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="Ação" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas as Ações</SelectItem>
            {actions.map((action) => (
              <SelectItem key={action} value={action}>
                {action}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={resourceFilter} onValueChange={setResourceFilter}>
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="Recurso" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos os Recursos</SelectItem>
            {resources.map((resource) => (
              <SelectItem key={resource} value={resource}>
                {resource}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={severityFilter} onValueChange={setSeverityFilter}>
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="Severidade" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas</SelectItem>
            {severities.map((severity) => (
              <SelectItem key={severity} value={severity}>
                {severity.charAt(0).toUpperCase() + severity.slice(1)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" className={cn("w-[240px] justify-start text-left font-normal")}>
              <CalendarIcon className="mr-2 h-4 w-4" />
              {dateRange?.from ? (
                dateRange.to ? (
                  <>
                    {format(dateRange.from, "LLL dd, y", { locale: ptBR })} -{" "}
                    {format(dateRange.to, "LLL dd, y", { locale: ptBR })}
                  </>
                ) : (
                  format(dateRange.from, "LLL dd, y", { locale: ptBR })
                )
              ) : (
                <span>Selecionar período</span>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              initialFocus
              mode="range"
              defaultMonth={dateRange?.from}
              selected={dateRange}
              onSelect={setDateRange}
              numberOfMonths={2}
            />
          </PopoverContent>
        </Popover>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total de Logs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{filteredLogs.length}</div>
            <p className="text-xs text-muted-foreground">Últimas 24 horas</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Ações Críticas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {filteredLogs.filter((log) => log.severity === "critical").length}
            </div>
            <p className="text-xs text-muted-foreground">Requer atenção</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Falhas de Login</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">
              {filteredLogs.filter((log) => log.action === "LOGIN_FAILED").length}
            </div>
            <p className="text-xs text-muted-foreground">Últimas 24 horas</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Usuários Ativos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {new Set(filteredLogs.map((log) => log.user.id)).size}
            </div>
            <p className="text-xs text-muted-foreground">Usuários únicos</p>
          </CardContent>
        </Card>
      </div>

      {/* Audit Logs Table */}
      <Card>
        <CardHeader>
          <CardTitle>Registro de Atividades ({filteredLogs.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Timestamp</TableHead>
                <TableHead>Usuário</TableHead>
                <TableHead>Ação</TableHead>
                <TableHead>Recurso</TableHead>
                <TableHead>Detalhes</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Severidade</TableHead>
                <TableHead>IP</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLogs.map((log) => (
                <TableRow key={log.id}>
                  <TableCell>
                    <div className="text-sm">
                      {format(new Date(log.timestamp), "dd/MM/yyyy HH:mm:ss", { locale: ptBR })}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={log.user.avatar || "/placeholder.svg"} alt={log.user.name} />
                        <AvatarFallback>
                          {log.user.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium text-sm">{log.user.name}</div>
                        <div className="text-xs text-muted-foreground">{log.user.email}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={`${getActionColor(log.action)} flex items-center gap-1 w-fit`}>
                      {getActionIcon(log.action)}
                      {log.action}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Database className="h-3 w-3 text-muted-foreground" />
                      <span className="text-sm">{log.resource}</span>
                      {log.resourceId && <span className="text-xs text-muted-foreground">#{log.resourceId}</span>}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="max-w-xs truncate text-sm" title={log.details}>
                      {log.details}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={`${getStatusColor(log.status)} flex items-center gap-1 w-fit`}>
                      {getStatusIcon(log.status)}
                      {log.status === "success" ? "Sucesso" : log.status === "warning" ? "Aviso" : "Erro"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge className={getSeverityColor(log.severity)}>
                      {log.severity.charAt(0).toUpperCase() + log.severity.slice(1)}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm font-mono">{log.ipAddress}</div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
