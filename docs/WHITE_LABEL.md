# White Label Configuration Documentation

## Overview

The Clique Imóvel platform is designed as a white-label solution, allowing multiple real estate companies to use the same codebase with their own branding, configuration, and data isolation.

## Brand Configuration Model

### Company-Level Branding

**Table**: `companies`
**Brand Fields**:
- `name` - Company display name
- `slug` - URL-friendly identifier
- `domain` - Custom domain (optional)
- `logo_url` - Company logo URL
- `primary_color` - Brand primary color (hex)
- `secondary_color` - Brand secondary color (hex)
- `contact_email` - Company contact email
- `contact_phone` - Company phone number
- `address` - Company address
- `settings` - JSON configuration object

### Brand Configuration Schema

\`\`\`typescript
interface CompanyBrandConfig {
  // Visual Identity
  logo: {
    main: string;           // Main logo URL
    horizontal: string;     // Horizontal logo variant
    icon: string;          // Icon/favicon URL
    dark?: string;         // Dark mode logo
  };
  
  // Color Scheme
  colors: {
    primary: string;       // Primary brand color
    secondary: string;     // Secondary brand color
    accent?: string;       // Accent color
    background?: string;   // Background color
    text?: string;         // Text color
  };
  
  // Typography
  fonts: {
    primary: string;       // Primary font family
    secondary?: string;    // Secondary font family
    headings?: string;     // Headings font
  };
  
  // Contact Information
  contact: {
    email: string;
    phone: string;
    whatsapp?: string;
    address: string;
    social?: {
      facebook?: string;
      instagram?: string;
      linkedin?: string;
      youtube?: string;
    };
  };
  
  // Feature Flags
  features: {
    enableProposals: boolean;
    enableContracts: boolean;
    enableSMS: boolean;
    enableWhatsApp: boolean;
    enableVirtualTours: boolean;
    enableFavorites: boolean;
    enableMultiLanguage: boolean;
  };
  
  // SEO Configuration
  seo: {
    title: string;
    description: string;
    keywords: string[];
    ogImage?: string;
  };
  
  // Custom Settings
  custom?: Record<string, any>;
}
\`\`\`

## Brand Configuration Implementation

### Brand Config Service

**File**: `app/lib/brandConfig.ts`
\`\`\`typescript
import { createClient } from '@/lib/supabase/client';

interface BrandConfig {
  companyId: number;
  name: string;
  slug: string;
  domain?: string;
  logoUrl?: string;
  primaryColor: string;
  secondaryColor: string;
  contactEmail?: string;
  contactPhone?: string;
  address?: string;
  settings: CompanyBrandConfig;
}

class BrandConfigService {
  private static instance: BrandConfigService;
  private cache = new Map<string, BrandConfig>();
  
  static getInstance(): BrandConfigService {
    if (!BrandConfigService.instance) {
      BrandConfigService.instance = new BrandConfigService();
    }
    return BrandConfigService.instance;
  }
  
  async getBrandConfig(identifier: string): Promise<BrandConfig | null> {
    // Check cache first
    if (this.cache.has(identifier)) {
      return this.cache.get(identifier)!;
    }
    
    const supabase = createClient();
    
    // Query by slug or domain
    const { data, error } = await supabase
      .from('companies')
      .select('*')
      .or(`slug.eq.${identifier},domain.eq.${identifier}`)
      .eq('is_active', true)
      .single();
    
    if (error || !data) {
      return null;
    }
    
    const config: BrandConfig = {
      companyId: data.id,
      name: data.name,
      slug: data.slug,
      domain: data.domain,
      logoUrl: data.logo_url,
      primaryColor: data.primary_color,
      secondaryColor: data.secondary_color,
      contactEmail: data.contact_email,
      contactPhone: data.contact_phone,
      address: data.address,
      settings: data.settings || {}
    };
    
    // Cache for 5 minutes
    this.cache.set(identifier, config);
    setTimeout(() => this.cache.delete(identifier), 5 * 60 * 1000);
    
    return config;
  }
  
  async updateBrandConfig(companyId: number, config: Partial<BrandConfig>): Promise<boolean> {
    const supabase = createClient();
    
    const { error } = await supabase
      .from('companies')
      .update({
        name: config.name,
        logo_url: config.logoUrl,
        primary_color: config.primaryColor,
        secondary_color: config.secondaryColor,
        contact_email: config.contactEmail,
        contact_phone: config.contactPhone,
        address: config.address,
        settings: config.settings
      })
      .eq('id', companyId);
    
    if (!error) {
      // Clear cache
      this.cache.clear();
    }
    
    return !error;
  }
}

export const brandConfig = BrandConfigService.getInstance();
\`\`\`

### Dynamic Brand Loading

**File**: `middleware.ts`
\`\`\`typescript
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { brandConfig } from '@/app/lib/brandConfig';

export async function middleware(request: NextRequest) {
  const hostname = request.headers.get('host') || '';
  const pathname = request.nextUrl.pathname;
  
  // Skip API routes and static files
  if (
    pathname.startsWith('/api/') ||
    pathname.startsWith('/_next/') ||
    pathname.startsWith('/favicon.ico')
  ) {
    return NextResponse.next();
  }
  
  // Determine brand identifier (domain or subdomain)
  let brandIdentifier = 'default';
  
  if (hostname.includes('.')) {
    // Custom domain or subdomain
    const parts = hostname.split('.');
    if (parts.length > 2) {
      // Subdomain: company.cliqueimovel.com
      brandIdentifier = parts[0];
    } else {
      // Custom domain: company.com
      brandIdentifier = hostname;
    }
  }
  
  // Load brand configuration
  const config = await brandConfig.getBrandConfig(brandIdentifier);
  
  if (!config) {
    // Redirect to default or show 404
    return NextResponse.redirect(new URL('/not-found', request.url));
  }
  
  // Add brand context to headers
  const response = NextResponse.next();
  response.headers.set('x-company-id', config.companyId.toString());
  response.headers.set('x-company-slug', config.slug);
  response.headers.set('x-brand-config', JSON.stringify(config));
  
  return response;
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
\`\`\`

## CSS Custom Properties

### Dynamic Theme Generation

**File**: `app/components/ThemeProvider.tsx`
\`\`\`typescript
'use client'

import { useEffect } from 'react';
import { useBrandConfig } from '@/hooks/useBrandConfig';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { config } = useBrandConfig();
  
  useEffect(() => {
    if (config) {
      // Apply brand colors as CSS custom properties
      const root = document.documentElement;
      
      root.style.setProperty('--brand-primary', config.primaryColor);
      root.style.setProperty('--brand-secondary', config.secondaryColor);
      
      if (config.settings.colors) {
        Object.entries(config.settings.colors).forEach(([key, value]) => {
          root.style.setProperty(`--brand-${key}`, value as string);
        });
      }
      
      // Apply custom fonts
      if (config.settings.fonts?.primary) {
        root.style.setProperty('--font-primary', config.settings.fonts.primary);
      }
    }
  }, [config]);
  
  return <>{children}</>;
}
\`\`\`

### CSS Variables Integration

**File**: `app/globals.css`
\`\`\`css
:root {
  /* Default brand colors */
  --brand-primary: #3B82F6;
  --brand-secondary: #1E40AF;
  --brand-accent: #F59E0B;
  
  /* Default fonts */
  --font-primary: 'Inter', sans-serif;
  --font-secondary: 'Inter', sans-serif;
  
  /* Computed colors */
  --primary: var(--brand-primary);
  --primary-foreground: #ffffff;
  --secondary: var(--brand-secondary);
  --secondary-foreground: #ffffff;
}

/* Brand-aware component styles */
.btn-primary {
  background-color: var(--brand-primary);
  color: var(--primary-foreground);
}

.btn-secondary {
  background-color: var(--brand-secondary);
  color: var(--secondary-foreground);
}

.brand-text {
  color: var(--brand-primary);
}

.brand-bg {
  background-color: var(--brand-primary);
}

/* Typography */
body {
  font-family: var(--font-primary);
}

h1, h2, h3, h4, h5, h6 {
  font-family: var(--font-secondary, var(--font-primary));
}
\`\`\`

## Asset Management

### Logo Management

\`\`\`typescript
// hooks/useBrandAssets.ts
export function useBrandAssets() {
  const { config } = useBrandConfig();
  
  const getLogo = (variant: 'main' | 'horizontal' | 'icon' | 'dark' = 'main') => {
    if (!config?.settings.logo) {
      return '/default-logo.png';
    }
    
    return config.settings.logo[variant] || config.logoUrl || '/default-logo.png';
  };
  
  const getFavicon = () => {
    return config?.settings.logo?.icon || '/favicon.ico';
  };
  
  return {
    getLogo,
    getFavicon
  };
}
\`\`\`

### Dynamic Favicon

\`\`\`typescript
// components/DynamicFavicon.tsx
'use client'

import { useEffect } from 'react';
import { useBrandAssets } from '@/hooks/useBrandAssets';

export function DynamicFavicon() {
  const { getFavicon } = useBrandAssets();
  
  useEffect(() => {
    const favicon = getFavicon();
    
    // Update favicon
    const link = document.querySelector("link[rel*='icon']") as HTMLLinkElement;
    if (link) {
      link.href = favicon;
    }
  }, [getFavicon]);
  
  return null;
}
\`\`\`

## Feature Flags

### Feature Flag Implementation

\`\`\`typescript
// hooks/useFeatureFlags.ts
export function useFeatureFlags() {
  const { config } = useBrandConfig();
  
  const isFeatureEnabled = (feature: keyof CompanyBrandConfig['features']): boolean => {
    return config?.settings.features?.[feature] ?? false;
  };
  
  const getFeatureConfig = (feature: string): any => {
    return config?.settings.custom?.[feature];
  };
  
  return {
    isFeatureEnabled,
    getFeatureConfig,
    features: config?.settings.features || {}
  };
}
\`\`\`

### Conditional Feature Rendering

\`\`\`typescript
// components/ConditionalFeature.tsx
interface ConditionalFeatureProps {
  feature: string;
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export function ConditionalFeature({ 
  feature, 
  children, 
  fallback = null 
}: ConditionalFeatureProps) {
  const { isFeatureEnabled } = useFeatureFlags();
  
  if (!isFeatureEnabled(feature as any)) {
    return <>{fallback}</>;
  }
  
  return <>{children}</>;
}

// Usage example
<ConditionalFeature feature="enableProposals">
  <ProposalSection />
</ConditionalFeature>
\`\`\`

## New Tenant Onboarding

### Step-by-Step Onboarding Process

#### 1. Create Company Record
\`\`\`sql
INSERT INTO companies (
  name,
  slug,
  domain,
  logo_url,
  primary_color,
  secondary_color,
  contact_email,
  contact_phone,
  address,
  settings
) VALUES (
  'New Real Estate Company',
  'new-company',
  'newcompany.com',
  'https://example.com/logo.png',
  '#3B82F6',
  '#1E40AF',
  'contact@newcompany.com',
  '+1234567890',
  '123 Main St, City, State',
  '{
    "features": {
      "enableProposals": true,
      "enableContracts": true,
      "enableSMS": false,
      "enableWhatsApp": true,
      "enableVirtualTours": true,
      "enableFavorites": true,
      "enableMultiLanguage": false
    },
    "logo": {
      "main": "https://example.com/logo.png",
      "horizontal": "https://example.com/logo-horizontal.png",
      "icon": "https://example.com/favicon.ico"
    },
    "colors": {
      "primary": "#3B82F6",
      "secondary": "#1E40AF"
    }
  }'::jsonb
);
\`\`\`

#### 2. Create Admin User
\`\`\`sql
INSERT INTO users (
  company_id,
  email,
  password_hash,
  name,
  role
) VALUES (
  (SELECT id FROM companies WHERE slug = 'new-company'),
  'admin@newcompany.com',
  '$2b$10$hashedpassword',
  'Admin User',
  'admin'
);
\`\`\`

#### 3. Seed Initial Data
\`\`\`sql
-- Create sample properties
INSERT INTO properties (
  company_id,
  title,
  description,
  property_type,
  price,
  bedrooms,
  bathrooms,
  area_total,
  city,
  neighborhood,
  is_published
) VALUES (
  (SELECT id FROM companies WHERE slug = 'new-company'),
  'Sample Property',
  'This is a sample property for demonstration',
  'apartment',
  500000.00,
  3,
  2,
  120.50,
  'Sample City',
  'Sample Neighborhood',
  true
);
\`\`\`

#### 4. Configure Environment Variables
\`\`\`bash
# Add to .env.local or deployment environment
NEXT_PUBLIC_DEFAULT_COMPANY_SLUG=new-company
NEXT_PUBLIC_COMPANY_DOMAIN=newcompany.com

# Database connection (if separate)
COMPANY_DATABASE_URL=postgresql://...

# Email configuration
SMTP_HOST=smtp.newcompany.com
SMTP_USER=noreply@newcompany.com
SMTP_PASS=password

# WhatsApp integration (if enabled)
WHATSAPP_API_KEY=...
WHATSAPP_PHONE_NUMBER=...
\`\`\`

#### 5. Deploy and Verify
\`\`\`bash
# Deploy to production
npm run build
npm run deploy

# Verify deployment
curl -H "Host: newcompany.com" https://your-app.vercel.app/
\`\`\`

### Automated Onboarding Script

**File**: `scripts/onboard-tenant.ts`
\`\`\`typescript
#!/usr/bin/env tsx

import { createClient } from '@supabase/supabase-js';
import bcrypt from 'bcrypt';
import { prompt } from 'enquirer';

interface OnboardingData {
  companyName: string;
  slug: string;
  domain?: string;
  adminEmail: string;
  adminPassword: string;
  adminName: string;
  primaryColor: string;
  secondaryColor: string;
  contactEmail: string;
  contactPhone: string;
  address: string;
}

async function onboardTenant() {
  console.log('🏢 Clique Imóvel - New Tenant Onboarding\n');
  
  const data = await prompt<OnboardingData>([
    {
      type: 'input',
      name: 'companyName',
      message: 'Company name:',
      required: true
    },
    {
      type: 'input',
      name: 'slug',
      message: 'Company slug (URL-friendly):',
      required: true,
      validate: (value: string) => /^[a-z0-9-]+$/.test(value) || 'Only lowercase letters, numbers, and hyphens allowed'
    },
    {
      type: 'input',
      name: 'domain',
      message: 'Custom domain (optional):'
    },
    {
      type: 'input',
      name: 'adminEmail',
      message: 'Admin email:',
      required: true,
      validate: (value: string) => /\S+@\S+\.\S+/.test(value) || 'Invalid email format'
    },
    {
      type: 'password',
      name: 'adminPassword',
      message: 'Admin password:',
      required: true
    },
    {
      type: 'input',
      name: 'adminName',
      message: 'Admin name:',
      required: true
    },
    {
      type: 'input',
      name: 'primaryColor',
      message: 'Primary brand color (hex):',
      initial: '#3B82F6'
    },
    {
      type: 'input',
      name: 'secondaryColor',
      message: 'Secondary brand color (hex):',
      initial: '#1E40AF'
    },
    {
      type: 'input',
      name: 'contactEmail',
      message: 'Contact email:',
      required: true
    },
    {
      type: 'input',
      name: 'contactPhone',
      message: 'Contact phone:',
      required: true
    },
    {
      type: 'input',
      name: 'address',
      message: 'Company address:',
      required: true
    }
  ]);
  
  const supabase = createClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );
  
  try {
    // 1. Create company
    console.log('\n📝 Creating company record...');
    const { data: company, error: companyError } = await supabase
      .from('companies')
      .insert({
        name: data.companyName,
        slug: data.slug,
        domain: data.domain || null,
        primary_color: data.primaryColor,
        secondary_color: data.secondaryColor,
        contact_email: data.contactEmail,
        contact_phone: data.contactPhone,
        address: data.address,
        settings: {
          features: {
            enableProposals: true,
            enableContracts: true,
            enableSMS: false,
            enableWhatsApp: true,
            enableVirtualTours: true,
            enableFavorites: true,
            enableMultiLanguage: false
          },
          colors: {
            primary: data.primaryColor,
            secondary: data.secondaryColor
          }
        }
      })
      .select()
      .single();
    
    if (companyError) throw companyError;
    console.log('✅ Company created with ID:', company.id);
    
    // 2. Create admin user
    console.log('👤 Creating admin user...');
    const passwordHash = await bcrypt.hash(data.adminPassword, 10);
    
    const { data: user, error: userError } = await supabase
      .from('users')
      .insert({
        company_id: company.id,
        email: data.adminEmail,
        password_hash: passwordHash,
        name: data.adminName,
        role: 'admin'
      })
      .select()
      .single();
    
    if (userError) throw userError;
    console.log('✅ Admin user created with ID:', user.id);
    
    // 3. Create sample property
    console.log('🏠 Creating sample property...');
    const { error: propertyError } = await supabase
      .from('properties')
      .insert({
        company_id: company.id,
        title: 'Sample Property - Welcome to Your Platform!',
        description: 'This is a sample property to help you get started. You can edit or delete this property from your admin dashboard.',
        property_type: 'apartment',
        price: 500000.00,
        bedrooms: 3,
        bathrooms: 2,
        area_total: 120.50,
        city: 'Sample City',
        neighborhood: 'Sample Neighborhood',
        is_published: true,
        is_featured: true
      });
    
    if (propertyError) throw propertyError;
    console.log('✅ Sample property created');
    
    // 4. Display success information
    console.log('\n🎉 Tenant onboarding completed successfully!\n');
    console.log('📋 Summary:');
    console.log(`   Company: ${data.companyName}`);
    console.log(`   Slug: ${data.slug}`);
    console.log(`   Domain: ${data.domain || 'Not set'}`);
    console.log(`   Admin: ${data.adminEmail}`);
    console.log(`   Company ID: ${company.id}`);
    
    console.log('\n🔗 Access URLs:');
    if (data.domain) {
      console.log(`   Public Site: https://${data.domain}`);
      console.log(`   Admin Panel: https://${data.domain}/admin`);
    } else {
      console.log(`   Public Site: https://your-app.vercel.app/${data.slug}`);
      console.log(`   Admin Panel: https://your-app.vercel.app/${data.slug}/admin`);
    }
    
    console.log('\n⚙️  Next Steps:');
    console.log('   1. Configure DNS (if using custom domain)');
    console.log('   2. Upload company logo and assets');
    console.log('   3. Add real properties');
    console.log('   4. Configure email templates');
    console.log('   5. Set up integrations (WhatsApp, SMS, etc.)');
    
  } catch (error) {
    console.error('❌ Onboarding failed:', error);
    process.exit(1);
  }
}

