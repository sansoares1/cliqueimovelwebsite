"use client"

import { useState } from "react"
import { Header } from "@/components/admin/header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  Save,
  Upload,
  User,
  Building2,
  Bell,
  Shield,
  Camera,
  Key,
  Users,
  SettingsIcon,
  Trash2,
  Plus,
} from "lucide-react"

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile")

  const [profileData, setProfileData] = useState({
    name: "Admin User",
    email: "admin@cliqueimovel.com",
    phone: "(11) 99999-9999",
    role: "Administrador",
    avatar: "/placeholder.svg?height=100&width=100",
  })

  const [companyData, setCompanyData] = useState({
    name: "cliqueimovel.com",
    description: "Plataforma imobiliária líder no mercado brasileiro",
    address: "Rua Augusta, 123 - São Paulo, SP",
    phone: "(11) 3456-7890",
    email: "contato@cliqueimovel.com",
    website: "https://cliqueimovel.com",
    logo: "/placeholder.svg?height=100&width=100",
  })

  const [notifications, setNotifications] = useState({
    emailNewLead: true,
    emailNewVisit: true,
    emailNewContract: false,
    pushNewLead: true,
    pushNewVisit: false,
    pushNewContract: true,
    smsReminders: false,
    weeklyReport: true,
  })

  const [security, setSecurity] = useState({
    twoFactorAuth: false,
    sessionTimeout: "30",
    passwordExpiry: "90",
    loginAttempts: "5",
  })

  const users = [
    {
      id: 1,
      name: "Pedro Silva",
      email: "pedro@cliqueimovel.com",
      role: "Corretor",
      status: "Ativo",
      lastLogin: "2024-01-16",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      id: 2,
      name: "Ana Santos",
      email: "ana@cliqueimovel.com",
      role: "Corretor",
      status: "Ativo",
      lastLogin: "2024-01-15",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      id: 3,
      name: "Carlos Mendes",
      email: "carlos@cliqueimovel.com",
      role: "Gerente",
      status: "Ativo",
      lastLogin: "2024-01-16",
      avatar: "/placeholder.svg?height=40&width=40",
    },
  ]

  const handleSave = (section: string) => {
    console.log(`Saving ${section} settings`)
    // Implementar lógica de salvamento
  }

  return (
    <div className="flex flex-1 flex-col gap-4 p-4">
      <Header title="Configurações" breadcrumbs={[{ label: "Configurações" }]} />

      <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="profile" className="flex items-center gap-2">
            <User className="h-4 w-4" />
            Perfil
          </TabsTrigger>
          <TabsTrigger value="company" className="flex items-center gap-2">
            <Building2 className="h-4 w-4" />
            Empresa
          </TabsTrigger>
          <TabsTrigger value="notifications" className="flex items-center gap-2">
            <Bell className="h-4 w-4" />
            Notificações
          </TabsTrigger>
          <TabsTrigger value="security" className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            Segurança
          </TabsTrigger>
          <TabsTrigger value="users" className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            Usuários
          </TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="mt-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Informações Pessoais</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4">
                  <Avatar className="h-20 w-20">
                    <AvatarImage src={profileData.avatar || "/placeholder.svg"} alt={profileData.name} />
                    <AvatarFallback>AU</AvatarFallback>
                  </Avatar>
                  <div>
                    <Button variant="outline" size="sm">
                      <Camera className="mr-2 h-4 w-4" />
                      Alterar Foto
                    </Button>
                    <p className="text-sm text-muted-foreground mt-1">JPG, PNG até 2MB</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Nome Completo</Label>
                    <Input
                      id="name"
                      value={profileData.name}
                      onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="role">Cargo</Label>
                    <Input
                      id="role"
                      value={profileData.role}
                      onChange={(e) => setProfileData({ ...profileData, role: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={profileData.email}
                    onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                  />
                </div>

                <div>
                  <Label htmlFor="phone">Telefone</Label>
                  <Input
                    id="phone"
                    value={profileData.phone}
                    onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                  />
                </div>

                <Button onClick={() => handleSave("profile")}>
                  <Save className="mr-2 h-4 w-4" />
                  Salvar Alterações
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Alterar Senha</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="currentPassword">Senha Atual</Label>
                  <Input id="currentPassword" type="password" />
                </div>

                <div>
                  <Label htmlFor="newPassword">Nova Senha</Label>
                  <Input id="newPassword" type="password" />
                </div>

                <div>
                  <Label htmlFor="confirmPassword">Confirmar Nova Senha</Label>
                  <Input id="confirmPassword" type="password" />
                </div>

                <div className="text-sm text-muted-foreground">
                  <p>A senha deve conter:</p>
                  <ul className="list-disc list-inside mt-1 space-y-1">
                    <li>Pelo menos 8 caracteres</li>
                    <li>Uma letra maiúscula</li>
                    <li>Uma letra minúscula</li>
                    <li>Um número</li>
                    <li>Um caractere especial</li>
                  </ul>
                </div>

                <Button>
                  <Key className="mr-2 h-4 w-4" />
                  Alterar Senha
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="company" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Informações da Empresa</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-4">
                <Avatar className="h-20 w-20">
                  <AvatarImage src={companyData.logo || "/placeholder.svg"} alt={companyData.name} />
                  <AvatarFallback>CI</AvatarFallback>
                </Avatar>
                <div>
                  <Button variant="outline" size="sm">
                    <Upload className="mr-2 h-4 w-4" />
                    Alterar Logo
                  </Button>
                  <p className="text-sm text-muted-foreground mt-1">PNG, SVG até 1MB</p>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <Label htmlFor="companyName">Nome da Empresa</Label>
                  <Input
                    id="companyName"
                    value={companyData.name}
                    onChange={(e) => setCompanyData({ ...companyData, name: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="website">Website</Label>
                  <Input
                    id="website"
                    value={companyData.website}
                    onChange={(e) => setCompanyData({ ...companyData, website: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="description">Descrição</Label>
                <Textarea
                  id="description"
                  value={companyData.description}
                  onChange={(e) => setCompanyData({ ...companyData, description: e.target.value })}
                  rows={3}
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <Label htmlFor="companyEmail">Email</Label>
                  <Input
                    id="companyEmail"
                    type="email"
                    value={companyData.email}
                    onChange={(e) => setCompanyData({ ...companyData, email: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="companyPhone">Telefone</Label>
                  <Input
                    id="companyPhone"
                    value={companyData.phone}
                    onChange={(e) => setCompanyData({ ...companyData, phone: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="address">Endereço</Label>
                <Input
                  id="address"
                  value={companyData.address}
                  onChange={(e) => setCompanyData({ ...companyData, address: e.target.value })}
                />
              </div>

              <Button onClick={() => handleSave("company")}>
                <Save className="mr-2 h-4 w-4" />
                Salvar Alterações
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="mt-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Notificações por Email</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Novos Leads</Label>
                    <p className="text-sm text-muted-foreground">Receber email quando um novo lead for capturado</p>
                  </div>
                  <Switch
                    checked={notifications.emailNewLead}
                    onCheckedChange={(checked) => setNotifications({ ...notifications, emailNewLead: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Visitas Agendadas</Label>
                    <p className="text-sm text-muted-foreground">Receber email quando uma visita for agendada</p>
                  </div>
                  <Switch
                    checked={notifications.emailNewVisit}
                    onCheckedChange={(checked) => setNotifications({ ...notifications, emailNewVisit: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Novos Contratos</Label>
                    <p className="text-sm text-muted-foreground">Receber email quando um contrato for assinado</p>
                  </div>
                  <Switch
                    checked={notifications.emailNewContract}
                    onCheckedChange={(checked) => setNotifications({ ...notifications, emailNewContract: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Relatório Semanal</Label>
                    <p className="text-sm text-muted-foreground">Receber resumo semanal de atividades</p>
                  </div>
                  <Switch
                    checked={notifications.weeklyReport}
                    onCheckedChange={(checked) => setNotifications({ ...notifications, weeklyReport: checked })}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Notificações Push</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Novos Leads</Label>
                    <p className="text-sm text-muted-foreground">Notificação instantânea no navegador</p>
                  </div>
                  <Switch
                    checked={notifications.pushNewLead}
                    onCheckedChange={(checked) => setNotifications({ ...notifications, pushNewLead: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Visitas Agendadas</Label>
                    <p className="text-sm text-muted-foreground">Notificação quando uma visita for agendada</p>
                  </div>
                  <Switch
                    checked={notifications.pushNewVisit}
                    onCheckedChange={(checked) => setNotifications({ ...notifications, pushNewVisit: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Novos Contratos</Label>
                    <p className="text-sm text-muted-foreground">Notificação quando um contrato for assinado</p>
                  </div>
                  <Switch
                    checked={notifications.pushNewContract}
                    onCheckedChange={(checked) => setNotifications({ ...notifications, pushNewContract: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Lembretes por SMS</Label>
                    <p className="text-sm text-muted-foreground">Receber lembretes importantes por SMS</p>
                  </div>
                  <Switch
                    checked={notifications.smsReminders}
                    onCheckedChange={(checked) => setNotifications({ ...notifications, smsReminders: checked })}
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-6">
            <Button onClick={() => handleSave("notifications")}>
              <Save className="mr-2 h-4 w-4" />
              Salvar Preferências
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="security" className="mt-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Autenticação</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Autenticação de Dois Fatores</Label>
                    <p className="text-sm text-muted-foreground">Adicionar uma camada extra de segurança</p>
                  </div>
                  <Switch
                    checked={security.twoFactorAuth}
                    onCheckedChange={(checked) => setSecurity({ ...security, twoFactorAuth: checked })}
                  />
                </div>

                <div>
                  <Label htmlFor="sessionTimeout">Timeout de Sessão (minutos)</Label>
                  <Select
                    value={security.sessionTimeout}
                    onValueChange={(value) => setSecurity({ ...security, sessionTimeout: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="15">15 minutos</SelectItem>
                      <SelectItem value="30">30 minutos</SelectItem>
                      <SelectItem value="60">1 hora</SelectItem>
                      <SelectItem value="120">2 horas</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="loginAttempts">Tentativas de Login</Label>
                  <Select
                    value={security.loginAttempts}
                    onValueChange={(value) => setSecurity({ ...security, loginAttempts: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="3">3 tentativas</SelectItem>
                      <SelectItem value="5">5 tentativas</SelectItem>
                      <SelectItem value="10">10 tentativas</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Políticas de Senha</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="passwordExpiry">Expiração de Senha (dias)</Label>
                  <Select
                    value={security.passwordExpiry}
                    onValueChange={(value) => setSecurity({ ...security, passwordExpiry: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="30">30 dias</SelectItem>
                      <SelectItem value="60">60 dias</SelectItem>
                      <SelectItem value="90">90 dias</SelectItem>
                      <SelectItem value="never">Nunca</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Requisitos de Senha</Label>
                  <div className="text-sm text-muted-foreground space-y-1">
                    <p>✓ Mínimo 8 caracteres</p>
                    <p>✓ Pelo menos uma letra maiúscula</p>
                    <p>✓ Pelo menos uma letra minúscula</p>
                    <p>✓ Pelo menos um número</p>
                    <p>✓ Pelo menos um caractere especial</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-6">
            <Button onClick={() => handleSave("security")}>
              <Save className="mr-2 h-4 w-4" />
              Salvar Configurações
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="users" className="mt-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Gerenciamento de Usuários</CardTitle>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Adicionar Usuário
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {users.map((user) => (
                  <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                        <AvatarFallback>
                          {user.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{user.name}</div>
                        <div className="text-sm text-muted-foreground">{user.email}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge variant="outline">{user.role}</Badge>
                      <Badge
                        className={user.status === "Ativo" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}
                      >
                        {user.status}
                      </Badge>
                      <div className="text-sm text-muted-foreground">
                        Último login: {new Date(user.lastLogin).toLocaleDateString("pt-BR")}
                      </div>
                      <div className="flex items-center gap-1">
                        <Button variant="outline" size="sm">
                          <SettingsIcon className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
