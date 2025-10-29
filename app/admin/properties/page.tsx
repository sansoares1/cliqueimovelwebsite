"use client"

import { CardDescription } from "@/components/ui/card"
import type React from "react"
import { useState, useCallback } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Plus, Search, Edit, Eye, MapPin, Download, Trash2, Upload, Save, X } from "lucide-react"
import {
  PORTUGUESE_DISTRICTS,
  LISBOA_CONCELHOS,
  PORTO_CONCELHOS,
  ENERGY_CERTIFICATES,
  formatEUR,
  formatPostalCode,
} from "@/lib/types/portugal"

interface UploadedImage {
  id: string
  file: File
  preview: string
  name: string
  size: number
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

export default function PropertiesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [viewDialogOpen, setViewDialogOpen] = useState(false)
  const [newPropertyOpen, setNewPropertyOpen] = useState(false)
  const [selectedProperty, setSelectedProperty] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>([])
  const [isDragOver, setIsDragOver] = useState(false)
  const [selectedAmenities, setSelectedAmenities] = useState<number[]>([])
  const [selectedDistrito, setSelectedDistrito] = useState<string>("")
  const router = useRouter()

  // Mock data
  const [developers] = useState<Developer[]>([
    { id: 1, name: "Construtora Portugal Prime", active: true },
    { id: 2, name: "Ibercon Construções", active: true },
    { id: 3, name: "Teixeira Duarte", active: true },
  ])

  const [amenities] = useState<Amenity[]>([
    { id: 1, name: "Piscina", icon: "🏊", category: "Lazer", active: true },
    { id: 2, name: "Ginásio", icon: "💪", category: "Fitness", active: true },
    { id: 3, name: "Parque Infantil", icon: "🎪", category: "Infantil", active: true },
    { id: 4, name: "Campo de Ténis", icon: "🎾", category: "Desporto", active: true },
    { id: 5, name: "Sauna", icon: "🧖", category: "Bem-estar", active: true },
    { id: 6, name: "Churrasqueira", icon: "🍖", category: "Lazer", active: true },
    { id: 7, name: "Salão de Festas", icon: "🎉", category: "Eventos", active: true },
    { id: 8, name: "Coworking", icon: "💻", category: "Trabalho", active: true },
    { id: 9, name: "Pet Place", icon: "🐕", category: "Animais", active: true },
    { id: 10, name: "Bicicletário", icon: "🚲", category: "Mobilidade", active: true },
    { id: 11, name: "Terraço", icon: "🏙️", category: "Lazer", active: true },
    { id: 12, name: "Portaria 24h", icon: "🛡️", category: "Segurança", active: true },
  ])

