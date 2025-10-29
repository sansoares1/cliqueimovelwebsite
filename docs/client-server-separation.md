# Separação Client/Server - Guia Detalhado

## Visão Geral

A Plataforma Clique Imóvel utiliza Next.js 15 com App Router, implementando uma arquitetura híbrida que combina renderização no servidor (SSR), geração estática (SSG) e renderização no cliente (CSR) de forma otimizada.

## Arquitetura de Renderização

### 1. Server Components (Padrão)

**Localização**: Todos os componentes em `/app` são Server Components por padrão

**Características**:
- Executados no servidor durante o build ou request
- Acesso direto ao banco de dados e APIs
- Não podem usar hooks do React ou event handlers
- Melhor SEO e performance inicial
- Reduzem o bundle JavaScript do cliente

**Exemplo - Listagem de Propriedades**:
\`\`\`typescript
// app/properties/page.tsx - Server Component
import { supabase } from '@/lib/database/supabase'
import { PropertyCard } from '@/components/property-card'

export default async function PropertiesPage() {
  // Executa no servidor - acesso direto ao DB
  const { data: properties } = await supabase
    .from('properties')
    .select('*')
    .eq('is_published', true)
    .order('created_at', { ascending: false })

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {properties?.map((property) => (
        <PropertyCard key={property.id} property={property} />
      ))}
    </div>
  )
}

// Metadados também no servidor
export async function generateMetadata() {
  return {
    title: 'Imóveis Disponíveis - Clique Imóvel',
    description: 'Encontre o imóvel perfeito para você'
  }
}
\`\`\`

**Exemplo - Detalhes do Imóvel**:
\`\`\`typescript
// app/properties/[id]/page.tsx - Server Component
import { supabase } from '@/lib/database/supabase'
import { PropertyImages } from '@/components/property-images'
import { ContactForm } from '@/components/contact-form' // Client Component

interface Props {
  params: { id: string }
}

export default async function PropertyPage({ params }: Props) {
  // Busca dados no servidor
  const { data: property } = await supabase
    .from('properties')
    .select(`
      *,
      property_images(*),
      property_documents(*)
    `)
    .eq('id', params.id)
    .single()

  if (!property) {
    return <div>Imóvel não encontrado</div>
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">{property.title}</h1>
      
      {/* Server Component - renderizado no servidor */}
      <PropertyImages images={property.property_images} />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
        <div className="lg:col-span-2">
          <p className="text-gray-600 mb-4">{property.description}</p>
          {/* Mais conteúdo estático */}
        </div>
        
        <div>
          {/* Client Component - hidratado no cliente */}
          <ContactForm propertyId={property.id} />
        </div>
      </div>
    </div>
  )
}

// SEO dinâmico
export async function generateMetadata({ params }: Props) {
  const { data: property } = await supabase
    .from('properties')
    .select('title, description')
    .eq('id', params.id)
    .single()

  return {
    title: `${property?.title} - Clique Imóvel`,
    description: property?.description
  }
}
\`\`\`

### 2. Client Components

**Localização**: Componentes com diretiva `"use client"`

**Características**:
- Executados no navegador
- Podem usar hooks, estado e event handlers
- Interatividade completa
- Hidratação necessária

**Exemplo - Formulário de Contato**:
\`\`\`typescript
// components/contact-form.tsx - Client Component
"use client"

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { toast } from '@/components/ui/use-toast'

interface ContactFormProps {
  propertyId: string
}

export function ContactForm({ propertyId }: ContactFormProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      // Chama API Route
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          interested_property_id: propertyId,
          source: 'website'
        })
      })

      if (response.ok) {
        toast({
          title: 'Mensagem enviada!',
          description: 'Entraremos em contato em breve.'
        })
        setFormData({ name: '', email: '', phone: '', message: '' })
      } else {
        throw new Error('Erro ao enviar mensagem')
      }
    } catch (error) {
      toast({
        title: 'Erro',
        description: 'Não foi possível enviar a mensagem. Tente novamente.',
        variant: 'destructive'
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        placeholder="Seu nome"
        value={formData.name}
        onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
        required
      />
      <Input
        type="email"
        placeholder="Seu email"
        value={formData.email}
        onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
        required
      />
      <Input
        type="tel"
        placeholder="Seu telefone"
        value={formData.phone}
        onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
      />
      <Textarea
        placeholder="Sua mensagem"
        value={formData.message}
        onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
        rows={4}
      />
      <Button type="submit" className="w-full" disabled={isLoading}>
        {isLoading ? 'Enviando...' : 'Enviar Mensagem'}
      </Button>
    </form>
  )
}
\`\`\`

**Exemplo - Dashboard Administrativo**:
\`\`\`typescript
// app/admin/page.tsx - Client Component
"use client"

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Overview } from '@/components/admin/overview'
import { RecentSales } from '@/components/admin/recent-sales'

export default function AdminDashboard() {
  const [metrics, setMetrics] = useState({
    totalLeads: 0,
    activeProperties: 0,
    monthSales: 0,
    totalRevenue: 0
  })
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    async function fetchMetrics() {
      try {
        const response = await fetch('/api/admin/metrics')
        const data = await response.json()
        setMetrics(data)
      } catch (error) {
        console.error('Error fetching metrics:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchMetrics()
    
    // Atualizar métricas a cada 30 segundos
    const interval = setInterval(fetchMetrics, 30000)
    return () => clearInterval(interval)
  }, [])

  if (isLoading) {
    return <div>Carregando...</div>
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total de Leads</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.totalLeads}</div>
          </CardContent>
        </Card>
        {/* Mais cards de métricas */}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Visão Geral</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <Overview />
          </CardContent>
        </Card>
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Vendas Recentes</CardTitle>
          </CardHeader>
          <CardContent>
            <RecentSales />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
\`\`\`

### 3. Server Actions

**Localização**: Funções com diretiva `"use server"`

**Características**:
- Executadas no servidor
- Podem ser chamadas de Client Components
- Acesso direto ao banco de dados
- Validação e segurança no servidor

**Exemplo - Ações de Lead**:
\`\`\`typescript
// lib/actions/lead-actions.ts
"use server"

import { supabase } from '@/lib/database/supabase'
import { sendEmail } from '@/lib/email/resend'
import { emailTemplates } from '@/lib/email/templates'
import { revalidatePath } from 'next/cache'
import { z } from 'zod'

const createLeadSchema = z.object({
  first_name: z.string().min(2),
  last_name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  interested_property_id: z.string().uuid(),
  message: z.string().optional(),
  source: z.enum(['website', 'facebook', 'google', 'referral'])
})

export async function createLead(formData: FormData) {
  try {
    // Validar dados
    const data = createLeadSchema.parse({
      first_name: formData.get('first_name'),
      last_name: formData.get('last_name'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      interested_property_id: formData.get('interested_property_id'),
      message: formData.get('message'),
      source: formData.get('source') || 'website'
    })

    // Inserir no banco
    const { data: lead, error } = await supabase
      .from('leads')
      .insert({
        ...data,
        status: 'new',
        score: 20 // Score inicial
      })
      .select()
      .single()

    if (error) throw error

    // Buscar dados do imóvel para o email
    const { data: property } = await supabase
      .from('properties')
      .select('title')
      .eq('id', data.interested_property_id)
      .single()

    // Enviar email de boas-vindas
    const template = emailTemplates.welcomeLead({
      name: `${data.first_name} ${data.last_name}`,
      propertyTitle: property?.title || 'Imóvel'
    })

    await sendEmail({
      to: [data.email],
      subject: template.subject,
      html: template.html
    })

    // Revalidar cache das páginas relevantes
    revalidatePath('/admin/crm/leads')
    revalidatePath('/admin')

    return { success: true, leadId: lead.id }
  } catch (error) {
    console.error('Error creating lead:', error)
    return { success: false, error: 'Erro ao criar lead' }
  }
}

export async function updateLeadStatus(leadId: string, status: string) {
  try {
    const { error } = await supabase
      .from('leads')
      .update({ 
        status,
        updated_at: new Date().toISOString()
      })
      .eq('id', leadId)

    if (error) throw error

    revalidatePath('/admin/crm/leads')
    return { success: true }
  } catch (error) {
    return { success: false, error: 'Erro ao atualizar status' }
  }
}
\`\`\`

**Uso em Client Component**:
\`\`\`typescript
// components/admin/lead-status-update.tsx
"use client"

import { updateLeadStatus } from '@/lib/actions/lead-actions'
import { Button } from '@/components/ui/button'
import { toast } from '@/components/ui/use-toast'

interface LeadStatusUpdateProps {
  leadId: string
  currentStatus: string
}

export function LeadStatusUpdate({ leadId, currentStatus }: LeadStatusUpdateProps) {
  const handleStatusUpdate = async (newStatus: string) => {
    const result = await updateLeadStatus(leadId, newStatus)
    
    if (result.success) {
      toast({
        title: 'Status atualizado',
        description: 'O status do lead foi atualizado com sucesso.'
      })
    } else {
      toast({
        title: 'Erro',
        description: result.error,
        variant: 'destructive'
      })
    }
  }

  return (
    <div className="flex gap-2">
      <Button 
        onClick={() => handleStatusUpdate('contacted')}
        disabled={currentStatus === 'contacted'}
      >
        Marcar como Contatado
      </Button>
      <Button 
        onClick={() => handleStatusUpdate('qualified')}
        disabled={currentStatus === 'qualified'}
      >
        Qualificar Lead
      </Button>
    </div>
  )
}
\`\`\`

### 4. API Routes

**Localização**: `/app/api/**/*.ts`

**Características**:
- Endpoints REST tradicionais
- Middleware personalizado
- Autenticação e autorização
- Integração com serviços externos

**Exemplo - API de Leads**:
\`\`\`typescript
// app/api/leads/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/database/supabase'
import { sendEmail } from '@/lib/email/resend'
import { z } from 'zod'

const createLeadSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  interested_property_id: z.string().uuid(),
  message: z.string().optional(),
  source: z.string().default('website')
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const data = createLeadSchema.parse(body)

    // Dividir nome em primeiro e último nome
    const nameParts = data.name.split(' ')
    const firstName = nameParts[0]
    const lastName = nameParts.slice(1).join(' ') || firstName

    // Inserir lead
    const { data: lead, error } = await supabase
      .from('leads')
      .insert({
        first_name: firstName,
        last_name: lastName,
        email: data.email,
        phone: data.phone,
        interested_property_id: data.interested_property_id,
        notes: data.message,
        source: data.source,
        status: 'new'
      })
      .select()
      .single()

    if (error) throw error

    // Buscar dados do imóvel
    const { data: property } = await supabase
      .from('properties')
      .select('title')
      .eq('id', data.interested_property_id)
      .single()

    // Enviar email de confirmação
    await sendEmail({
      to: [data.email],
      subject: `Obrigado pelo interesse - ${property?.title}`,
      html: `
        <h1>Olá ${firstName}!</h1>
        <p>Obrigado pelo seu interesse no imóvel <strong>${property?.title}</strong>.</p>
        <p>Em breve entraremos em contato para agendar uma visita.</p>
      `
    })

    return NextResponse.json({ 
      success: true, 
      leadId: lead.id 
    })
  } catch (error) {
    console.error('Error creating lead:', error)
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const status = searchParams.get('status')

    let query = supabase
      .from('leads')
      .select('*', { count: 'exact' })
      .order('created_at', { ascending: false })
      .range((page - 1) * limit, page * limit - 1)

    if (status) {
      query = query.eq('status', status)
    }

    const { data: leads, error, count } = await query

    if (error) throw error

    return NextResponse.json({
      leads,
      pagination: {
        page,
        limit,
        total: count,
        pages: Math.ceil((count || 0) / limit)
      }
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'Erro ao buscar leads' },
      { status: 500 }
    )
  }
}
\`\`\`

**Exemplo - API Administrativa com Autenticação**:
\`\`\`typescript
// app/api/admin/properties/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth/config'
import { supabase } from '@/lib/database/supabase'

export async function GET(request: NextRequest) {
  try {
    // Verificar autenticação
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.isAdmin) {
      return NextResponse.json(
        { error: 'Acesso negado' },
        { status: 401 }
      )
    }

    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const type = searchParams.get('type')

    let query = supabase
      .from('properties')
      .select(`
        *,
        property_images(url, is_primary),
        leads:leads(count)
      `)
      .order('created_at', { ascending: false })

    if (status) query = query.eq('status', status)
    if (type) query = query.eq('property_type', type)

    const { data: properties, error } = await query

    if (error) throw error

    return NextResponse.json({ properties })
  } catch (error) {
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    
    if (!session?.user?.isAdmin) {
      return NextResponse.json(
        { error: 'Acesso negado' },
        { status: 401 }
      )
    }

    const data = await request.json()

    const { data: property, error } = await supabase
      .from('properties')
      .insert({
        ...data,
        created_by: session.user.id
      })
      .select()
      .single()

    if (error) throw error

    return NextResponse.json({ property })
  } catch (error) {
    return NextResponse.json(
      { error: 'Erro ao criar propriedade' },
      { status: 500 }
    )
  }
}
\`\`\`

## Fluxos de Dados

### 1. Página Pública (SSR)
\`\`\`
Browser Request → Server Component → Database Query → HTML Response → Browser
\`\`\`

### 2. Interação do Usuário (CSR)
\`\`\`
User Action → Client Component → API Route → Database → JSON Response → UI Update
\`\`\`

### 3. Formulário com Server Action
\`\`\`
Form Submit → Server Action → Database → Revalidation → UI Update
\`\`\`

### 4. Dashboard Admin (Híbrido)
\`\`\`
Initial Load: Server Component → Database → HTML
User Interactions: Client Component → API Routes → Real-time Updates
\`\`\`

## Estratégias de Cache

### 1. Static Generation (Build Time)
\`\`\`typescript
// app/properties/page.tsx
export const revalidate = 3600 // Revalidar a cada hora

export default async function PropertiesPage() {
  // Dados são buscados no build e cached
  const properties = await getProperties()
  return <PropertyList properties={properties} />
}
\`\`\`

### 2. Incremental Static Regeneration (ISR)
\`\`\`typescript
// app/properties/[id]/page.tsx
export const revalidate = 1800 // 30 minutos

export async function generateStaticParams() {
  const properties = await getPublishedProperties()
  return properties.map(p => ({ id: p.id }))
}
\`\`\`

### 3. Client-side Caching
\`\`\`typescript
// hooks/use-properties.ts
"use client"

import { useState, useEffect } from 'react'

export function useProperties() {
  const [properties, setProperties] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Cache no localStorage
    const cached = localStorage.getItem('properties')
    if (cached) {
      setProperties(JSON.parse(cached))
      setIsLoading(false)
    }

    // Buscar dados atualizados
    fetch('/api/properties')
      .then(res => res.json())
      .then(data => {
        setProperties(data.properties)
        localStorage.setItem('properties', JSON.stringify(data.properties))
        setIsLoading(false)
      })
  }, [])

  return { properties, isLoading }
}
\`\`\`

## Otimizações de Performance

### 1. Code Splitting
\`\`\`typescript
// Lazy loading de componentes pesados
import dynamic from 'next/dynamic'

const PropertyMap = dynamic(() => import('@/components/property-map'), {
  loading: () => <div>Carregando mapa...</div>,
  ssr: false // Não renderizar no servidor
})

const AdminDashboard = dynamic(() => import('@/components/admin-dashboard'), {
  loading: () => <div>Carregando dashboard...</div>
})
\`\`\`

### 2. Streaming
\`\`\`typescript
// app/admin/reports/page.tsx
import { Suspense } from 'react'
import { ReportsSkeleton } from '@/components/skeletons'

export default function ReportsPage() {
  return (
    <div>
      <h1>Relatórios</h1>
      <Suspense fallback={<ReportsSkeleton />}>
        <ReportsData />
      </Suspense>
    </div>
  )
}

async function ReportsData() {
  // Consulta pesada no banco
  const data = await getReportsData()
  return <ReportsChart data={data} />
}
\`\`\`

### 3. Prefetching
\`\`\`typescript
// components/property-card.tsx
import Link from 'next/link'

export function PropertyCard({ property }) {
  return (
    <Link 
      href={`/properties/${property.id}`}
      prefetch={true} // Prefetch automático
    >
      {/* Conteúdo do card */}
    </Link>
  )
}
\`\`\`

Esta arquitetura garante performance otimizada, SEO eficiente e experiência do usuário fluida, aproveitando o melhor dos dois mundos: servidor e cliente.
