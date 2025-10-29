# Route Tree Documentation

## Overview

Complete inventory of all routes in the Clique Imóvel platform, including file paths, dynamic segments, and rendering strategy.

## Route Structure

### Public Routes (Server-Rendered)

#### Root Routes
| Route | File Path | Type | Description |
|-------|-----------|------|-------------|
| `/` | `app/page.tsx` | Server | Homepage with featured properties |
| `/loading` | `app/loading.tsx` | Server | Global loading component |

#### Internationalized Routes
| Route | File Path | Type | Description |
|-------|-----------|------|-------------|
| `/[lang]` | `app/[lang]/page.tsx` | Server | Localized homepage |
| `/[lang]/layout` | `app/[lang]/layout.tsx` | Server | Locale-specific layout |
| `/[lang]/loading` | `app/[lang]/loading.tsx` | Server | Localized loading |

#### Property Routes
| Route | File Path | Type | Description |
|-------|-----------|------|-------------|
| `/explore` | `app/explore/page.tsx` | Server | Property search and listings |
| `/explore/loading` | `app/explore/loading.tsx` | Server | Search loading state |
| `/properties/[id]` | `app/properties/[id]/page.tsx` | Server | Individual property details |
| `/developments` | `app/developments/page.tsx` | Server | Development listings |
| `/developments/[slug]` | `app/developments/[slug]/page.tsx` | Server | Development detail page |
| `/favorites` | `app/favorites/page.tsx` | Server | User favorites list |
| `/favorites/loading` | `app/favorites/loading.tsx` | Server | Favorites loading state |

#### MVP Routes
| Route | File Path | Type | Description |
|-------|-----------|------|-------------|
| `/mvp-home` | `app/mvp-home/page.tsx` | Server | MVP homepage demo |
| `/mvp-explore` | `app/mvp-explore/page.tsx` | Server | MVP property exploration |
| `/mvp-explore/loading` | `app/mvp-explore/loading.tsx` | Server | MVP loading state |

### Admin Routes (Protected)

#### Admin Dashboard
| Route | File Path | Type | Description |
|-------|-----------|------|-------------|
| `/admin` | `app/admin/page.tsx` | Server | Admin dashboard overview |
| `/admin/layout` | `app/admin/layout.tsx` | Server | Admin layout with sidebar |
| `/admin/loading` | `app/admin/loading.tsx` | Server | Admin loading state |
| `/admin/login` | `app/admin/login/page.tsx` | Client | Admin login form |

#### Property Management
| Route | File Path | Type | Description |
|-------|-----------|------|-------------|
| `/admin/properties` | `app/admin/properties/page.tsx` | Server | Property management list |
| `/admin/properties/loading` | `app/admin/properties/loading.tsx` | Server | Properties loading |
| `/admin/properties/new/loading` | `app/admin/properties/new/loading.tsx` | Server | New property loading |
| `/admin/properties/[id]/edit` | `app/admin/properties/[id]/edit/page.tsx` | Server | Edit property form |
| `/admin/properties/launches` | `app/admin/properties/launches/page.tsx` | Server | Development launches |
| `/admin/properties/launches/loading` | `app/admin/properties/launches/loading.tsx` | Server | Launches loading |
| `/admin/properties/launches/[id]/edit` | `app/admin/properties/launches/[id]/edit/page.tsx` | Server | Edit launch |
| `/admin/properties/launches/[id]/edit/loading` | `app/admin/properties/launches/[id]/edit/loading.tsx` | Server | Edit launch loading |
| `/admin/properties/launches/[id]/sales` | `app/admin/properties/launches/[id]/sales/page.tsx` | Server | Sales tracking |
| `/admin/properties/launches/[id]/sales/loading` | `app/admin/properties/launches/[id]/sales/loading.tsx` | Server | Sales loading |