// Run if called directly
if (require.main === module) {
  onboardTenant();
}
\`\`\`

## Domain Configuration

### DNS Setup for Custom Domains

#### CNAME Configuration
\`\`\`
# DNS Records for custom domain
CNAME   www.newcompany.com    your-app.vercel.app
CNAME   newcompany.com        your-app.vercel.app

# Or A Record (if using IP)
A       newcompany.com        76.76.19.61
\`\`\`

#### Vercel Domain Configuration
\`\`\`bash
# Add domain to Vercel project
vercel domains add newcompany.com

# Verify domain
vercel domains verify newcompany.com
\`\`\`

### SSL Certificate Management
- Automatic SSL via Vercel/Let's Encrypt
- Custom SSL certificates supported
- HTTPS redirect enforced

## Brand Asset Guidelines

### Logo Requirements
- **Main Logo**: SVG preferred, PNG fallback (min 200px width)
- **Horizontal Logo**: For headers and navigation
- **Icon/Favicon**: 32x32px, 16x16px variants
- **Dark Mode**: Optional dark theme variants

### Color Specifications
- **Primary Color**: Main brand color (hex format)
- **Secondary Color**: Complementary color
- **Accent Color**: Call-to-action elements
- **Neutral Colors**: Text and backgrounds

### Typography Guidelines
- **Primary Font**: Body text and general content
- **Secondary Font**: Headings and emphasis
- **Web Font Loading**: Optimized for performance

## Environment Configuration

### Required Environment Variables

**File**: `docs/ENV.md` (referenced)
\`\`\`bash
# Database
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Brand Configuration
NEXT_PUBLIC_DEFAULT_COMPANY_SLUG=default
NEXT_PUBLIC_MULTI_TENANT=true

# Email Service
RESEND_API_KEY=your-resend-key
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=noreply@example.com
SMTP_PASS=your-password

# File Storage
VERCEL_BLOB_READ_WRITE_TOKEN=your-blob-token

# Analytics (Optional)
GOOGLE_ANALYTICS_ID=GA-XXXXXXXXX
FACEBOOK_PIXEL_ID=your-pixel-id

# Integrations (Optional)
WHATSAPP_API_KEY=your-whatsapp-key
SMS_API_KEY=your-sms-key
GOOGLE_MAPS_API_KEY=your-maps-key
\`\`\`

### Company-Specific Environment Variables
\`\`\`bash
# Company-specific overrides
COMPANY_1_SMTP_HOST=smtp.company1.com
COMPANY_1_WHATSAPP_NUMBER=+1234567890
COMPANY_2_SMTP_HOST=smtp.company2.com
COMPANY_2_WHATSAPP_NUMBER=+0987654321
\`\`\`

## Monitoring and Analytics

### Brand-Specific Analytics
\`\`\`typescript
// Track brand-specific metrics
export function trackBrandEvent(companyId: number, event: string, data?: any) {
  // Google Analytics with custom dimensions
  gtag('event', event, {
    custom_map: {
      company_id: companyId,
      brand_name: data?.brandName
    },
    ...data
  });
  
  // Internal analytics
  fetch('/api/analytics/track', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      companyId,
      event,
      data,
      timestamp: new Date().toISOString()
    })
  });
}
\`\`\`

### Performance Monitoring
\`\`\`typescript
// Monitor brand-specific performance
export function monitorBrandPerformance(companyId: number) {
  // Core Web Vitals tracking
  getCLS((metric) => {
    trackBrandEvent(companyId, 'web_vital_cls', { value: metric.value });
  });
  
  getFID((metric) => {
    trackBrandEvent(companyId, 'web_vital_fid', { value: metric.value });
  });
  
  getLCP((metric) => {
    trackBrandEvent(companyId, 'web_vital_lcp', { value: metric.value });
  });
}
\`\`\`

## Troubleshooting

### Common White Label Issues

#### 1. Brand Assets Not Loading
**Problem**: Logo or custom assets not displaying
**Solution**: 
- Verify asset URLs are accessible
- Check CORS configuration for external assets
- Ensure proper cache headers

#### 2. Custom Domain Not Working
**Problem**: Custom domain shows 404 or wrong content
**Solution**:
- Verify DNS configuration
- Check domain verification in Vercel
- Ensure middleware handles custom domains

#### 3. Brand Colors Not Applied
**Problem**: Custom colors not showing in UI
**Solution**:
- Check CSS custom property injection
- Verify ThemeProvider is wrapping components
- Clear browser cache and rebuild

#### 4. Feature Flags Not Working
**Problem**: Features showing when they should be disabled
**Solution**:
- Verify feature flag configuration in database
- Check useFeatureFlags hook implementation
- Ensure proper conditional rendering

### Debug Commands
\`\`\`bash
# Check brand configuration
npm run debug:brand -- --slug=company-name

# Verify environment variables
npm run debug:env

# Test custom domain routing
curl -H "Host: custom-domain.com" http://localhost:3000/

# Check database brand data
npm run db:query -- "SELECT * FROM companies WHERE slug = 'company-name'"
