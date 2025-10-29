# White Label Customization Guide

This comprehensive guide covers how to customize and rebrand the Real Estate CRM platform for white label distribution.

## 🎨 Branding Customization

### Logo and Visual Identity

#### 1. Replace Logo Files
\`\`\`bash
# Replace logo files in public directory
public/
├── logo.png          # Main logo (recommended: 200x50px)
├── logo-dark.png     # Dark theme logo
├── logo-square.png   # Square logo for favicons (256x256px)
├── favicon.ico       # Browser favicon
├── apple-touch-icon.png  # iOS home screen icon (180x180px)
└── manifest.json     # PWA manifest with app icons
\`\`\`

#### 2. Update Manifest Configuration
\`\`\`json
// public/manifest.json
{
  "name": "Your Real Estate CRM",
  "short_name": "YourCRM",
  "description": "Professional Real Estate Management Platform",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#your-brand-color",
  "icons": [
    {
      "src": "/logo-square.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/logo-square.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
\`\`\`

#### 3. Brand Colors Configuration
\`\`\`typescript
// config/brand.ts
export const brandConfig = {
  // Primary brand colors
  colors: {
    primary: {
      50: '#f0f9ff',
      100: '#e0f2fe',
      200: '#bae6fd',
      300: '#7dd3fc',
      400: '#38bdf8',
      500: '#0ea5e9',  // Main brand color
      600: '#0284c7',
      700: '#0369a1',
      800: '#075985',
      900: '#0c4a6e',
    },
    
    // Secondary colors
    secondary: {
      50: '#f8fafc',
      100: '#f1f5f9',
      500: '#64748b',
      600: '#475569',
      900: '#0f172a',
    },

    // Status colors (customize as needed)
    success: '#10b981',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#3b82f6',
  },

  // Typography
  fonts: {
    primary: ['Inter', 'system-ui', 'sans-serif'],
    heading: ['Inter', 'system-ui', 'sans-serif'],
    mono: ['JetBrains Mono', 'monospace'],
  },

  // Brand elements
  logo: {
    light: '/logo.png',
    dark: '/logo-dark.png',
    square: '/logo-square.png',
    height: 40, // Default logo height in pixels
  },

  // Border radius theme
  borderRadius: {
    sm: '0.125rem',
    md: '0.375rem',
    lg: '0.5rem',
    xl: '0.75rem',
    full: '9999px',
  },
}
\`\`\`

#### 4. Apply Brand Colors in Tailwind
\`\`\`javascript
// tailwind.config.js
const { brandConfig } = require('./config/brand')

module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: brandConfig.colors.primary,
        secondary: brandConfig.colors.secondary,
        success: brandConfig.colors.success,
        warning: brandConfig.colors.warning,
        error: brandConfig.colors.error,
        info: brandConfig.colors.info,
      },
      fontFamily: {
        sans: brandConfig.fonts.primary,
        heading: brandConfig.fonts.heading,
        mono: brandConfig.fonts.mono,
      },
      borderRadius: brandConfig.borderRadius,
    },
  },
  plugins: [],
}
\`\`\`

### Company Information Setup

#### 1. Environment Variables
\`\`\`bash
# .env.local - Update with client information
NEXT_PUBLIC_APP_NAME="ClientCorp Real Estate"
NEXT_PUBLIC_APP_DESCRIPTION="Professional Real Estate Management Platform by ClientCorp"
NEXT_PUBLIC_COMPANY_NAME="ClientCorp Real Estate Solutions"
NEXT_PUBLIC_COMPANY_EMAIL="contact@clientcorp.com"
NEXT_PUBLIC_COMPANY_PHONE="+1 (555) 123-4567"
NEXT_PUBLIC_COMPANY_ADDRESS="123 Business St, City, State 12345"
NEXT_PUBLIC_COMPANY_WEBSITE="https://www.clientcorp.com"

# Social media links
NEXT_PUBLIC_SOCIAL_FACEBOOK="https://facebook.com/clientcorp"
NEXT_PUBLIC_SOCIAL_TWITTER="https://twitter.com/clientcorp"
NEXT_PUBLIC_SOCIAL_LINKEDIN="https://linkedin.com/company/clientcorp"
NEXT_PUBLIC_SOCIAL_INSTAGRAM="https://instagram.com/clientcorp"
\`\`\`

#### 2. Company Configuration File
\`\`\`typescript
// config/company.ts
export const companyConfig = {
  name: process.env.NEXT_PUBLIC_COMPANY_NAME!,
  legalName: process.env.NEXT_PUBLIC_COMPANY_LEGAL_NAME || process.env.NEXT_PUBLIC_COMPANY_NAME!,
  
  contact: {
    email: process.env.NEXT_PUBLIC_COMPANY_EMAIL!,
    phone: process.env.NEXT_PUBLIC_COMPANY_PHONE!,
    address: {
      street: process.env.NEXT_PUBLIC_COMPANY_STREET || '',
      city: process.env.NEXT_PUBLIC_COMPANY_CITY || '',
      state: process.env.NEXT_PUBLIC_COMPANY_STATE || '',
      zip: process.env.NEXT_PUBLIC_COMPANY_ZIP || '',
      country: process.env.NEXT_PUBLIC_COMPANY_COUNTRY || 'United States',
    },
    website: process.env.NEXT_PUBLIC_COMPANY_WEBSITE || '',
  },

  social: {
    facebook: process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK || '',
    twitter: process.env.NEXT_PUBLIC_SOCIAL_TWITTER || '',
    linkedin: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN || '',
    instagram: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM || '',
    youtube: process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE || '',
  },

  // Business information
  business: {
    license: process.env.NEXT_PUBLIC_BUSINESS_LICENSE || '',
    taxId: process.env.NEXT_PUBLIC_TAX_ID || '',
    established: process.env.NEXT_PUBLIC_ESTABLISHED_YEAR || new Date().getFullYear(),
    type: process.env.NEXT_PUBLIC_BUSINESS_TYPE || 'Real Estate Agency',
  },

  // Legal information
  legal: {
    termsUrl: '/terms-of-service',
    privacyUrl: '/privacy-policy',
    cookieUrl: '/cookie-policy',
    copyrightYear: new Date().getFullYear(),
    copyrightHolder: process.env.NEXT_PUBLIC_COMPANY_NAME!,
  },
}
\`\`\`

### Custom Styling and Themes

#### 1. Global CSS Customization
\`\`\`css
/* styles/globals.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Custom CSS Variables for easy theming */
:root {
  /* Brand colors */
  --brand-primary: theme('colors.primary.500');
  --brand-secondary: theme('colors.secondary.500');
  
  /* Custom properties */
  --header-height: 64px;
  --sidebar-width: 280px;
  --sidebar-width-collapsed: 80px;
  
  /* Shadows */
  --shadow-soft: 0 2px 8px rgba(0, 0, 0, 0.08);
  --shadow-medium: 0 4px 16px rgba(0, 0, 0, 0.12);
  
  /* Animation */
  --transition-fast: 0.15s ease-in-out;
  --transition-normal: 0.25s ease-in-out;
  --transition-slow: 0.35s ease-in-out;
}

/* Dark theme support */
[data-theme="dark"] {
  --brand-primary: theme('colors.primary.400');
  --brand-secondary: theme('colors.secondary.400');
}

/* Custom component styles */
.btn-primary {
  @apply bg-primary-500 hover:bg-primary-600 text-white px-4 py-2 rounded-lg font-medium transition-colors;
}

.card {
  @apply bg-white dark:bg-gray-800 rounded-xl shadow-soft border border-gray-200 dark:border-gray-700;
}

.input-field {
  @apply w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent;
}

/* Custom scrollbar */
.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
}

.custom-scrollbar::-webkit-scrollbar-track {
  background: theme('colors.gray.100');
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background: theme('colors.gray.400');
  border-radius: 3px;
}

.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: theme('colors.gray.500');
}
\`\`\`

#### 2. Component Theme Overrides
\`\`\`typescript
// components/ui/theme-provider.tsx
'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { brandConfig } from '@/config/brand'

type Theme = 'dark' | 'light' | 'system'

type ThemeProviderProps = {
  children: React.ReactNode
  defaultTheme?: Theme
  storageKey?: string
  brandColors?: typeof brandConfig.colors
}

type ThemeProviderState = {
  theme: Theme
  setTheme: (theme: Theme) => void
  brandColors: typeof brandConfig.colors
}

const initialState: ThemeProviderState = {
  theme: 'system',
  setTheme: () => null,
  brandColors: brandConfig.colors,
}

const ThemeProviderContext = createContext<ThemeProviderState>(initialState)

export function ThemeProvider({
  children,
  defaultTheme = 'system',
  storageKey = 'ui-theme',
  brandColors = brandConfig.colors,
  ...props
}: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(
    () => (localStorage?.getItem(storageKey) as Theme) || defaultTheme
  )

  useEffect(() => {
    const root = window.document.documentElement
    root.classList.remove('light', 'dark')

    if (theme === 'system') {
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)')
        .matches
        ? 'dark'
        : 'light'
      root.classList.add(systemTheme)
      return
    }

    root.classList.add(theme)
  }, [theme])

  const value = {
    theme,
    setTheme: (theme: Theme) => {
      localStorage?.setItem(storageKey, theme)
      setTheme(theme)
    },
    brandColors,
  }

  return (
    <ThemeProviderContext.Provider {...props} value={value}>
      {children}
    </ThemeProviderContext.Provider>
  )
}

export const useTheme = () => {
  const context = useContext(ThemeProviderContext)
  if (context === undefined)
    throw new Error('useTheme must be used within a ThemeProvider')
  return context
}
\`\`\`

## 🔧 Feature Configuration

### Module Management

#### 1. Feature Toggle Configuration
\`\`\`typescript
// config/features.ts
export interface FeatureConfig {
  enabled: boolean
  beta?: boolean
  requiresLicense?: boolean
  dependencies?: string[]
}

export const featuresConfig: Record<string, FeatureConfig> = {
  // Core features
  propertyManagement: { enabled: true },
  leadManagement: { enabled: true },
  visitScheduling: { enabled: true },
  
  // CRM features
  proposalManagement: { 
    enabled: process.env.ENABLE_PROPOSALS !== 'false',
    requiresLicense: true 
  },
  contractManagement: { 
    enabled: process.env.ENABLE_CONTRACTS !== 'false',
    requiresLicense: true 
  },
  
  // Communication features
  emailTemplates: { enabled: true },
  smsIntegration: { 
    enabled: process.env.ENABLE_SMS === 'true',
    requiresLicense: true,
    dependencies: ['twilio'] 
  },
  whatsappIntegration: { 
    enabled: process.env.ENABLE_WHATSAPP === 'true',
    requiresLicense: true,
    beta: true 
  },
  
  // Analytics features
  advancedReports: { 
    enabled: process.env.ENABLE_ADVANCED_REPORTS !== 'false',
    requiresLicense: true 
  },
  customDashboards: { 
    enabled: process.env.ENABLE_CUSTOM_DASHBOARDS === 'true',
    requiresLicense: true,
    beta: true 
  },
  
  // Integration features
  googleMapsIntegration: { 
    enabled: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ? true : false,
    dependencies: ['googleMaps'] 
  },
  stripeIntegration: { 
    enabled: process.env.STRIPE_PUBLIC_KEY ? true : false,
    dependencies: ['stripe'] 
  },
  
  // Administrative features
  userRoles: { enabled: true },
  auditLogs: { 
    enabled: process.env.ENABLE_AUDIT_LOGS !== 'false',
    requiresLicense: true 
  },
  apiAccess: { 
    enabled: process.env.ENABLE_API_ACCESS !== 'false',
    requiresLicense: true 
  },
  
  // Beta features
  aiAssistant: { 
    enabled: process.env.ENABLE_AI_ASSISTANT === 'true',
    beta: true,
    requiresLicense: true 
  },
  virtualTours: { 
    enabled: process.env.ENABLE_VIRTUAL_TOURS === 'true',
    beta: true 
  },
}

// Helper function to check if feature is enabled
export function isFeatureEnabled(feature: keyof typeof featuresConfig): boolean {
  const config = featuresConfig[feature]
  if (!config) return false
  
  return config.enabled
}

// Helper function to get enabled features
export function getEnabledFeatures(): string[] {
  return Object.entries(featuresConfig)
    .filter(([_, config]) => config.enabled)
    .map(([feature]) => feature)
}
\`\`\`

#### 2. Feature-Based Navigation
\`\`\`typescript
// components/navigation/nav-config.ts
import { featuresConfig, isFeatureEnabled } from '@/config/features'

export interface NavItem {
  title: string
  href: string
  icon?: string
  feature?: keyof typeof featuresConfig
  children?: NavItem[]
  badge?: string
}

export const navigationConfig: NavItem[] = [
  {
    title: 'Dashboard',
    href: '/admin',
    icon: 'LayoutDashboard',
  },
  {
    title: 'Imóveis',
    href: '/admin/properties',
    icon: 'Building',
    feature: 'propertyManagement',
  },
  {
    title: 'Leads',
    href: '/admin/crm/leads',
    icon: 'Users',
    feature: 'leadManagement',
  },
  {
    title: 'Visitas',
    href: '/admin/crm/visits',
    icon: 'Calendar',
    feature: 'visitScheduling',
  },
  {
    title: 'Propostas',
    href: '/admin/crm/proposals',
    icon: 'FileText',
    feature: 'proposalManagement',
  },
  {
    title: 'Contratos',
    href: '/admin/crm/contracts',
    icon: 'FileCheck',
    feature: 'contractManagement',
  },
  {
    title: 'Comunicações',
    href: '/admin/communications',
    icon: 'Mail',
    children: [
      {
        title: 'Templates',
        href: '/admin/communications/templates',
        feature: 'emailTemplates',
      },
      {
        title: 'SMS',
        href: '/admin/communications/sms',
        feature: 'smsIntegration',
        badge: 'Beta',
      },
      {
        title: 'WhatsApp',
        href: '/admin/communications/whatsapp',
        feature: 'whatsappIntegration',
        badge: 'Beta',
      },
    ],
  },
  {
    title: 'Relatórios',
    href: '/admin/reports',
    icon: 'BarChart3',
    feature: 'advancedReports',
  },
  {
    title: 'Configurações',
    href: '/admin/settings',
    icon: 'Settings',
  },
]

// Filter navigation based on enabled features
export function getFilteredNavigation(): NavItem[] {
  return navigationConfig.filter(item => {
    if (item.feature && !isFeatureEnabled(item.feature)) {
      return false
    }
    
    if (item.children) {
      item.children = item.children.filter(child => 
        !child.feature || isFeatureEnabled(child.feature)
      )
    }
    
    return true
  })
}
\`\`\`

### Database Schema Customization

#### 1. Custom Fields Configuration
\`\`\`typescript
// config/custom-fields.ts
export interface CustomField {
  name: string
  label: string
  type: 'text' | 'number' | 'boolean' | 'date' | 'select' | 'multiselect'
  required?: boolean
  options?: string[] // For select/multiselect
  validation?: RegExp
  placeholder?: string
  helpText?: string
}

export const customFieldsConfig = {
  property: [
    {
      name: 'mls_number',
      label: 'MLS Number',
      type: 'text' as const,
      required: false,
      placeholder: 'Enter MLS number',
    },
    {
      name: 'hoa_fee',
      label: 'HOA Fee',
      type: 'number' as const,
      required: false,
      placeholder: 'Monthly HOA fee',
    },
    {
      name: 'pet_friendly',
      label: 'Pet Friendly',
      type: 'boolean' as const,
      required: false,
    },
    {
      name: 'property_condition',
      label: 'Property Condition',
      type: 'select' as const,
      required: false,
      options: ['Excellent', 'Good', 'Fair', 'Needs Work'],
    },
  ],
  
  lead: [
    {
      name: 'referral_source',
      label: 'How did you hear about us?',
      type: 'select' as const,
      required: false,
      options: ['Google', 'Facebook', 'Referral', 'Sign', 'Other'],
    },
    {
      name: 'preapproved',
      label: 'Pre-approved for Financing',
      type: 'boolean' as const,
      required: false,
    },
    {
      name: 'timeline',
      label: 'Purchase Timeline',
      type: 'select' as const,
      required: false,
      options: ['Immediately', '1-3 months', '3-6 months', '6+ months'],
    },
  ],
  
  contact: [
    {
      name: 'company',
      label: 'Company',
      type: 'text' as const,
      required: false,
      placeholder: 'Company name',
    },
    {
      name: 'job_title',
      label: 'Job Title',
      type: 'text' as const,
      required: false,
      placeholder: 'Job title',
    },
    {
      name: 'linkedin_url',
      label: 'LinkedIn Profile',
      type: 'text' as const,
      required: false,
      validation: /^https:\/\/[a-z]{2,3}\.linkedin\.com\/.*$/,
      placeholder: 'https://linkedin.com/in/username',
    },
  ],
}

// Helper function to get custom fields for an entity
export function getCustomFields(entity: keyof typeof customFieldsConfig): CustomField[] {
  return customFieldsConfig[entity] || []
}
\`\`\`

#### 2. Dynamic Schema Extension
\`\`\`typescript
// lib/schema-builder.ts
import { customFieldsConfig } from '@/config/custom-fields'

export function buildExtendedSchema(baseSchema: any, entity: string) {
  const customFields = customFieldsConfig[entity as keyof typeof customFieldsConfig] || []
  
  const extendedSchema = { ...baseSchema }
  
  customFields.forEach(field => {
    switch (field.type) {
      case 'text':
        extendedSchema[field.name] = {
          type: 'string',
          required: field.required || false,
          validation: field.validation,
        }
        break
      case 'number':
        extendedSchema[field.name] = {
          type: 'number',
          required: field.required || false,
        }
        break
      case 'boolean':
        extendedSchema[field.name] = {
          type: 'boolean',
          default: false,
        }
        break
      case 'date':
        extendedSchema[field.name] = {
          type: 'date',
          required: field.required || false,
        }
        break
      case 'select':
      case 'multiselect':
        extendedSchema[field.name] = {
          type: field.type === 'multiselect' ? 'array' : 'string',
          enum: field.options,
          required: field.required || false,
        }
        break
    }
  })
  
  return extendedSchema
}
\`\`\`

## 🌍 Localization and Multi-Language Support

### Language Configuration

#### 1. Supported Languages Setup
\`\`\`typescript
// config/i18n.ts
export const supportedLocales = {
  'pt-BR': {
    name: 'Português (Brasil)',
    flag: '🇧🇷',
    dateFormat: 'DD/MM/YYYY',
    timeFormat: '24h',
    currency: 'BRL',
    currencySymbol: 'R$',
    phoneFormat: '+55 (##) #####-####',
    zipFormat: '#####-###',
  },
  'en-US': {
    name: 'English (US)',
    flag: '🇺🇸',
    dateFormat: 'MM/DD/YYYY',
    timeFormat: '12h',
    currency: 'USD',
    currencySymbol: '$',
    phoneFormat: '+1 (###) ###-####',
    zipFormat: '#####',
  },
  'es-ES': {
    name: 'Español (España)',
    flag: '🇪🇸',
    dateFormat: 'DD/MM/YYYY',
    timeFormat: '24h',
    currency: 'EUR',
    currencySymbol: '€',
    phoneFormat: '+34 ### ### ###',
    zipFormat: '#####',
  },
  'fr-FR': {
    name: 'Français (France)',
    flag: '🇫🇷',
    dateFormat: 'DD/MM/YYYY',
    timeFormat: '24h',
    currency: 'EUR',
    currencySymbol: '€',
    phoneFormat: '+33 # ## ## ## ##',
    zipFormat: '#####',
  },
} as const

export type SupportedLocale = keyof typeof supportedLocales
export const defaultLocale: SupportedLocale = 'pt-BR'

// Regional property type translations
export const propertyTypes = {
  'pt-BR': {
    apartment: 'Apartamento',
    house: 'Casa',
    condo: 'Condomínio',
    townhouse: 'Sobrado',
    land: 'Terreno',
    commercial: 'Comercial',
    industrial: 'Industrial',
  },
  'en-US': {
    apartment: 'Apartment',
    house: 'House',
    condo: 'Condo',
    townhouse: 'Townhouse',
    land: 'Land',
    commercial: 'Commercial',
    industrial: 'Industrial',
  },
  'es-ES': {
    apartment: 'Apartamento',
    house: 'Casa',
    condo: 'Condominio',
    townhouse: 'Casa Adosada',
    land: 'Terreno',
    commercial: 'Comercial',
    industrial: 'Industrial',
  },
  'fr-FR': {
    apartment: 'Appartement',
    house: 'Maison',
    condo: 'Copropriété',
    townhouse: 'Maison de Ville',
    land: 'Terrain',
    commercial: 'Commercial',
    industrial: 'Industriel',
  },
}
\`\`\`

#### 2. Translation Files
\`\`\`json
// locales/pt-BR.json
{
  "common": {
    "loading": "Carregando...",
    "save": "Salvar",
    "cancel": "Cancelar",
    "delete": "Excluir",
    "edit": "Editar",
    "view": "Visualizar",
    "search": "Pesquisar",
    "filter": "Filtrar",
    "export": "Exportar",
    "import": "Importar",
    "total": "Total",
    "actions": "Ações"
  },
  "navigation": {
    "dashboard": "Dashboard",
    "properties": "Imóveis",
    "leads": "Leads",
    "visits": "Visitas",
    "proposals": "Propostas",
    "contracts": "Contratos",
    "communications": "Comunicações",
    "reports": "Relatórios",
    "settings": "Configurações"
  },
  "properties": {
    "title": "Gerenciar Imóveis",
    "add_new": "Adicionar Imóvel",
    "property_details": "Detalhes do Imóvel",
    "price": "Preço",
    "bedrooms": "Quartos",
    "bathrooms": "Banheiros",
    "area": "Área",
    "status": {
      "available": "Disponível",
      "sold": "Vendido",
      "rented": "Alugado",
      "pending": "Pendente"
    },
    "type": {
      "apartment": "Apartamento",
      "house": "Casa",
      "condo": "Condomínio",
      "townhouse": "Sobrado",
      "land": "Terreno",
      "commercial": "Comercial"
    }
  },
  "leads": {
    "title": "Gerenciar Leads",
    "add_new": "Adicionar Lead",
    "lead_details": "Detalhes do Lead",
    "name": "Nome",
    "email": "E-mail",
    "phone": "Telefone",
    "budget": "Orçamento",
    "status": {
      "new": "Novo",
      "contacted": "Contatado",
      "qualified": "Qualificado",
      "converted": "Convertido",
      "lost": "Perdido"
    },
    "source": {
      "website": "Site",
      "referral": "Indicação",
      "social_media": "Redes Sociais",
      "advertising": "Publicidade",
      "other": "Outro"
    }
  },
  "visits": {
    "title": "Agendar Visitas",
    "schedule_visit": "Agendar Visita",
    "visit_details": "Detalhes da Visita",
    "date": "Data",
    "time": "Horário",
    "duration": "Duração",
    "agent": "Corretor",
    "client": "Cliente",
    "property": "Imóvel",
    "status": {
      "scheduled": "Agendada",
      "confirmed": "Confirmada",
      "completed": "Realizada",
      "cancelled": "Cancelada",
      "no_show": "Não Compareceu"
    }
  },
  "email": {
    "templates": {
      "welcome": {
        "subject": "Bem-vindo à {{companyName}}!",
        "greeting": "Olá {{clientName}},",
        "body": "Obrigado por escolher nossos serviços imobiliários. Estamos aqui para ajudá-lo a encontrar o imóvel perfeito."
      },
      "visit_confirmation": {
        "subject": "Confirmação de Visita - {{propertyTitle}}",
        "greeting": "Olá {{clientName}},",
        "body": "Sua visita ao imóvel {{propertyTitle}} foi confirmada para {{visitDate}} às {{visitTime}}."
      }
    }
  },
  "validation": {
    "required": "Este campo é obrigatório",
    "email": "Digite um e-mail válido",
    "phone": "Digite um telefone válido",
    "min_length": "Mínimo de {{min}} caracteres",
    "max_length": "Máximo de {{max}} caracteres",
    "number": "Digite um número válido",
    "positive": "O valor deve ser positivo"
  },
  "errors": {
    "generic": "Ocorreu um erro. Tente novamente.",
    "network": "Erro de conexão. Verifique sua internet.",
    "unauthorized": "Acesso não autorizado",
    "forbidden": "Você não tem permissão para esta ação",
    "not_found": "Item não encontrado",
    "validation": "Dados inválidos fornecidos"
  },
  "success": {
    "saved": "Salvo com sucesso!",
    "deleted": "Excluído com sucesso!",
    "updated": "Atualizado com sucesso!",
    "sent": "Enviado com sucesso!"
  }
}
\`\`\`

\`\`\`json
// locales/en-US.json
{
  "common": {
    "loading": "Loading...",
    "save": "Save",
    "cancel": "Cancel",
    "delete": "Delete",
    "edit": "Edit",
    "view": "View",
    "search": "Search",
    "filter": "Filter",
    "export": "Export",
    "import": "Import",
    "total": "Total",
    "actions": "Actions"
  },
  "navigation": {
    "dashboard": "Dashboard",
    "properties": "Properties",
    "leads": "Leads",
    "visits": "Visits",
    "proposals": "Proposals",
    "contracts": "Contracts",
    "communications": "Communications",
    "reports": "Reports",
    "settings": "Settings"
  },
  "properties": {
    "title": "Manage Properties",
    "add_new": "Add Property",
    "property_details": "Property Details",
    "price": "Price",
    "bedrooms": "Bedrooms",
    "bathrooms": "Bathrooms",
    "area": "Area",
    "status": {
      "available": "Available",
      "sold": "Sold",
      "rented": "Rented",
      "pending": "Pending"
    },
    "type": {
      "apartment": "Apartment",
      "house": "House",
      "condo": "Condo",
      "townhouse": "Townhouse",
      "land": "Land",
      "commercial": "Commercial"
    }
  }
}
\`\`\`

#### 3. Translation Hook Implementation
\`\`\`typescript
// lib/use-translation.ts
import { useRouter } from 'next/router'
import { supportedLocales, defaultLocale, type SupportedLocale } from '@/config/i18n'

// Translation files
const translations: Record<SupportedLocale, any> = {
  'pt-BR': require('@/locales/pt-BR.json'),
  'en-US': require('@/locales/en-US.json'),
  'es-ES': require('@/locales/es-ES.json'),
  'fr-FR': require('@/locales/fr-FR.json'),
}

export function useTranslation() {
  const router = useRouter()
  const locale = (router.locale as SupportedLocale) || defaultLocale
  
  const t = (key: string, variables?: Record<string, string | number>) => {
    const keys = key.split('.')
    let value = translations[locale]
    
    for (const k of keys) {
      value = value?.[k]
    }
    
    if (!value) {
      // Fallback to default locale
      value = translations[defaultLocale]
      for (const k of keys) {
        value = value?.[k]
      }
    }
    
    if (!value) {
      console.warn(`Translation missing for key: ${key}`)
      return key
    }
    
    // Replace variables
    if (variables) {
      Object.entries(variables).forEach(([variable, replacement]) => {
        value = value.replace(new RegExp(`{{${variable}}}`, 'g'), String(replacement))
      })
    }
    
    return value
  }
  
  const formatCurrency = (amount: number) => {
    const localeConfig = supportedLocales[locale]
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: localeConfig.currency,
    }).format(amount)
  }
  
  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat(locale).format(date)
  }
  
  const formatPhone = (phone: string) => {
    const localeConfig = supportedLocales[locale]
    // Implementation depends on locale format
    return phone // Simplified for example
  }
  
  return {
    t,
    locale,
    localeConfig: supportedLocales[locale],
    formatCurrency,
    formatDate,
    formatPhone,
  }
}
\`\`\`

### Regional Customization

#### 1. Regional Business Rules
\`\`\`typescript
// config/regional.ts
import type { SupportedLocale } from './i18n'

export const regionalConfig = {
  'pt-BR': {
    businessRules: {
      commissionTax: 0.15, // 15% tax on commission
      propertyTax: 'IPTU',
      registrationRequired: true,
      creci: true, // CRECI registration required
    },
    propertyFields: {
      registry: 'Matrícula',
      iptu: 'IPTU Anual',
      condominium: 'Condomínio',
    },
    legal: {
      contracts: 'pt-BR',
      termsOfService: '/legal/pt-br/terms',
      privacyPolicy: '/legal/pt-br/privacy',
    },
    integrations: {
      maps: 'google', // or 'here' for Brazil-specific
      payment: 'pix', // PIX payment system
      sms: 'zenvia',
    },
  },
  
  'en-US': {
    businessRules: {
      commissionTax: 0.10, // 10% tax on commission
      propertyTax: 'Property Tax',
      registrationRequired: true,
      mls: true, // MLS integration
    },
    propertyFields: {
      mls: 'MLS Number',
      hoa: 'HOA Fee',
      taxes: 'Annual Taxes',
    },
    legal: {
      contracts: 'en-US',
      termsOfService: '/legal/en-us/terms',
      privacyPolicy: '/legal/en-us/privacy',
    },
    integrations: {
      maps: 'google',
      payment: 'stripe',
      sms: 'twilio',
    },
  },
  
  'es-ES': {
    businessRules: {
      commissionTax: 0.21, // 21% VAT
      propertyTax: 'IBI',
      registrationRequired: true,
      collegioRequired: true, // Colegio de Agentes Inmobiliarios
    },
    propertyFields: {
      ibi: 'IBI Anual',
      community: 'Gastos Comunidad',
      energyCert: 'Certificado Energético',
    },
    legal: {
      contracts: 'es-ES',
      termsOfService: '/legal/es-es/terms',
      privacyPolicy: '/legal/es-es/privacy',
    },
    integrations: {
      maps: 'google',
      payment: 'stripe',
      sms: 'clicksend',
    },
  },
}

export function getRegionalConfig(locale: SupportedLocale) {
  return regionalConfig[locale] || regionalConfig['en-US']
}
\`\`\`

## 📧 Email Template Customization

### Email Template System

#### 1. Base Email Template
\`\`\`tsx
// components/email/email-base.tsx
import { companyConfig } from '@/config/company'
import { brandConfig } from '@/config/brand'

interface EmailBaseProps {
  children: React.ReactNode
  title: string
  preheader?: string
  locale?: string
}

export function EmailBase({ children, title, preheader, locale = 'pt-BR' }: EmailBaseProps) {
  const isRTL = ['ar', 'he', 'fa'].includes(locale.split('-')[0])
  
  return (
    <html lang={locale} dir={isRTL ? 'rtl'  'he', 'fa'].includes(locale.split('-')[0])
  
  return (
    <html lang={locale} dir={isRTL ? 'rtl' : 'ltr'}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>{title}</title>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
          
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }
          
          body {
            font-family: 'Inter', Arial, sans-serif;
            line-height: 1.6;
            color: #374151;
            background-color: #f9fafb;
          }
          
          .email-container {
            max-width: 600px;
            margin: 0 auto;
            background-color: #ffffff;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
          }
          
          .email-header {
            background: linear-gradient(135deg, ${brandConfig.colors.primary[500]}, ${brandConfig.colors.primary[600]});
            padding: 32px 24px;
            text-align: center;
          }
          
          .email-logo {
            max-height: 48px;
            margin-bottom: 16px;
          }
          
          .email-body {
            padding: 32px 24px;
          }
          
          .email-footer {
            background-color: #f9fafb;
            padding: 24px;
            border-top: 1px solid #e5e7eb;
            text-align: center;
            font-size: 14px;
            color: #6b7280;
          }
          
          .btn-primary {
            display: inline-block;
            background-color: ${brandConfig.colors.primary[500]};
            color: white !important;
            text-decoration: none;
            padding: 12px 24px;
            border-radius: 8px;
            font-weight: 600;
            margin: 16px 0;
            transition: background-color 0.2s;
          }
          
          .btn-primary:hover {
            background-color: ${brandConfig.colors.primary[600]};
          }
          
          .property-card {
            border: 1px solid #e5e7eb;
            border-radius: 12px;
            overflow: hidden;
            margin: 16px 0;
          }
          
          .property-image {
            width: 100%;
            height: 200px;
            object-fit: cover;
          }
          
          .property-content {
            padding: 16px;
          }
          
          .price {
            font-size: 24px;
            font-weight: 700;
            color: ${brandConfig.colors.primary[600]};
            margin-bottom: 8px;
          }
          
          .property-title {
            font-size: 18px;
            font-weight: 600;
            margin-bottom: 8px;
          }
          
          .property-details {
            color: #6b7280;
            font-size: 14px;
          }
          
          @media only screen and (max-width: 600px) {
            .email-container {
              width: 100% !important;
              margin: 0 !important;
            }
            
            .email-header,
            .email-body,
            .email-footer {
              padding: 20px 16px !important;
            }
          }
        `}</style>
      </head>
      <body>
        {preheader && (
          <div style={{ display: 'none', overflow: 'hidden', lineHeight: 1, opacity: 0, maxHeight: 0, maxWidth: 0 }}>
            {preheader}
          </div>
        )}
        
        <div className="email-container">
          <div className="email-header">
            <img 
              src={`${companyConfig.contact.website}${brandConfig.logo.light}`}
              alt={companyConfig.name}
              className="email-logo"
            />
            <h1 style={{ color: 'white', fontSize: '24px', fontWeight: '700' }}>
              {companyConfig.name}
            </h1>
          </div>
          
          <div className="email-body">
            {children}
          </div>
          
          <div className="email-footer">
            <p><strong>{companyConfig.name}</strong></p>
            <p>{companyConfig.contact.address.street}</p>
            <p>{companyConfig.contact.address.city}, {companyConfig.contact.address.state} {companyConfig.contact.address.zip}</p>
            <p>
              <a href={`tel:${companyConfig.contact.phone}`} style={{ color: '#6b7280', textDecoration: 'none' }}>
                {companyConfig.contact.phone}
              </a>
              {' | '}
              <a href={`mailto:${companyConfig.contact.email}`} style={{ color: '#6b7280', textDecoration: 'none' }}>
                {companyConfig.contact.email}
              </a>
            </p>
            <p style={{ marginTop: '16px', fontSize: '12px' }}>
              © {companyConfig.legal.copyrightYear} {companyConfig.legal.copyrightHolder}. All rights reserved.
            </p>
            <p style={{ fontSize: '12px', marginTop: '8px' }}>
              <a href={`${companyConfig.contact.website}/unsubscribe`} style={{ color: '#6b7280' }}>
                Unsubscribe
              </a>
              {' | '}
              <a href={`${companyConfig.contact.website}${companyConfig.legal.privacyUrl}`} style={{ color: '#6b7280' }}>
                Privacy Policy
              </a>
            </p>
          </div>
        </div>
      </body>
    </html>
  )
}
\`\`\`

#### 2. Customizable Welcome Email
\`\`\`tsx
// components/email/templates/welcome-lead.tsx
import { EmailBase } from '../email-base'
import { useTranslation } from '@/lib/use-translation'

interface WelcomeLeadEmailProps {
  clientName: string
  agentName: string
  agentEmail: string
  agentPhone: string
  companyName: string
  locale?: string
}

export function WelcomeLeadEmail({
  clientName,
  agentName,
  agentEmail,
  agentPhone,
  companyName,
  locale = 'pt-BR'
}: WelcomeLeadEmailProps) {
  const { t } = useTranslation()
  
  return (
    <EmailBase
      title={t('email.templates.welcome.subject', { companyName })}
      preheader={t('email.templates.welcome.preheader')}
      locale={locale}
    >
      <h2 style={{ fontSize: '28px', fontWeight: '700', marginBottom: '24px', color: '#1f2937' }}>
        {t('email.templates.welcome.greeting', { clientName })}
      </h2>
      
      <p style={{ fontSize: '16px', marginBottom: '20px', lineHeight: '1.6' }}>
        {t('email.templates.welcome.body', { companyName })}
      </p>
      
      <div style={{ 
        backgroundColor: '#f3f4f6', 
        padding: '24px', 
        borderRadius: '12px', 
        margin: '24px 0',
        border: '1px solid #e5e7eb'
      }}>
        <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '16px', color: '#374151' }}>
          {t('email.templates.welcome.agent_info')}
        </h3>
        <p style={{ margin: '8px 0', fontSize: '16px' }}>
          <strong>{t('common.agent')}:</strong> {agentName}
        </p>
        <p style={{ margin: '8px 0', fontSize: '16px' }}>
          <strong>{t('common.email')}:</strong> 
          <a href={`mailto:${agentEmail}`} style={{ color: '#2563eb', textDecoration: 'none' }}>
            {agentEmail}
          </a>
        </p>
        <p style={{ margin: '8px 0', fontSize: '16px' }}>
          <strong>{t('common.phone')}:</strong> 
          <a href={`tel:${agentPhone}`} style={{ color: '#2563eb', textDecoration: 'none' }}>
            {agentPhone}
          </a>
        </p>
      </div>
      
      <div style={{ textAlign: 'center', margin: '32px 0' }}>
        <a 
          href={`${process.env.NEXT_PUBLIC_APP_URL}/properties`}
          className="btn-primary"
          style={{ 
            display: 'inline-block',
            backgroundColor: '#2563eb',
            color: 'white',
            textDecoration: 'none',
            padding: '14px 28px',
            borderRadius: '8px',
            fontWeight: '600',
            fontSize: '16px'
          }}
        >
          {t('email.templates.welcome.cta_button')}
        </a>
      </div>
      
      <p style={{ fontSize: '14px', color: '#6b7280', marginTop: '24px', lineHeight: '1.5' }}>
        {t('email.templates.welcome.footer_text')}
      </p>
    </EmailBase>
  )
}
\`\`\`

### White Label Email Configuration

#### 1. Email Branding Configuration
\`\`\`typescript
// config/email-branding.ts
export const emailBrandingConfig = {
  // Colors from brand config
  primaryColor: brandConfig.colors.primary[500],
  secondaryColor: brandConfig.colors.secondary[500],
  
  // Typography
  fontFamily: brandConfig.fonts.primary.join(', '),
  
  // Logo settings
  logo: {
    url: `${process.env.NEXT_PUBLIC_APP_URL}${brandConfig.logo.light}`,
    height: 48,
    alt: companyConfig.name,
  },
  
  // Footer customization
  footer: {
    showSocial: true,
    socialLinks: companyConfig.social,
    showAddress: true,
    customText: process.env.EMAIL_FOOTER_TEXT || '',
    unsubscribeText: 'If you no longer wish to receive these emails, you can unsubscribe here.',
  },
  
  // Button styling
  buttons: {
    primary: {
      backgroundColor: brandConfig.colors.primary[500],
      color: '#ffffff',
      borderRadius: '8px',
      padding: '12px 24px',
      fontWeight: '600',
    },
    secondary: {
      backgroundColor: 'transparent',
      color: brandConfig.colors.primary[500],
      border: `2px solid ${brandConfig.colors.primary[500]}`,
      borderRadius: '8px',
      padding: '10px 22px',
      fontWeight: '600',
    },
  },
  
  // Layout settings
  layout: {
    maxWidth: '600px',
    padding: '24px',
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
  },
}
\`\`\`

## 📝 Legal Documents and Compliance

### Terms of Service Template

#### 1. Customizable Terms of Service
\`\`\`markdown
<!-- legal/terms-template.md -->
# Terms of Service

**Effective Date:** {{effectiveDate}}
**Last Updated:** {{lastUpdated}}

## 1. Agreement to Terms

By accessing and using {{companyName}} ("the Service", "we", "us", or "our"), you agree to be bound by these Terms of Service and all applicable laws and regulations.

## 2. Description of Service

{{companyName}} provides a real estate customer relationship management (CRM) platform that enables real estate professionals to:

- Manage property listings and information
- Track and nurture leads
- Schedule and manage property visits
- Create and manage proposals and contracts
- Communicate with clients through various channels
- Generate reports and analytics

## 3. User Accounts and Registration

### 3.1 Account Creation
To use certain features of the Service, you must create an account by providing accurate and complete information.

### 3.2 Account Security
You are responsible for:
- Maintaining the confidentiality of your account credentials
- All activities that occur under your account
- Immediately notifying us of any unauthorized access

### 3.3 Account Termination
We reserve the right to suspend or terminate accounts that violate these terms.

## 4. Acceptable Use Policy

You agree not to use the Service to:
- Violate any applicable laws or regulations
- Infringe on intellectual property rights
- Transmit harmful, threatening, or offensive content
- Attempt to gain unauthorized access to our systems
- Use the Service for any fraudulent or misleading purposes

## 5. Privacy and Data Protection

Your privacy is important to us. Please review our Privacy Policy at {{privacyPolicyUrl}} to understand how we collect, use, and protect your information.

### 5.1 Data Processing
We process personal data in accordance with:
- {{dataProtectionLaws}} (e.g., GDPR, LGPD, CCPA)
- Industry best practices for data security
- Our published Privacy Policy

### 5.2 Data Retention
We retain your data for as long as necessary to provide the Service and comply with legal obligations.

## 6. Intellectual Property

### 6.1 Our Content
The Service and its original content, features, and functionality are owned by {{companyName}} and are protected by copyright, trademark, and other laws.

### 6.2 Your Content
You retain ownership of content you upload to the Service. By uploading content, you grant us a limited license to use, display, and distribute such content as necessary to provide the Service.

## 7. Payment Terms

{{#if hasPaidPlans}}
### 7.1 Subscription Fees
Some features of the Service require payment of subscription fees. All fees are non-refundable unless otherwise specified.

### 7.2 Automatic Renewal
Subscriptions automatically renew unless cancelled before the renewal date.

### 7.3 Price Changes
We reserve the right to modify subscription prices with {{priceChangeNotice}} days' notice.
{{/if}}

## 8. Limitation of Liability

TO THE MAXIMUM EXTENT PERMITTED BY LAW, {{companyName}} SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES.

## 9. Indemnification

You agree to indemnify and hold harmless {{companyName}} from any claims, damages, or expenses arising from your use of the Service or violation of these terms.

## 10. Modifications to Terms

We reserve the right to modify these terms at any time. We will notify users of significant changes via email or through the Service.

## 11. Governing Law

These terms are governed by the laws of {{jurisdiction}} without regard to conflict of law principles.

## 12. Contact Information

For questions about these Terms of Service, please contact us at:

**{{companyName}}**
Email: {{contactEmail}}
Phone: {{contactPhone}}
Address: {{companyAddress}}

---

*This document was last updated on {{lastUpdated}}.*
\`\`\`

#### 2. Privacy Policy Template
\`\`\`markdown
<!-- legal/privacy-policy-template.md -->
# Privacy Policy

**Effective Date:** {{effectiveDate}}
**Last Updated:** {{lastUpdated}}

## 1. Introduction

{{companyName}} ("we", "us", or "our") respects your privacy and is committed to protecting your personal data. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our real estate CRM platform.

## 2. Information We Collect

### 2.1 Personal Information
We collect information you provide directly to us, such as:
- Name, email address, and phone number
- Professional information (real estate license, company)
- Account credentials and preferences
- Property and client information you upload
- Communication preferences

### 2.2 Automatically Collected Information
We automatically collect certain information when you use our Service:
- IP address and device information
- Browser type and version
- Usage patterns and preferences
- Log files and analytics data

### 2.3 Cookies and Tracking Technologies
We use cookies and similar technologies to:
- Remember your preferences
- Analyze usage patterns
- Improve our Service
- Provide personalized experiences

## 3. How We Use Your Information

We use your information to:
- Provide and maintain our Service
- Process transactions and send notifications
- Respond to your inquiries and provide support
- Send marketing communications (with your consent)
- Comply with legal obligations
- Improve our Service and develop new features

## 4. Information Sharing and Disclosure

We may share your information with:

### 4.1 Service Providers
Third-party vendors who help us provide our Service, such as:
- Cloud hosting providers
- Email service providers
- Payment processors
- Analytics providers

### 4.2 Legal Requirements
We may disclose information when required by law or to:
- Comply with legal processes
- Protect our rights and property
- Ensure user safety
- Prevent fraud or abuse

### 4.3 Business Transfers
In the event of a merger, acquisition, or sale of assets, user information may be transferred as part of the transaction.

## 5. Data Security

We implement appropriate technical and organizational measures to protect your information:
- Encryption of data in transit and at rest
- Regular security assessments
- Access controls and authentication
- Employee training on data protection

## 6. Your Rights and Choices

Depending on your location, you may have the right to:
- Access your personal information
- Correct inaccurate information
- Delete your information
- Object to processing
- Data portability
- Withdraw consent

To exercise these rights, contact us at {{privacyEmail}}.

## 7. International Data Transfers

{{#if internationalTransfers}}
Your information may be transferred to and processed in countries other than your own. We ensure appropriate safeguards are in place for such transfers.
{{/if}}

## 8. Children's Privacy

Our Service is not intended for children under {{minimumAge}}. We do not knowingly collect personal information from children under this age.

## 9. Changes to This Privacy Policy

We may update this Privacy Policy periodically. We will notify you of significant changes by:
- Posting the updated policy on our website
- Sending an email notification
- Providing notice through our Service

## 10. Contact Us

For questions about this Privacy Policy or our privacy practices, contact us at:

**Privacy Officer**
{{companyName}}
Email: {{privacyEmail}}
Phone: {{contactPhone}}
Address: {{companyAddress}}

{{#if dataProtectionOfficer}}
**Data Protection Officer**
Email: {{dpoEmail}}
{{/if}}

---

*This Privacy Policy was last updated on {{lastUpdated}}.*
\`\`\`

### Legal Document Generation

#### 1. Document Template Engine
\`\`\`typescript
// lib/legal-documents.ts
import Handlebars from 'handlebars'
import { companyConfig } from '@/config/company'
import { readFileSync } from 'fs'
import { join } from 'path'

interface DocumentVariables {
  companyName: string
  effectiveDate: string
  lastUpdated: string
  contactEmail: string
  contactPhone: string
  companyAddress: string
  privacyPolicyUrl: string
  jurisdiction: string
  dataProtectionLaws: string
  minimumAge: number
  hasPaidPlans: boolean
  priceChangeNotice: number
  privacyEmail: string
  dpoEmail?: string
  internationalTransfers: boolean
}

export class LegalDocumentGenerator {
  private templates: Map<string, HandlebarsTemplateDelegate> = new Map()
  
  constructor() {
    this.loadTemplates()
  }
  
  private loadTemplates() {
    const templateDir = join(process.cwd(), 'legal')
    const templates = [
      'terms-template.md',
      'privacy-policy-template.md',
      'cookie-policy-template.md',
      'data-processing-agreement-template.md',
    ]
    
    templates.forEach(template => {
      try {
        const content = readFileSync(join(templateDir, template), 'utf-8')
        const compiled = Handlebars.compile(content)
        this.templates.set(template.replace('-template.md', ''), compiled)
      } catch (error) {
        console.warn(`Template ${template} not found`)
      }
    })
  }
  
  generateDocument(type: string, customVariables: Partial<DocumentVariables> = {}): string {
    const template = this.templates.get(type)
    if (!template) {
      throw new Error(`Template for ${type} not found`)
    }
    
    const variables: DocumentVariables = {
      companyName: companyConfig.name,
      effectiveDate: new Date().toLocaleDateString(),
      lastUpdated: new Date().toLocaleDateString(),
      contactEmail: companyConfig.contact.email,
      contactPhone: companyConfig.contact.phone,
      companyAddress: `${companyConfig.contact.address.street}, ${companyConfig.contact.address.city}, ${companyConfig.contact.address.state} ${companyConfig.contact.address.zip}`,
      privacyPolicyUrl: `${companyConfig.contact.website}/privacy-policy`,
      jurisdiction: process.env.LEGAL_JURISDICTION || 'State of California',
      dataProtectionLaws: process.env.DATA_PROTECTION_LAWS || 'CCPA and GDPR',
      minimumAge: parseInt(process.env.MINIMUM_AGE || '13'),
      hasPaidPlans: process.env.HAS_PAID_PLANS === 'true',
      priceChangeNotice: parseInt(process.env.PRICE_CHANGE_NOTICE_DAYS || '30'),
      privacyEmail: process.env.PRIVACY_EMAIL || companyConfig.contact.email,
      dpoEmail: process.env.DPO_EMAIL,
      internationalTransfers: process.env.INTERNATIONAL_TRANSFERS === 'true',
      ...customVariables,
    }
    
    return template(variables)
  }
  
  generateAllDocuments(customVariables: Partial<DocumentVariables> = {}): Record<string, string> {
    const documents: Record<string, string> = {}
    
    for (const [type] of this.templates) {
      try {
        documents[type] = this.generateDocument(type, customVariables)
      } catch (error) {
        console.error(`Error generating ${type}:`, error)
      }
    }
    
    return documents
  }
}

// Usage example
export function generateLegalDocuments() {
  const generator = new LegalDocumentGenerator()
  
  return generator.generateAllDocuments({
    companyName: process.env.NEXT_PUBLIC_COMPANY_NAME!,
    jurisdiction: process.env.LEGAL_JURISDICTION,
    dataProtectionLaws: process.env.DATA_PROTECTION_LAWS,
  })
}
\`\`\`

This comprehensive white label customization guide provides everything needed to rebrand and customize the Real Estate CRM platform for different clients and markets. The modular approach allows for easy customization while maintaining the core functionality of the platform.

---

Next: [User Manual](./user-manual.md)
