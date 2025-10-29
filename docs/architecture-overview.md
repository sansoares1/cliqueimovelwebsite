# Clique Imóvel - Complete Architecture Documentation

## Table of Contents
1. [Project Overview](#project-overview)
2. [Technology Stack](#technology-stack)
3. [Folder Structure](#folder-structure)
4. [Admin Dashboard Structure](#admin-dashboard-structure)
5. [MVP Routes Structure](#mvp-routes-structure)
6. [Component Architecture](#component-architecture)
7. [Data Flow](#data-flow)

## Project Overview

Clique Imóvel is a comprehensive real estate CRM platform built with Next.js 14, featuring:
- **Admin Dashboard**: Complete CRM for real estate professionals
- **MVP Frontend**: Public-facing property showcase
- **White Label Support**: Multi-tenant architecture
- **Real-time Features**: Live chat, notifications, calendar sync
- **Mobile-first Design**: Responsive across all devices

## Technology Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **UI Library**: shadcn/ui + Tailwind CSS
- **State Management**: React Server Components + Client Components
- **Forms**: React Hook Form + Zod validation
- **Charts**: Recharts
- **Icons**: Lucide React
- **Animations**: Framer Motion

### Backend & Database
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **File Storage**: Vercel Blob
- **Email**: Resend
- **SMS/WhatsApp**: Twilio
- **Payments**: Stripe
- **Maps**: Google Maps API

### Infrastructure
- **Hosting**: Vercel
- **CDN**: Vercel Edge Network
- **Monitoring**: Sentry
- **Analytics**: Vercel Analytics

## Folder Structure

\`\`\`
cliqueimovel-platform/
├── app/                          # Next.js App Router
│   ├── admin/                    # Admin Dashboard Routes
│   │   ├── layout.tsx           # Admin layout with sidebar
│   │   ├── page.tsx             # Admin dashboard home
│   │   ├── properties/          # Property management
│   │   │   ├── page.tsx
│   │   │   ├── new/page.tsx
│   │   │   └── launches/page.tsx
│   │   ├── crm/                 # CRM modules
│   │   │   ├── leads/page.tsx
│   │   │   ├── contacts/page.tsx
│   │   │   ├── visits/page.tsx
│   │   │   ├── proposals/page.tsx
│   │   │   └── contracts/page.tsx
│   │   ├── communications/      # Email/SMS management
│   │   │   ├── page.tsx
│   │   │   └── templates/page.tsx
│   │   ├── reports/page.tsx     # Analytics & reports
│   │   ├── settings/page.tsx    # System settings
│   │   ├── management/page.tsx  # User management
│   │   └── login/page.tsx       # Admin authentication
│   ├── mvp-*/                   # MVP Public Routes (NEW)
│   │   ├── mvp-home/page.tsx    # Public homepage
│   │   ├── mvp-properties/      # Property listings
│   │   ├── mvp-search/          # Property search
│   │   ├── mvp-contact/         # Contact forms
│   │   └── mvp-about/           # About pages
│   ├── api/                     # API Routes
│   │   ├── admin/               # Admin API endpoints
│   │   ├── properties/          # Property CRUD
│   │   ├── leads/               # Lead management
│   │   ├── communications/      # Email/SMS
│   │   └── webhooks/            # External integrations
│   ├── globals.css              # Global styles + design tokens
│   ├── layout.tsx               # Root layout
│   └── page.tsx                 # Root redirect
├── components/                   # Reusable components
│   ├── ui/                      # shadcn/ui components
│   ├── admin/                   # Admin-specific components
│   │   ├── app-sidebar.tsx      # Admin navigation
│   │   ├── header.tsx           # Admin header
│   │   ├── overview.tsx         # Dashboard widgets
│   │   ├── calendar/            # Calendar components
│   │   └── management/          # User management
│   ├── mvp/                     # MVP components (NEW)
│   │   ├── PropertyCardMvp.tsx  # Property cards
│   │   ├── SearchFormMvp.tsx    # Search functionality
│   │   ├── ContactFormMvp.tsx   # Contact forms
│   │   └── NavigationMvp.tsx    # Public navigation
│   └── email/                   # Email templates
├── lib/                         # Utilities & configurations
│   ├── mvp-data/               # MVP mock data (NEW)
│   │   ├── properties.ts
│   │   ├── agents.ts
│   │   └── testimonials.ts
│   ├── supabase.ts             # Supabase client
│   ├── email-service.ts        # Email automation
│   ├── utils.ts                # Utility functions
│   └── validations.ts          # Zod schemas
├── hooks/                       # Custom React hooks
│   ├── use-properties.ts
│   ├── use-leads.ts
│   └── use-mvp-search.ts       # MVP-specific hooks
├── types/                       # TypeScript definitions
│   ├── database.ts             # Supabase types
│   ├── admin.ts                # Admin types
│   └── mvp.ts                  # MVP types (NEW)
├── docs/                        # Documentation
│   ├── README.md
│   ├── installation.md
│   ├── white-label.md
│   └── api-reference.md
└── public/                      # Static assets
    ├── images/
    ├── icons/
    └── calendar-reference.png
\`\`\`

## Admin Dashboard Structure

### Layout Hierarchy
\`\`\`
AdminLayout (app/admin/layout.tsx)
├── SidebarProvider
│   ├── AppSidebar (components/admin/app-sidebar.tsx)
│   │   ├── SidebarHeader (Logo + User menu)
│   │   ├── SidebarContent (Navigation menu)
│   │   └── SidebarFooter (Settings + Logout)
│   └── SidebarInset
│       ├── Header (components/admin/header.tsx)
│       │   ├── SidebarTrigger
│       │   ├── Breadcrumbs
│       │   └── UserNav
│       └── Main Content Area
\`\`\`

### Navigation Structure
\`\`\`
Dashboard
├── Properties
│   ├── All Properties
│   ├── Add New Property
│   └── Launches
├── CRM
│   ├── Leads
│   ├── Contacts
│   ├── Visits
│   ├── Proposals
│   └── Contracts
├── Communications
│   ├── Messages
│   └── Templates
├── Reports
├── Settings
└── Management
\`\`\`

## MVP Routes Structure

### Public Routes (mvp-* prefix)
\`\`\`
/mvp-home              # Homepage with hero, featured properties
/mvp-properties        # Property listings with filters
/mvp-properties/[id]   # Individual property details
/mvp-search            # Advanced search page
/mvp-contact           # Contact forms
/mvp-about             # About company/agents
/mvp-blog              # Blog/news section
/mvp-services          # Services offered
\`\`\`

### MVP Component Naming Convention
- All MVP components end with `Mvp` suffix
- Examples: `PropertyCardMvp`, `SearchFormMvp`, `ContactFormMvp`
- Located in `components/mvp/` directory

## Component Architecture

### Design System Components
\`\`\`
components/ui/           # Base shadcn/ui components
├── button.tsx
├── card.tsx
├── form.tsx
├── input.tsx
├── select.tsx
├── dialog.tsx
├── sheet.tsx
├── sidebar.tsx
└── ...
\`\`\`

### Admin Components
\`\`\`
components/admin/
├── app-sidebar.tsx      # Main navigation sidebar
├── header.tsx           # Top header with breadcrumbs
├── overview.tsx         # Dashboard overview cards
├── recent-sales.tsx     # Recent activity widget
├── date-range-picker.tsx # Date selection
├── calendar/
│   ├── calendar-view.tsx
│   └── calendar-legend.tsx
├── management/
│   ├── user-management.tsx
│   ├── system-settings.tsx
│   └── audit-logs.tsx
└── auth/
    └── admin-login.tsx
\`\`\`

### MVP Components (NEW)
\`\`\`
components/mvp/
├── PropertyCardMvp.tsx     # Property display cards
├── SearchFormMvp.tsx       # Property search form
├── ContactFormMvp.tsx      # Contact/inquiry forms
├── NavigationMvp.tsx       # Public site navigation
├── HeroSectionMvp.tsx      # Homepage hero
├── TestimonialsMvp.tsx     # Client testimonials
├── AgentCardMvp.tsx        # Agent profiles
└── FiltersMvp.tsx          # Property filters
\`\`\`

## Data Flow

### Server Components (Default)
- Used for data fetching and static content
- Direct database queries via Supabase
- SEO-friendly, fast initial load
- Examples: Property listings, static pages

### Client Components ("use client")
- Interactive features requiring state
- Form handling, real-time updates
- User interactions, animations
- Examples: Search forms, admin dashboard

### API Routes
- Server-side business logic
- Database mutations
- External API integrations
- Authentication handling

### State Management Strategy
1. **Server State**: React Server Components + Supabase
2. **Client State**: React useState/useReducer
3. **Form State**: React Hook Form
4. **URL State**: Next.js router (searchParams)
5. **Cache**: Next.js built-in caching + Supabase cache

This architecture ensures optimal performance, SEO, and maintainability while supporting both admin and public-facing features.
