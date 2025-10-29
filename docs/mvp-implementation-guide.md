# MVP Implementation Guide

## Overview
This guide covers the implementation of the MVP (Minimum Viable Product) public-facing website using the `/mvp-*` route prefix and `Mvp` component suffix conventions.

## Design System & Tokens

### Global CSS Variables (Design Tokens)
\`\`\`css
/* app/globals.css */

/* White-label design tokens - easily customizable per tenant */
:root {
  /* Brand Colors - Replace these for white-label customization */
  --brand-bg: #F9FAFB; /* background */
  --brand-fg: #0B1220; /* primary text */
  --brand-primary: #3A86FF; /* call-to-action */
  --brand-accent: #8338EC; /* accent elements */
  --brand-cta: #FF006E; /* high-emphasis CTA */
  --brand-muted: #6B7280; /* secondary text */
  --brand-card: #FFFFFF; /* surfaces */
  --brand-border: #E5E7EB; /* dividers */
  
  /* Typography */
  --font-primary: 'Inter', system-ui, sans-serif;
  --font-display: 'Playfair Display', serif;
  
  /* Spacing */
  --spacing-xs: 0.25rem;
  --spacing-sm: 0.5rem;
  --spacing-md: 1rem;
  --spacing-lg: 1.5rem;
  --spacing-xl: 2rem;
  --spacing-2xl: 3rem;
  
  /* Border Radius */
  --radius-sm: 0.5rem;
  --radius-md: 1rem;
  --radius-lg: 1.25rem;
  
  /* Shadows */
  --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
  --shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
}

/* Dark mode support */
@media (prefers-color-scheme: dark) {
  :root {
    --brand-bg: #0B1220;
    --brand-fg: #F9FAFB;
    --brand-card: #1F2937;
    --brand-border: #374151;
    --brand-muted: #9CA3AF;
  }
}

/* Base styles */
body {
  background-color: var(--brand-bg);
  color: var(--brand-fg);
  font-family: var(--font-primary);
  line-height: 1.6;
}

h1, h2, h3, h4, h5, h6 {
  font-family: var(--font-display);
  font-weight: 600;
  line-height: 1.2;
}

.brand-primary {
  color: var(--brand-primary);
}

.brand-accent {
  color: var(--brand-accent);
}

.brand-cta {
  color: var(--brand-cta);
}

.bg-brand-primary {
  background-color: var(--brand-primary);
}

.bg-brand-accent {
  background-color: var(--brand-accent);
}

.bg-brand-cta {
  background-color: var(--brand-cta);
}

.border-brand {
  border-color: var(--brand-border);
}

.shadow-brand {
  box-shadow: var(--shadow-md);
}

.rounded-brand {
  border-radius: var(--radius-md);
}
\`\`\`

## MVP Route Structure

### 1. Homepage (`/mvp-home`)
\`\`\`typescript
// app/mvp-home/page.tsx
import { HeroSectionMvp } from '@/components/mvp/HeroSectionMvp'
import { FeaturedPropertiesMvp } from '@/components/mvp/FeaturedPropertiesMvp'
import { TestimonialsMvp } from '@/components/mvp/TestimonialsMvp'
import { ContactSectionMvp } from '@/components/mvp/ContactSectionMvp'
import { supabase } from '@/lib/supabase'

async function getFeaturedProperties() {
  const { data } = await supabase
    .from('properties')
    .select(`
      id,
      title,
      price,
      property_type,
      bedrooms,
      bathrooms,
      area_total,
      address_neighborhood,
      address_city,
      images,
      slug
    `)
    .eq('is_featured', true)
    .eq('status', 'available')
    .limit(6)
  
  return data || []
}

export default async function MvpHomePage() {
  const featuredProperties = await getFeaturedProperties()
  
  return (
    <main className="min-h-screen">
      <HeroSectionMvp />
      <FeaturedPropertiesMvp properties={featuredProperties} />
      <TestimonialsMvp />
      <ContactSectionMvp />
    </main>
  )
}
\`\`\`

### 2. Property Listings (`/mvp-properties`)
\`\`\`typescript
// app/mvp-properties/page.tsx
import { PropertyGridMvp } from '@/components/mvp/PropertyGridMvp'
import { FilterSidebarMvp } from '@/components/mvp/FilterSidebarMvp'
import { SearchFormMvp } from '@/components/mvp/SearchFormMvp'
import { supabase } from '@/lib/supabase'

interface PropertiesPageProps {
  searchParams: {
    q?: string
    type?: string
    transaction?: string
    minPrice?: string
    maxPrice?: string
    city?: string
    bedrooms?: string
    page?: string
  }
}

async function getProperties(filters: PropertiesPageProps['searchParams']) {
  const page = Number(filters.page) || 1
  const limit = 12
  const offset = (page - 1) * limit

  let query = supabase
    .from('properties')
    .select(`
      id,
      title,
      price,
      rent_price,
      property_type,
      transaction_type,
      bedrooms,
      bathrooms,
      area_total,
      address_neighborhood,
      address_city,
      images,
      slug,
      is_featured
    `)
    .eq('status', 'available')

  // Apply filters
  if (filters.q) {
    query = query.or(`title.ilike.%${filters.q}%,description.ilike.%${filters.q}%`)
  }

  if (filters.type) {
    query = query.eq('property_type', filters.type)
  }

  if (filters.transaction) {
    query = query.eq('transaction_type', filters.transaction)
  }

  if (filters.minPrice) {
    const column = filters.transaction === 'rent' ? 'rent_price' : 'price'
    query = query.gte(column, Number(filters.minPrice))
  }

  if (filters.maxPrice) {
    const column = filters.transaction === 'rent' ? 'rent_price' : 'price'
    query = query.lte(column, Number(filters.maxPrice))
  }

  if (filters.city) {
    query = query.ilike('address_city', `%${filters.city}%`)
  }

  if (filters.bedrooms) {
    query = query.gte('bedrooms', Number(filters.bedrooms))
  }

  const { data, error, count } = await query
    .order('is_featured', { ascending: false })
    .order('created_at', { ascending: false })
    .range(offset, offset + limit - 1)

  if (error) throw error

  return {
    properties: data || [],
    totalCount: count || 0,
    currentPage: page,
    totalPages: Math.ceil((count || 0) / limit)
  }
}

export default async function MvpPropertiesPage({ searchParams }: PropertiesPageProps) {
  const { properties, totalCount, currentPage, totalPages } = await getProperties(searchParams)
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">Find Your Perfect Property</h1>
        <SearchFormMvp />
      </div>
      
      <div className="flex gap-8">
        <aside className="w-64 flex-shrink-0">
          <FilterSidebarMvp />
        </aside>
        
        <main className="flex-1">
          <div className="mb-6 flex justify-between items-center">
            <p className="text-gray-600">
              {totalCount} properties found
            </p>
          </div>
          
          <PropertyGridMvp properties={properties} />
          
          {totalPages > 1 && (
            <PaginationMvp 
              currentPage={currentPage}
              totalPages={totalPages}
              searchParams={searchParams}
            />
          )}
        </main>
      </div>
    </div>
  )
}
\`\`\`

### 3. Property Detail Page (`/mvp-properties/[slug]`)
\`\`\`typescript
// app/mvp-properties/[slug]/page.tsx
import { PropertyGalleryMvp } from '@/components/mvp/PropertyGalleryMvp'
import { PropertyDetailsMvp } from '@/components/mvp/PropertyDetailsMvp'
import { PropertyMapMvp } from '@/components/mvp/PropertyMapMvp'
import { ContactFormMvp } from '@/components/mvp/ContactFormMvp'
import { SimilarPropertiesMvp } from '@/components/mvp/SimilarPropertiesMvp'
import { supabase } from '@/lib/supabase'
import { notFound } from 'next/navigation'

async function getProperty(slug: string) {
  const { data, error } = await supabase
    .from('properties')
    .select(`
      *,
      owner:users(name, email, phone, avatar_url)
    `)
    .eq('slug', slug)
    .eq('status', 'available')
    .single()

  if (error || !data) return null
  return data
}

async function getSimilarProperties(propertyId: string, propertyType: string, city: string) {
  const { data } = await supabase
    .from('properties')
    .select(`
      id,
      title,
      price,
      rent_price,
      property_type,
      transaction_type,
      bedrooms,
      bathrooms,
      area_total,
      address_neighborhood,
      address_city,
      images,
      slug
    `)
    .eq('property_type', propertyType)
    .eq('address_city', city)
    .eq('status', 'available')
    .neq('id', propertyId)
    .limit(4)

  return data || []
}

interface PropertyPageProps {
  params: {
    slug: string
  }
}

export default async function PropertyPage({ params }: PropertyPageProps) {
  const property = await getProperty(params.slug)
  
  if (!property) {
    notFound()
  }

  const similarProperties = await getSimilarProperties(
    property.id,
    property.property_type,
    property.address_city
  )

  return (
    <div className="min-h-screen">
      <PropertyGalleryMvp images={property.images} title={property.title} />
      
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <PropertyDetailsMvp property={property} />
            
            {property.latitude && property.longitude && (
              <div className="mt-8">
                <h3 className="text-xl font-semibold mb-4">Location</h3>
                <PropertyMapMvp
                  latitude={property.latitude}
                  longitude={property.longitude}
                  title={property.title}
                />
              </div>
            )}
          </div>
          
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <ContactFormMvp 
                propertyId={property.id}
                propertyTitle={property.title}
                agent={property.owner}
              />
            </div>
          </div>
        </div>
        
        {similarProperties.length > 0 && (
          <div className="mt-12">
            <SimilarPropertiesMvp properties={similarProperties} />
          </div>
        )}
      </div>
    </div>
  )
}

// Generate metadata for SEO
export async function generateMetadata({ params }: PropertyPageProps) {
  const property = await getProperty(params.slug)
  
  if (!property) {
    return {
      title: 'Property Not Found'
    }
  }

  return {
    title: `${property.title} - ${property.address_city}`,
    description: property.meta_description || property.description?.slice(0, 160),
    openGraph: {
      title: property.title,
      description: property.description,
      images: property.images?.[0] ? [property.images[0]] : [],
    },
  }
}
\`\`\`

## MVP Components

### 1. Hero Section
\`\`\`typescript
// components/mvp/HeroSectionMvp.tsx
'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

export function HeroSectionMvp() {
  const [searchQuery, setSearchQuery] = useState('')
  const [propertyType, setPropertyType] = useState('')
  const [transactionType, setTransactionType] = useState('sale')
  const router = useRouter()

  const handleSearch = () => {
    const params = new URLSearchParams()
    if (searchQuery) params.set('q', searchQuery)
    if (propertyType) params.set('type', propertyType)
    if (transactionType) params.set('transaction', transactionType)
    
    router.push(`/mvp-properties?${params}`)
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/placeholder.svg?height=1080&width=1920"
          alt="Hero Background"
          className="w-full h-full object-cover opacity-20"
        />
      </div>
      
      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
          Find Your
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
            {' '}Dream Home
          </span>
        </h1>
        
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Discover the perfect property with our comprehensive real estate platform. 
          From luxury apartments to family homes, we have it all.
        </p>
        
        {/* Search Form */}
        <div className="bg-white rounded-2xl shadow-xl p-6 max-w-3xl mx-auto">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <Input
                placeholder="Search by location, property type..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-12 text-lg"
              />
            </div>
            
            <Select value={transactionType} onValueChange={setTransactionType}>
              <SelectTrigger className="h-12 md:w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="sale">Buy</SelectItem>
                <SelectItem value="rent">Rent</SelectItem>
              </SelectContent>
            </Select>
            
            <Select value={propertyType} onValueChange={setPropertyType}>
              <SelectTrigger className="h-12 md:w-40">
                <SelectValue placeholder="Property Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="apartment">Apartment</SelectItem>
                <SelectItem value="house">House</SelectItem>
                <SelectItem value="commercial">Commercial</SelectItem>
                <SelectItem value="land">Land</SelectItem>
              </SelectContent>
            </Select>
            
            <Button 
              onClick={handleSearch}
              className="h-12 px-8 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
            >
              Search
            </Button>
          </div>
        </div>
        
        {/* Stats */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-900">1000+</div>
            <div className="text-gray-600">Properties Listed</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-900">500+</div>
            <div className="text-gray-600">Happy Clients</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-900">50+</div>
            <div className="text-gray-600">Expert Agents</div>
          </div>
        </div>
      </div>
    </section>
  )
}
\`\`\`

### 2. Property Card Component
\`\`\`typescript
// components/mvp/PropertyCardMvp.tsx
import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Bed, Bath, Square, MapPin } from 'lucide-react'

interface Property {
  id: string
  title: string
  price: number
  rent_price?: number
  property_type: string
  transaction_type: string
  bedrooms: number
  bathrooms: number
  area_total: number
  address_neighborhood: string
  address_city: string
  images: string[]
  slug: string
  is_featured?: boolean
}

interface PropertyCardMvpProps {
  property: Property
}

export function PropertyCardMvp({ property }: PropertyCardMvpProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price)
  }

  const getDisplayPrice = () => {
    if (property.transaction_type === 'rent' && property.rent_price) {
      return `${formatPrice(property.rent_price)}/mês`
    }
    return formatPrice(property.price)
  }

  const getPropertyTypeLabel = (type: string) => {
    const labels = {
      apartment: 'Apartamento',
      house: 'Casa',
      commercial: 'Comercial',
      land: 'Terreno',
      condo: 'Condomínio'
    }
    return labels[type as keyof typeof labels] || type
  }

  return (
    <Card className="group hover:shadow-lg transition-all duration-300 overflow-hidden">
      <Link href={`/mvp-properties/${property.slug}`}>
        <div className="relative">
          {/* Property Image */}
          <div className="aspect-[4/3] overflow-hidden">
            <img
              src={property.images?.[0] || '/placeholder.svg?height=300&width=400&query=modern property exterior'}
              alt={property.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
          
          {/* Badges */}
          <div className="absolute top-3 left-3 flex gap-2">
            {property.is_featured && (
              <Badge className="bg-yellow-500 text-white">
                Destaque
              </Badge>
            )}
            <Badge variant="secondary">
              {getPropertyTypeLabel(property.property_type)}
            </Badge>
          </div>
          
          {/* Price */}
          <div className="absolute top-3 right-3">
            <div className="bg-white/90 backdrop-blur-sm rounded-lg px-3 py-1">
              <span className="font-bold text-lg text-gray-900">
                {getDisplayPrice()}
              </span>
            </div>
          </div>
        </div>
        
        <CardContent className="p-4">
          <h3 className="font-semibold text-lg mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
            {property.title}
          </h3>
          
          <div className="flex items-center text-gray-600 mb-3">
            <MapPin className="w-4 h-4 mr-1" />
            <span className="text-sm">
              {property.address_neighborhood}, {property.address_city}
            </span>
          </div>
          
          <div className="flex items-center justify-between text-sm text-gray-600">
            <div className="flex items-center gap-4">
              {property.bedrooms > 0 && (
                <div className="flex items-center">
                  <Bed className="w-4 h-4 mr-1" />
                  <span>{property.bedrooms}</span>
                </div>
              )}
              
              {property.bathrooms > 0 && (
                <div className="flex items-center">
                  <Bath className="w-4 h-4 mr-1" />
                  <span>{property.bathrooms}</span>
                </div>
              )}
              
              {property.area_total > 0 && (
                <div className="flex items-center">
                  <Square className="w-4 h-4 mr-1" />
                  <span>{property.area_total}m²</span>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Link>
    </Card>
  )
}
\`\`\`

### 3. Contact Form Component
\`\`\`typescript
// components/mvp/ContactFormMvp.tsx
'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Phone, Mail, MessageCircle } from 'lucide-react'

const contactSchema = z.object({
  name: z.string().min(2, 'Nome é obrigatório'),
  email: z.string().email('Email inválido'),
  phone: z.string().min(10, 'Telefone é obrigatório'),
  message: z.string().min(10, 'Mensagem deve ter pelo menos 10 caracteres'),
  interest_type: z.enum(['buy', 'rent', 'sell', 'evaluate'])
})

type ContactForm = z.infer<typeof contactSchema>

interface ContactFormMvpProps {
  propertyId?: string
  propertyTitle?: string
  agent?: {
    name: string
    email: string
    phone: string
    avatar_url?: string
  }
}

export function ContactFormMvp({ propertyId, propertyTitle, agent }: ContactFormMvpProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      interest_type: propertyId ? 'buy' : 'buy',
      message: propertyId 
        ? `Olá! Tenho interesse no imóvel "${propertyTitle}". Gostaria de mais informações.`
        : ''
    }
  })

  const onSubmit = async (data: ContactForm) => {
    setIsSubmitting(true)
    
    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...data,
          property_id: propertyId,
          source: 'website',
          source_details: {
            page: propertyId ? 'property_detail' : 'contact_form',
            property_title: propertyTitle
          }
        }),
      })

      if (response.ok) {
        setIsSubmitted(true)
        reset()
      } else {
        throw new Error('Failed to submit form')
      }
    } catch (error) {
      console.error('Error submitting form:', error)
      // Handle error (show toast, etc.)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSubmitted) {
    return (
      <Card>
        <CardContent className="p-6 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <MessageCircle className="w-8 h-8 text-green-600" />
          </div>
          <h3 className="text-lg font-semibold mb-2">Mensagem Enviada!</h3>
          <p className="text-gray-600 mb-4">
            Obrigado pelo seu interesse. Nossa equipe entrará em contato em breve.
          </p>
          <Button 
            variant="outline" 
            onClick={() => setIsSubmitted(false)}
          >
            Enviar Nova Mensagem
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MessageCircle className="w-5 h-5" />
          Entre em Contato
        </CardTitle>
        
        {agent && (
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
            <img
              src={agent.avatar_url || '/placeholder.svg?height=48&width=48&query=professional agent avatar'}
              alt={agent.name}
              className="w-12 h-12 rounded-full object-cover"
            />
            <div>
              <div className="font-medium">{agent.name}</div>
              <div className="text-sm text-gray-600">Corretor Responsável</div>
            </div>
          </div>
        )}
      </CardHeader>
      
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Input
              placeholder="Seu nome completo"
              {...register('name')}
              className={errors.name ? 'border-red-500' : ''}
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
            )}
          </div>

          <div>
            <Input
              type="email"
              placeholder="Seu email"
              {...register('email')}
              className={errors.email ? 'border-red-500' : ''}
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
            )}
          </div>

          <div>
            <Input
              placeholder="Seu telefone/WhatsApp"
              {...register('phone')}
              className={errors.phone ? 'border-red-500' : ''}
            />
            {errors.phone && (
              <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
            )}
          </div>

          <div>
            <select
              {...register('interest_type')}
              className="w-full p-2 border border-gray-300 rounded-md"
            >
              <option value="buy">Quero Comprar</option>
              <option value="rent">Quero Alugar</option>
              <option value="sell">Quero Vender</option>
              <option value="evaluate">Quero Avaliar</option>
            </select>
          </div>

          <div>
            <Textarea
              placeholder="Sua mensagem..."
              rows={4}
              {...register('message')}
              className={errors.message ? 'border-red-500' : ''}
            />
            {errors.message && (
              <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>
            )}
          </div>

          <Button 
            type="submit" 
            className="w-full"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Enviando...' : 'Enviar Mensagem'}
          </Button>
        </form>

        {agent && (
          <div className="mt-6 pt-6 border-t">
            <div className="text-sm text-gray-600 mb-3">
              Ou entre em contato diretamente:
            </div>
            
            <div className="space-y-2">
              <a
                href={`tel:${agent.phone}`}
                className="flex items-center gap-2 text-sm hover:text-blue-600"
              >
                <Phone className="w-4 h-4" />
                {agent.phone}
              </a>
              
              <a
                href={`mailto:${agent.email}`}
                className="flex items-center gap-2 text-sm hover:text-blue-600"
              >
                <Mail className="w-4 h-4" />
                {agent.email}
              </a>
              
              <a
                href={`https://wa.me/55${agent.phone.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm hover:text-green-600"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
