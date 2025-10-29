# Client-Server Architecture Guide

## Overview
The Clique Imóvel platform follows Next.js 14 App Router patterns with clear separation between client and server components for optimal performance, SEO, and user experience.

## Architecture Principles

### 1. Server-First Approach
- **Default**: All components are Server Components
- **Client Components**: Only when interactivity is required
- **Data Fetching**: Primarily on the server for better performance
- **SEO**: Server-rendered content for search engines

### 2. Component Classification

#### Server Components (Default)
\`\`\`typescript
// ✅ Server Component - No "use client" directive
export default async function PropertiesPage() {
  // Direct database access
  const properties = await getProperties()
  
  return (
    <div>
      <h1>Properties</h1>
      {properties.map(property => (
        <PropertyCard key={property.id} property={property} />
      ))}
    </div>
  )
}
\`\`\`

#### Client Components
\`\`\`typescript
// ✅ Client Component - Has "use client" directive
'use client'

import { useState } from 'react'

export function SearchFormMvp() {
  const [query, setQuery] = useState('')
  
  return (
    <form onSubmit={handleSubmit}>
      <input 
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
    </form>
  )
}
\`\`\`

## Data Flow Patterns

### 1. Server-Side Data Fetching

#### Direct Database Queries (Server Components)
\`\`\`typescript
// app/admin/properties/page.tsx
import { supabase } from '@/lib/supabase'

async function getProperties(companyId: string) {
  const { data, error } = await supabase
    .from('properties')
    .select(`
      *,
      owner:users(name, email),
      visits(count)
    `)
    .eq('company_id', companyId)
    .order('created_at', { ascending: false })

  if (error) throw error
  return data
}

export default async function PropertiesPage() {
  const properties = await getProperties('company-id')
  
  return (
    <div>
      <PropertiesHeader />
      <PropertiesList properties={properties} />
    </div>
  )
}
\`\`\`

#### Server Actions (Form Handling)
\`\`\`typescript
// app/admin/properties/actions.ts
'use server'

import { supabaseAdmin } from '@/lib/supabase'
import { revalidatePath } from 'next/cache'

export async function createProperty(formData: FormData) {
  const propertyData = {
    title: formData.get('title') as string,
    price: Number(formData.get('price')),
    description: formData.get('description') as string,
    // ... other fields
  }

  const { data, error } = await supabaseAdmin
    .from('properties')
    .insert(propertyData)
    .select()
    .single()

  if (error) {
    return { error: error.message }
  }

  // Revalidate the properties page
  revalidatePath('/admin/properties')
  
  return { success: true, property: data }
}
\`\`\`

### 2. Client-Side Data Fetching

#### API Routes for Client Components
\`\`\`typescript
// app/api/properties/search/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get('q')
  const type = searchParams.get('type')
  const minPrice = searchParams.get('minPrice')
  const maxPrice = searchParams.get('maxPrice')

  let queryBuilder = supabase
    .from('properties')
    .select('*')
    .eq('status', 'available')

  if (query) {
    queryBuilder = queryBuilder.ilike('title', `%${query}%`)
  }

  if (type) {
    queryBuilder = queryBuilder.eq('property_type', type)
  }

  if (minPrice) {
    queryBuilder = queryBuilder.gte('price', Number(minPrice))
  }

  if (maxPrice) {
    queryBuilder = queryBuilder.lte('price', Number(maxPrice))
  }

  const { data, error } = await queryBuilder
    .order('created_at', { ascending: false })
    .limit(20)

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ properties: data })
}
\`\`\`

#### Custom Hook for Client Data Fetching
\`\`\`typescript
// hooks/use-mvp-search.ts
'use client'

import { useState, useEffect } from 'react'

interface SearchFilters {
  query?: string
  type?: string
  minPrice?: number
  maxPrice?: number
}

export function useMvpSearch(filters: SearchFilters) {
  const [properties, setProperties] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const searchProperties = async () => {
      setLoading(true)
      setError(null)

      try {
        const params = new URLSearchParams()
        if (filters.query) params.set('q', filters.query)
        if (filters.type) params.set('type', filters.type)
        if (filters.minPrice) params.set('minPrice', filters.minPrice.toString())
        if (filters.maxPrice) params.set('maxPrice', filters.maxPrice.toString())

        const response = await fetch(`/api/properties/search?${params}`)
        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.error || 'Search failed')
        }

        setProperties(data.properties)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error')
      } finally {
        setLoading(false)
      }
    }

    searchProperties()
  }, [filters])

  return { properties, loading, error }
}
\`\`\`

## Component Patterns

### 1. Server Component with Client Component Children

\`\`\`typescript
// app/mvp-properties/page.tsx (Server Component)
import { SearchFormMvp } from '@/components/mvp/SearchFormMvp'
import { PropertyGridMvp } from '@/components/mvp/PropertyGridMvp'

async function getFeaturedProperties() {
  // Server-side data fetching
  const { data } = await supabase
    .from('properties')
    .select('*')
    .eq('is_featured', true)
    .limit(6)
  
  return data || []
}

export default async function PropertiesPage() {
  const featuredProperties = await getFeaturedProperties()
  
  return (
    <div>
      <h1>Find Your Dream Property</h1>
      
      {/* Client Component for interactivity */}
      <SearchFormMvp />
      
      {/* Server Component with server data */}
      <section>
        <h2>Featured Properties</h2>
        <PropertyGridMvp properties={featuredProperties} />
      </section>
    </div>
  )
}
\`\`\`

### 2. Hybrid Search Component

\`\`\`typescript
// components/mvp/SearchFormMvp.tsx (Client Component)
'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

export function SearchFormMvp() {
  const [query, setQuery] = useState('')
  const [type, setType] = useState('')
  const [priceRange, setPriceRange] = useState('')
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    const params = new URLSearchParams()
    if (query) params.set('q', query)
    if (type) params.set('type', type)
    if (priceRange) params.set('price', priceRange)
    
    router.push(`/mvp-search?${params}`)
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-4 p-4 bg-white rounded-lg shadow-md">
      <Input
        placeholder="Search properties..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="flex-1"
      />
      
      <Select value={type} onValueChange={setType}>
        <SelectTrigger className="w-48">
          <SelectValue placeholder="Property Type" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="apartment">Apartment</SelectItem>
          <SelectItem value="house">House</SelectItem>
          <SelectItem value="commercial">Commercial</SelectItem>
        </SelectContent>
      </Select>
      
      <Select value={priceRange} onValueChange={setPriceRange}>
        <SelectTrigger className="w-48">
          <SelectValue placeholder="Price Range" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="0-500000">Up to R$ 500k</SelectItem>
          <SelectItem value="500000-1000000">R$ 500k - R$ 1M</SelectItem>
          <SelectItem value="1000000-">Above R$ 1M</SelectItem>
        </SelectContent>
      </Select>
      
      <Button type="submit">Search</Button>
    </form>
  )
}
\`\`\`

### 3. Search Results Page (Server Component)

\`\`\`typescript
// app/mvp-search/page.tsx (Server Component)
import { PropertyCardMvp } from '@/components/mvp/PropertyCardMvp'
import { SearchFormMvp } from '@/components/mvp/SearchFormMvp'

interface SearchPageProps {
  searchParams: {
    q?: string
    type?: string
    price?: string
  }
}

async function searchProperties(filters: SearchPageProps['searchParams']) {
  let query = supabase
    .from('properties')
    .select('*')
    .eq('status', 'available')

  if (filters.q) {
    query = query.ilike('title', `%${filters.q}%`)
  }

  if (filters.type) {
    query = query.eq('property_type', filters.type)
  }

  if (filters.price) {
    const [min, max] = filters.price.split('-')
    if (min) query = query.gte('price', Number(min))
    if (max) query = query.lte('price', Number(max))
  }

  const { data } = await query.order('created_at', { ascending: false })
  return data || []
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const properties = await searchProperties(searchParams)
  
  return (
    <div>
      <SearchFormMvp />
      
      <div className="mt-8">
        <h2>Search Results ({properties.length} properties found)</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
          {properties.map(property => (
            <PropertyCardMvp key={property.id} property={property} />
          ))}
        </div>
        
        {properties.length === 0 && (
          <p className="text-center text-gray-500 mt-8">
            No properties found matching your criteria.
          </p>
        )}
      </div>
    </div>
  )
}
\`\`\`

## State Management Strategies

### 1. URL State (Search Params)
\`\`\`typescript
// For search filters, pagination, etc.
const searchParams = useSearchParams()
const router = useRouter()

const updateFilters = (newFilters: SearchFilters) => {
  const params = new URLSearchParams(searchParams)
  Object.entries(newFilters).forEach(([key, value]) => {
    if (value) {
      params.set(key, value.toString())
    } else {
      params.delete(key)
    }
  })
  router.push(`/mvp-search?${params}`)
}
\`\`\`

### 2. Form State (React Hook Form)
\`\`\`typescript
// components/mvp/ContactFormMvp.tsx
'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

const contactSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Invalid email'),
  phone: z.string().min(10, 'Phone is required'),
  message: z.string().min(10, 'Message is required')
})

type ContactForm = z.infer<typeof contactSchema>

export function ContactFormMvp({ propertyId }: { propertyId?: string }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema)
  })

  const onSubmit = async (data: ContactForm) => {
    const response = await fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...data, propertyId })
    })

    if (response.ok) {
      // Handle success
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {/* Form fields */}
    </form>
  )
}
\`\`\`

### 3. Global State (Context for Complex UI)
\`\`\`typescript
// contexts/AdminContext.tsx
'use client'

import { createContext, useContext, useState } from 'react'

interface AdminContextType {
  sidebarOpen: boolean
  setSidebarOpen: (open: boolean) => void
  currentUser: User | null
  setCurrentUser: (user: User | null) => void
}

const AdminContext = createContext<AdminContextType | undefined>(undefined)

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [currentUser, setCurrentUser] = useState<User | null>(null)

  return (
    <AdminContext.Provider value={{
      sidebarOpen,
      setSidebarOpen,
      currentUser,
      setCurrentUser
    }}>
      {children}
    </AdminContext.Provider>
  )
}

export function useAdmin() {
  const context = useContext(AdminContext)
  if (!context) {
    throw new Error('useAdmin must be used within AdminProvider')
  }
  return context
}
\`\`\`

## Performance Optimization

### 1. Caching Strategies
\`\`\`typescript
// Server Component with caching
export const revalidate = 3600 // Revalidate every hour

export default async function PropertiesPage() {
  const properties = await getProperties() // Cached for 1 hour
  return <PropertiesList properties={properties} />
}

// API Route with caching
export async function GET() {
  const properties = await getProperties()
  
  return NextResponse.json(properties, {
    headers: {
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400'
    }
  })
}
\`\`\`

### 2. Loading States
\`\`\`typescript
// app/admin/properties/loading.tsx
export default function Loading() {
  return (
    <div className="space-y-4">
      <div className="h-8 bg-gray-200 rounded animate-pulse" />
      <div className="grid grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-48 bg-gray-200 rounded animate-pulse" />
        ))}
      </div>
    </div>
  )
}
\`\`\`

### 3. Error Boundaries
\`\`\`typescript
// app/admin/properties/error.tsx
'use client'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="text-center py-8">
      <h2>Something went wrong!</h2>
      <button onClick={reset}>Try again</button>
    </div>
  )
}
\`\`\`

This architecture ensures optimal performance, maintainability, and user experience across both admin and public-facing parts of the platform.
