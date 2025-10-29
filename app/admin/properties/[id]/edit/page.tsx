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
import { Switch } from "@/components/ui/switch"
import { Save, ArrowLeft, Upload, Download, Trash2 } from "lucide-react"
import { useRouter } from "next/navigation"

interface EditPropertyPageProps {
  params: {
    id: string
  }
}

interface PropertyImage {
  id: string
  url: string
  name: string
  size: number
  uploadDate: string
}

export default function EditPropertyPage({ params }: EditPropertyPageProps) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [property, setProperty] = useState<any>(null)
  const [images, setImages] = useState<PropertyImage[]>([])
  const [isDragOver, setIsDragOver] = useState(false)

  // Mock property data
  useEffect(() => {
    const mockProperty = {
      id: params.id,
      title: "Apartamento Luxuoso em Copacabana",
      type: "apartamento",
      purpose: "venda",
      description: "Apartamento luxuoso com vista para o mar, totalmente mobiliado e equipado.",
      address: "Rua Barata Ribeiro, 123",
      neighborhood: "Copacabana",
      city: "Rio de Janeiro",
      state: "RJ",
      zipcode: "22040-000",
      bedrooms: 3,
      bathrooms: 2,
      parking: 1,
      area: 120,
      builtArea: 100,
      floors: 1,
      yearBuilt: 2020,
      salePrice: 1200000,
      rentPrice: 0,
      condoFee: 800,
      imi: 2400,
      featured: true,
      published: true,
      acceptProposals: true,
      energyCertificate: "A",
    }

    const mockImages: PropertyImage[] = [
      {
        id: "1",
        url: "/modern-apartment-living-room.png",
        name: "Sala de Estar",
        size: 2048000,
        uploadDate: "2024-01-15",
      },
      {
        id: "2",
        url: "/modern-kitchen-island.png",
        name: "Cozinha Moderna",
        size: 1856000,
        uploadDate: "2024-01-15",
      },
      {
        id: "3",
        url: "/city-view-bedroom.png",
        name: "Quarto com Vista",
        size: 2304000,
        uploadDate: "2024-01-15",
      },
      {
        id: "4",
        url: "/marble-bathroom.png",
        name: "Banheiro de Mármore",
        size: 1792000,
        uploadDate: "2024-01-15",
      },
    ]

    setProperty(mockProperty)
    setImages(mockImages)
  }, [params.id])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setIsLoading(false)
    router.push("/admin/properties")
  }

  const handleInputChange = (field: string, value: any) => {
    setProperty((prev: any) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleFileSelect = (files: FileList | null) => {
    if (!files) return

    Array.from(files).forEach((file) => {
      if (file.type.startsWith("image/") && file.size <= 10 * 1024 * 1024) {
        const id = Math.random().toString(36).substr(2, 9)
        const url = URL.createObjectURL(file)

        const newImage: PropertyImage = {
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

  const handleDownloadImage = (image: PropertyImage) => {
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

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("pt-PT", {
      style: "currency",
      currency: "EUR",
    }).format(amount)
  }

  if (!property) {
    return (
      <div className="flex flex-1 flex-col min-h-0">
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-gray-300 border-t-gray-600 mx-auto mb-4" />
            <p>Carregando imóvel...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-1 flex-col min-h-0">
      <Header
        title="Editar Imóvel"
        breadcrumbs={[
          { label: "Admin", href: "/admin" },
          { label: "Imóveis", href: "/admin/properties" },
          { label: "Editar Imóvel" },
        ]}
      />

      <div className="flex-1 space-y-6 p-4 overflow-auto">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Editar Imóvel</h2>
            <p className="text-muted-foreground">{property.title}</p>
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
                <CardDescription>Dados principais do imóvel</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="title">Título do Anúncio</Label>
                  <Input
                    id="title"
                    value={property.title}
                    onChange={(e) => handleInputChange("title", e.target.value)}
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="type">Tipo</Label>
                    <Select value={property.type} onValueChange={(value) => handleInputChange("type", value)} required>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="apartamento">Apartamento</SelectItem>
                        <SelectItem value="casa">Casa</SelectItem>
                        <SelectItem value="cobertura">Cobertura</SelectItem>
                        <SelectItem value="terreno">Terreno</SelectItem>
                        <SelectItem value="comercial">Comercial</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="purpose">Finalidade</Label>
                    <Select
                      value={property.purpose}
                      onValueChange={(value) => handleInputChange("purpose", value)}
                      required
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="venda">Venda</SelectItem>
                        <SelectItem value="locacao">Locação</SelectItem>
                        <SelectItem value="ambos">Venda e Locação</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label htmlFor="description">Descrição</Label>
                  <Textarea
                    id="description"
                    value={property.description}
                    onChange={(e) => handleInputChange("description", e.target.value)}
                    rows={4}
                    required
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Localização</CardTitle>
                <CardDescription>Endereço e localização do imóvel</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="address">Endereço Completo</Label>
                  <Input
                    id="address"
                    value={property.address}
                    onChange={(e) => handleInputChange("address", e.target.value)}
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="neighborhood">Bairro</Label>
                    <Input
                      id="neighborhood"
                      value={property.neighborhood}
                      onChange={(e) => handleInputChange("neighborhood", e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="city">Cidade</Label>
                    <Input
                      id="city"
                      value={property.city}
                      onChange={(e) => handleInputChange("city", e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="state">Estado</Label>
                    <Select
                      value={property.state}
                      onValueChange={(value) => handleInputChange("state", value)}
                      required
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="SP">São Paulo</SelectItem>
                        <SelectItem value="RJ">Rio de Janeiro</SelectItem>
                        <SelectItem value="MG">Minas Gerais</SelectItem>
                        <SelectItem value="RS">Rio Grande do Sul</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="zipcode">Código Postal</Label>
                    <Input
                      id="zipcode"
                      value={property.zipcode}
                      onChange={(e) => handleInputChange("zipcode", e.target.value)}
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
                    <Input
                      id="bedrooms"
                      type="number"
                      value={property.bedrooms}
                      onChange={(e) => handleInputChange("bedrooms", Number.parseInt(e.target.value))}
                      min="0"
                    />
                  </div>
                  <div>
                    <Label htmlFor="bathrooms">Banheiros</Label>
                    <Input
                      id="bathrooms"
                      type="number"
                      value={property.bathrooms}
                      onChange={(e) => handleInputChange("bathrooms", Number.parseInt(e.target.value))}
                      min="0"
                    />
                  </div>
                  <div>
                    <Label htmlFor="parking">Vagas</Label>
                    <Input
                      id="parking"
                      type="number"
                      value={property.parking}
                      onChange={(e) => handleInputChange("parking", Number.parseInt(e.target.value))}
                      min="0"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="area">Área Total (m²)</Label>
                    <Input
                      id="area"
                      type="number"
                      value={property.area}
                      onChange={(e) => handleInputChange("area", Number.parseInt(e.target.value))}
                      min="0"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="built_area">Área Construída (m²)</Label>
                    <Input
                      id="built_area"
                      type="number"
                      value={property.builtArea}
                      onChange={(e) => handleInputChange("builtArea", Number.parseInt(e.target.value))}
                      min="0"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="floors">Andares</Label>
                    <Input
                      id="floors"
                      type="number"
                      value={property.floors}
                      onChange={(e) => handleInputChange("floors", Number.parseInt(e.target.value))}
                      min="1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="year_built">Ano de Construção</Label>
                    <Input
                      id="year_built"
                      type="number"
                      value={property.yearBuilt}
                      onChange={(e) => handleInputChange("yearBuilt", Number.parseInt(e.target.value))}
                      min="1900"
                      max="2024"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="energy_certificate">Certificado Energético</Label>
                  <Input
                    id="energy_certificate"
                    value={property.energyCertificate}
                    onChange={(e) => handleInputChange("energyCertificate", e.target.value)}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Valores</CardTitle>
                <CardDescription>Preços e custos do imóvel</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="sale_price">Preço de Venda</Label>
                  <Input
                    id="sale_price"
                    type="number"
                    value={formatCurrency(property.salePrice)}
                    onChange={(e) => handleInputChange("salePrice", Number.parseInt(e.target.value))}
                    min="0"
                  />
                </div>
                <div>
                  <Label htmlFor="rent_price">Preço de Locação (mensal)</Label>
                  <Input
                    id="rent_price"
                    type="number"
                    value={formatCurrency(property.rentPrice)}
                    onChange={(e) => handleInputChange("rentPrice", Number.parseInt(e.target.value))}
                    min="0"
                  />
                </div>
                <div>
                  <Label htmlFor="condo_fee">Taxa de Condomínio</Label>
                  <Input
                    id="condo_fee"
                    type="number"
                    value={formatCurrency(property.condoFee)}
                    onChange={(e) => handleInputChange("condoFee", Number.parseInt(e.target.value))}
                    min="0"
                  />
                </div>
                <div>
                  <Label htmlFor="imi">IMI (anual)</Label>
                  <Input
                    id="imi"
                    type="number"
                    value={formatCurrency(property.imi)}
                    onChange={(e) => handleInputChange("imi", Number.parseInt(e.target.value))}
                    min="0"
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Images Section */}
          <Card>
            <CardHeader>
              <CardTitle>Imagens do Imóvel</CardTitle>
              <CardDescription>Gerencie as fotos do imóvel (máximo 20 imagens, 10MB cada)</CardDescription>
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
                    id="image-upload-edit"
                  />
                  <Button variant="outline" type="button" asChild>
                    <label htmlFor="image-upload-edit" className="cursor-pointer">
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
                  <h4 className="font-medium">Imagens do Imóvel ({images.length}/20)</h4>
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
              <CardTitle>Configurações</CardTitle>
              <CardDescription>Opções de publicação e destaque</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Imóvel em Destaque</Label>
                  <p className="text-sm text-muted-foreground">Destacar este imóvel na página inicial</p>
                </div>
                <Switch
                  checked={property.featured}
                  onCheckedChange={(checked) => handleInputChange("featured", checked)}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>Publicado</Label>
                  <p className="text-sm text-muted-foreground">Tornar o imóvel visível no site</p>
                </div>
                <Switch
                  checked={property.published}
                  onCheckedChange={(checked) => handleInputChange("published", checked)}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>Aceitar Propostas Online</Label>
                  <p className="text-sm text-muted-foreground">Permitir que clientes enviem propostas</p>
                </div>
                <Switch
                  checked={property.acceptProposals}
                  onCheckedChange={(checked) => handleInputChange("acceptProposals", checked)}
                />
              </div>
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
