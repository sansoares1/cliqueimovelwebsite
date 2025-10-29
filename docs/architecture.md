# Arquitetura da Plataforma

## Visão Geral da Arquitetura

A Plataforma Clique Imóvel utiliza uma arquitetura moderna baseada em Next.js 15 com App Router, seguindo os princípios de separação client/server e renderização híbrida.

## Estrutura de Pastas Detalhada

### `/app` - App Router (Next.js 15)

\`\`\`
app/
├── (auth)/                       # Grupo de rotas de autenticação
│   ├── login/
│   │   └── page.tsx             # Página de login
│   ├── register/
│   │   └── page.tsx             # Página de registro
│   └── layout.tsx               # Layout para páginas de auth
├── admin/                        # Dashboard administrativo
│   ├── crm/                     # Módulo CRM
│   │   ├── leads/
│   │   │   ├── page.tsx         # Lista de leads
│   │   │   ├── [id]/
│   │   │   │   └── page.tsx     # Detalhes do lead
│   │   │   └── loading.tsx      # Loading state
│   │   ├── contacts/
│   │   │   ├── page.tsx         # Lista de contatos
│   │   │   └── loading.tsx
│   │   ├── visits/
│   │   │   ├── page.tsx         # Agendamento de visitas
│   │   │   └── loading.tsx
│   │   ├── proposals/
│   │   │   ├── page.tsx         # Gestão de propostas
│   │   │   └── loading.tsx
│   │   └── contracts/
│   │       ├── page.tsx         # Contratos
│   │       └── loading.tsx
│   ├── properties/              # Gestão de imóveis
│   │   ├── page.tsx             # Lista de imóveis
│   │   ├── new/
│   │   │   └── page.tsx         # Novo imóvel
│   │   ├── [id]/
│   │   │   ├── page.tsx         # Detalhes do imóvel
│   │   │   └── edit/
│   │   │       └── page.tsx     # Editar imóvel
│   │   ├── launches/
│   │   │   └── page.tsx         # Lançamentos
│   │   └── loading.tsx
│   ├── communications/          # Sistema de comunicações
│   │   ├── page.tsx             # Dashboard de comunicações
│   │   ├── templates/
│   │   │   ├── page.tsx         # Templates de email
│   │   │   └── [id]/
│   │   │       └── page.tsx     # Editor de template
│   │   └── campaigns/
│   │       └── page.tsx         # Campanhas
│   ├── reports/                 # Relatórios
│   │   ├── page.tsx             # Dashboard de relatórios
│   │   ├── sales/
│   │   │   └── page.tsx         # Relatório de vendas
│   │   └── performance/
│   │       └── page.tsx         # Performance
│   ├── settings/                # Configurações
│   │   ├── page.tsx             # Configurações gerais
│   │   ├── users/
│   │   │   └── page.tsx         # Gestão de usuários
│   │   └── integrations/
│   │       └── page.tsx         # Integrações
│   ├── management/              # Administração do sistema
│   │   └── page.tsx             # Gestão do sistema
│   ├── login/
│   │   └── page.tsx             # Login administrativo
│   ├── layout.tsx               # Layout do admin
│   ├── loading.tsx              # Loading global do admin
│   └── page.tsx                 # Dashboard principal
├── api/                         # API Routes
│   ├── auth/                    # Autenticação
│   │   ├── login/
│   │   │   └── route.ts         # POST /api/auth/login
│   │   ├── logout/
│   │   │   └── route.ts         # POST /api/auth/logout
│   │   └── register/
│   │       └── route.ts         # POST /api/auth/register
│   ├── admin/                   # APIs administrativas
│   │   ├── auth/
│   │   │   ├── login/
│   │   │   │   └── route.ts     # Admin login
│   │   │   └── logout/
│   │   │       └── route.ts     # Admin logout
│   │   ├── properties/
│   │   │   ├── route.ts         # GET/POST properties
│   │   │   └── [id]/
│   │   │       └── route.ts     # GET/PUT/DELETE property
│   │   ├── leads/
│   │   │   ├── route.ts         # GET/POST leads
│   │   │   └── [id]/
│   │   │       └── route.ts     # GET/PUT/DELETE lead
│   │   ├── visits/
│   │   │   └── route.ts         # Visits API
│   │   ├── proposals/
│   │   │   └── route.ts         # Proposals API
│   │   ├── contracts/
│   │   │   └── route.ts         # Contracts API
│   │   └── reports/
│   │       └── route.ts         # Reports API
│   ├── public/                  # APIs públicas
│   │   ├── properties/
│   │   │   └── route.ts         # Listagem pública
│   │   ├── contact/
│   │   │   └── route.ts         # Formulário de contato
│   │   └── leads/
│   │       └── route.ts         # Captura de leads
│   ├── webhooks/                # Webhooks
│   │   ├── supabase/
│   │   │   └── route.ts         # Webhook do Supabase
│   │   └── email/
│   │       └── route.ts         # Webhook de email
│   └── upload/
│       └── route.ts             # Upload de arquivos
├── properties/                  # Páginas públicas de imóveis
│   ├── page.tsx                 # Lista de imóveis
│   ├── [id]/
│   │   └── page.tsx             # Detalhes do imóvel
│   └── search/
│       └── page.tsx             # Busca de imóveis
├── contact/
│   └── page.tsx                 # Página de contato
├── about/
│   └── page.tsx                 # Sobre a empresa
├── globals.css                  # Estilos globais
├── layout.tsx                   # Layout raiz
├── loading.tsx                  # Loading global
├── error.tsx                    # Error boundary
├── not-found.tsx                # Página 404
└── page.tsx                     # Página inicial
\`\`\`

### `/components` - Componentes Reutilizáveis

\`\`\`
components/
├── ui/                          # Componentes base (shadcn/ui)
│   ├── button.tsx
│   ├── card.tsx
│   ├── input.tsx
│   ├── table.tsx
│   ├── dialog.tsx
│   ├── dropdown-menu.tsx
│   ├── form.tsx
│   ├── select.tsx
│   ├── textarea.tsx
│   ├── badge.tsx
│   ├── avatar.tsx
│   ├── separator.tsx
│   ├── skeleton.tsx
│   ├── toast.tsx
│   ├── sidebar.tsx
│   ├── breadcrumb.tsx
│   └── chart.tsx
├── admin/                       # Componentes do dashboard admin
│   ├── auth/
│   │   └── admin-login.tsx      # Formulário de login admin
│   ├── dashboard/
│   │   ├── overview.tsx         # Gráfico de overview
│   │   ├── recent-sales.tsx     # Vendas recentes
│   │   ├── metrics-cards.tsx    # Cards de métricas
│   │   └── activity-feed.tsx    # Feed de atividades
│   ├── properties/
│   │   ├── property-form.tsx    # Formulário de imóvel
│   │   ├── property-list.tsx    # Lista de imóveis
│   │   ├── property-card.tsx    # Card de imóvel
│   │   └── image-upload.tsx     # Upload de imagens
│   ├── crm/
│   │   ├── lead-form.tsx        # Formulário de lead
│   │   ├── lead-list.tsx        # Lista de leads
│   │   ├── contact-form.tsx     # Formulário de contato
│   │   ├── visit-scheduler.tsx  # Agendador de visitas
│   │   ├── proposal-form.tsx    # Formulário de proposta
│   │   └── contract-form.tsx    # Formulário de contrato
│   ├── communications/
│   │   ├── email-template-editor.tsx  # Editor de templates
│   │   ├── campaign-builder.tsx       # Construtor de campanhas
│   │   └── message-composer.tsx       # Compositor de mensagens
│   ├── reports/
│   │   ├── sales-chart.tsx      # Gráfico de vendas
│   │   ├── performance-metrics.tsx    # Métricas de performance
│   │   └── export-button.tsx    # Botão de exportação
│   ├── layout/
│   │   ├── app-sidebar.tsx      # Sidebar do admin
│   │   ├── header.tsx           # Header do admin
│   │   └── breadcrumb.tsx       # Breadcrumb
│   ├── common/
│   │   ├── loading-skeleton.tsx # Skeleton de loading
│   │   ├── page-transition.tsx  # Transições de página
│   │   ├── progress-bar.tsx     # Barra de progresso
│   │   └── date-range-picker.tsx # Seletor de datas
│   └── management/
│       ├── user-management.tsx  # Gestão de usuários
│       ├── system-settings.tsx  # Configurações do sistema
│       └── audit-logs.tsx       # Logs de auditoria
├── forms/                       # Formulários especializados
│   ├── contact-form.tsx         # Formulário de contato público
│   ├── lead-capture-form.tsx    # Captura de leads
│   ├── property-search-form.tsx # Busca de imóveis
│   └── newsletter-form.tsx      # Newsletter
├── email/                       # Templates de email
│   ├── email-template-base.tsx  # Template base
│   └── templates/
│       ├── welcome-lead.tsx     # Boas-vindas para leads
│       ├── visit-confirmation.tsx # Confirmação de visita
│       ├── contract-update.tsx  # Atualização de contrato
│       └── visit-reminder.tsx   # Lembrete de visita
├── public/                      # Componentes públicos
│   ├── header.tsx               # Header público
│   ├── footer.tsx               # Footer público
│   ├── hero-section.tsx         # Seção hero
│   ├── property-card.tsx        # Card de imóvel público
│   ├── property-grid.tsx        # Grid de imóveis
│   ├── search-filters.tsx       # Filtros de busca
│   └── testimonials.tsx         # Depoimentos
└── common/                      # Componentes comuns
    ├── loading-spinner.tsx      # Spinner de loading
    ├── error-boundary.tsx       # Error boundary
    ├── seo-head.tsx            # SEO meta tags
    └── theme-provider.tsx       # Provider de tema
\`\`\`

### `/lib` - Utilitários e Configurações

\`\`\`
lib/
├── auth/                        # Autenticação
│   ├── config.ts               # Configuração NextAuth
│   ├── providers.ts            # Providers de auth
│   └── middleware.ts           # Middleware de auth
├── database/                    # Banco de dados
│   ├── supabase.ts             # Cliente Supabase
│   ├── queries.ts              # Queries reutilizáveis
│   ├── mutations.ts            # Mutations
│   └── types.ts                # Types do banco
├── email/                       # Sistema de email
│   ├── config.ts               # Configuração de email
│   ├── templates.ts            # Templates
│   └── sender.ts               # Envio de emails
├── storage/                     # Armazenamento
│   ├── config.ts               # Configuração de storage
│   ├── upload.ts               # Upload de arquivos
│   └── image-processing.ts     # Processamento de imagens
├── integrations/                # Integrações externas
│   ├── google-maps.ts          # Google Maps
│   ├── whatsapp.ts             # WhatsApp API
│   ├── sms.ts                  # SMS API
│   └── payment.ts              # Gateway de pagamento
├── utils/                       # Utilitários gerais
│   ├── cn.ts                   # Class names utility
│   ├── format.ts               # Formatação
│   ├── validation.ts           # Validações
│   ├── constants.ts            # Constantes
│   └── helpers.ts              # Funções auxiliares
├── hooks/                       # Custom hooks
│   ├── use-auth.ts             # Hook de autenticação
│   ├── use-properties.ts       # Hook de imóveis
│   ├── use-leads.ts            # Hook de leads
│   ├── use-visits.ts           # Hook de visitas
│   └── use-realtime.ts         # Hook de dados em tempo real
└── types/                       # Definições TypeScript
    ├── auth.ts                 # Types de autenticação
    ├── property.ts             # Types de imóveis
    ├── lead.ts                 # Types de leads
    ├── visit.ts                # Types de visitas
    ├── proposal.ts             # Types de propostas
    ├── contract.ts             # Types de contratos
    └── api.ts                  # Types de API
\`\`\`

## Separação Client/Server

### Server Components (Renderização no Servidor)

**Localização**: Componentes em `/app` que não usam `"use client"`

**Características**:
- Renderizados no servidor
- Acesso direto ao banco de dados
- SEO otimizado
- Carregamento inicial mais rápido
- Não podem usar hooks do React ou event handlers

**Exemplos**:
\`\`\`typescript
// app/properties/page.tsx - Server Component
import { getProperties } from '@/lib/database/queries'

export default async function PropertiesPage() {
  const properties = await getProperties() // Acesso direto ao DB
  
  return (
    <div>
      {properties.map(property => (
        <PropertyCard key={property.id} property={property} />
      ))}
    </div>
  )
}
\`\`\`

### Client Components (Renderização no Cliente)

**Localização**: Componentes com `"use client"` directive

**Características**:
- Renderizados no navegador
- Podem usar hooks e event handlers
- Interatividade completa
- Estado local
- Acesso a APIs via fetch

**Exemplos**:
\`\`\`typescript
// components/admin/property-form.tsx - Client Component
"use client"

import { useState } from 'react'
import { useForm } from 'react-hook-form'

export function PropertyForm() {
  const [isLoading, setIsLoading] = useState(false)
  const form = useForm()
  
  const onSubmit = async (data) => {
    setIsLoading(true)
    await fetch('/api/admin/properties', {
      method: 'POST',
      body: JSON.stringify(data)
    })
    setIsLoading(false)
  }
  
  return <form onSubmit={form.handleSubmit(onSubmit)}>...</form>
}
\`\`\`

### Server Actions

**Localização**: Funções com `"use server"` directive

**Características**:
- Executadas no servidor
- Podem ser chamadas de Client Components
- Acesso direto ao banco de dados
- Validação no servidor

**Exemplos**:
\`\`\`typescript
// lib/actions/property-actions.ts
"use server"

import { supabase } from '@/lib/database/supabase'
import { revalidatePath } from 'next/cache'

export async function createProperty(formData: FormData) {
  const data = {
    title: formData.get('title'),
    price: formData.get('price'),
    // ...
  }
  
  const { error } = await supabase
    .from('properties')
    .insert(data)
  
  if (error) throw error
  
  revalidatePath('/admin/properties')
}
\`\`\`

### API Routes

**Localização**: `/app/api/**/*.ts`

**Características**:
- Endpoints REST/GraphQL
- Middleware personalizado
- Autenticação e autorização
- Integração com serviços externos

**Exemplos**:
\`\`\`typescript
// app/api/admin/properties/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'

export async function GET(request: NextRequest) {
  const session = await getServerSession()
  
  if (!session?.user?.isAdmin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  
  // Lógica da API...
}
\`\`\`

## Fluxo de Dados

### 1. Dados Públicos (SSR/SSG)
\`\`\`
Browser → Server Component → Database → HTML → Browser
\`\`\`

### 2. Dados Administrativos (CSR)
\`\`\`
Browser → Client Component → API Route → Database → JSON → Browser
\`\`\`

### 3. Mutações (Server Actions)
\`\`\`
Browser → Client Component → Server Action → Database → Revalidation
\`\`\`

### 4. Tempo Real (WebSockets/Polling)
\`\`\`
Database → Webhook → API Route → WebSocket/SSE → Client Component
\`\`\`

## Otimizações de Performance

### 1. Renderização Híbrida
- Páginas públicas: SSR/SSG
- Dashboard admin: CSR com loading states
- Formulários: Server Actions

### 2. Caching Strategy
- Static Generation para páginas públicas
- ISR para listagens de imóveis
- Client-side caching para dados do admin

### 3. Code Splitting
- Lazy loading de componentes pesados
- Dynamic imports para funcionalidades opcionais
- Bundle splitting por rota

### 4. Image Optimization
- Next.js Image component
- WebP/AVIF conversion
- Responsive images
- Lazy loading

Esta arquitetura garante performance, escalabilidade e manutenibilidade da plataforma.
