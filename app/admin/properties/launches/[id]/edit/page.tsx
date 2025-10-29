"use client"

import type React from "react"
import { useState, useEffect, useCallback } from "react"
import { Header } from "@/components/admin/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Save, ArrowLeft, X, Upload, Download, Trash2 } from "lucide-react"
import { useRouter } from "next/navigation"

interface EditLaunchPageProps {
  params: {
    id: string
  }
}

interface LaunchImage {
  id: string
  url: string
  name: string
  size: number
  uploadDate: string
}

export default function EditLaunchPage({ params }: EditLaunchPageProps) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [launch, setLaunch] = useState<any>(null)
  const [amenities, setAmenities] = useState<string[]>([])
  const [newAmenity, setNewAmenity] = useState("")
  const [images, setImages] = useState<LaunchImage[]>([])
  const [isDragOver, setIsDragOver] = useState(false)

  // Mock launch data
  useEffect(() => {
    const mockLaunch = {
      id: params.id,
      name: "Residencial Vista Verde",
      location: "Alphaville, Barueri - SP",
      developer: "Construtora ABC",
      launchDate: "2024-03-15",
      deliveryDate: "2026-12-31",
      totalUnits: 120,
      minPrice: 450000,
      maxPrice: 850000,
      status: "pre-lancamento",
      description: "Empreendimento residencial com área de lazer completa e localização privilegiada.",
    }

    const mockAmenities = ["Piscina", "Academia", "Playground", "Salão de Festas", "Quadra Poliesportiva"]

    const mockImages: LaunchImage[] = [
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
    ]

    setLaunch(mockLaunch)
    setAmenities(mockAmenities)
    setImages(mockImages)
  }, [params.id])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setIsLoading(false)
    router.push("/admin/properties/launches")
  }

  const handleInputChange = (field: string, value: any) => {
    setLaunch((prev: any) => ({
      ...prev,
      [field]: value,
    }))
  }

  const addAmenity = () => {
    if (newAmenity.trim() && !amenities.includes(newAmenity.trim())) {
      setAmenities((prev) => [...prev, newAmenity.trim()])
      setNewAmenity("")
    }
  }

  const removeAmenity = (amenityToRemove: string) => {
    setAmenities((prev) => prev.filter((amenity) => amenity !== amenityToRemove))
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault()
      addAmenity()
    }
  }

  const handleFileSelect = (files: FileList | null) => {
    if (!files) return

    Array.from(files).forEach((file) => {
      if (file.type.startsWith("image/") && file.size <= 10 * 1024 * 1024) {
        const id = Math.random().toString(36).substr(2, 9)
        const url = URL.createObjectURL(file)

        const newImage: LaunchImage = {
          id,
          url,
          name: file.name,
          size: file.size,
          uploadDate: new Date().toISOString().split("T")[0],
        }

        setImages((prev) => [...prev, newImage])
      }
    })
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

  const handleDownloadImage = (image: LaunchImage) => {
    const link = document.createElement("a")
    link.href = image.url
    link.download = image.name
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleDeleteImage = (imageId: string) => {
    setImages((prev) => {
      const imageToRemove = prev.find((img) => img.id === imageId)
      if (imageToRemove && imageToRemove.url.startsWith("blob:")) {
        URL.revokeObjectURL(imageToRemove.url)
      }
      return prev.filter((img) => img.id !== imageId)
    })
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  if (!launch) {
    return (
      <div className="flex flex-1 flex-col min-h-0">
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-gray-300 border-t-gray-600 mx-auto mb-4" />
            <p>Carregando lançamento...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-1 flex-col min-h-0">
      <Header
        title="Editar Lançamento"
        breadcrumbs={[
          { label: "Admin", href: "/admin" },
          { label: "Imóveis", href: "/admin/properties" },
          { label: "Lançamentos", href: "/admin/properties/launches" },
          { label: "Editar Lançamento" },
        ]}
      />

      <div className="flex-1 space-y-6 p-4 overflow-auto">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Editar Lançamento</h2>
            <p className="text-muted-foreground">{launch.name}</p>
          </div>
          <Button variant="outline" onClick={() => router.back()}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Voltar
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Informações Básicas</CardTitle>
                <CardDescription>Dados principais do lançamento</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="launch-name">Nome do Empreendimento</Label>
                  <Input
                    id="launch-name"
                    value={launch.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="developer">Construtora</Label>
                  <Input
                    id="developer"
                    value={launch.developer}
                    onChange={(e) => handleInputChange("developer", e.target.value)}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="launch-location">Localização</Label>
                  <Input
                    id="launch-location"
                    value={launch.location}
                    onChange={(e) => handleInputChange("location", e.target.value)}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="status">Status</Label>
                  <Select value={launch.status} onValueChange={(value) => handleInputChange("status", value)} required>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pre-lancamento">Pré-lançamento</SelectItem>
                      <SelectItem value="lancamento">Lançamento</SelectItem>
                      <SelectItem value="em-construcao">Em Construção</SelectItem>
                      <SelectItem value="entregue">Entregue</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Cronograma e Unidades</CardTitle>
                <CardDescription>Datas e informações de unidades</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="launch-date">Data de Lançamento</Label>
                    <Input
                      id="launch-date"
                      type="date"
                      value={launch.launchDate}
                      onChange={(e) => handleInputChange("launchDate", e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="delivery-date">Previsão de Entrega</Label>
                    <Input
                      id="delivery-date"
                      type="date"
                      value={launch.deliveryDate}
                      onChange={(e) => handleInputChange("deliveryDate", e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="total-units">Total de Unidades</Label>
                  <Input
                    id="total-units"
                    type="number"
                    value={launch.totalUnits}
                    onChange={(e) => handleInputChange("totalUnits", Number.parseInt(e.target.value))}
                    min="1"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="min-price">Preço Mínimo</Label>
                    <Input
                      id="min-price"
                      type="number"
                      value={launch.minPrice}
                      onChange={(e) => handleInputChange("minPrice", Number.parseInt(e.target.value))}
                      min="0"
                    />
                  </div>
                  <div>
                    <Label htmlFor="max-price">Preço Máximo</Label>
                    <Input
                      id="max-price"
                      type="number"
                      value={launch.maxPrice}
                      onChange={(e) => handleInputChange("maxPrice", Number.parseInt(e.target.value))}
                      min="0"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Descrição</CardTitle>
              <CardDescription>Descrição detalhada do empreendimento</CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                value={launch.description}
                onChange={(e) => handleInputChange("description", e.target.value)}
                placeholder="Descreva o empreendimento, suas características e diferenciais..."
                rows={4}
              />
            </CardContent>
          </Card>

          {/* Images Section */}
          <Card>
            <CardHeader>
              <CardTitle>Imagens do Empreendimento</CardTitle>
              <CardDescription>Gerencie as fotos do lançamento (máximo 20 imagens, 10MB cada)</CardDescription>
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
                    id="launch-image-upload-edit"
                  />
                  <Button variant="outline" type="button" asChild>
                    <label htmlFor="launch-image-upload-edit" className="cursor-pointer">
                      <Upload className="mr-2 h-4 w-4" />
                      Adicionar Imagens
                    </label>
                  </Button>
                </div>
                <p className="mt-2 text-sm text-gray-500">Arraste e solte imagens aqui ou clique para selecionar</p>
                <p className="text-xs text-gray-400">PNG, JPG, GIF até 10MB cada. Máximo 20 imagens.</p>
              </div>

              {images.length > 0 && (
                <div className="space-y-4">
                  <h4 className="font-medium">Imagens do Lançamento ({images.length}/20)</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {images.map((image) => (
                      <div key={image.id} className="relative group">
                        <div className="aspect-square rounded-lg overflow-hidden bg-gray-100">
                          <img
                            src={image.url || "/placeholder.svg"}
                            alt={image.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                          <Button
                            type="button"
                            variant="secondary"
                            size="sm"
                            onClick={() => handleDownloadImage(image)}
                          >
                            <Download className="h-3 w-3" />
                          </Button>
                          <Button
                            type="button"
                            variant="destructive"
                            size="sm"
                            onClick={() => handleDeleteImage(image.id)}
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
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Comodidades</CardTitle>
              <CardDescription>Adicione as comodidades e diferenciais do empreendimento</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Input
                  placeholder="Digite uma comodidade..."
                  value={newAmenity}
                  onChange={(e) => setNewAmenity(e.target.value)}
                  onKeyPress={handleKeyPress}
                />
                <Button type="button" onClick={addAmenity} disabled={!newAmenity.trim()}>
                  Adicionar
                </Button>
              </div>
              {amenities.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {amenities.map((amenity, index) => (
                    <Badge key={index} variant="secondary" className="flex items-center gap-1">
                      {amenity}
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="h-auto p-0 ml-1"
                        onClick={() => removeAmenity(amenity)}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </Badge>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          <div className="flex justify-end gap-4">
            <Button type="button" variant="outline" onClick={() => router.back()}>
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
      </div>
    </div>
  )
}
