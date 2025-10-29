# Integrations Guide

## Overview
The Clique Imóvel platform integrates with multiple external services to provide comprehensive real estate CRM functionality.

## Core Integrations

### 1. Supabase (Database & Authentication)

#### Configuration
\`\`\`typescript
// lib/supabase.ts
import { createClient } from '@supabase/supabase-js'
import { Database } from '@/types/database'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey)

// Server-side client
export const supabaseAdmin = createClient<Database>(
  supabaseUrl,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  }
)
\`\`\`

#### Environment Variables
\`\`\`env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
\`\`\`

#### Usage Examples
\`\`\`typescript
// Fetch properties with RLS
export async function getProperties(companyId: string) {
  const { data, error } = await supabase
    .from('properties')
    .select(`
      *,
      owner:users(name, email),
      visits(count)
    `)
    .eq('company_id', companyId)
    .eq('status', 'available')
    .order('created_at', { ascending: false })

  if (error) throw error
  return data
}

// Real-time subscriptions
export function subscribeToLeads(companyId: string, callback: (payload: any) => void) {
  return supabase
    .channel('leads')
    .on('postgres_changes', {
      event: '*',
      schema: 'public',
      table: 'leads',
      filter: `company_id=eq.${companyId}`
    }, callback)
    .subscribe()
}
\`\`\`

### 2. Vercel Blob (File Storage)

#### Configuration
\`\`\`typescript
// lib/blob-storage.ts
import { put, del, list } from '@vercel/blob'

export async function uploadPropertyImage(file: File, propertyId: string) {
  const filename = `properties/${propertyId}/${Date.now()}-${file.name}`
  
  const blob = await put(filename, file, {
    access: 'public',
    handleUploadUrl: '/api/upload'
  })
  
  return blob.url
}

export async function deletePropertyImage(url: string) {
  await del(url)
}

export async function listPropertyImages(propertyId: string) {
  const { blobs } = await list({
    prefix: `properties/${propertyId}/`
  })
  
  return blobs
}
\`\`\`

#### API Route
\`\`\`typescript
// app/api/upload/route.ts
import { handleUpload, type HandleUploadBody } from '@vercel/blob/client'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest): Promise<NextResponse> {
  const body = (await request.json()) as HandleUploadBody

  try {
    const jsonResponse = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async (pathname) => {
        // Validate user permissions
        return {
          allowedContentTypes: ['image/jpeg', 'image/png', 'image/webp'],
          maximumSizeInBytes: 10 * 1024 * 1024, // 10MB
        }
      },
      onUploadCompleted: async ({ blob, tokenPayload }) => {
        // Update database with new image URL
        console.log('Upload completed:', blob.url)
      },
    })

    return NextResponse.json(jsonResponse)
  } catch (error) {
    return NextResponse.json(
      { error: (error as Error).message },
      { status: 400 }
    )
  }
}
\`\`\`

### 3. Resend (Email Service)

#### Configuration
\`\`\`typescript
// lib/email-service.ts
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function sendWelcomeEmail(to: string, leadName: string) {
  const { data, error } = await resend.emails.send({
    from: 'Clique Imóvel <noreply@cliqueimovel.com>',
    to: [to],
    subject: 'Bem-vindo ao Clique Imóvel!',
    react: WelcomeEmailTemplate({ name: leadName }),
  })

  if (error) throw error
  return data
}

export async function sendVisitConfirmation(
  to: string,
  visitDetails: {
    propertyTitle: string
    date: string
    time: string
    address: string
    agentName: string
    agentPhone: string
  }
) {
  const { data, error } = await resend.emails.send({
    from: 'Clique Imóvel <noreply@cliqueimovel.com>',
    to: [to],
    subject: `Confirmação de Visita - ${visitDetails.propertyTitle}`,
    react: VisitConfirmationTemplate(visitDetails),
  })

  if (error) throw error
  return data
}
\`\`\`

#### Email Templates
\`\`\`typescript
// components/email/templates/welcome-lead.tsx
import { Html, Head, Body, Container, Text, Button } from '@react-email/components'

interface WelcomeEmailProps {
  name: string
}

export default function WelcomeEmailTemplate({ name }: WelcomeEmailProps) {
  return (
    <Html>
      <Head />
      <Body style={{ fontFamily: 'Arial, sans-serif' }}>
        <Container>
          <Text>Olá {name}!</Text>
          <Text>
            Obrigado por entrar em contato conosco. Nossa equipe entrará em contato 
            em breve para ajudá-lo a encontrar o imóvel ideal.
          </Text>
          <Button
            href="https://cliqueimovel.com/properties"
            style={{
              background: '#3A86FF',
              color: 'white',
              padding: '12px 20px',
              textDecoration: 'none',
              borderRadius: '5px'
            }}
          >
            Ver Imóveis Disponíveis
          </Button>
        </Container>
      </Body>
    </Html>
  )
}
\`\`\`

### 4. Twilio (SMS & WhatsApp)

#### Configuration
\`\`\`typescript
// lib/sms-service.ts
import twilio from 'twilio'

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
)

export async function sendSMS(to: string, message: string) {
  const result = await client.messages.create({
    body: message,
    from: process.env.TWILIO_PHONE_NUMBER,
    to: to
  })
  
  return result
}

export async function sendWhatsApp(to: string, message: string) {
  const result = await client.messages.create({
    body: message,
    from: `whatsapp:${process.env.TWILIO_WHATSAPP_NUMBER}`,
    to: `whatsapp:${to}`
  })
  
  return result
}

// WhatsApp template messages
export async function sendWhatsAppTemplate(
  to: string,
  templateName: string,
  variables: string[]
) {
  const result = await client.messages.create({
    from: `whatsapp:${process.env.TWILIO_WHATSAPP_NUMBER}`,
    to: `whatsapp:${to}`,
    contentSid: templateName,
    contentVariables: JSON.stringify(variables)
  })
  
  return result
}
\`\`\`

#### WhatsApp Webhook Handler
\`\`\`typescript
// app/api/webhooks/whatsapp/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  const body = await request.text()
  const signature = request.headers.get('x-twilio-signature')
  
  // Verify webhook signature
  const isValid = twilio.validateRequest(
    process.env.TWILIO_AUTH_TOKEN!,
    signature!,
    'https://yourapp.com/api/webhooks/whatsapp',
    body
  )
  
  if (!isValid) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 })
  }
  
  const params = new URLSearchParams(body)
  const from = params.get('From')
  const messageBody = params.get('Body')
  
  // Log incoming message
  await supabaseAdmin.from('communications').insert({
    type: 'whatsapp',
    direction: 'inbound',
    from_phone: from,
    content: messageBody,
    status: 'delivered'
  })
  
  return NextResponse.json({ status: 'ok' })
}
\`\`\`

### 5. Google Maps API

#### Configuration
\`\`\`typescript
// lib/maps-service.ts
import { Loader } from '@googlemaps/js-api-loader'

const loader = new Loader({
  apiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY!,
  version: 'weekly',
  libraries: ['places', 'geometry']
})

export async function initializeMap(elementId: string, center: { lat: number, lng: number }) {
  const { Map } = await loader.importLibrary('maps')
  
  return new Map(document.getElementById(elementId)!, {
    center,
    zoom: 15,
    mapTypeControl: false,
    streetViewControl: false,
    fullscreenControl: false
  })
}

export async function geocodeAddress(address: string) {
  const { Geocoder } = await loader.importLibrary('geocoding')
  const geocoder = new Geocoder()
  
  return new Promise((resolve, reject) => {
    geocoder.geocode({ address }, (results, status) => {
      if (status === 'OK' && results?.[0]) {
        const location = results[0].geometry.location
        resolve({
          lat: location.lat(),
          lng: location.lng(),
          formatted_address: results[0].formatted_address
        })
      } else {
        reject(new Error(`Geocoding failed: ${status}`))
      }
    })
  })
}
\`\`\`

#### Map Component
\`\`\`typescript
// components/mvp/PropertyMapMvp.tsx
'use client'

import { useEffect, useRef } from 'react'
import { initializeMap } from '@/lib/maps-service'

interface PropertyMapMvpProps {
  latitude: number
  longitude: number
  title: string
}

export function PropertyMapMvp({ latitude, longitude, title }: PropertyMapMvpProps) {
  const mapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (mapRef.current) {
      initializeMap('property-map', { lat: latitude, lng: longitude })
        .then(map => {
          // Add marker
          new google.maps.Marker({
            position: { lat: latitude, lng: longitude },
            map,
            title
          })
        })
    }
  }, [latitude, longitude, title])

  return (
    <div 
      id="property-map" 
      ref={mapRef} 
      className="w-full h-64 rounded-lg"
    />
  )
}
\`\`\`

### 6. Stripe (Payments)

#### Configuration
\`\`\`typescript
// lib/stripe.ts
import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2023-10-16'
})

export async function createPaymentIntent(amount: number, currency = 'brl') {
  return await stripe.paymentIntents.create({
    amount: amount * 100, // Convert to cents
    currency,
    automatic_payment_methods: {
      enabled: true
    }
  })
}

export async function createSubscription(customerId: string, priceId: string) {
  return await stripe.subscriptions.create({
    customer: customerId,
    items: [{ price: priceId }],
    payment_behavior: 'default_incomplete',
    payment_settings: { save_default_payment_method: 'on_subscription' },
    expand: ['latest_invoice.payment_intent']
  })
}
\`\`\`

#### Webhook Handler
\`\`\`typescript
// app/api/webhooks/stripe/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { supabaseAdmin } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  const body = await request.text()
  const signature = request.headers.get('stripe-signature')!

  let event: Stripe.Event

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    )
  } catch (err) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  switch (event.type) {
    case 'customer.subscription.created':
      const subscription = event.data.object as Stripe.Subscription
      await supabaseAdmin
        .from('companies')
        .update({
          subscription_status: 'active',
          subscription_plan: subscription.items.data[0].price.nickname
        })
        .eq('stripe_customer_id', subscription.customer)
      break

    case 'invoice.payment_failed':
      // Handle failed payment
      break
  }

  return NextResponse.json({ received: true })
}
\`\`\`

### 7. Zapier Integration

#### Webhook Configuration
\`\`\`typescript
// lib/zapier-integration.ts
export async function triggerZapierWebhook(event: string, data: any) {
  const webhookUrl = process.env.ZAPIER_WEBHOOK_URL
  
  if (!webhookUrl) return
  
  try {
    await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        event,
        data,
        timestamp: new Date().toISOString()
      })
    })
  } catch (error) {
    console.error('Zapier webhook failed:', error)
  }
}

// Usage in lead creation
export async function createLead(leadData: any) {
  const lead = await supabase.from('leads').insert(leadData).select().single()
  
  // Trigger Zapier webhook
  await triggerZapierWebhook('lead.created', lead.data)
  
  return lead
}
\`\`\`

### 8. Sentry (Error Monitoring)

#### Configuration
\`\`\`typescript
// sentry.client.config.ts
import * as Sentry from '@sentry/nextjs'

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  tracesSampleRate: 1.0,
  debug: false,
  replaysOnErrorSampleRate: 1.0,
  replaysSessionSampleRate: 0.1,
  integrations: [
    new Sentry.Replay({
      maskAllText: true,
      blockAllMedia: true,
    }),
  ],
})
\`\`\`

## Environment Variables Summary

\`\`\`env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# Vercel Blob
BLOB_READ_WRITE_TOKEN=

# Resend
RESEND_API_KEY=

# Twilio
TWILIO_ACCOUNT_SID=
TWILIO_AUTH_TOKEN=
TWILIO_PHONE_NUMBER=
TWILIO_WHATSAPP_NUMBER=

# Google Maps
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=

# Stripe
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=

# WhatsApp Business API
WHATSAPP_ACCESS_TOKEN=
WHATSAPP_PHONE_NUMBER_ID=
WHATSAPP_VERIFY_TOKEN=

# Zapier
ZAPIER_WEBHOOK_URL=

# Sentry
NEXT_PUBLIC_SENTRY_DSN=

# JWT Secret
JWT_SECRET=
\`\`\`

This integration setup provides a robust foundation for the real estate CRM platform with proper error handling, monitoring, and scalability.
