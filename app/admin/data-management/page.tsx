"use client"

import type React from "react"

import { useState } from "react"
import { Header } from "@/components/admin/header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { toast } from "@/components/ui/use-toast"
import { Plus, Edit, Trash2, Building2, MapPin, Star, Save } from "lucide-react"

interface Constructor {
  id: number
  name: string
  description: string
  phone: string
  email: string
  website: string
  active: boolean
}

interface Amenity {
  id: number
  name: string
  category: string
  icon: string
  active: boolean
}

interface Location {
  id: number
  city: string
  state: string
  neighborhood: string
  active: boolean
}

export default function DataManagementPage() {
  const [activeTab, setActiveTab] = useState("constructors")
  const [newConstructorOpen, setNewConstructorOpen] = useState(false)
  const [newAmenityOpen, setNewAmenityOpen] = useState(false)
  const [newLocationOpen, setNewLocationOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const [constructors, setConstructors] = useState<Constructor[]>([
    {
      id: 1,
      name: "Construtora ABC",
      description: "Especializada em empreendimentos residenciais de alto padrão",
      phone: "(11) 3333-3333",
      email: "contato@construtorabc.com.br",
      website: "www.construtorabc.com.br",
      active: true,
    },
    {
      id: 2,
      name: "Incorporadora XYZ",
      description: "Focada em lançamentos comerciais e residenciais",
      phone: "(11) 4444-4444",
      email: "vendas@incorporadoraxyz.com.br",
      website: "www.incorporadoraxyz.com.br",
      active: true,
    },
    {
      id: 3,
      name: "Construtora 123",
      description: "Construção civil e incorporação imobiliária",
      phone: "(11) 5555-5555",
      email: "info@construtora123.com.br",
      website: "www.construtora123.com.br",
      active: false,
    },
  ])

  const [amenities, setAmenities] = useState<Amenity[]>([
    { id: 1, name: "Piscina", category: "Lazer", icon: "🏊", active: true },
    { id: 2, name: "Academia", category: "Fitness", icon: "💪", active: true },
    { id: 3, name: "Quadra Poliesportiva", category: "Esportes", icon: "⚽", active: true },
    { id: 4, name: "Quadra de Tênis", category: "Esportes", icon: "🎾", active: true },
    { id: 5, name: "Sauna", category: "Bem-estar", icon: "🧖", active: true },
    { id: 6, name: "Espaço Gourmet", category: "Lazer", icon: "🍽️", active: true },
    { id: 7, name: "Playground", category: "Lazer", icon: "🎪", active: true },
    { id: 8, name: "Salão de Festas", category: "Lazer", icon: "🎉", active: true },
    { id: 9, name: "Churrasqueira", category: "Lazer", icon: "🔥", active: true },
    { id: 10, name: "Coworking", category: "Trabalho", icon: "💻", active: true },
    { id: 11, name: "Pet Place", category: "Pet", icon: "🐕", active: true },
    { id: 12, name: "Bicicletário", category: "Mobilidade", icon: "🚲", active: true },
    { id: 13, name: "Portaria 24h", category: "Segurança", icon: "🛡️", active: true },
    { id: 14, name: "Jardim", category: "Lazer", icon: "🌳", active: true },
    { id: 15, name: "Spa", category: "Bem-estar", icon: "💆", active: true },
  ])

  const [locations, setLocations] = useState<Location[]>([
    { id: 1, city: "São Paulo", state: "SP", neighborhood: "Vila Madalena", active: true },
    { id: 2, city: "São Paulo", state: "SP", neighborhood: "Pinheiros", active: true },
    { id: 3, city: "São Paulo", state: "SP", neighborhood: "Jardins", active: true },
    { id: 4, city: "Rio de Janeiro", state: "RJ", neighborhood: "Copacabana", active: true },
    { id: 5, city: "Rio de Janeiro", state: "RJ", neighborhood: "Ipanema", active: true },
    { id: 6, city: "Rio de Janeiro", state: "RJ", neighborhood: "Barra da Tijuca", active: true },
    { id: 7, city: "Belo Horizonte", state: "MG", neighborhood: "Savassi", active: true },
    { id: 8, city: "Belo Horizonte", state: "MG", neighborhood: "Funcionários", active: false },
  ])

  const handleToggleConstructor = (id: number) => {
    setConstructors((prev) => prev.map((c) => (c.id === id ? { ...c, active: !c.active } : c)))

    const constructor = constructors.find((c) => c.id === id)
    toast({
      title: constructor?.active ? "Construtora desativada" : "Construtora ativada",
      description: `${constructor?.name} foi ${constructor?.active ? "desativada" : "ativada"} com sucesso.`,
    })
  }

  const handleToggleAmenity = (id: number) => {
    setAmenities((prev) => prev.map((a) => (a.id === id ? { ...a, active: !a.active } : a)))

    const amenity = amenities.find((a) => a.id === id)
    toast({
      title: amenity?.active ? "Amenidade desativada" : "Amenidade ativada",
      description: `${amenity?.name} foi ${amenity?.active ? "desativada" : "ativada"} com sucesso.`,
    })
  }

  const handleToggleLocation = (id: number) => {
    setLocations((prev) => prev.map((l) => (l.id === id ? { ...l, active: !l.active } : l)))

    const location = locations.find((l) => l.id === id)
    toast({
      title: location?.active ? "Localização desativada" : "Localização ativada",
      description: `${location?.neighborhood} foi ${location?.active ? "desativada" : "ativada"} com sucesso.`,
    })
  }

  const handleCreateConstructor = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    toast({
      title: "Construtora criada",
      description: "Nova construtora foi adicionada com sucesso.",
    })

    setIsLoading(false)
    setNewConstructorOpen(false)
  }

  const handleCreateAmenity = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    toast({
      title: "Amenidade criada",
      description: "Nova amenidade foi adicionada com sucesso.",
    })

    setIsLoading(false)
    setNewAmenityOpen(false)
  }

  const handleCreateLocation = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    toast({
      title: "Localização criada",
      description: "Nova localização foi adicionada com sucesso.",
    })

    setIsLoading(false)
    setNewLocationOpen(false)
  }

  const getAmenitiesByCategory = () => {
    const categories = amenities.reduce(
      (acc, amenity) => {
        if (!acc[amenity.category]) {
          acc[amenity.category] = []
        }
        acc[amenity.category].push(amenity)
        return acc
      },
      {} as Record<string, Amenity[]>,
    )

    return categories
  }

  return (
    <div className="flex flex-1 flex-col gap-4 p-4">
      <Header
        title="Gestão de Dados Padrões"
        breadcrumbs={[{ label: "Sistema", href: "/admin/system" }, { label: "Dados Padrões" }]}
      />

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Dados Padrões</h2>
          <p className="text-muted-foreground">
            Gerencie construtoras, amenidades e localizações para facilitar o cadastro de imóveis
          </p>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1">
        <TabsList className="grid w-full grid-cols-3 max-w-[600px]">
          <TabsTrigger value="constructors">Construtoras ({constructors.length})</TabsTrigger>
          <TabsTrigger value="amenities">Destaques ({amenities.length})</TabsTrigger>
          <TabsTrigger value="locations">Localizações ({locations.length})</TabsTrigger>
        </TabsList>

        {/* Construtoras Tab */}
        <TabsContent value="constructors" className="mt-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Construtoras</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Gerencie as construtoras disponíveis para os lançamentos
                </p>
              </div>
              <Dialog open={newConstructorOpen} onOpenChange={setNewConstructorOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Nova Construtora
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[500px]">
                  <DialogHeader>
                    <DialogTitle>Adicionar Construtora</DialogTitle>
                    <DialogDescription>Preencha as informações da nova construtora</DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleCreateConstructor} className="space-y-4">
                    <div>
                      <Label htmlFor="constructor-name">Nome da Construtora</Label>
                      <Input id="constructor-name" placeholder="Ex: Construtora ABC" required />
                    </div>
                    <div>
                      <Label htmlFor="constructor-description">Descrição</Label>
                      <Textarea id="constructor-description" placeholder="Breve descrição da construtora..." rows={3} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="constructor-phone">Telefone</Label>
                        <Input id="constructor-phone" placeholder="(11) 3333-3333" />
                      </div>
                      <div>
                        <Label htmlFor="constructor-email">Email</Label>
                        <Input id="constructor-email" type="email" placeholder="contato@construtora.com" />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="constructor-website">Website</Label>
                      <Input id="constructor-website" placeholder="www.construtora.com.br" />
                    </div>
                    <div className="flex justify-end gap-2">
                      <Button type="button" variant="outline" onClick={() => setNewConstructorOpen(false)}>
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
                            Salvar
                          </>
                        )}
                      </Button>
                    </div>
                  </form>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Construtora</TableHead>
                    <TableHead>Contato</TableHead>
                    <TableHead>Website</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {constructors.map((constructor) => (
                    <TableRow key={constructor.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium flex items-center gap-2">
                            <Building2 className="h-4 w-4 text-muted-foreground" />
                            {constructor.name}
                          </div>
                          <div className="text-sm text-muted-foreground">{constructor.description}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="text-sm">{constructor.phone}</div>
                          <div className="text-sm text-muted-foreground">{constructor.email}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">{constructor.website}</div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Switch
                            checked={constructor.active}
                            onCheckedChange={() => handleToggleConstructor(constructor.id)}
                          />
                          <Badge variant={constructor.active ? "default" : "secondary"}>
                            {constructor.active ? "Ativo" : "Inativo"}
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button variant="outline" size="sm">
                            <Edit className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Trash2 className="h-3 w-3" />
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

        {/* Amenidades Tab */}
        <TabsContent value="amenities" className="mt-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Destaques e Amenidades</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Gerencie os destaques disponíveis para os empreendimentos
                </p>
              </div>
              <Dialog open={newAmenityOpen} onOpenChange={setNewAmenityOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Nova Amenidade
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[400px]">
                  <DialogHeader>
                    <DialogTitle>Adicionar Amenidade</DialogTitle>
                    <DialogDescription>Preencha as informações da nova amenidade</DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleCreateAmenity} className="space-y-4">
                    <div>
                      <Label htmlFor="amenity-name">Nome da Amenidade</Label>
                      <Input id="amenity-name" placeholder="Ex: Piscina" required />
                    </div>
                    <div>
                      <Label htmlFor="amenity-category">Categoria</Label>
                      <Input id="amenity-category" placeholder="Ex: Lazer" required />
                    </div>
                    <div>
                      <Label htmlFor="amenity-icon">Ícone (Emoji)</Label>
                      <Input id="amenity-icon" placeholder="🏊" maxLength={2} />
                    </div>
                    <div className="flex justify-end gap-2">
                      <Button type="button" variant="outline" onClick={() => setNewAmenityOpen(false)}>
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
                            Salvar
                          </>
                        )}
                      </Button>
                    </div>
                  </form>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {Object.entries(getAmenitiesByCategory()).map(([category, categoryAmenities]) => (
                  <div key={category}>
                    <h3 className="text-lg font-medium mb-3 flex items-center gap-2">
                      <Star className="h-4 w-4" />
                      {category}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                      {categoryAmenities.map((amenity) => (
                        <Card key={amenity.id} className="p-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <span className="text-2xl">{amenity.icon}</span>
                              <div>
                                <div className="font-medium">{amenity.name}</div>
                                <div className="text-sm text-muted-foreground">{amenity.category}</div>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <Switch
                                checked={amenity.active}
                                onCheckedChange={() => handleToggleAmenity(amenity.id)}
                              />
                              <Badge variant={amenity.active ? "default" : "secondary"} className="text-xs">
                                {amenity.active ? "Ativo" : "Inativo"}
                              </Badge>
                            </div>
                          </div>
                        </Card>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Localizações Tab */}
        <TabsContent value="locations" className="mt-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Localizações</CardTitle>
                <p className="text-sm text-muted-foreground">Gerencie cidades, estados e bairros disponíveis</p>
              </div>
              <Dialog open={newLocationOpen} onOpenChange={setNewLocationOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Nova Localização
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[400px]">
                  <DialogHeader>
                    <DialogTitle>Adicionar Localização</DialogTitle>
                    <DialogDescription>Preencha as informações da nova localização</DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleCreateLocation} className="space-y-4">
                    <div>
                      <Label htmlFor="location-city">Cidade</Label>
                      <Input id="location-city" placeholder="Ex: São Paulo" required />
                    </div>
                    <div>
                      <Label htmlFor="location-state">Estado</Label>
                      <Input id="location-state" placeholder="Ex: SP" maxLength={2} required />
                    </div>
                    <div>
                      <Label htmlFor="location-neighborhood">Bairro</Label>
                      <Input id="location-neighborhood" placeholder="Ex: Vila Madalena" required />
                    </div>
                    <div className="flex justify-end gap-2">
                      <Button type="button" variant="outline" onClick={() => setNewLocationOpen(false)}>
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
                            Salvar
                          </>
                        )}
                      </Button>
                    </div>
                  </form>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Localização</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {locations.map((location) => (
                    <TableRow key={location.id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <div className="font-medium">{location.neighborhood}</div>
                            <div className="text-sm text-muted-foreground">{location.city}</div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{location.state}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Switch checked={location.active} onCheckedChange={() => handleToggleLocation(location.id)} />
                          <Badge variant={location.active ? "default" : "secondary"}>
                            {location.active ? "Ativo" : "Inativo"}
                          </Badge>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button variant="outline" size="sm">
                            <Edit className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Trash2 className="h-3 w-3" />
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