\`\`\`

## Mock Data Structure

### Properties Mock Data
\`\`\`typescript
// lib/mvp-data/properties.ts
export const mockProperties = [
  {
    id: '1',
    title: 'Apartamento Moderno no Centro',
    price: 850000,
    rent_price: 3500,
    property_type: 'apartment',
    transaction_type: 'both',
    bedrooms: 3,
    bathrooms: 2,
    area_total: 120,
    area_built: 95,
    address_street: 'Rua das Flores',
    address_number: '123',
    address_neighborhood: 'Centro',
    address_city: 'São Paulo',
    address_state: 'SP',
    latitude: -23.5505,
    longitude: -46.6333,
    images: [
      '/placeholder.svg?height=400&width=600',
      '/placeholder.svg?height=400&width=600',
      '/placeholder.svg?height=400&width=600'
    ],
    slug: 'apartamento-moderno-centro-sp',
    is_featured: true,
    description: 'Apartamento completamente reformado com acabamentos de primeira linha...',
    features: ['Varanda', 'Churrasqueira', 'Ar Condicionado', 'Armários Planejados'],
    amenities: ['Piscina', 'Academia', 'Salão de Festas', 'Portaria 24h']
  },
  // ... more properties
]

export const mockFeaturedProperties = mockProperties.filter(p => p.is_featured)
\`\`\`

### Agents Mock Data
\`\`\`typescript
// lib/mvp-data/agents.ts
export const mockAgents = [
  {
    id: '1',
    name: 'Maria Silva',
    email: 'maria@cliqueimovel.com',
    phone: '(11) 99999-9999',
    avatar_url: '/placeholder.svg?height=200&width=200',
    specialties: ['Apartamentos', 'Casas de Luxo'],
    experience_years: 8,
    properties_sold: 150,
    rating: 4.9
  },
  {
    id: '2',
    name: 'João Santos',
    email: 'joao@cliqueimovel.com',
    phone: '(11) 88888-8888',
    avatar_url: '/placeholder.svg?height=200&width=200',
    specialties: ['Comercial', 'Investimentos'],
    experience_years: 12,
    properties_sold: 200,
    rating: 4.8
  }
]
\`\`\`

### Testimonials Mock Data
\`\`\`typescript
// lib/mvp-data/testimonials.ts
export const mockTestimonials = [
  {
    id: '1',
    name: 'Ana Costa',
    avatar_url: '/placeholder.svg?height=80&width=80',
    rating: 5,
    comment: 'Excelente atendimento! Encontrei meu apartamento dos sonhos rapidamente.',
    property_type: 'Apartamento',
    location: 'Vila Madalena, SP'
  },
  {
    id: '2',
    name: 'Carlos Oliveira',
    avatar_url: '/placeholder.svg?height=80&width=80',
    rating: 5,
    comment: 'Profissionais muito competentes. Todo o processo foi transparente e rápido.',
    property_type: 'Casa',
    location: 'Alphaville, SP'
  },
  {
    id: '3',
    name: 'Fernanda Lima',
    avatar_url: '/placeholder.svg?height=80&width=80',
    rating: 5,
    comment: 'Recomendo! Me ajudaram a vender minha casa pelo melhor preço do mercado.',
    property_type: 'Casa',
    location: 'Moema, SP'
  }
]
\`\`\`

This MVP implementation provides a solid foundation for the public-facing real estate website with modern design, responsive layout, and comprehensive functionality while maintaining the white-label customization capabilities through CSS design tokens.