  const properties = [
    {
      id: 1,
      title: "Apartamento T3 Luxuoso no Parque das Nações",
      type: "Apartamento",
      price: 650000,
      location: "Parque das Nações, Lisboa",
      bedrooms: 3,
      bathrooms: 2,
      parking: 2,
      area: 120,
      status: "Disponível",
      featured: true,
      createdAt: "2024-01-15",
      description: "Apartamento luxuoso com vista rio, totalmente mobilado e equipado.",
      address: "Avenida Dom João II",
      number: "123",
      freguesia: "Parque das Nações",
      concelho: "Lisboa",
      distrito: "Lisboa",
      postalCode: "1990-094",
      energyCertificate: "A",
      imiAnnual: 850,
      condominiumFee: 150,
      images: [
        "/modern-apartment-living-room.png",
        "/modern-kitchen-island.png",
        "/city-view-bedroom.png",
        "/marble-bathroom.png",
      ],
    },
    {
      id: 2,
      title: "Moradia V4 Moderna em Cascais",
      type: "Moradia",
      price: 1200000,
      location: "Cascais, Lisboa",
      bedrooms: 4,
      bathrooms: 3,
      parking: 2,
      area: 250,
      status: "Vendido",
      featured: false,
      createdAt: "2024-01-14",
      description: "Moradia moderna em condomínio fechado com área de lazer completa.",
      address: "Rua das Flores",
      number: "45",
      concelho: "Cascais",
      distrito: "Lisboa",
      postalCode: "2750-345",
      energyCertificate: "A+",
      imiAnnual: 1500,
      condominiumFee: 200,
      images: [
        "/luxury-house-exterior-pool.png",
        "/spacious-living-room-fireplace.png",
        "/gourmet-kitchen-island.png",
        "/luxurious-master-suite.png",
      ],
    },
    {
      id: 3,
      title: "Penthouse T4 com Vista Mar",
      type: "Penthouse",
      price: 2500000,
      location: "Foz do Douro, Porto",
      bedrooms: 4,
      bathrooms: 4,
      parking: 3,
      area: 300,
      status: "Reservado",
      featured: true,
      createdAt: "2024-01-13",
      description: "Penthouse duplex com terraço privativo e vista panorâmica para o mar.",
      address: "Avenida do Brasil",
      number: "789",
      freguesia: "Foz do Douro",
      concelho: "Porto",
      distrito: "Porto",
      postalCode: "4150-154",
      energyCertificate: "A+",
      imiAnnual: 3200,
      condominiumFee: 400,
      images: [
        "/penthouse-terrace-city-view.png",
        "/modern-duplex-living.png",
        "/rooftop-barbecue.png",
        "/luxury-bathroom-bathtub.png",
      ],
    },
  ]

