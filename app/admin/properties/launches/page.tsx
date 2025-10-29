"use client"
import { useState, useCallback } from "react"
import type React from "react"

import { useRouter } from "next/navigation"
import { Header } from "@/components/admin/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Plus, Eye, Edit, Users, Calendar, Building2, Table, Save, Upload, Download, Trash2, X } from "lucide-react"

interface LaunchImage {
  id: string
  url: string
  name: string
  size: number
  uploadDate: string
}

interface Developer {
  id: number
  name: string
  active: boolean
}

interface Amenity {
  id: number
  name: string
  icon: string
  category: string
  active: boolean
}

export default function LaunchesPage() {
  const router = useRouter()
  const [newLaunchOpen, setNewLaunchOpen] = useState(false)
  const [viewDialogOpen, setViewDialogOpen] = useState(false)
  const [selectedLaunch, setSelectedLaunch] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [uploadedImages, setUploadedImages] = useState<LaunchImage[]>([])
  const [isDragOver, setIsDragOver] = useState(false)
  const [selectedAmenities, setSelectedAmenities] = useState<number[]>([])

  // Mock data from data management
  const [developers] = useState<Developer[]>([
    { id: 1, name: "Construtora ABC", active: true },
    { id: 2, name: "Construtora XYZ", active: true },
    { id: 3, name: "Incorporadora Premium", active: true },
  ])

  const [amenities] = useState<Amenity[]>([
    { id: 1, name: "Piscina", icon: "🏊", category: "Lazer", active: true },
    { id: 2, name: "Academia", icon: "💪", category: "Fitness", active: true },
    { id: 3, name: "Playground", icon: "🎪", category: "Infantil", active: true },
    { id: 4, name: "Quadra Poliesportiva", icon: "⚽", category: "Esportes", active: true },
    { id: 5, name: "Quadra de Tênis", icon: "🎾", category: "Esportes", active: true },
    { id: 6, name: "Sauna", icon: "🧖", category: "Bem-estar", active: true },
    { id: 7, name: "Espaço Gourmet", icon: "🍽️", category: "Lazer", active: true },
    { id: 8, name: "Salão de Festas", icon: "🎉", category: "Eventos", active: true },
    { id: 9, name: "Coworking", icon: "💻", category: "Trabalho", active: true },
    { id: 10, name: "Pet Place", icon: "🐕", category: "Pet", active: true },
    { id: 11, name: "Bike Space", icon: "🚲", category: "Mobilidade", active: true },
    { id: 12, name: "Rooftop", icon: "🏙️", category: "Lazer", active: true },
  ])

  const launches = [
    {
      id: 1,
      name: "Residencial Vista Verde",
      location: "Alphaville, Barueri - SP",
      developer: "Construtora ABC",
      launchDate: "2024-03-15",
      deliveryDate: "2026-12-31",
      totalUnits: 120,
      soldUnits: 45,
      availableUnits: 75,
      priceRange: "€ 450.000 - € 850.000",
      status: "Pré-lançamento",
      progress: 15,
      leads: 89,
      visits: 34,
      description: "Empreendimento residencial com área de lazer completa e localização privilegiada.",
      amenities: ["Piscina", "Academia", "Playground", "Salão de Festas"],
      mainImage: "/luxury-residential-facade.png",
      images: [
        {
          id: "1",
          url: "/luxury-residential-facade.png",
          name: "Fachada Principal",
          size: 2048000,
          uploadDate: "2024-01-15",
        },
        {
          id: "2",
          url: "/rooftop-pool-deck.png",
          name: "Área de Lazer",
          size: 1856000,
          uploadDate: "2024-01-15",
        },
        {
          id: "3",
          url: "/fitness-center-gym.png",
          name: "Academia",
          size: 2304000,
          uploadDate: "2024-01-15",
        },
        {
          id: "4",
          url: "/modern-lobby.png",
          name: "Lobby",
          size: 1792000,
          uploadDate: "2024-01-15",
        },
      ],
    },
    {
      id: 2,
      name: "Condomínio Jardim das Flores",
      location: "Vila Madalena, São Paulo - SP",
      developer: "Construtora XYZ",
      launchDate: "2024-02-01",
      deliveryDate: "2025-08-31",
      totalUnits: 80,
      soldUnits: 65,
      availableUnits: 15,
      priceRange: "€ 650.000 - € 1.200.000",
      status: "Lançamento",
      progress: 75,
      leads: 156,
      visits: 89,
      description: "Apartamentos modernos no coração da Vila Madalena com acabamento de luxo.",
      amenities: ["Rooftop", "Coworking", "Pet Place", "Bike Space"],
      mainImage: "/gated-community-houses.png",
      images: [
        {
          id: "5",
          url: "/gated-community-houses.png",
          name: "Vista Geral",
          size: 2048000,
          uploadDate: "2024-02-01",
        },
        {
          id: "6",
          url: "/private-club-pool.png",
          name: "Clube Privativo",
          size: 1856000,
          uploadDate: "2024-02-01",
        },
        {
          id: "7",
          url: "/landscaped-gardens.png",
          name: "Jardins",
          size: 2304000,
          uploadDate: "2024-02-01",
        },
      ],
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Pré-lançamento":
        return "bg-blue-100 text-blue-800"
      case "Lançamento":
        return "bg-green-100 text-green-800"
      case "Em Construção":
        return "bg-yellow-100 text-yellow-800"
      case "Entregue":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const handleFileSelect = (files: FileList | null) => {
    if (!files) return

    const newImages: LaunchImage[] = []

    Array.from(files).forEach((file) => {
      if (file.type.startsWith("image/") && file.size <= 10 * 1024 * 1024) {
        const id = Math.random().toString(36).substr(2, 9)
        const url = URL.createObjectURL(file)

        newImages.push({
          id,
          url,
          name: file.name,
          size: file.size,
          uploadDate: new Date().toISOString().split("T")[0],
        })
      }
    })

    setUploadedImages((prev) => [...prev, ...newImages].slice(0, 20))
  }

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFileSelect(e.target.files)
  }

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
    handleFileSelect(e.dataTransfer.files)
  }, [])

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
  }, [])

  const removeImage = (id: string) => {
    setUploadedImages((prev) => {
      const updated = prev.filter((img) => img.id !== id)
      const imageToRemove = prev.find((img) => img.id === id)
      if (imageToRemove && imageToRemove.url.startsWith("blob:")) {
        URL.revokeObjectURL(imageToRemove.url)
      }
      return updated
    })
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  const toggleAmenity = (amenityId: number) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenityId) ? prev.filter((id) => id !== amenityId) : [...prev, amenityId],
    )
  }

  const handleNewLaunch = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setIsLoading(false)
    setNewLaunchOpen(false)
    setUploadedImages([])
    setSelectedAmenities([])
  }

  const handleViewLaunch = (launch: any) => {
    setSelectedLaunch(launch)
    setViewDialogOpen(true)
  }

  const handleEditLaunch = (launchId: number) => {
    router.push(`/admin/properties/launches/${launchId}/edit`)
  }

  const handleSalesTable = (launchId: number) => {
    router.push(`/admin/properties/launches/${launchId}/sales`)
  }

  const handleDownloadImage = (image: LaunchImage, launchName: string) => {
    const link = document.createElement("a")
    link.href = image.url
    link.download = `${launchName.replace(/\s+/g, "_")}_${image.name}`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleDeleteImage = (launch: any, imageId: string) => {
    // In a real app, this would make an API call
    console.log(`Deleting image ${imageId} from launch ${launch.id}`)
    setSelectedLaunch((prev: any) => ({
      ...prev,
      images: prev.images.filter((img: LaunchImage) => img.id !== imageId),
    }))
  }

  // Group amenities by category
  const amenitiesByCategory = amenities
    .filter((amenity) => amenity.active)
    .reduce(
      (acc, amenity) => {
        if (!acc[amenity.category]) {
          acc[amenity.category] = []
        }
        acc[amenity.category].push(amenity)
        return acc
      },
      {} as Record<string, Amenity[]>,
    )

  return (
    <div className="flex flex-1 flex-col min-h-0">
      <Header
        title="Lançamentos"
        breadcrumbs={[
          { label: "Admin", href: "/admin" },
          { label: "Imóveis", href: "/admin/properties" },
          { label: "Lançamentos" },
        ]}
      />

      <div className="flex-1 space-y-4 p-4 overflow-auto">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Lançamentos</h2>
            <p className="text-muted-foreground">Gerencie todos os lançamentos imobiliários</p>
          </div>
          <Dialog open={newLaunchOpen} onOpenChange={setNewLaunchOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Novo Lançamento
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Novo Lançamento</DialogTitle>
                <DialogDescription>Cadastre um novo empreendimento</DialogDescription>
              </DialogHeader>
              <form onSubmit={handleNewLaunch} className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="launch-name">Nome do Empreendimento</Label>
                    <Input id="launch-name" placeholder="Ex: Residencial Vista Verde" required />
                  </div>
                  <div>
                    <Label htmlFor="developer">Construtora</Label>
                    <Select required>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione a construtora" />
                      </SelectTrigger>
                      <SelectContent>
                        {developers
                          .filter((dev) => dev.active)
                          .map((developer) => (
                            <SelectItem key={developer.id} value={developer.name}>
                              {developer.name}
                            </SelectItem>
                          ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label htmlFor="launch-location">Localização</Label>
                  <Input id="launch-location" placeholder="Bairro, Cidade - Estado" required />
                </div>
                <div>
                  <Label htmlFor="launch-description">Descrição</Label>
                  <Textarea id="launch-description" placeholder="Descreva o empreendimento..." rows={3} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="launch-date">Data de Lançamento</Label>
                    <Input id="launch-date" type="date" required />
                  </div>
                  <div>
                    <Label htmlFor="delivery-date">Previsão de Entrega</Label>
                    <Input id="delivery-date" type="date" required />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="total-units">Total de Unidades</Label>
                    <Input id="total-units" type="number" placeholder="0" min="1" required />
                  </div>
                  <div>
                    <Label htmlFor="min-price">Preço Mínimo</Label>
                    <Input id="min-price" type="number" placeholder="0" min="0" />
                  </div>
                  <div>
                    <Label htmlFor="max-price">Preço Máximo</Label>
                    <Input id="max-price" type="number" placeholder="0" min="0" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="status">Status</Label>
                  <Select required>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione o status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pre-lancamento">Pré-lançamento</SelectItem>
                      <SelectItem value="lancamento">Lançamento</SelectItem>
                      <SelectItem value="em-construcao">Em Construção</SelectItem>
                      <SelectItem value="entregue">Entregue</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Amenities Section */}
                <div className="space-y-4">
                  <Label>Destaques do Empreendimento</Label>
                  {Object.entries(amenitiesByCategory).map(([category, categoryAmenities]) => (
                    <div key={category}>
                      <h4 className="font-medium text-sm text-muted-foreground mb-3">{category.toUpperCase()}</h4>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                        {categoryAmenities.map((amenity) => (
                          <Button
                            key={amenity.id}
                            type="button"
                            variant={selectedAmenities.includes(amenity.id) ? "default" : "outline"}
                            size="sm"
                            onClick={() => toggleAmenity(amenity.id)}
                            className="justify-start h-auto p-3"
                          >
                            <span className="mr-2">{amenity.icon}</span>
                            <span className="text-xs">{amenity.name}</span>
                          </Button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Images Upload Section */}
                <div className="space-y-4">
                  <Label>Imagens do Empreendimento</Label>
                  <div
                    className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
                      isDragOver ? "border-blue-500 bg-blue-50" : "border-gray-300"
                    }`}
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                  >
                    <Upload className="mx-auto h-12 w-12 text-gray-400" />
                    <div className="mt-4">
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handleFileInputChange}
                        className="hidden"
                        id="launch-image-upload"
                      />
                      <Button variant="outline" type="button" asChild>
                        <label htmlFor="launch-image-upload" className="cursor-pointer">
                          <Upload className="mr-2 h-4 w-4" />
                          Selecionar Imagens
                        </label>
                      </Button>
                    </div>
                    <p className="mt-2 text-sm text-gray-500">Arraste e solte imagens aqui ou clique para selecionar</p>
                    <p className="text-xs text-gray-400">PNG, JPG, GIF até 10MB cada. Máximo 20 imagens.</p>
                  </div>

                  {uploadedImages.length > 0 && (
                    <div className="space-y-4">
                      <h4 className="font-medium">Imagens Selecionadas ({uploadedImages.length}/20)</h4>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {uploadedImages.map((image) => (
                          <div key={image.id} className="relative group">
                            <div className="aspect-square rounded-lg overflow-hidden bg-gray-100">
                              <img
                                src={image.url || "/placeholder.svg"}
                                alt={image.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <Button
                              type="button"
                              variant="destructive"
                              size="sm"
                              className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                              onClick={() => removeImage(image.id)}
                            >
                              <X className="h-3 w-3" />
                            </Button>
                            <div className="mt-1 text-xs text-gray-500 truncate">{image.name}</div>
                            <div className="text-xs text-gray-400">{formatFileSize(image.size)}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex justify-end gap-2">
                  <Button type="button" variant="outline" onClick={() => setNewLaunchOpen(false)}>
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
                        Salvar Lançamento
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
              <CardTitle className="text-sm font-medium">Total de Lançamentos</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">8</div>
              <p className="text-xs text-muted-foreground">+2 este trimestre</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Unidades Vendidas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">234</div>
              <p className="text-xs text-muted-foreground">68% do total</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Leads Gerados</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">1,245</div>
              <p className="text-xs text-muted-foreground">+15% este mês</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Receita Total</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">€ 45.2M</div>
              <p className="text-xs text-muted-foreground">+22% este ano</p>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          {launches.map((launch) => (
            <Card key={launch.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex gap-4 flex-1">
                    {/* Launch Main Image */}
                    <div className="w-24 h-24 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                      <img
                        src={launch.mainImage || "/placeholder.svg?height=96&width=96"}
                        alt={launch.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-xl">{launch.name}</CardTitle>
                      <CardDescription className="mt-1">
                        {launch.location} • {launch.developer}
                      </CardDescription>
                    </div>
                  </div>
                  <Badge className={getStatusColor(launch.status)}>{launch.status}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                  <div className="space-y-3">
                    <h4 className="font-medium text-sm text-muted-foreground">CRONOGRAMA</h4>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="h-3 w-3" />
                        <span>Lançamento: {new Date(launch.launchDate).toLocaleDateString("pt-BR")}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Building2 className="h-3 w-3" />
                        <span>Entrega: {new Date(launch.deliveryDate).toLocaleDateString("pt-BR")}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-medium text-sm text-muted-foreground">UNIDADES</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Vendidas</span>
                        <span className="font-medium text-green-600">{launch.soldUnits}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Disponíveis</span>
                        <span className="font-medium">{launch.availableUnits}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Total</span>
                        <span className="font-medium">{launch.totalUnits}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-medium text-sm text-muted-foreground">PERFORMANCE</h4>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <Users className="h-3 w-3" />
                        <span>{launch.leads} leads</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Eye className="h-3 w-3" />
                        <span>{launch.visits} visitas</span>
                      </div>
                      <div className="text-sm">
                        <span>Faixa: {launch.priceRange}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-medium text-sm text-muted-foreground">PROGRESSO DE VENDAS</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Vendido</span>
                        <span className="font-medium">{launch.progress}%</span>
                      </div>
                      <Progress value={launch.progress} className="h-2" />
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" onClick={() => handleViewLaunch(launch)}>
                          <Eye className="h-3 w-3 mr-1" />
                          Ver
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleEditLaunch(launch.id)}>
                          <Edit className="h-3 w-3 mr-1" />
                          Editar
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleSalesTable(launch.id)}>
                          <Table className="h-3 w-3 mr-1" />
                          Tabela
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View Launch Dialog */}
        <Dialog open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
          <DialogContent className="max-w-5xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{selectedLaunch?.name}</DialogTitle>
              <DialogDescription>Detalhes completos do lançamento</DialogDescription>
            </DialogHeader>
            {selectedLaunch && (
              <div className="space-y-6">
                {/* Launch Images Gallery */}
                <div>
                  <h4 className="font-medium text-sm text-muted-foreground mb-3">GALERIA DE IMAGENS</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {selectedLaunch.images?.map((image: LaunchImage, index: number) => (
                      <div key={image.id} className="relative group">
                        <div className="aspect-square rounded-lg overflow-hidden bg-gray-100">
                          <img
                            src={image.url || "/placeholder.svg"}
                            alt={`${selectedLaunch.name} - ${image.name}`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                          <Button
                            size="sm"
                            variant="secondary"
                            onClick={() => handleDownloadImage(image, selectedLaunch.name)}
                          >
                            <Download className="h-3 w-3" />
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => handleDeleteImage(selectedLaunch, image.id)}
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                        <div className="mt-1 text-xs text-gray-500 truncate">{image.name}</div>
                        <div className="text-xs text-gray-400">{formatFileSize(image.size)}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium text-sm text-muted-foreground mb-3">INFORMAÇÕES GERAIS</h4>
                    <div className="space-y-2 text-sm">
                      <div>
                        <span className="font-medium">Construtora:</span> {selectedLaunch.developer}
                      </div>
                      <div>
                        <span className="font-medium">Localização:</span> {selectedLaunch.location}
                      </div>
                      <div>
                        <span className="font-medium">Status:</span> {selectedLaunch.status}
                      </div>
                      <div>
                        <span className="font-medium">Faixa de Preço:</span> {selectedLaunch.priceRange}
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium text-sm text-muted-foreground mb-3">CRONOGRAMA</h4>
                    <div className="space-y-2 text-sm">
                      <div>
                        <span className="font-medium">Lançamento:</span>{" "}
                        {new Date(selectedLaunch.launchDate).toLocaleDateString("pt-BR")}
                      </div>
                      <div>
                        <span className="font-medium">Entrega:</span>{" "}
                        {new Date(selectedLaunch.deliveryDate).toLocaleDateString("pt-BR")}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-6">
                  <div>
                    <h4 className="font-medium text-sm text-muted-foreground mb-3">UNIDADES</h4>
                    <div className="space-y-2 text-sm">
                      <div>
                        <span className="font-medium">Total:</span> {selectedLaunch.totalUnits}
                      </div>
                      <div>
                        <span className="font-medium text-green-600">Vendidas:</span> {selectedLaunch.soldUnits}
                      </div>
                      <div>
                        <span className="font-medium">Disponíveis:</span> {selectedLaunch.availableUnits}
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium text-sm text-muted-foreground mb-3">MARKETING</h4>
                    <div className="space-y-2 text-sm">
                      <div>
                        <span className="font-medium">Leads:</span> {selectedLaunch.leads}
                      </div>
                      <div>
                        <span className="font-medium">Visitas:</span> {selectedLaunch.visits}
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium text-sm text-muted-foreground mb-3">PROGRESSO</h4>
                    <div className="space-y-2">
                      <div className="text-sm">
                        <span className="font-medium">Vendas:</span> {selectedLaunch.progress}%
                      </div>
                      <Progress value={selectedLaunch.progress} className="h-2" />
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-sm text-muted-foreground mb-3">DESCRIÇÃO</h4>
                  <p className="text-sm">{selectedLaunch.description}</p>
                </div>

                <div>
                  <h4 className="font-medium text-sm text-muted-foreground mb-3">COMODIDADES</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedLaunch.amenities?.map((amenity: string, index: number) => (
                      <Badge key={index} variant="secondary">
                        {amenity}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
