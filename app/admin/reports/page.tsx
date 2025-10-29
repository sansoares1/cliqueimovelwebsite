"use client"

import { useState } from "react"
import { Header } from "@/components/admin/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, Users, DollarSign, Download, Filter, Eye, Target, Award, MapPin } from "lucide-react"

export default function ReportsPage() {
  const [activeTab, setActiveTab] = useState("overview")
  const [periodFilter, setPeriodFilter] = useState("month")

  const salesData = [
    { month: "Jan", sales: 12, revenue: 2400000, target: 15 },
    { month: "Fev", sales: 18, revenue: 3600000, target: 15 },
    { month: "Mar", sales: 15, revenue: 3000000, target: 15 },
    { month: "Abr", sales: 22, revenue: 4400000, target: 20 },
    { month: "Mai", sales: 19, revenue: 3800000, target: 20 },
    { month: "Jun", sales: 25, revenue: 5000000, target: 20 },
  ]

  const agentPerformance = [
    { name: "Pedro Silva", sales: 15, revenue: 3200000, conversion: 28, rating: 4.8 },
    { name: "Ana Santos", sales: 12, revenue: 2800000, conversion: 25, rating: 4.6 },
    { name: "Carlos Mendes", sales: 18, revenue: 4100000, conversion: 32, rating: 4.9 },
    { name: "Maria Oliveira", sales: 9, revenue: 1900000, conversion: 22, rating: 4.4 },
  ]

  const propertyTypes = [
    { type: "Apartamento", count: 45, percentage: 60, avgPrice: 650000 },
    { type: "Casa", count: 18, percentage: 24, avgPrice: 850000 },
    { type: "Cobertura", count: 8, percentage: 11, avgPrice: 1200000 },
    { type: "Comercial", count: 4, percentage: 5, avgPrice: 450000 },
  ]

  const regionData = [
    { region: "São Paulo - SP", properties: 89, sales: 34, avgPrice: 750000 },
    { region: "Rio de Janeiro - RJ", properties: 45, sales: 18, avgPrice: 920000 },
    { region: "Belo Horizonte - MG", properties: 23, sales: 12, avgPrice: 480000 },
    { region: "Curitiba - PR", properties: 15, sales: 8, avgPrice: 520000 },
  ]

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value)
  }

  const getPerformanceColor = (value: number, target: number) => {
    const percentage = (value / target) * 100
    if (percentage >= 100) return "text-green-600"
    if (percentage >= 80) return "text-yellow-600"
    return "text-red-600"
  }

  return (
    <div className="flex flex-1 flex-col gap-4 p-4">
      <Header title="Relatórios e Analytics" breadcrumbs={[{ label: "Relatórios" }]} />

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Select value={periodFilter} onValueChange={setPeriodFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Período" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">Esta Semana</SelectItem>
              <SelectItem value="month">Este Mês</SelectItem>
              <SelectItem value="quarter">Este Trimestre</SelectItem>
              <SelectItem value="year">Este Ano</SelectItem>
              <SelectItem value="custom">Período Customizado</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Filter className="mr-2 h-4 w-4" />
            Filtros Avançados
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Eye className="mr-2 h-4 w-4" />
            Visualizar
          </Button>
          <Button>
            <Download className="mr-2 h-4 w-4" />
            Exportar Relatório
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Visão Geral</TabsTrigger>
          <TabsTrigger value="sales">Vendas</TabsTrigger>
          <TabsTrigger value="agents">Corretores</TabsTrigger>
          <TabsTrigger value="properties">Imóveis</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6">
          <div className="grid gap-6">
            {/* KPIs Principais */}
            <div className="grid gap-4 md:grid-cols-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Vendas Este Mês</CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">25</div>
                  <p className="text-xs text-muted-foreground">
                    <span className="text-green-600">+12%</span> vs mês anterior
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Receita Total</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">R$ 5.2M</div>
                  <p className="text-xs text-muted-foreground">
                    <span className="text-green-600">+18%</span> vs mês anterior
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Novos Leads</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">156</div>
                  <p className="text-xs text-muted-foreground">
                    <span className="text-green-600">+8%</span> vs mês anterior
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Taxa de Conversão</CardTitle>
                  <Target className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">28%</div>
                  <p className="text-xs text-muted-foreground">
                    <span className="text-green-600">+3%</span> vs mês anterior
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Gráficos de Performance */}
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Vendas por Mês</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {salesData.map((data, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-12 text-sm font-medium">{data.month}</div>
                          <div className="flex-1">
                            <Progress value={(data.sales / data.target) * 100} className="h-2 w-32" />
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium">
                            {data.sales}/{data.target}
                          </div>
                          <div className="text-xs text-muted-foreground">{formatCurrency(data.revenue)}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Distribuição por Tipo de Imóvel</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {propertyTypes.map((type, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="font-medium">{type.type}</span>
                          <span>
                            {type.count} ({type.percentage}%)
                          </span>
                        </div>
                        <Progress value={type.percentage} className="h-2" />
                        <div className="text-xs text-muted-foreground">
                          Preço médio: {formatCurrency(type.avgPrice)}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Metas e Objetivos */}
            <Card>
              <CardHeader>
                <CardTitle>Metas do Mês</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Vendas</span>
                      <span>25/30</span>
                    </div>
                    <Progress value={83} className="h-2" />
                    <div className="text-xs text-muted-foreground">83% da meta</div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Novos Leads</span>
                      <span>156/200</span>
                    </div>
                    <Progress value={78} className="h-2" />
                    <div className="text-xs text-muted-foreground">78% da meta</div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Receita</span>
                      <span>R$ 5.2M/R$ 6M</span>
                    </div>
                    <Progress value={87} className="h-2" />
                    <div className="text-xs text-muted-foreground">87% da meta</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="sales" className="mt-6">
          <div className="grid gap-6">
            <div className="grid gap-4 md:grid-cols-3">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Vendas Totais</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">147</div>
                  <p className="text-xs text-muted-foreground">Este ano</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Ticket Médio</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">R$ 720k</div>
                  <p className="text-xs text-muted-foreground">+5% vs ano anterior</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Tempo Médio de Venda</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">45 dias</div>
                  <p className="text-xs text-muted-foreground">-8 dias vs ano anterior</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Performance de Vendas por Região</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {regionData.map((region, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <div className="font-medium">{region.region}</div>
                          <div className="text-sm text-muted-foreground">{region.properties} imóveis cadastrados</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">{region.sales} vendas</div>
                        <div className="text-sm text-muted-foreground">{formatCurrency(region.avgPrice)} (média)</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="agents" className="mt-6">
          <div className="grid gap-6">
            <div className="grid gap-4 md:grid-cols-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Total de Corretores</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">12</div>
                  <p className="text-xs text-muted-foreground">Ativos</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Melhor Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">Carlos Mendes</div>
                  <p className="text-xs text-muted-foreground">18 vendas este mês</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Conversão Média</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">26.8%</div>
                  <p className="text-xs text-muted-foreground">Lead → Venda</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Satisfação Média</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">4.7/5</div>
                  <p className="text-xs text-muted-foreground">Avaliação dos clientes</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Ranking de Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {agentPerformance.map((agent, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center justify-center w-8 h-8 bg-blue-100 text-blue-600 rounded-full font-medium">
                          {index + 1}
                        </div>
                        <div>
                          <div className="font-medium">{agent.name}</div>
                          <div className="text-sm text-muted-foreground">
                            {agent.sales} vendas • {agent.conversion}% conversão
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">{formatCurrency(agent.revenue)}</div>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Award className="h-3 w-3" />
                          {agent.rating}/5
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="properties" className="mt-6">
          <div className="grid gap-6">
            <div className="grid gap-4 md:grid-cols-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Total de Imóveis</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">247</div>
                  <p className="text-xs text-muted-foreground">Cadastrados</p>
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
                  <CardTitle className="text-sm font-medium">Tempo Médio no Mercado</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">62 dias</div>
                  <p className="text-xs text-muted-foreground">-12 dias vs ano anterior</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Preço Médio</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">R$ 685k</div>
                  <p className="text-xs text-muted-foreground">+8% vs ano anterior</p>
                </CardContent>
              </Card>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Imóveis por Status</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <span className="text-sm">Disponível</span>
                      </div>
                      <div className="text-sm font-medium">189 (76%)</div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                        <span className="text-sm">Reservado</span>
                      </div>
                      <div className="text-sm font-medium">13 (5%)</div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
                        <span className="text-sm">Vendido</span>
                      </div>
                      <div className="text-sm font-medium">45 (19%)</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Faixa de Preços</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Até R$ 300k</span>
                      <div className="flex items-center gap-2">
                        <Progress value={15} className="w-20 h-2" />
                        <span className="text-sm font-medium">37</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">R$ 300k - R$ 600k</span>
                      <div className="flex items-center gap-2">
                        <Progress value={35} className="w-20 h-2" />
                        <span className="text-sm font-medium">86</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">R$ 600k - R$ 1M</span>
                      <div className="flex items-center gap-2">
                        <Progress value={30} className="w-20 h-2" />
                        <span className="text-sm font-medium">74</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Acima de R$ 1M</span>
                      <div className="flex items-center gap-2">
                        <Progress value={20} className="w-20 h-2" />
                        <span className="text-sm font-medium">50</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