  const formatPrice = (price: number) => {
    return formatEUR(price)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Disponível":
        return "bg-green-100 text-green-800"
      case "Vendido":
        return "bg-red-100 text-red-800"
      case "Reservado":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const handleFileSelect = (files: FileList | null) => {
    if (!files) return

    const newImages: UploadedImage[] = []

    Array.from(files).forEach((file) => {
      if (file.type.startsWith("image/") && file.size <= 10 * 1024 * 1024) {
        const id = Math.random().toString(36).substr(2, 9)
        const preview = URL.createObjectURL(file)

        newImages.push({
          id,
          file,
          preview,
          name: file.name,
          size: file.size,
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
      if (imageToRemove) {
        URL.revokeObjectURL(imageToRemove.preview)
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

  const handleNewProperty = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    await new Promise((resolve) => setTimeout(resolve, 2000))

    setIsLoading(false)
    setNewPropertyOpen(false)
    setUploadedImages([])
    setSelectedAmenities([])
  }

  const handleViewProperty = (property: any) => {
    setSelectedProperty(property)
    setViewDialogOpen(true)
  }

  const handleEditProperty = (propertyId: number) => {
    router.push(`/admin/properties/${propertyId}/edit`)
  }

  const handleDownloadImage = (imageUrl: string, propertyTitle: string) => {
    const link = document.createElement("a")
    link.href = imageUrl
    link.download = `${propertyTitle.replace(/\s+/g, "_")}_${Date.now()}.jpg`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleDeleteImage = (propertyId: number, imageUrl: string) => {
    console.log(`Deleting image ${imageUrl} from property ${propertyId}`)
    setSelectedProperty((prev: any) => ({
      ...prev,
      images: prev.images.filter((img: string) => img !== imageUrl),
    }))
  }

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

  const getConcelhos = () => {
    if (selectedDistrito === "Lisboa") return LISBOA_CONCELHOS
    if (selectedDistrito === "Porto") return PORTO_CONCELHOS
    return []
  }

  return (
    <div className="flex flex-1 flex-col min-h-0">
      <div className="flex-1 space-y-4 p-4 overflow-auto">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Imóveis de Terceiros</h2>
            <p className="text-muted-foreground">Gerencie imóveis de proprietários terceiros</p>
          </div>
          <Dialog open={newPropertyOpen} onOpenChange={setNewPropertyOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Novo Imóvel
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Adicionar Novo Imóvel</DialogTitle>
                <DialogDescription>Preencha todas as informações do imóvel</DialogDescription>
              </DialogHeader>

              <form onSubmit={handleNewProperty} className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <Card>
                    <CardHeader>
                      <CardTitle>Informações Básicas</CardTitle>
                      <CardDescription>Dados principais do imóvel</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <Label htmlFor="title">Título do Anúncio</Label>
                        <Input id="title" placeholder="Ex: Apartamento T3 no Parque das Nações" required />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="type">Tipo</Label>
                          <Select required>
                            <SelectTrigger>
                              <SelectValue placeholder="Selecione o tipo" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="apartamento">Apartamento</SelectItem>
                              <SelectItem value="moradia">Moradia</SelectItem>
                              <SelectItem value="penthouse">Penthouse</SelectItem>
                              <SelectItem value="terreno">Terreno</SelectItem>
                              <SelectItem value="comercial">Comercial</SelectItem>
                              <SelectItem value="escritorio">Escritório</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="purpose">Finalidade</Label>
                          <Select required>
                            <SelectTrigger>
                              <SelectValue placeholder="Finalidade" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="venda">Venda</SelectItem>
                              <SelectItem value="arrendamento">Arrendamento</SelectItem>
                              <SelectItem value="ambos">Venda e Arrendamento</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="description">Descrição</Label>
                        <Textarea
                          id="description"
                          placeholder="Descreva o imóvel, suas características e diferenciais..."
                          rows={4}
                          required
                        />
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Localização</CardTitle>
                      <CardDescription>Morada do imóvel</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-3 gap-4">
                        <div className="col-span-2">
                          <Label htmlFor="address">Rua</Label>
                          <Input id="address" placeholder="Nome da rua" required />
                        </div>
                        <div>
                          <Label htmlFor="number">Número</Label>
                          <Input id="number" placeholder="123" required />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="complement">Complemento</Label>
                        <Input id="complement" placeholder="Andar, porta, etc." />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="distrito">Distrito</Label>
                          <Select required onValueChange={setSelectedDistrito}>
                            <SelectTrigger>
                              <SelectValue placeholder="Selecione o distrito" />
                            </SelectTrigger>
                            <SelectContent>
                              {PORTUGUESE_DISTRICTS.map((distrito) => (
                                <SelectItem key={distrito} value={distrito}>
                                  {distrito}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="concelho">Concelho</Label>
                          <Select required disabled={!selectedDistrito}>
                            <SelectTrigger>
                              <SelectValue placeholder="Selecione o concelho" />
                            </SelectTrigger>
                            <SelectContent>
                              {getConcelhos().map((concelho) => (
                                <SelectItem key={concelho} value={concelho}>
                                  {concelho}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="freguesia">Freguesia</Label>
                          <Input id="freguesia" placeholder="Nome da freguesia" />
                        </div>
                        <div>
                          <Label htmlFor="postalCode">Código Postal</Label>
                          <Input
                            id="postalCode"
                            placeholder="0000-000"
                            maxLength={8}
                            onChange={(e) => {
                              const formatted = formatPostalCode(e.target.value)
                              e.target.value = formatted
                            }}
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  <Card>
                    <CardHeader>
                      <CardTitle>Características</CardTitle>
                      <CardDescription>Detalhes técnicos do imóvel</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-3 gap-4">
                        <div>
                          <Label htmlFor="bedrooms">Quartos</Label>
                          <Input id="bedrooms" type="number" placeholder="0" min="0" />
                        </div>
                        <div>
                          <Label htmlFor="bathrooms">Casas de Banho</Label>
                          <Input id="bathrooms" type="number" placeholder="0" min="0" />
                        </div>
                        <div>
                          <Label htmlFor="parking">Lugares de Garagem</Label>
                          <Input id="parking" type="number" placeholder="0" min="0" />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="area">Área Total (m²)</Label>
                          <Input id="area" type="number" placeholder="0" min="0" required />
                        </div>
                        <div>
                          <Label htmlFor="built_area">Área Útil (m²)</Label>
                          <Input id="built_area" type="number" placeholder="0" min="0" />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="year_built">Ano de Construção</Label>
                          <Input id="year_built" type="number" placeholder="2024" min="1900" max="2024" />
                        </div>
                        <div>
                          <Label htmlFor="energy">Certificado Energético</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Selecione" />
                            </SelectTrigger>
                            <SelectContent>
                              {ENERGY_CERTIFICATES.map((cert) => (
                                <SelectItem key={cert} value={cert}>
                                  {cert}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Valores</CardTitle>
                      <CardDescription>Preços e custos do imóvel (€)</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <Label htmlFor="sale_price">Preço de Venda (€)</Label>
                        <Input id="sale_price" type="number" placeholder="0" min="0" />
                      </div>
                      <div>
                        <Label htmlFor="rent_price">Renda Mensal (€)</Label>
                        <Input id="rent_price" type="number" placeholder="0" min="0" />
                      </div>
                      <div>
                        <Label htmlFor="condo_fee">Condomínio (€/mês)</Label>
                        <Input id="condo_fee" type="number" placeholder="0" min="0" />
                      </div>
                      <div>
                        <Label htmlFor="imi">IMI Anual (€)</Label>
                        <Input id="imi" type="number" placeholder="0" min="0" />
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Comodidades</CardTitle>
                    <CardDescription>Selecione as comodidades disponíveis</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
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
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Imagens</CardTitle>
                    <CardDescription>Adicione fotos do imóvel (máximo 20 imagens, 10MB cada)</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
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
                          id="image-upload"
                        />
                        <Button variant="outline" type="button" asChild>
                          <label htmlFor="image-upload" className="cursor-pointer">
                            <Upload className="mr-2 h-4 w-4" />
                            Selecionar Imagens
                          </label>
                        </Button>
                      </div>
                      <p className="mt-2 text-sm text-gray-500">
                        Arraste e solte imagens aqui ou clique para selecionar
                      </p>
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
                                  src={image.preview || "/placeholder.svg"}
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
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Configurações</CardTitle>
                    <CardDescription>Opções de publicação e destaque</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Imóvel em Destaque</Label>
                        <p className="text-sm text-muted-foreground">Destacar este imóvel na página inicial</p>
                      </div>
                      <Switch />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Publicar Imediatamente</Label>
                        <p className="text-sm text-muted-foreground">Tornar o imóvel visível no site</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Aceitar Propostas Online</Label>
                        <p className="text-sm text-muted-foreground">Permitir que clientes enviem propostas</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </CardContent>
                </Card>

                <div className="flex justify-end gap-4">
                  <Button type="button" variant="outline" onClick={() => setNewPropertyOpen(false)}>
                    Cancelar
                  </Button>
                  <Button type="submit" disabled={isLoading}>
                    {isLoading ? (
                      <>
                        <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-gray-300 border-t-gray-600" />
                        A guardar...
                      </>
                    ) : (
                      <>
                        <Save className="mr-2 h-4 w-4" />
                        Guardar Imóvel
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
              <CardTitle className="text-sm font-medium">Total de Imóveis</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">247</div>
              <p className="text-xs text-muted-foreground">+12 este mês</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Disponíveis</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">189</div>
              <p className="text-xs text-muted-foreground">76% do total</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Vendidos</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">45</div>
              <p className="text-xs text-muted-foreground">18% do total</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Valor Médio</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">€750k</div>
              <p className="text-xs text-muted-foreground">+5% este mês</p>
            </CardContent>
          </Card>
        </div>

        <div className="flex items-center space-x-2">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Pesquisar imóveis..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-8"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Estado" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos</SelectItem>
              <SelectItem value="Disponível">Disponível</SelectItem>
              <SelectItem value="Vendido">Vendido</SelectItem>
              <SelectItem value="Reservado">Reservado</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Lista de Imóveis</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Imóvel</TableHead>
                  <TableHead>Tipo</TableHead>
                  <TableHead>Preço</TableHead>
                  <TableHead>Localização</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead>Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {properties.map((property) => (
                  <TableRow key={property.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-lg overflow-hidden bg-gray-100">
                          <img
                            src={property.images[0] || "/placeholder.svg?height=48&width=48"}
                            alt={property.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <div className="font-medium">{property.title}</div>
                          <div className="text-sm text-muted-foreground">{property.area}m²</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{property.type}</TableCell>
                    <TableCell className="font-medium">{formatPrice(property.price)}</TableCell>
                    <TableCell>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <MapPin className="h-3 w-3 mr-1" />
                        {property.location}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(property.status)}>{property.status}</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-1">
                        <Button variant="outline" size="sm" onClick={() => handleViewProperty(property)}>
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleEditProperty(property.id)}>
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

        <Dialog open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{selectedProperty?.title}</DialogTitle>
              <DialogDescription>Detalhes completos do imóvel</DialogDescription>
            </DialogHeader>
            {selectedProperty && (
              <div className="space-y-6">
                <div>
                  <h4 className="font-medium text-sm text-muted-foreground mb-3">IMAGENS DO IMÓVEL</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {selectedProperty.images?.map((image: string, index: number) => (
                      <div key={index} className="relative group">
                        <div className="aspect-square rounded-lg overflow-hidden bg-gray-100">
                          <img
                            src={image || "/placeholder.svg"}
                            alt={`${selectedProperty.title} - Imagem ${index + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                          <Button
                            size="sm"
                            variant="secondary"
                            onClick={() => handleDownloadImage(image, selectedProperty.title)}
                          >
                            <Download className="h-3 w-3" />
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => handleDeleteImage(selectedProperty.id, image)}
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium text-sm text-muted-foreground mb-2">INFORMAÇÕES BÁSICAS</h4>
                    <div className="space-y-2 text-sm">
                      <div>
                        <span className="font-medium">Tipo:</span> {selectedProperty.type}
                      </div>
                      <div>
                        <span className="font-medium">Preço:</span> {formatPrice(selectedProperty.price)}
                      </div>
                      <div>
                        <span className="font-medium">Área:</span> {selectedProperty.area}m²
                      </div>
                      <div>
                        <span className="font-medium">Estado:</span> {selectedProperty.status}
                      </div>
                      <div>
                        <span className="font-medium">Certificado Energético:</span>{" "}
                        {selectedProperty.energyCertificate}
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium text-sm text-muted-foreground mb-2">CARACTERÍSTICAS</h4>
                    <div className="space-y-2 text-sm">
                      <div>
                        <span className="font-medium">Quartos:</span> {selectedProperty.bedrooms}
                      </div>
                      <div>
                        <span className="font-medium">Casas de Banho:</span> {selectedProperty.bathrooms}
                      </div>
                      <div>
                        <span className="font-medium">Garagem:</span> {selectedProperty.parking}
                      </div>
                      <div>
                        <span className="font-medium">Destaque:</span> {selectedProperty.featured ? "Sim" : "Não"}
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-sm text-muted-foreground mb-2">LOCALIZAÇÃO</h4>
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="font-medium">Morada:</span> {selectedProperty.address}, {selectedProperty.number}
                    </div>
                    {selectedProperty.freguesia && (
                      <div>
                        <span className="font-medium">Freguesia:</span> {selectedProperty.freguesia}
                      </div>
                    )}
                    <div>
                      <span className="font-medium">Concelho:</span> {selectedProperty.concelho}
                    </div>
                    <div>
                      <span className="font-medium">Distrito:</span> {selectedProperty.distrito}
                    </div>
                    <div>
                      <span className="font-medium">Código Postal:</span> {selectedProperty.postalCode}
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-sm text-muted-foreground mb-2">CUSTOS</h4>
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="font-medium">Condomínio:</span> {formatEUR(selectedProperty.condominiumFee)}/mês
                    </div>
                    <div>
                      <span className="font-medium">IMI:</span> {formatEUR(selectedProperty.imiAnnual)}/ano
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-sm text-muted-foreground mb-2">DESCRIÇÃO</h4>
                  <p className="text-sm">{selectedProperty.description}</p>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
