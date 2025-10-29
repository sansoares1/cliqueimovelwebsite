"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/admin/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Plus,
  Download,
  Eye,
  Edit,
  Trash2,
  FileText,
  FileSpreadsheet,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Save,
} from "lucide-react"

interface SalesFile {
  id: string
  name: string
  type: "pdf" | "excel"
  size: number
  uploadDate: string
  version: number
  url: string
}

export default function LaunchSalesPage() {
  const router = useRouter()
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false)
  const [previewDialogOpen, setPreviewDialogOpen] = useState(false)
  const [selectedFile, setSelectedFile] = useState<SalesFile | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([])

  // Mock data for sales files
  const salesFiles: SalesFile[] = [
    {
      id: "1",
      name: "Tabela de Vendas - Janeiro 2024",
      type: "pdf",
      size: 2048000,
      uploadDate: "2024-01-15",
      version: 3,
      url: "/placeholder.pdf",
    },
    {
      id: "2",
      name: "Relatório de Vendas - Dezembro 2023",
      type: "excel",
      size: 1536000,
      uploadDate: "2024-01-10",
      version: 2,
      url: "/placeholder.xlsx",
    },
    {
      id: "3",
      name: "Tabela de Preços Atualizada",
      type: "pdf",
      size: 1792000,
      uploadDate: "2024-01-08",
      version: 1,
      url: "/placeholder.pdf",
    },
  ]

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files) {
      setUploadedFiles(Array.from(files))
    }
  }

  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setIsLoading(false)
    setUploadDialogOpen(false)
    setUploadedFiles([])
  }

  const handlePreview = (file: SalesFile) => {
    setSelectedFile(file)
    setCurrentPage(1)

    // Simulate getting total pages for PDF
    if (file.type === "pdf") {
      setTotalPages(Math.floor(Math.random() * 10) + 1)
    }

    setPreviewDialogOpen(true)
  }

  const handleDownload = (file: SalesFile) => {
    const link = document.createElement("a")
    link.href = file.url
    link.download = file.name
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleDelete = (fileId: string) => {
    // In a real app, this would make an API call
    console.log(`Deleting file ${fileId}`)
  }

  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1)
    }
  }

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1)
    }
  }

  return (
    <div className="flex flex-1 flex-col min-h-0">
      <Header
        title="Tabela de Vendas - Residencial Vista Verde"
        breadcrumbs={[
          { label: "Admin", href: "/admin" },
          { label: "Imóveis", href: "/admin/properties" },
          { label: "Lançamentos", href: "/admin/properties/launches" },
          { label: "Tabela de Vendas" },
        ]}
      />

      <div className="flex-1 space-y-4 p-4 overflow-auto">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="outline" onClick={() => router.back()}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Voltar
            </Button>
            <div>
              <h2 className="text-2xl font-bold tracking-tight">Tabela de Vendas</h2>
              <p className="text-muted-foreground">Gerencie arquivos de vendas e tabelas de preços</p>
            </div>
          </div>
          <Dialog open={uploadDialogOpen} onOpenChange={setUploadDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Upload Arquivo
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Upload de Arquivo</DialogTitle>
                <DialogDescription>Faça upload de tabelas de vendas (PDF ou Excel)</DialogDescription>
              </DialogHeader>
              <form onSubmit={handleUploadSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="file-name">Nome do Arquivo</Label>
                  <Input id="file-name" placeholder="Ex: Tabela de Vendas - Janeiro 2024" required />
                </div>
                <div>
                  <Label htmlFor="file-type">Tipo de Arquivo</Label>
                  <Select required>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione o tipo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pdf">PDF</SelectItem>
                      <SelectItem value="excel">Excel</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="file-upload">Arquivo</Label>
                  <Input id="file-upload" type="file" accept=".pdf,.xlsx,.xls" onChange={handleFileUpload} required />
                  <p className="text-xs text-muted-foreground mt-1">
                    Formatos aceitos: PDF, Excel (.xlsx, .xls). Máximo 50MB.
                  </p>
                </div>
                {uploadedFiles.length > 0 && (
                  <div className="space-y-2">
                    <Label>Arquivos Selecionados:</Label>
                    {uploadedFiles.map((file, index) => (
                      <div key={index} className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                        {file.type.includes("pdf") ? (
                          <FileText className="h-4 w-4 text-red-500" />
                        ) : (
                          <FileSpreadsheet className="h-4 w-4 text-green-500" />
                        )}
                        <span className="text-sm">{file.name}</span>
                        <span className="text-xs text-muted-foreground">({formatFileSize(file.size)})</span>
                      </div>
                    ))}
                  </div>
                )}
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="outline" onClick={() => setUploadDialogOpen(false)}>
                    Cancelar
                  </Button>
                  <Button type="submit" disabled={isLoading}>
                    {isLoading ? (
                      <>
                        <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-gray-300 border-t-gray-600" />
                        Enviando...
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
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Total de Arquivos</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{salesFiles.length}</div>
              <p className="text-xs text-muted-foreground">Tabelas e relatórios</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Arquivos PDF</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">{salesFiles.filter((f) => f.type === "pdf").length}</div>
              <p className="text-xs text-muted-foreground">Documentos PDF</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Planilhas Excel</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {salesFiles.filter((f) => f.type === "excel").length}
              </div>
              <p className="text-xs text-muted-foreground">Planilhas Excel</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Última Atualização</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">Hoje</div>
              <p className="text-xs text-muted-foreground">15/01/2024</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Arquivos de Vendas</CardTitle>
            <CardDescription>Tabelas de preços, relatórios e documentos de vendas</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Arquivo</TableHead>
                  <TableHead>Tipo</TableHead>
                  <TableHead>Tamanho</TableHead>
                  <TableHead>Versão</TableHead>
                  <TableHead>Data</TableHead>
                  <TableHead>Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {salesFiles.map((file) => (
                  <TableRow key={file.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        {file.type === "pdf" ? (
                          <FileText className="h-8 w-8 text-red-500" />
                        ) : (
                          <FileSpreadsheet className="h-8 w-8 text-green-500" />
                        )}
                        <div>
                          <div className="font-medium">{file.name}</div>
                          <div className="text-sm text-muted-foreground">{file.type.toUpperCase()}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={file.type === "pdf" ? "destructive" : "default"}>{file.type.toUpperCase()}</Badge>
                    </TableCell>
                    <TableCell>{formatFileSize(file.size)}</TableCell>
                    <TableCell>
                      <Badge variant="outline">v{file.version}</Badge>
                    </TableCell>
                    <TableCell>{new Date(file.uploadDate).toLocaleDateString("pt-BR")}</TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-1">
                        <Button variant="outline" size="sm" onClick={() => handlePreview(file)}>
                          <Eye className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleDownload(file)}>
                          <Download className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm">
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => handleDelete(file.id)}>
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

        {/* File Preview Dialog */}
        <Dialog open={previewDialogOpen} onOpenChange={setPreviewDialogOpen}>
          <DialogContent className="max-w-5xl max-h-[90vh]">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                {selectedFile?.type === "pdf" ? (
                  <FileText className="h-5 w-5 text-red-500" />
                ) : (
                  <FileSpreadsheet className="h-5 w-5 text-green-500" />
                )}
                {selectedFile?.name}
              </DialogTitle>
              <DialogDescription>
                {selectedFile?.type === "pdf"
                  ? "Preview navegável do documento PDF"
                  : "Arquivo Excel - clique em Download para abrir"}
              </DialogDescription>
            </DialogHeader>

            {selectedFile && (
              <div className="space-y-4">
                {selectedFile.type === "pdf" ? (
                  <>
                    {/* PDF Preview */}
                    <div className="border rounded-lg overflow-hidden bg-gray-50">
                      <div className="h-[500px] flex items-center justify-center">
                        <div className="text-center space-y-4">
                          <FileText className="h-16 w-16 text-red-500 mx-auto" />
                          <div>
                            <h3 className="font-medium">Preview do PDF</h3>
                            <p className="text-sm text-muted-foreground">
                              Página {currentPage} de {totalPages}
                            </p>
                          </div>
                          <div className="text-xs text-muted-foreground bg-white p-4 rounded border">
                            <p>Conteúdo simulado do PDF:</p>
                            <p className="mt-2 font-mono">
                              TABELA DE VENDAS - RESIDENCIAL VISTA VERDE
                              <br />
                              Página {currentPage}
                              <br />
                              <br />
                              Unidade | Tipo | Área | Preço | Status
                              <br />
                              101 | 2 dorm | 65m² | R$ 450.000 | Disponível
                              <br />
                              102 | 3 dorm | 85m² | R$ 620.000 | Vendido
                              <br />
                              103 | 2 dorm | 65m² | R$ 450.000 | Reservado
                              <br />
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* PDF Navigation Controls */}
                    <div className="flex items-center justify-between">
                      <Button variant="outline" onClick={prevPage} disabled={currentPage === 1}>
                        <ChevronLeft className="h-4 w-4 mr-1" />
                        Anterior
                      </Button>

                      <div className="flex items-center gap-2">
                        <span className="text-sm text-muted-foreground">
                          Página {currentPage} de {totalPages}
                        </span>
                      </div>

                      <Button variant="outline" onClick={nextPage} disabled={currentPage === totalPages}>
                        Próxima
                        <ChevronRight className="h-4 w-4 ml-1" />
                      </Button>
                    </div>
                  </>
                ) : (
                  /* Excel Preview */
                  <div className="border rounded-lg overflow-hidden bg-gray-50">
                    <div className="h-[500px] flex items-center justify-center">
                      <div className="text-center space-y-4">
                        <FileSpreadsheet className="h-16 w-16 text-green-500 mx-auto" />
                        <div>
                          <h3 className="font-medium">Arquivo Excel</h3>
                          <p className="text-sm text-muted-foreground">Clique em "Download" para abrir no Excel</p>
                        </div>
                        <Button onClick={() => handleDownload(selectedFile)}>
                          <Download className="h-4 w-4 mr-2" />
                          Download Excel
                        </Button>
                      </div>
                    </div>
                  </div>
                )}

                {/* File Info */}
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="font-medium">Tamanho:</span> {formatFileSize(selectedFile.size)}
                  </div>
                  <div>
                    <span className="font-medium">Versão:</span> v{selectedFile.version}
                  </div>
                  <div>
                    <span className="font-medium">Data:</span>{" "}
                    {new Date(selectedFile.uploadDate).toLocaleDateString("pt-BR")}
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
