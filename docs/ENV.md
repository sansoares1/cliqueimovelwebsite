# Environment Variables Documentation

## Overview

Complete reference for all environment variables required to run the Clique Imóvel platform in different environments.

## Required Variables

### Database Configuration
\`\`\`bash
# Supabase Configuration
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Direct PostgreSQL (Alternative)
DATABASE_URL=postgresql://user:password@host:port/database
POSTGRES_URL=postgresql://user:password@host:port/database
POSTGRES_PRISMA_URL=postgresql://user:password@host:port/database?pgbouncer=true
POSTGRES_URL_NON_POOLING=postgresql://user:password@host:port/database
\`\`\`

### Application Configuration
\`\`\`bash
# Next.js Configuration
NEXTAUTH_URL=https://your-domain.com
NEXTAUTH_SECRET=your-nextauth-secret-key

# Multi-tenant Configuration
NEXT_PUBLIC_DEFAULT_COMPANY_SLUG=default
NEXT_PUBLIC_MULTI_TENANT=true
NEXT_PUBLIC_APP_URL=https://your-domain.com
\`\`\`

### File Storage
\`\`\`bash
# Vercel Blob Storage
BLOB_READ_WRITE_TOKEN=vercel_blob_rw_your-token

# AWS S3 (Alternative)
AWS_ACCESS_KEY_ID=your-access-key
AWS_SECRET_ACCESS_KEY=your-secret-key
AWS_REGION=us-east-1
AWS_S3_BUCKET=your-bucket-name
\`\`\`

### Email Service
\`\`\`bash
# Resend (Recommended)
RESEND_API_KEY=re_your-api-key

# SendGrid (Alternative)
SENDGRID_API_KEY=SG.your-api-key

# SMTP (Generic)
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=noreply@example.com
SMTP_PASS=your-password
SMTP_FROM=noreply@example.com
\`\`\`

## Optional Variables

### Analytics & Tracking
\`\`\`bash
# Google Analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
GOOGLE_ANALYTICS_ID=G-XXXXXXXXXX

# Facebook Pixel
NEXT_PUBLIC_FACEBOOK_PIXEL_ID=your-pixel-id

# Hotjar
NEXT_PUBLIC_HOTJAR_ID=your-hotjar-id

# PostHog
NEXT_PUBLIC_POSTHOG_KEY=phc_your-key
NEXT_PUBLIC_POSTHOG_HOST=https://app.posthog.com
\`\`\`

### External Integrations
\`\`\`bash
# Google Maps
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your-placeholder-maps-key

# WhatsApp Business API
WHATSAPP_API_KEY=your-whatsapp-key
WHATSAPP_PHONE_NUMBER_ID=your-phone-number-id
WHATSAPP_ACCESS_TOKEN=your-access-token

# SMS Service (Twilio)
TWILIO_ACCOUNT_SID=your-account-sid
TWILIO_AUTH_TOKEN=your-auth-token
TWILIO_PHONE_NUMBER=+1234567890

# Zapier Webhooks
ZAPIER_WEBHOOK_URL=https://hooks.zapier.com/hooks/catch/...
\`\`\`

### Payment Processing
\`\`\`bash
# Stripe
STRIPE_PUBLISHABLE_KEY=pk_test_your-key
STRIPE_SECRET_KEY=sk_test_your-key
STRIPE_WEBHOOK_SECRET=whsec_your-webhook-secret

# PayPal
PAYPAL_CLIENT_ID=your-client-id
PAYPAL_CLIENT_SECRET=your-client-secret
PAYPAL_MODE=sandbox # or 'live'
\`\`\`

### Development & Debugging
\`\`\`bash
# Development
NODE_ENV=development
NEXT_PUBLIC_DEBUG=true
LOG_LEVEL=debug

# Sentry Error Tracking
SENTRY_DSN=https://your-dsn@sentry.io/project-id
NEXT_PUBLIC_SENTRY_DSN=https://your-dsn@sentry.io/project-id

# Vercel Analytics
NEXT_PUBLIC_VERCEL_ANALYTICS=true
\`\`\`

## Environment-Specific Configurations

### Development (.env.local)
\`\`\`bash
# Database
SUPABASE_URL=https://your-dev-project.supabase.co
SUPABASE_ANON_KEY=your-dev-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-dev-service-key

# Application
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=dev-secret-key
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Debug
NODE_ENV=development
NEXT_PUBLIC_DEBUG=true
LOG_LEVEL=debug

# Email (Development)
RESEND_API_KEY=re_dev_your-key
SMTP_HOST=smtp.mailtrap.io
SMTP_PORT=2525
SMTP_USER=your-mailtrap-user
SMTP_PASS=your-mailtrap-pass

# Storage (Development)
BLOB_READ_WRITE_TOKEN=vercel_blob_rw_dev_token
\`\`\`

### Staging (.env.staging)
\`\`\`bash
# Database
SUPABASE_URL=https://your-staging-project.supabase.co
SUPABASE_ANON_KEY=your-staging-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-staging-service-key

# Application
NEXTAUTH_URL=https://staging.your-domain.com
NEXTAUTH_SECRET=staging-secret-key
NEXT_PUBLIC_APP_URL=https://staging.your-domain.com

# Email (Staging)
RESEND_API_KEY=re_staging_your-key

# Analytics (Staging)
NEXT_PUBLIC_GA_ID=G-STAGING-ID

# Debug
NODE_ENV=production
LOG_LEVEL=info
\`\`\`

### Production (.env.production)
\`\`\`bash
# Database
SUPABASE_URL=https://your-prod-project.supabase.co
SUPABASE_ANON_KEY=your-prod-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-prod-service-key

# Application
NEXTAUTH_URL=https://your-domain.com
NEXTAUTH_SECRET=super-secure-production-secret
NEXT_PUBLIC_APP_URL=https://your-domain.com

# Email (Production)
RESEND_API_KEY=re_prod_your-key

# Analytics (Production)
NEXT_PUBLIC_GA_ID=G-PRODUCTION-ID

# Security
NODE_ENV=production
LOG_LEVEL=warn

# Performance
NEXT_PUBLIC_VERCEL_ANALYTICS=true
\`\`\`

## Company-Specific Variables

### Multi-Tenant Environment Variables
\`\`\`bash
# Company 1 Configuration
COMPANY_1_SMTP_HOST=smtp.company1.com
COMPANY_1_SMTP_USER=noreply@company1.com
COMPANY_1_SMTP_PASS=company1-password
COMPANY_1_WHATSAPP_NUMBER=+1234567890
COMPANY_1_GOOGLE_ANALYTICS=G-COMPANY1-ID

# Company 2 Configuration
COMPANY_2_SMTP_HOST=smtp.company2.com
COMPANY_2_SMTP_USER=noreply@company2.com
COMPANY_2_SMTP_PASS=company2-password
COMPANY_2_WHATSAPP_NUMBER=+0987654321
COMPANY_2_GOOGLE_ANALYTICS=G-COMPANY2-ID
\`\`\`

### Dynamic Configuration Loading
\`\`\`typescript
// lib/env-config.ts
export function getCompanyConfig(companyId: number) {
  return {
    smtpHost: process.env[`COMPANY_${companyId}_SMTP_HOST`] || process.env.SMTP_HOST,
    smtpUser: process.env[`COMPANY_${companyId}_SMTP_USER`] || process.env.SMTP_USER,
    smtpPass: process.env[`COMPANY_${companyId}_SMTP_PASS`] || process.env.SMTP_PASS,
    whatsappNumber: process.env[`COMPANY_${companyId}_WHATSAPP_NUMBER`],
    googleAnalytics: process.env[`COMPANY_${companyId}_GOOGLE_ANALYTICS`]
  };
}
\`\`\`

## Security Considerations

### Secret Management
\`\`\`bash
# Use strong, unique secrets
NEXTAUTH_SECRET=$(openssl rand -base64 32)
JWT_SECRET=$(openssl rand -base64 32)
ENCRYPTION_KEY=$(openssl rand -base64 32)

# Database credentials
DB_PASSWORD=$(openssl rand -base64 24)
\`\`\`

### Environment Variable Validation
\`\`\`typescript
// lib/env-validation.ts
import { z } from 'zod';

const envSchema = z.object({
  SUPABASE_URL: z.string().url(),
  SUPABASE_ANON_KEY: z.string().min(1),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1),
  NEXTAUTH_SECRET: z.string().min(32),
  RESEND_API_KEY: z.string().optional(),
  NODE_ENV: z.enum(['development', 'staging', 'production']),
});

export const env = envSchema.parse(process.env);
\`\`\`

## Secrets Storage

### Vercel Environment Variables
\`\`\`bash
# Set production secrets
vercel env add SUPABASE_SERVICE_ROLE_KEY production
vercel env add NEXTAUTH_SECRET production
vercel env add RESEND_API_KEY production

# Set staging secrets
vercel env add SUPABASE_SERVICE_ROLE_KEY staging
vercel env add NEXTAUTH_SECRET staging

# Set development secrets
vercel env add SUPABASE_SERVICE_ROLE_KEY development
\`\`\`

### Local Development Secrets
\`\`\`bash
# .env.local (never commit to git)
SUPABASE_SERVICE_ROLE_KEY=your-local-service-key
NEXTAUTH_SECRET=your-local-secret
RESEND_API_KEY=your-local-resend-key
\`\`\`

## Environment Variable Template

### .env.example
\`\`\`bash
# Database Configuration
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Application Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-nextauth-secret
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Multi-tenant Configuration
NEXT_PUBLIC_DEFAULT_COMPANY_SLUG=default
NEXT_PUBLIC_MULTI_TENANT=true

# Email Service
RESEND_API_KEY=your-resend-api-key

# File Storage
BLOB_READ_WRITE_TOKEN=your-blob-token

# Optional: Analytics
NEXT_PUBLIC_GA_ID=your-google-analytics-id

# Optional: Maps
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your-placeholder-maps-key

# Optional: WhatsApp
WHATSAPP_API_KEY=your-whatsapp-key
WHATSAPP_PHONE_NUMBER_ID=your-phone-number-id

# Optional: SMS
TWILIO_ACCOUNT_SID=your-twilio-sid
TWILIO_AUTH_TOKEN=your-twilio-token
TWILIO_PHONE_NUMBER=your-twilio-number

# Development
NODE_ENV=development
LOG_LEVEL=debug
\`\`\`

## Environment Validation Script

### Validation Implementation
\`\`\`typescript
// scripts/validate-env.ts
#!/usr/bin/env tsx

import { z } from 'zod';
import chalk from 'chalk';

const requiredEnvSchema = z.object({
  SUPABASE_URL: z.string().url('Invalid Supabase URL'),
  SUPABASE_ANON_KEY: z.string().min(1, 'Supabase anon key is required'),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1, 'Supabase service role key is required'),
  NEXTAUTH_SECRET: z.string().min(32, 'NextAuth secret must be at least 32 characters'),
});

const optionalEnvSchema = z.object({
  RESEND_API_KEY: z.string().optional(),
  BLOB_READ_WRITE_TOKEN: z.string().optional(),
  NEXT_PUBLIC_GA_ID: z.string().optional(),
  NEXT_PUBLIC_GOOGLE_MAPS_API_KEY: z.string().optional(),
  WHATSAPP_API_KEY: z.string().optional(),
  TWILIO_ACCOUNT_SID: z.string().optional(),
});

function validateEnvironment() {
  console.log(chalk.blue('🔍 Validating environment variables...\n'));
  
  try {
    // Validate required variables
    const requiredEnv = requiredEnvSchema.parse(process.env);
    console.log(chalk.green('✅ All required environment variables are valid'));
    
    // Validate optional variables
    const optionalEnv = optionalEnvSchema.parse(process.env);
    
    // Report optional variables status
    const optionalVars = [
      { key: 'RESEND_API_KEY', name: 'Email Service', value: optionalEnv.RESEND_API_KEY },
      { key: 'BLOB_READ_WRITE_TOKEN', name: 'File Storage', value: optionalEnv.BLOB_READ_WRITE_TOKEN },
      { key: 'NEXT_PUBLIC_GA_ID', name: 'Google Analytics', value: optionalEnv.NEXT_PUBLIC_GA_ID },
      { key: 'NEXT_PUBLIC_GOOGLE_MAPS_API_KEY', name: 'Google Maps', value: optionalEnv.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY },
      { key: 'WHATSAPP_API_KEY', name: 'WhatsApp Integration', value: optionalEnv.WHATSAPP_API_KEY },
      { key: 'TWILIO_ACCOUNT_SID', name: 'SMS Service', value: optionalEnv.TWILIO_ACCOUNT_SID },
    ];
    
    console.log('\n📋 Optional integrations:');
    optionalVars.forEach(({ name, value }) => {
      const status = value ? chalk.green('✅ Configured') : chalk.yellow('⚠️  Not configured');
      console.log(`   ${name}: ${status}`);
    });
    
    console.log(chalk.green('\n🎉 Environment validation completed successfully!'));
    return true;
    
  } catch (error) {
    if (error instanceof z.ZodError) {
      console.log(chalk.red('❌ Environment validation failed:\n'));
      error.errors.forEach((err) => {
        console.log(chalk.red(`   ${err.path.join('.')}: ${err.message}`));
      });
    } else {
      console.log(chalk.red('❌ Unexpected error during validation:'), error);
    }
    
    console.log(chalk.yellow('\n💡 Please check your .env.local file and ensure all required variables are set.'));
    return false;
  }
}

// Run validation if called directly
if (require.main === module) {
  const isValid = validateEnvironment();
  process.exit(isValid ? 0 : 1);
}

export { validateEnvironment };
\`\`\`

## Troubleshooting

### Common Environment Issues

#### 1. Missing Required Variables
**Error**: `Environment variable X is not defined`
**Solution**: Add the missing variable to your `.env.local` file

#### 2. Invalid URL Format
**Error**: `Invalid URL format for SUPABASE_URL`
**Solution**: Ensure URL includes protocol (https://) and is properly formatted

#### 3. Weak Secrets
**Error**: `NextAuth secret must be at least 32 characters`
**Solution**: Generate a strong secret using `openssl rand -base64 32`

#### 4. Development vs Production Mismatch
**Error**: Variables work locally but not in production
**Solution**: Verify environment variables are set in your deployment platform

### Debug Commands
\`\`\`bash
# Check environment variables
npm run verify:env

# Print environment (development only)
node -e "console.log(process.env)" | grep -E "(SUPABASE|NEXTAUTH|RESEND)"

# Test database connection
npm run db:test-connection

# Validate all configurations
npm run validate:all