#### CRM Routes
| Route | File Path | Type | Description |
|-------|-----------|------|-------------|
| `/admin/crm/leads` | `app/admin/crm/leads/page.tsx` | Server | Lead management |
| `/admin/crm/leads/loading` | `app/admin/crm/leads/loading.tsx` | Server | Leads loading |
| `/admin/crm/contacts` | `app/admin/crm/contacts/page.tsx` | Server | Contact management |
| `/admin/crm/contacts/loading` | `app/admin/crm/contacts/loading.tsx` | Server | Contacts loading |
| `/admin/crm/visits` | `app/admin/crm/visits/page.tsx` | Server | Visit scheduling |
| `/admin/crm/visits/loading` | `app/admin/crm/visits/loading.tsx` | Server | Visits loading |
| `/admin/crm/proposals` | `app/admin/crm/proposals/page.tsx` | Server | Proposal management |
| `/admin/crm/proposals/loading` | `app/admin/crm/proposals/loading.tsx` | Server | Proposals loading |
| `/admin/crm/contracts` | `app/admin/crm/contracts/page.tsx` | Server | Contract management |
| `/admin/crm/contracts/loading` | `app/admin/crm/contracts/loading.tsx` | Server | Contracts loading |

#### System Management
| Route | File Path | Type | Description |
|-------|-----------|------|-------------|
| `/admin/reports` | `app/admin/reports/page.tsx` | Server | Analytics and reports |
| `/admin/reports/loading` | `app/admin/reports/loading.tsx` | Server | Reports loading |
| `/admin/settings` | `app/admin/settings/page.tsx` | Server | System settings |
| `/admin/settings/loading` | `app/admin/settings/loading.tsx` | Server | Settings loading |
| `/admin/management` | `app/admin/management/page.tsx` | Server | User management |
| `/admin/management/loading` | `app/admin/management/loading.tsx` | Server | Management loading |
| `/admin/data-management` | `app/admin/data-management/page.tsx` | Server | Data management tools |
| `/admin/data-management/loading` | `app/admin/data-management/loading.tsx` | Server | Data management loading |

#### Communications
| Route | File Path | Type | Description |
|-------|-----------|------|-------------|
| `/admin/communications` | `app/admin/communications/page.tsx` | Server | Communication center |
| `/admin/communications/loading` | `app/admin/communications/loading.tsx` | Server | Communications loading |
| `/admin/communications/templates` | `app/admin/communications/templates/page.tsx` | Server | Email templates |
| `/admin/communications/templates/loading` | `app/admin/communications/templates/loading.tsx` | Server | Templates loading |

### API Routes

#### Property APIs
| Route | File Path | Method | Description |
|-------|-----------|--------|-------------|
| `/api/properties/search` | `app/api/properties/search/route.ts` | GET | Property search with filters |
| `/api/lead` | `app/api/lead/route.ts` | POST | Lead capture form |
| `/api/favorites/toggle` | `app/api/favorites/toggle/route.ts` | POST | Toggle property favorite |
| `/api/visit` | `app/api/visit/route.ts` | POST | Schedule property visit |
| `/api/schedule-call` | `app/api/schedule-call/route.ts` | POST | Schedule agent call |

#### Admin APIs
| Route | File Path | Method | Description |
|-------|-----------|--------|-------------|
| `/api/admin/auth/login` | `app/api/admin/auth/login/route.ts` | POST | Admin authentication |
| `/api/admin/auth/logout` | `app/api/admin/auth/logout/route.ts` | POST | Admin logout |

## Dynamic Segments

### Property ID Pattern
- **Route**: `/properties/[id]`
- **Pattern**: Numeric ID (e.g., `/properties/123`)
- **Validation**: Integer validation in component

### Development Slug Pattern
- **Route**: `/developments/[slug]`
- **Pattern**: URL-friendly slug (e.g., `/developments/luxury-towers`)
- **Validation**: Slug format validation

### Language Code Pattern
- **Route**: `/[lang]`
- **Pattern**: ISO language codes (`en`, `pt`, `es`)
- **Validation**: Supported locale validation

## Route Protection

### Public Routes
- All property browsing routes
- Homepage and exploration
- No authentication required

### Protected Routes
- All `/admin/*` routes
- Requires admin session
- Redirects to `/admin/login` if unauthorized

### API Route Protection
- Admin APIs require authentication
- Public APIs have rate limiting
- CORS configured for frontend domains

## Middleware Configuration

\`\`\`typescript
// middleware.ts
export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
    '/api/(.*)'
  ]
}
\`\`\`

### Middleware Functions
1. **Internationalization**: Language detection and routing
2. **Authentication**: Admin route protection
3. **Rate Limiting**: API endpoint protection
4. **Analytics**: Request tracking and metrics
