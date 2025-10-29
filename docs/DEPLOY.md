# Deployment Documentation

## Overview

Complete guide for building and deploying the Clique Imóvel platform to production environments, including database setup, environment configuration, and zero-downtime deployment strategies.

## Prerequisites

### Required Accounts
- **Vercel Account** - For hosting and deployment
- **Supabase Account** - For database and backend services
- **Domain Provider** - For custom domains (optional)
- **Email Service** - Resend, SendGrid, or SMTP provider

### Required Tools
\`\`\`bash
# Install required CLI tools
npm install -g vercel
npm install -g supabase
\`\`\`

## Database Setup

### 1. Supabase Project Creation

#### Create New Project
\`\`\`bash
# Login to Supabase
supabase login

# Create new project
supabase projects create cliqueimovel-prod

# Link local project
supabase link --project-ref your-project-ref
\`\`\`

#### Database Schema Deployment
\`\`\`bash
# Deploy database schema
supabase db push

# Or apply migrations
supabase migration up

# Verify schema
supabase db diff
\`\`\`

### 2. Database Configuration

#### Enable Required Extensions
\`\`\`sql
-- Enable PostGIS for geospatial data
CREATE EXTENSION IF NOT EXISTS postgis;

-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Enable full-text search (Portuguese)
CREATE EXTENSION IF NOT EXISTS unaccent;
\`\`\`

#### Row Level Security Setup
\`\`\`bash
# Apply RLS policies
psql "$DATABASE_URL" -f database/rls-policies.sql

# Verify RLS is enabled
npm run verify:rls
\`\`\`

### 3. Seed Data

#### Production Seed Data
\`\`\`bash
# Run production seed script
npm run db:seed:production

# Or manual seed
psql "$DATABASE_URL" -f database/seed-production.sql
\`\`\`

## Vercel Deployment

### 1. Project Setup

#### Initialize Vercel Project
\`\`\`bash
# Login to Vercel
vercel login

# Initialize project
vercel

# Configure project settings
vercel env add SUPABASE_URL production
vercel env add SUPABASE_ANON_KEY production
vercel env add SUPABASE_SERVICE_ROLE_KEY production
vercel env add NEXTAUTH_SECRET production
\`\`\`

#### Project Configuration
\`\`\`json
// vercel.json
{
  "framework": "nextjs",
  "buildCommand": "npm run build",
  "devCommand": "npm run dev",
  "installCommand": "npm install",
  "regions": ["iad1"],
  "functions": {
    "app/api/**/*.ts": {
      "maxDuration": 30
    }
  },
  "headers": [
    {
      "source": "/api/(.*)",
      "headers": [
        {
          "key": "Access-Control-Allow-Origin",
          "value": "*"
        },
        {
          "key": "Access-Control-Allow-Methods",
          "value": "GET, POST, PUT, DELETE, OPTIONS"
        },
        {
          "key": "Access-Control-Allow-Headers",
          "value": "Content-Type, Authorization"
        }
      ]
    }
  ],
  "rewrites": [
    {
      "source": "/sitemap.xml",
      "destination": "/api/sitemap"
    }
  ]
}
\`\`\`

### 2. Environment Variables

#### Production Environment Setup
\`\`\`bash
# Core application variables
vercel env add NEXTAUTH_URL production
vercel env add NEXTAUTH_SECRET production
vercel env add NEXT_PUBLIC_APP_URL production

# Database variables
vercel env add SUPABASE_URL production
vercel env add SUPABASE_ANON_KEY production
vercel env add SUPABASE_SERVICE_ROLE_KEY production

# Email service
vercel env add RESEND_API_KEY production

# File storage
vercel env add BLOB_READ_WRITE_TOKEN production

# Optional integrations
vercel env add NEXT_PUBLIC_GA_ID production
vercel env add NEXT_PUBLIC_GOOGLE_MAPS_API_KEY production
vercel env add WHATSAPP_API_KEY production
\`\`\`

#### Environment Variable Validation
\`\`\`bash
# Validate all environment variables
npm run verify:env

# Test database connection
npm run db:test-connection
\`\`\`

### 3. Build and Deploy

#### Manual Deployment
\`\`\`bash
# Build locally (optional)
npm run build

# Deploy to production
vercel --prod

# Check deployment status
vercel ls
\`\`\`

#### Automatic Deployment
\`\`\`yaml
# .github/workflows/deploy.yml
name: Deploy to Vercel

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run tests
        run: npm run test
      
      - name: Build application
        run: npm run build
      
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          vercel-args: '--prod'
\`\`\`

## Custom Domain Setup

### 1. Domain Configuration

#### Add Domain to Vercel
\`\`\`bash
# Add custom domain
vercel domains add yourdomain.com

# Add www subdomain
vercel domains add www.yourdomain.com

# Verify domain ownership
vercel domains verify yourdomain.com
\`\`\`

#### DNS Configuration
\`\`\`bash
# DNS Records (replace with your values)
A     yourdomain.com        76.76.19.61
CNAME www.yourdomain.com    cname.vercel-dns.com
\`\`\`

### 2. SSL Certificate

#### Automatic SSL (Recommended)
- Vercel automatically provisions SSL certificates
- Certificates auto-renew before expiration
- HTTPS redirect is enforced

#### Custom SSL Certificate
\`\`\`bash
# Upload custom certificate (if needed)
vercel certs add yourdomain.com cert.pem key.pem
\`\`\`

## Multi-Tenant Deployment

### 1. Subdomain Configuration

#### Wildcard Domain Setup
\`\`\`bash
# Add wildcard domain
vercel domains add *.yourdomain.com

# DNS Configuration
CNAME *.yourdomain.com    cname.vercel-dns.com
\`\`\`

#### Middleware Configuration
\`\`\`typescript
// middleware.ts - Production configuration
export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};

export function middleware(request: NextRequest) {
  const hostname = request.headers.get('host') || '';
  
  // Extract subdomain
  const subdomain = hostname.split('.')[0];
  
  // Skip for main domain
  if (subdomain === 'www' || subdomain === 'yourdomain') {
    return NextResponse.next();
  }
  
  // Handle tenant routing
  return handleTenantRouting(request, subdomain);
}
\`\`\`

### 2. Company-Specific Deployments

#### Environment Variables per Company
\`\`\`bash
# Company 1 configuration
vercel env add COMPANY_1_DOMAIN production
vercel env add COMPANY_1_SMTP_HOST production
vercel env add COMPANY_1_WHATSAPP_NUMBER production

# Company 2 configuration
vercel env add COMPANY_2_DOMAIN production
vercel env add COMPANY_2_SMTP_HOST production
vercel env add COMPANY_2_WHATSAPP_NUMBER production
\`\`\`

## Database Migration Strategy

### 1. Migration Workflow

#### Development to Staging
\`\`\`bash
# Create migration from changes
supabase db diff --schema public > migrations/$(date +%Y%m%d%H%M%S)_update.sql

# Apply to staging
supabase db push --db-url "$STAGING_DATABASE_URL"

# Verify migration
npm run verify:db --env=staging
\`\`\`

#### Staging to Production
\`\`\`bash
# Backup production database
pg_dump "$PRODUCTION_DATABASE_URL" > backup_$(date +%Y%m%d).sql

# Apply migration with transaction
psql "$PRODUCTION_DATABASE_URL" -f migrations/latest.sql

# Verify migration success
npm run verify:db --env=production
\`\`\`

### 2. Zero-Downtime Migrations

#### Safe Migration Practices
\`\`\`sql
-- Add columns (safe)
ALTER TABLE properties ADD COLUMN new_field TEXT;

-- Add indexes concurrently (safe)
CREATE INDEX CONCURRENTLY idx_properties_new_field ON properties (new_field);

-- Avoid these in production:
-- DROP COLUMN (data loss)
-- ALTER COLUMN TYPE (locks table)
-- DROP INDEX (performance impact)
\`\`\`

#### Migration Rollback Plan
\`\`\`bash
# Create rollback script for each migration
echo "-- Rollback for migration $(date +%Y%m%d%H%M%S)" > rollback_$(date +%Y%m%d%H%M%S).sql
echo "ALTER TABLE properties DROP COLUMN new_field;" >> rollback_$(date +%Y%m%d%H%M%S).sql
\`\`\`

## Performance Optimization

### 1. Build Optimization

#### Next.js Configuration
\`\`\`javascript
// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    optimizeCss: true,
    optimizePackageImports: ['lucide-react', '@radix-ui/react-icons'],
  },
  images: {
    domains: ['your-domain.com', 'supabase.co'],
    formats: ['image/webp', 'image/avif'],
  },
  compress: true,
  poweredByHeader: false,
  generateEtags: false,
  swcMinify: true,
};

module.exports = nextConfig;
\`\`\`

#### Bundle Analysis
\`\`\`bash
# Analyze bundle size
npm run build
npm run analyze

# Check for large dependencies
npx bundle-analyzer .next/static/chunks/*.js
\`\`\`

### 2. Database Performance

#### Connection Pooling
\`\`\`bash
# Supabase connection pooling (automatic)
# Or configure custom pooling
DATABASE_URL="postgresql://user:pass@host:port/db?pgbouncer=true&connection_limit=10"
\`\`\`

#### Query Optimization
\`\`\`sql
-- Ensure critical indexes exist
CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_properties_company_published 
ON properties (company_id, is_published, created_at DESC);

-- Analyze query performance
EXPLAIN (ANALYZE, BUFFERS) 
SELECT * FROM properties WHERE company_id = 1 AND is_published = true;
\`\`\`

### 3. CDN and Caching

#### Vercel Edge Caching
\`\`\`typescript
// app/api/properties/route.ts
export async function GET() {
  const data = await getProperties();
  
  return NextResponse.json(data, {
    headers: {
      'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
    },
  });
}
\`\`\`

#### Static Asset Optimization
\`\`\`bash
# Optimize images
npm install sharp
npm run optimize-images

# Compress assets
npm run compress-assets
\`\`\`

## Monitoring and Logging

### 1. Application Monitoring

#### Vercel Analytics
\`\`\`bash
# Enable Vercel Analytics
vercel env add NEXT_PUBLIC_VERCEL_ANALYTICS true production
\`\`\`

#### Error Tracking with Sentry
\`\`\`bash
# Install Sentry
npm install @sentry/nextjs

# Configure Sentry
vercel env add SENTRY_DSN production
vercel env add NEXT_PUBLIC_SENTRY_DSN production
\`\`\`

#### Custom Monitoring
\`\`\`typescript
// lib/monitoring.ts
export function trackDeployment(version: string) {
  fetch('/api/monitoring/deployment', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      version,
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV,
    }),
  });
}
\`\`\`

### 2. Database Monitoring

#### Supabase Monitoring
- Built-in database metrics
- Query performance insights
- Connection pool monitoring
- Real-time alerts

#### Custom Database Monitoring
\`\`\`sql
-- Monitor slow queries
SELECT query, mean_exec_time, calls
FROM pg_stat_statements
WHERE mean_exec_time > 1000
ORDER BY mean_exec_time DESC
LIMIT 10;

-- Monitor database size
SELECT 
  schemaname,
  tablename,
  pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) as size
FROM pg_tables
WHERE schemaname = 'public'
ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC;
\`\`\`

## Backup and Recovery

### 1. Database Backups

#### Automated Backups (Supabase)
- Daily automated backups
- Point-in-time recovery
- Cross-region replication

#### Manual Backup Script
\`\`\`bash
#!/bin/bash
# scripts/backup-db.sh

DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_FILE="backup_${DATE}.sql"

echo "Creating database backup..."
pg_dump "$DATABASE_URL" > "backups/$BACKUP_FILE"

# Compress backup
gzip "backups/$BACKUP_FILE"

# Upload to cloud storage (optional)
aws s3 cp "backups/${BACKUP_FILE}.gz" "s3://your-backup-bucket/"

echo "Backup completed: ${BACKUP_FILE}.gz"
\`\`\`

### 2. Application Backup

#### Code Repository
- Git repository with all code
- Tagged releases for each deployment
- Branch protection rules

#### Environment Configuration
\`\`\`bash
# Export environment variables
vercel env ls > env-backup-$(date +%Y%m%d).txt

# Backup Vercel project settings
vercel project ls > project-backup-$(date +%Y%m%d).txt
\`\`\`

## Disaster Recovery

### 1. Recovery Procedures

#### Database Recovery
\`\`\`bash
# Restore from backup
psql "$DATABASE_URL" < backups/backup_20231201_120000.sql

# Point-in-time recovery (Supabase)
supabase db restore --recovery-time "2023-12-01 12:00:00"
\`\`\`

#### Application Recovery
\`\`\`bash
# Rollback to previous deployment
vercel rollback

# Deploy specific version
vercel --prod --force
\`\`\`

### 2. Health Checks

#### Application Health Check
\`\`\`typescript
// app/api/health/route.ts
export async function GET() {
  try {
    // Check database connection
    const { data, error } = await supabase
      .from('companies')
      .select('count')
      .limit(1);
    
    if (error) throw error;
    
    return NextResponse.json({
      status: 'healthy',
      timestamp: new Date().toISOString(),
      database: 'connected',
      version: process.env.npm_package_version,
    });
  } catch (error) {
    return NextResponse.json(
      {
        status: 'unhealthy',
        error: error.message,
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }
}
\`\`\`

#### Monitoring Script
\`\`\`bash
#!/bin/bash
# scripts/health-check.sh

HEALTH_URL="https://yourdomain.com/api/health"
RESPONSE=$(curl -s -o /dev/null -w "%{http_code}" "$HEALTH_URL")

if [ "$RESPONSE" -eq 200 ]; then
  echo "✅ Application is healthy"
  exit 0
else
  echo "❌ Application health check failed (HTTP $RESPONSE)"
  exit 1
fi
\`\`\`

## Deployment Checklist

### Pre-Deployment
- [ ] Run all tests (`npm run test`)
- [ ] Validate environment variables (`npm run verify:env`)
- [ ] Check database migrations (`npm run verify:db`)
- [ ] Verify RLS policies (`npm run verify:rls`)
- [ ] Test build locally (`npm run build`)
- [ ] Review security settings
- [ ] Backup production database

### Deployment
- [ ] Deploy to staging first
- [ ] Run smoke tests on staging
- [ ] Deploy to production
- [ ] Verify deployment health
- [ ] Check application functionality
- [ ] Monitor error rates
- [ ] Verify DNS resolution

### Post-Deployment
- [ ] Run full test suite
- [ ] Check performance metrics
- [ ] Verify all integrations working
- [ ] Monitor logs for errors
- [ ] Update documentation
- [ ] Notify stakeholders

## Troubleshooting

### Common Deployment Issues

#### 1. Build Failures
**Error**: `Build failed with exit code 1`
**Solution**: 
- Check build logs for specific errors
- Verify all dependencies are installed
- Ensure TypeScript types are correct

#### 2. Environment Variable Issues
**Error**: `Environment variable not found`
**Solution**:
- Verify variables are set in Vercel dashboard
- Check variable names match exactly
- Ensure secrets are properly configured

#### 3. Database Connection Issues
**Error**: `Connection to database failed`
**Solution**:
- Verify database URL is correct
- Check network connectivity
- Ensure database is running and accessible

#### 4. Domain Configuration Issues
**Error**: `Domain not resolving`
**Solution**:
- Verify DNS records are correct
- Check domain verification status
- Wait for DNS propagation (up to 48 hours)

### Debug Commands
\`\`\`bash
# Check deployment status
vercel ls

# View deployment logs
vercel logs

# Test database connection
npm run db:test-connection

# Verify environment
npm run verify:all

# Check application health
curl https://yourdomain.com/api/health
