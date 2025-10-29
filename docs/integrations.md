# Integrações da Plataforma

## Visão Geral

A Plataforma Clique Imóvel foi projetada para integrar-se facilmente com diversos serviços externos, proporcionando uma experiência completa e automatizada para gestão imobiliária.

## Integrações Principais

### 1. Supabase (Banco de Dados e Autenticação)

#### Configuração
\`\`\`typescript
// lib/database/supabase.ts
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

// Cliente público (frontend)
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Cliente administrativo (backend)
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
})
\`\`\`

#### Funcionalidades Utilizadas
- **Database**: PostgreSQL com Row Level Security
- **Auth**: Autenticação de usuários e administradores
- **Storage**: Upload de imagens e documentos
- **Realtime**: Atualizações em tempo real
- **Edge Functions**: Processamento serverless

#### Configuração de Variáveis
\`\`\`env
NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-chave-anonima
SUPABASE_SERVICE_ROLE_KEY=sua-chave-service-role
\`\`\`

### 2. Vercel Blob (Armazenamento de Arquivos)

#### Configuração
\`\`\`typescript
// lib/storage/vercel-blob.ts
import { put, del, list } from '@vercel/blob'

export async function uploadFile(file: File, folder: string) {
  const filename = `${folder}/${Date.now()}-${file.name}`
  
  const blob = await put(filename, file, {
    access: 'public',
    handleUploadUrl: '/api/upload'
  })
  
  return blob
}

export async function deleteFile(url: string) {
  await del(url)
}

export async function listFiles(folder: string) {
  const { blobs } = await list({ prefix: folder })
  return blobs
}
\`\`\`

#### Uso na Aplicação
\`\`\`typescript
// components/admin/image-upload.tsx
"use client"

import { uploadFile } from '@/lib/storage/vercel-blob'

export function ImageUpload({ onUpload }: { onUpload: (url: string) => void }) {
  const handleUpload = async (file: File) => {
    const blob = await uploadFile(file, 'properties')
    onUpload(blob.url)
  }
  
  return (
    <input 
      type="file" 
      onChange={(e) => e.target.files?.[0] && handleUpload(e.target.files[0])}
      accept="image/*"
    />
  )
}
\`\`\`

#### Configuração de Variáveis
\`\`\`env
BLOB_READ_WRITE_TOKEN=vercel_blob_rw_token
\`\`\`

### 3. Resend (Sistema de Email)

#### Configuração
\`\`\`typescript
// lib/email/resend.ts
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function sendEmail({
  to,
  subject,
  html,
  from = 'noreply@cliqueimovel.com'
}: {
  to: string[]
  subject: string
  html: string
  from?: string
}) {
  const { data, error } = await resend.emails.send({
    from,
    to,
    subject,
    html
  })
  
  if (error) {
    throw new Error(`Failed to send email: ${error.message}`)
  }
  
  return data
}
\`\`\`

#### Templates de Email
\`\`\`typescript
// lib/email/templates.ts
export const emailTemplates = {
  welcomeLead: (data: { name: string; propertyTitle: string }) => ({
    subject: `Obrigado pelo interesse - ${data.propertyTitle}`,
    html: `
      <h1>Olá ${data.name}!</h1>
      <p>Obrigado pelo seu interesse no imóvel <strong>${data.propertyTitle}</strong>.</p>
      <p>Em breve entraremos em contato para agendar uma visita.</p>
    `
  }),
  
  visitConfirmation: (data: { 
    name: string
    propertyTitle: string
    date: string
    time: string
    address: string
  }) => ({
    subject: `Visita confirmada - ${data.propertyTitle}`,
    html: `
      <h1>Visita Confirmada</h1>
      <p>Olá ${data.name},</p>
      <p>Sua visita ao imóvel <strong>${data.propertyTitle}</strong> foi confirmada:</p>
      <ul>
        <li><strong>Data:</strong> ${data.date}</li>
        <li><strong>Horário:</strong> ${data.time}</li>
        <li><strong>Data:</strong> ${data.date}</li>
        <li><strong>Horário:</strong> ${data.time}</li>
        <li><strong>Endereço:</strong> ${data.address}</li>
      </ul>
      <p>Aguardamos você!</p>
    `
  })
}
\`\`\`

#### API Route para Envio
\`\`\`typescript
// app/api/email/send/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { sendEmail } from '@/lib/email/resend'
import { emailTemplates } from '@/lib/email/templates'

export async function POST(request: NextRequest) {
  try {
    const { type, to, data } = await request.json()
    
    const template = emailTemplates[type](data)
    
    await sendEmail({
      to: [to],
      subject: template.subject,
      html: template.html
    })
    
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to send email' },
      { status: 500 }
    )
  }
}
\`\`\`

#### Configuração de Variáveis
\`\`\`env
RESEND_API_KEY=re_sua_chave_resend
RESEND_FROM_EMAIL=noreply@seudominio.com
\`\`\`

### 4. Google Maps API

#### Configuração
\`\`\`typescript
// lib/integrations/google-maps.ts
export class GoogleMapsService {
  private apiKey: string
  
  constructor() {
    this.apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY!
  }
  
  async geocodeAddress(address: string) {
    const response = await fetch(
      `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(address)}&key=${this.apiKey}`
    )
    
    const data = await response.json()
    
    if (data.results.length > 0) {
      const location = data.results[0].geometry.location
      return {
        latitude: location.lat,
        longitude: location.lng,
        formatted_address: data.results[0].formatted_address
      }
    }
    
    throw new Error('Address not found')
  }
  
  async reverseGeocode(lat: number, lng: number) {
    const response = await fetch(
      `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${this.apiKey}`
    )
    
    const data = await response.json()
    return data.results[0]?.formatted_address
  }
}
\`\`\`

#### Componente de Mapa
\`\`\`typescript
// components/maps/property-map.tsx
"use client"

import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api'

interface PropertyMapProps {
  latitude: number
  longitude: number
  title: string
}

export function PropertyMap({ latitude, longitude, title }: PropertyMapProps) {
  const mapStyles = {
    height: '400px',
    width: '100%'
  }
  
  const center = {
    lat: latitude,
    lng: longitude
  }
  
  return (
    <LoadScript googleMapsApiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY!}>
      <GoogleMap
        mapContainerStyle={mapStyles}
        zoom={15}
        center={center}
      >
        <Marker
          position={center}
          title={title}
        />
      </GoogleMap>
    </LoadScript>
  )
}
\`\`\`

#### Configuração de Variáveis
\`\`\`env
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=placeholder-maps-api-key
\`\`\`

### 5. WhatsApp Business API

#### Configuração
\`\`\`typescript
// lib/integrations/whatsapp.ts
export class WhatsAppService {
  private accessToken: string
  private phoneNumberId: string
  
  constructor() {
    this.accessToken = process.env.WHATSAPP_ACCESS_TOKEN!
    this.phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID!
  }
  
  async sendMessage(to: string, message: string) {
    const response = await fetch(
      `https://graph.facebook.com/v18.0/${this.phoneNumberId}/messages`,
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.accessToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          messaging_product: 'whatsapp',
          to,
          type: 'text',
          text: { body: message }
        })
      }
    )
    
    return response.json()
  }
  
  async sendTemplate(to: string, templateName: string, parameters: string[]) {
    const response = await fetch(
      `https://graph.facebook.com/v18.0/${this.phoneNumberId}/messages`,
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.accessToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          messaging_product: 'whatsapp',
          to,
          type: 'template',
          template: {
            name: templateName,
            language: { code: 'pt_BR' },
            components: [{
              type: 'body',
              parameters: parameters.map(param => ({ type: 'text', text: param }))
            }]
          }
        })
      }
    )
    
    return response.json()
  }
}
\`\`\`

#### Webhook para Receber Mensagens
\`\`\`typescript
// app/api/webhooks/whatsapp/route.ts
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const mode = searchParams.get('hub.mode')
  const token = searchParams.get('hub.verify_token')
  const challenge = searchParams.get('hub.challenge')
  
  if (mode === 'subscribe' && token === process.env.WHATSAPP_VERIFY_TOKEN) {
    return new NextResponse(challenge)
  }
  
  return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
}

export async function POST(request: NextRequest) {
  const body = await request.json()
  
  // Processar mensagens recebidas
  if (body.entry?.[0]?.changes?.[0]?.value?.messages) {
    const messages = body.entry[0].changes[0].value.messages
    
    for (const message of messages) {
      // Processar cada mensagem
      await processWhatsAppMessage(message)
    }
  }
  
  return NextResponse.json({ status: 'ok' })
}

async function processWhatsAppMessage(message: any) {
  // Lógica para processar mensagem recebida
  console.log('Mensagem recebida:', message)
}
\`\`\`

#### Configuração de Variáveis
\`\`\`env
WHATSAPP_ACCESS_TOKEN=seu_token_whatsapp
WHATSAPP_PHONE_NUMBER_ID=seu_phone_number_id
WHATSAPP_VERIFY_TOKEN=seu_verify_token
\`\`\`

### 6. Stripe (Pagamentos)

#### Configuração
\`\`\`typescript
// lib/integrations/stripe.ts
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2023-10-16'
})

export async function createPaymentIntent(amount: number, currency = 'brl') {
  const paymentIntent = await stripe.paymentIntents.create({
    amount: amount * 100, // Stripe usa centavos
    currency,
    automatic_payment_methods: {
      enabled: true
    }
  })
  
  return paymentIntent
}

export async function createCustomer(email: string, name: string) {
  const customer = await stripe.customers.create({
    email,
    name
  })
  
  return customer
}

export async function createSubscription(customerId: string, priceId: string) {
  const subscription = await stripe.subscriptions.create({
    customer: customerId,
    items: [{ price: priceId }],
    payment_behavior: 'default_incomplete',
    payment_settings: { save_default_payment_method: 'on_subscription' },
    expand: ['latest_invoice.payment_intent']
  })
  
  return subscription
}
\`\`\`

#### Webhook do Stripe
\`\`\`typescript
// app/api/webhooks/stripe/route.ts
import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)
const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!

export async function POST(request: NextRequest) {
  const body = await request.text()
  const signature = request.headers.get('stripe-signature')!
  
  let event: Stripe.Event
  
  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret)
  } catch (error) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }
  
  switch (event.type) {
    case 'payment_intent.succeeded':
      await handlePaymentSuccess(event.data.object as Stripe.PaymentIntent)
      break
    case 'customer.subscription.created':
      await handleSubscriptionCreated(event.data.object as Stripe.Subscription)
      break
    default:
      console.log(`Unhandled event type: ${event.type}`)
  }
  
  return NextResponse.json({ received: true })
}

async function handlePaymentSuccess(paymentIntent: Stripe.PaymentIntent) {
  // Lógica para processar pagamento bem-sucedido
  console.log('Payment succeeded:', paymentIntent.id)
}

async function handleSubscriptionCreated(subscription: Stripe.Subscription) {
  // Lógica para processar nova assinatura
  console.log('Subscription created:', subscription.id)
}
\`\`\`

#### Configuração de Variáveis
\`\`\`env
STRIPE_PUBLIC_KEY=pk_test_sua_chave_publica
STRIPE_SECRET_KEY=sk_test_sua_chave_secreta
STRIPE_WEBHOOK_SECRET=whsec_seu_webhook_secret
\`\`\`

### 7. Twilio (SMS)

#### Configuração
\`\`\`typescript
// lib/integrations/twilio.ts
import twilio from 'twilio'

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
)

export async function sendSMS(to: string, message: string) {
  try {
    const result = await client.messages.create({
      body: message,
      from: process.env.TWILIO_PHONE_NUMBER,
      to
    })
    
    return result
  } catch (error) {
    console.error('Error sending SMS:', error)
    throw error
  }
}

export async function sendWhatsApp(to: string, message: string) {
  try {
    const result = await client.messages.create({
      body: message,
      from: `whatsapp:${process.env.TWILIO_WHATSAPP_NUMBER}`,
      to: `whatsapp:${to}`
    })
    
    return result
  } catch (error) {
    console.error('Error sending WhatsApp:', error)
    throw error
  }
}
\`\`\`

#### Configuração de Variáveis
\`\`\`env
TWILIO_ACCOUNT_SID=seu_account_sid
TWILIO_AUTH_TOKEN=seu_auth_token
TWILIO_PHONE_NUMBER=+5511999999999
TWILIO_WHATSAPP_NUMBER=+14155238886
\`\`\`

### 8. Zapier (Automações)

#### Webhook para Zapier
\`\`\`typescript
// app/api/webhooks/zapier/route.ts
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  const { event, data } = await request.json()
  
  // Enviar dados para Zapier
  const zapierWebhookUrl = process.env.ZAPIER_WEBHOOK_URL
  
  if (zapierWebhookUrl) {
    await fetch(zapierWebhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ event, data, timestamp: new Date().toISOString() })
    })
  }
  
  return NextResponse.json({ success: true })
}
\`\`\`

#### Trigger de Eventos
\`\`\`typescript
// lib/integrations/zapier.ts
export async function triggerZapierWebhook(event: string, data: any) {
  const webhookUrl = process.env.ZAPIER_WEBHOOK_URL
  
  if (!webhookUrl) return
  
  try {
    await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        event,
        data,
        timestamp: new Date().toISOString()
      })
    })
  } catch (error) {
    console.error('Error triggering Zapier webhook:', error)
  }
}

// Uso em Server Actions
export async function createLead(leadData: any) {
  // Criar lead no banco
  const lead = await supabase.from('leads').insert(leadData)
  
  // Trigger Zapier
  await triggerZapierWebhook('lead.created', lead.data)
  
  return lead
}
\`\`\`

## Configuração de Webhooks

### Supabase Database Webhooks
\`\`\`sql
-- Trigger para notificar mudanças
CREATE OR REPLACE FUNCTION notify_webhook()
RETURNS TRIGGER AS $$
BEGIN
  PERFORM pg_notify(
    'webhook_trigger',
    json_build_object(
      'table', TG_TABLE_NAME,
      'action', TG_OP,
      'data', row_to_json(NEW)
    )::text
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Aplicar em tabelas importantes
CREATE TRIGGER webhook_leads AFTER INSERT OR UPDATE ON leads
  FOR EACH ROW EXECUTE FUNCTION notify_webhook();

CREATE TRIGGER webhook_visits AFTER INSERT OR UPDATE ON visits
  FOR EACH ROW EXECUTE FUNCTION notify_webhook();
\`\`\`

### Listener de Webhooks
\`\`\`typescript
// lib/webhooks/listener.ts
import { supabase } from '@/lib/database/supabase'

export function setupWebhookListeners() {
  supabase
    .channel('webhook_channel')
    .on('postgres_changes', 
      { event: '*', schema: 'public', table: 'leads' },
      (payload) => {
        console.log('Lead changed:', payload)
        // Processar mudança
      }
    )
    .on('postgres_changes',
      { event: '*', schema: 'public', table: 'visits' },
      (payload) => {
        console.log('Visit changed:', payload)
        // Processar mudança
      }
    )
    .subscribe()
}
\`\`\`

## Monitoramento e Logs

### Sentry (Error Tracking)
\`\`\`typescript
// lib/monitoring/sentry.ts
import * as Sentry from '@sentry/nextjs'

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
  tracesSampleRate: 1.0
})

export function captureError(error: Error, context?: any) {
  Sentry.captureException(error, { extra: context })
}

export function captureMessage(message: string, level: 'info' | 'warning' | 'error' = 'info') {
  Sentry.captureMessage(message, level)
}
\`\`\`

### Configuração de Variáveis
\`\`\`env
SENTRY_DSN=https://sua_dsn_sentry
\`\`\`

## Resumo de Variáveis de Ambiente

\`\`\`env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# Vercel Blob
BLOB_READ_WRITE_TOKEN=

# Email (Resend)
RESEND_API_KEY=
RESEND_FROM_EMAIL=

# Google Maps
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=

# WhatsApp
WHATSAPP_ACCESS_TOKEN=
WHATSAPP_PHONE_NUMBER_ID=
WHATSAPP_VERIFY_TOKEN=

# Stripe
STRIPE_PUBLIC_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=

# Twilio
TWILIO_ACCOUNT_SID=
TWILIO_AUTH_TOKEN=
TWILIO_PHONE_NUMBER=
TWILIO_WHATSAPP_NUMBER=

# Zapier
ZAPIER_WEBHOOK_URL=

# Monitoring
SENTRY_DSN=

# NextAuth
NEXTAUTH_SECRET=
NEXTAUTH_URL=
\`\`\`

Essas integrações proporcionam uma plataforma completa e robusta para gestão imobiliária com automações avançadas.
