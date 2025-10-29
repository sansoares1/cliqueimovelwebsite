# Configuration Guide

This guide covers all configuration options for the Real Estate CRM platform.

## 📁 Configuration Files

### Environment Variables (.env.local)
The primary configuration file containing sensitive and environment-specific settings.

\`\`\`bash
# =================================
# DATABASE CONFIGURATION
# =================================

# PostgreSQL Database URL
DATABASE_URL="postgresql://username:password@host:port/database_name"

# Database SSL Configuration (for production)
DATABASE_SSL=true
DATABASE_SSL_REJECT_UNAUTHORIZED=false

# =================================
# AUTHENTICATION CONFIGURATION
# =================================

# NextAuth.js Secret (generate with: openssl rand -base64 32)
NEXTAUTH_SECRET="your-super-secret-jwt-key-minimum-32-characters"

# Application URL (change for production)
NEXTAUTH_URL="http://localhost:3000"

# Session configuration
SESSION_MAX_AGE=86400  # 24 hours in seconds
JWT_MAX_AGE=86400      # 24 hours in seconds

# =================================
# EMAIL CONFIGURATION
# =================================

# SMTP Settings (SendGrid example)
SMTP_HOST="smtp.sendgrid.net"
SMTP_PORT=587
SMTP_SECURE=false  # true for 465, false for other ports
SMTP_USER="apikey"
SMTP_PASS="your-sendgrid-api-key"
SMTP_FROM="noreply@yourcompany.com"
SMTP_FROM_NAME="Your Company Name"

# Email rate limiting
EMAIL_RATE_LIMIT=100  # emails per hour

# =================================
# FILE STORAGE CONFIGURATION
# =================================

# Storage Type: 'local' or 's3'
STORAGE_TYPE="local"

# Local Storage (if STORAGE_TYPE=local)
UPLOAD_DIR="./uploads"
MAX_FILE_SIZE=10485760  # 10MB in bytes

# AWS S3 Configuration (if STORAGE_TYPE=s3)
AWS_ACCESS_KEY_ID="your-access-key-id"
AWS_SECRET_ACCESS_KEY="your-secret-access-key"
AWS_REGION="us-east-1"
AWS_S3_BUCKET="your-bucket-name"
AWS_S3_ENDPOINT=""  # Optional, for S3-compatible services

# =================================
# REDIS CONFIGURATION (Optional)
# =================================

# Redis URL for caching and sessions
REDIS_URL="redis://localhost:6379"
REDIS_PASSWORD=""  # If password protected
REDIS_DB=0         # Database number

# Cache configuration
CACHE_TTL=3600     # Default cache TTL in seconds
ENABLE_CACHE=true  # Enable/disable caching

# =================================
# APPLICATION CONFIGURATION
# =================================

# Application Details
NEXT_PUBLIC_APP_NAME="Real Estate CRM"
NEXT_PUBLIC_APP_DESCRIPTION="Professional Real Estate Management Platform"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NEXT_PUBLIC_COMPANY_NAME="Your Company Name"
NEXT_PUBLIC_CONTACT_EMAIL="contact@yourcompany.com"
NEXT_PUBLIC_CONTACT_PHONE="+1 (555) 123-4567"

# Features Toggle
ENABLE_REGISTRATION=false    # Allow new user registration
ENABLE_EMAIL_VERIFICATION=true
ENABLE_FORGOT_PASSWORD=true
ENABLE_SOCIAL_LOGIN=false
ENABLE_TWO_FACTOR=false
ENABLE_AUDIT_LOG=true

# =================================
# SECURITY CONFIGURATION
# =================================

# CORS Configuration
CORS_ORIGIN="http://localhost:3000"  # Comma-separated for multiple origins
CORS_CREDENTIALS=true

# Rate Limiting
RATE_LIMIT_WINDOW=900000  # 15 minutes in milliseconds
RATE_LIMIT_MAX=100        # Max requests per window

# Password Policy
PASSWORD_MIN_LENGTH=8
PASSWORD_REQUIRE_UPPERCASE=true
PASSWORD_REQUIRE_LOWERCASE=true
PASSWORD_REQUIRE_NUMBERS=true
PASSWORD_REQUIRE_SPECIAL=true

# =================================
# THIRD-PARTY INTEGRATIONS
# =================================

# Google Maps API (for property locations)
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY="your-google-maps-api-key-here"

# Payment Processing (Stripe)
STRIPE_PUBLIC_KEY="pk_test_your_stripe_public_key"
STRIPE_SECRET_KEY="sk_test_your_stripe_secret_key"
STRIPE_WEBHOOK_SECRET="whsec_your_webhook_secret"

# SMS Integration (Twilio)
TWILIO_ACCOUNT_SID="your-twilio-account-sid"
TWILIO_AUTH_TOKEN="your-twilio-auth-token"
TWILIO_PHONE_NUMBER="+1234567890"

# WhatsApp Integration
WHATSAPP_API_TOKEN="your-whatsapp-api-token"
WHATSAPP_PHONE_NUMBER_ID="your-phone-number-id"

# =================================
# MONITORING & ANALYTICS
# =================================

# Sentry Error Tracking
SENTRY_DSN="your-sentry-dsn-url"
SENTRY_ORG="your-sentry-org"
SENTRY_PROJECT="your-sentry-project"

# Google Analytics
NEXT_PUBLIC_GA_MEASUREMENT_ID="G-XXXXXXXXXX"

# PostHog Analytics
NEXT_PUBLIC_POSTHOG_KEY="your-posthog-key"
NEXT_PUBLIC_POSTHOG_HOST="https://app.posthog.com"

# =================================
# DEVELOPMENT CONFIGURATION
# =================================

# Development Mode Settings
NODE_ENV="development"  # development, production, test
DEBUG=true
LOG_LEVEL="debug"       # error, warn, info, debug

# Database Logging
DATABASE_LOGGING=true

# =================================
# PRODUCTION CONFIGURATION
# =================================

# Production-specific settings (uncomment for production)
# NODE_ENV="production"
# DEBUG=false
# LOG_LEVEL="info"
# DATABASE_LOGGING=false
# ENABLE_REGISTRATION=false
\`\`\`

### App Configuration (config/app.ts)
\`\`\`typescript
// config/app.ts
export const appConfig = {
  // Application metadata
  name: process.env.NEXT_PUBLIC_APP_NAME || 'Real Estate CRM',
  description: process.env.NEXT_PUBLIC_APP_DESCRIPTION || 'Professional Real Estate Management Platform',
  url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  
  // Company information
  company: {
    name: process.env.NEXT_PUBLIC_COMPANY_NAME || 'Your Company',
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'contact@company.com',
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || '+1 (555) 123-4567',
    address: process.env.NEXT_PUBLIC_COMPANY_ADDRESS || '',
    logo: '/logo.png',
    favicon: '/favicon.ico',
  },

  // Feature flags
  features: {
    registration: process.env.ENABLE_REGISTRATION === 'true',
    emailVerification: process.env.ENABLE_EMAIL_VERIFICATION === 'true',
    forgotPassword: process.env.ENABLE_FORGOT_PASSWORD === 'true',
    socialLogin: process.env.ENABLE_SOCIAL_LOGIN === 'true',
    twoFactor: process.env.ENABLE_TWO_FACTOR === 'true',
    auditLog: process.env.ENABLE_AUDIT_LOG === 'true',
  },

  // UI Configuration
  ui: {
    theme: 'light', // light, dark, system
    primaryColor: 'blue',
    borderRadius: 'md',
    locale: 'pt-BR',
    currency: 'BRL',
    dateFormat: 'DD/MM/YYYY',
    timeFormat: '24h',
  },

  // Business rules
  business: {
    defaultCommissionRate: 6.0, // percentage
    maxFileSize: 10 * 1024 * 1024, // 10MB
    allowedFileTypes: ['jpg', 'jpeg', 'png', 'pdf', 'doc', 'docx'],
    maxImagesPerProperty: 20,
    leadScoreDays: 30, // days to calculate lead score
    visitDuration: 60, // default visit duration in minutes
  },

  // Email settings
  email: {
    from: process.env.SMTP_FROM || 'noreply@company.com',
    fromName: process.env.SMTP_FROM_NAME || 'Real Estate CRM',
    templates: {
      welcome: 'welcome-template',
      visitConfirmation: 'visit-confirmation',
      visitReminder: 'visit-reminder',
      contractUpdate: 'contract-update',
    },
  },

  // Security settings
  security: {
    sessionMaxAge: parseInt(process.env.SESSION_MAX_AGE || '86400'),
    jwtMaxAge: parseInt(process.env.JWT_MAX_AGE || '86400'),
    passwordMinLength: parseInt(process.env.PASSWORD_MIN_LENGTH || '8'),
    maxLoginAttempts: 5,
    lockoutDuration: 15 * 60 * 1000, // 15 minutes
  },

  // Cache settings
  cache: {
    enabled: process.env.ENABLE_CACHE === 'true',
    defaultTTL: parseInt(process.env.CACHE_TTL || '3600'),
    keys: {
      properties: 'properties:',
      leads: 'leads:',
      users: 'users:',
      stats: 'stats:',
    },
  },
}

export default appConfig
\`\`\`

### Database Configuration (config/database.ts)
\`\`\`typescript
// config/database.ts
export const databaseConfig = {
  url: process.env.DATABASE_URL!,
  ssl: process.env.DATABASE_SSL === 'true' ? {
    rejectUnauthorized: process.env.DATABASE_SSL_REJECT_UNAUTHORIZED !== 'false'
  } : false,
  
  // Connection pool settings
  pool: {
    min: 2,
    max: 10,
    idle: 10000,
    acquire: 30000,
  },

  // Logging
  logging: process.env.DATABASE_LOGGING === 'true',

  // Migration settings
  migrations: {
    directory: './prisma/migrations',
    tableName: '_prisma_migrations',
  },

  // Backup settings
  backup: {
    enabled: true,
    schedule: '0 2 * * *', // Daily at 2 AM
    retention: 30, // Keep for 30 days
    location: process.env.BACKUP_LOCATION || './backups',
  },
}
\`\`\`

### Email Configuration (config/email.ts)
\`\`\`typescript
// config/email.ts
export const emailConfig = {
  transport: {
    host: process.env.SMTP_HOST!,
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER!,
      pass: process.env.SMTP_PASS!,
    },
  },

  defaults: {
    from: {
      name: process.env.SMTP_FROM_NAME || 'Real Estate CRM',
      address: process.env.SMTP_FROM!,
    },
  },

  // Email templates configuration
  templates: {
    directory: './emails',
    extension: '.tsx',
    cache: process.env.NODE_ENV === 'production',
  },

  // Rate limiting
  rateLimit: {
    max: parseInt(process.env.EMAIL_RATE_LIMIT || '100'),
    window: 60 * 60 * 1000, // 1 hour
  },

  // Queue settings (if using email queue)
  queue: {
    enabled: false,
    redis: process.env.REDIS_URL,
    attempts: 3,
    backoff: {
      type: 'exponential',
      delay: 2000,
    },
  },
}
\`\`\`

### Storage Configuration (config/storage.ts)
\`\`\`typescript
// config/storage.ts
export const storageConfig = {
  type: (process.env.STORAGE_TYPE as 'local' | 's3') || 'local',
  
  local: {
    uploadDir: process.env.UPLOAD_DIR || './uploads',
    publicPath: '/uploads',
    maxFileSize: parseInt(process.env.MAX_FILE_SIZE || '10485760'), // 10MB
  },

  s3: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
    region: process.env.AWS_REGION || 'us-east-1',
    bucket: process.env.AWS_S3_BUCKET!,
    endpoint: process.env.AWS_S3_ENDPOINT,
    acl: 'public-read',
    signedUrlExpires: 3600, // 1 hour
  },

  // File type restrictions
  allowedTypes: {
    images: ['jpg', 'jpeg', 'png', 'gif', 'webp'],
    documents: ['pdf', 'doc', 'docx', 'txt'],
    videos: ['mp4', 'avi', 'mov', 'wmv'],
  },

  // File size limits by type
  sizeLimits: {
    image: 5 * 1024 * 1024,      // 5MB
    document: 10 * 1024 * 1024,   // 10MB
    video: 100 * 1024 * 1024,     // 100MB
  },

  // Image processing
  imageProcessing: {
    enabled: true,
    quality: 85,
    formats: ['webp', 'jpg'],
    sizes: {
      thumbnail: { width: 150, height: 150 },
      small: { width: 400, height: 300 },
      medium: { width: 800, height: 600 },
      large: { width: 1200, height: 900 },
    },
  },
}
\`\`\`

## 🔧 Advanced Configuration

### Custom Themes (config/theme.ts)
\`\`\`typescript
// config/theme.ts
export const themeConfig = {
  colors: {
    // Primary brand colors
    primary: {
      50: '#eff6ff',
      100: '#dbeafe',
      500: '#3b82f6',
      600: '#2563eb',
      900: '#1e3a8a',
    },
    
    // Secondary colors
    secondary: {
      50: '#f8fafc',
      100: '#f1f5f9',
      500: '#64748b',
      600: '#475569',
      900: '#0f172a',
    },

    // Status colors
    success: '#10b981',
    warning: '#f59e0b',
    danger: '#ef4444',
    info: '#3b82f6',
  },

  fonts: {
    sans: ['Inter', 'system-ui', 'sans-serif'],
    mono: ['JetBrains Mono', 'monospace'],
  },

  spacing: {
    xs: '0.5rem',
    sm: '1rem',
    md: '1.5rem',
    lg: '2rem',
    xl: '3rem',
  },

  borderRadius: {
    sm: '0.125rem',
    md: '0.375rem',
    lg: '0.5rem',
    xl: '0.75rem',
  },

  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px',
  },
}
\`\`\`

### Localization Configuration (config/i18n.ts)
\`\`\`typescript
// config/i18n.ts
export const i18nConfig = {
  defaultLocale: 'pt-BR',
  locales: ['pt-BR', 'en-US', 'es-ES', 'fr-FR'],
  
  // Date and time formatting
  dateFormats: {
    'pt-BR': 'DD/MM/YYYY',
    'en-US': 'MM/DD/YYYY',
    'es-ES': 'DD/MM/YYYY',
    'fr-FR': 'DD/MM/YYYY',
  },

  // Currency formatting
  currencies: {
    'pt-BR': { code: 'BRL', symbol: 'R$' },
    'en-US': { code: 'USD', symbol: '$' },
    'es-ES': { code: 'EUR', symbol: '€' },
    'fr-FR': { code: 'EUR', symbol: '€' },
  },

  // Number formatting
  numberFormats: {
    'pt-BR': { decimal: ',', thousands: '.' },
    'en-US': { decimal: '.', thousands: ',' },
    'es-ES': { decimal: ',', thousands: '.' },
    'fr-FR': { decimal: ',', thousands: ' ' },
  },
}
\`\`\`

### API Configuration (config/api.ts)
\`\`\`typescript
// config/api.ts
export const apiConfig = {
  // Rate limiting
  rateLimit: {
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW || '900000'), // 15 minutes
    max: parseInt(process.env.RATE_LIMIT_MAX || '100'),
    message: 'Too many requests from this IP, please try again later.',
  },

  // CORS settings
  cors: {
    origin: process.env.CORS_ORIGIN?.split(',') || 'http://localhost:3000',
    credentials: process.env.CORS_CREDENTIALS === 'true',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    exposedHeaders: ['X-Total-Count', 'X-Page-Count'],
  },

  // Pagination defaults
  pagination: {
    defaultLimit: 20,
    maxLimit: 100,
  },

  // File upload limits
  upload: {
    maxFileSize: parseInt(process.env.MAX_FILE_SIZE || '10485760'), // 10MB
    maxFiles: 10,
    allowedMimeTypes: [
      'image/jpeg',
      'image/png',
      'image/gif',
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ],
  },

  // Cache settings
  cache: {
    defaultTTL: 300, // 5 minutes
    maxAge: 3600,    // 1 hour
    staleWhileRevalidate: 86400, // 24 hours
  },
}
\`\`\`

## 🌍 Environment-Specific Configurations

### Development Configuration
\`\`\`bash
# .env.development
NODE_ENV=development
DEBUG=true
LOG_LEVEL=debug
DATABASE_LOGGING=true
ENABLE_CACHE=false
ENABLE_REGISTRATION=true
SMTP_HOST=smtp.ethereal.email  # Use Ethereal for testing
\`\`\`

### Staging Configuration
\`\`\`bash
# .env.staging
NODE_ENV=staging
DEBUG=true
LOG_LEVEL=info
DATABASE_LOGGING=false
ENABLE_CACHE=true
ENABLE_REGISTRATION=false
SENTRY_ENVIRONMENT=staging
\`\`\`

### Production Configuration
\`\`\`bash
# .env.production
NODE_ENV=production
DEBUG=false
LOG_LEVEL=warn
DATABASE_LOGGING=false
ENABLE_CACHE=true
ENABLE_REGISTRATION=false
DATABASE_SSL=true
SENTRY_ENVIRONMENT=production
REDIS_URL=rediss://your-production-redis-url
\`\`\`

## 🔒 Security Configuration

### Security Headers (middleware.ts)
\`\`\`typescript
// middleware.ts
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const response = NextResponse.next()

  // Security headers
  response.headers.set('X-Frame-Options', 'DENY')
  response.headers.set('X-Content-Type-Options', 'nosniff')
  response.headers.set('Referrer-Policy', 'origin-when-cross-origin')
  response.headers.set('X-XSS-Protection', '1; mode=block')
  response.headers.set(
    'Strict-Transport-Security',
    'max-age=31536000; includeSubDomains'
  )
  response.headers.set(
    'Content-Security-Policy',
    "default-src 'self'; script-src 'self' 'unsafe-eval' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self' https:; media-src 'self' https:;"
  )

  return response
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}
\`\`\`

### JWT Configuration
\`\`\`typescript
// lib/auth.ts
import { JWTOptions } from 'next-auth/jwt'

export const jwtConfig: JWTOptions = {
  secret: process.env.NEXTAUTH_SECRET,
  maxAge: parseInt(process.env.JWT_MAX_AGE || '86400'),
  encryption: true,
  signingKey: process.env.JWT_SIGNING_KEY,
  encryptionKey: process.env.JWT_ENCRYPTION_KEY,
}
\`\`\`

## 📊 Monitoring Configuration

### Logging Configuration (config/logging.ts)
\`\`\`typescript
// config/logging.ts
import pino from 'pino'

export const loggerConfig = pino({
  level: process.env.LOG_LEVEL || 'info',
  
  ...(process.env.NODE_ENV === 'production' 
    ? {
        // Production logging
        formatters: {
          level: (label) => ({ level: label }),
        },
      }
    : {
        // Development logging
        transport: {
          target: 'pino-pretty',
          options: {
            colorize: true,
            translateTime: 'SYS:standard',
            ignore: 'pid,hostname',
          },
        },
      }
  ),
})
\`\`\`

### Health Check Configuration
\`\`\`typescript
// app/api/health/route.ts
export async function GET() {
  const health = {
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    version: process.env.npm_package_version,
    environment: process.env.NODE_ENV,
    
    // Database health
    database: await checkDatabase(),
    
    // Redis health
    redis: await checkRedis(),
    
    // Email service health
    email: await checkEmailService(),
    
    // Storage health
    storage: await checkStorage(),
  }

  const status = Object.values(health).every(v => v !== 'error') ? 200 : 503
  return Response.json(health, { status })
}
\`\`\`

## 🔧 Configuration Validation

### Environment Validation (lib/env.ts)
\`\`\`typescript
// lib/env.ts
import { z } from 'zod'

const envSchema = z.object({
  // Database
  DATABASE_URL: z.string().url(),
  
  // Authentication
  NEXTAUTH_SECRET: z.string().min(32),
  NEXTAUTH_URL: z.string().url(),
  
  // Email
  SMTP_HOST: z.string(),
  SMTP_PORT: z.coerce.number(),
  SMTP_USER: z.string(),
  SMTP_PASS: z.string(),
  SMTP_FROM: z.string().email(),
  
  // Storage
  STORAGE_TYPE: z.enum(['local', 's3']),
  
  // AWS (conditional)
  AWS_ACCESS_KEY_ID: z.string().optional(),
  AWS_SECRET_ACCESS_KEY: z.string().optional(),
  AWS_REGION: z.string().optional(),
  AWS_S3_BUCKET: z.string().optional(),
  
  // App
  NEXT_PUBLIC_APP_NAME: z.string(),
  NEXT_PUBLIC_APP_URL: z.string().url(),
  
  // Optional
  REDIS_URL: z.string().optional(),
  SENTRY_DSN: z.string().optional(),
})

export const env = envSchema.parse(process.env)
\`\`\`

### Configuration Testing
\`\`\`bash
# Test configuration
npm run test:config

# Validate environment variables
npm run validate:env

# Check database connection
npm run test:db

# Test email configuration
npm run test:email
\`\`\`

This comprehensive configuration guide covers all aspects of setting up and customizing the Real Estate CRM platform. For specific deployment scenarios, refer to the [Deployment Guide](./deployment.md).

---

Next: [White Label Customization Guide](./white-label.md)
