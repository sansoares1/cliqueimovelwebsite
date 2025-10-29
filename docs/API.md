# API Documentation

## Overview

Complete inventory of all API endpoints in the Clique Imóvel platform, including request/response schemas, authentication, and rate limiting.

## Authentication

### Admin Endpoints
- **Method**: Session-based authentication
- **Header**: `Cookie: admin-session=<token>`
- **Validation**: Server-side session verification

### Public Endpoints
- **Method**: No authentication required
- **Rate Limiting**: Applied per IP address
- **CORS**: Configured for frontend domains

## Property APIs

### GET /api/properties/search

**Purpose**: Search and filter properties with geospatial support

**File**: `app/api/properties/search/route.ts`

**Query Parameters**:
\`\`\`typescript
interface SearchParams {
  q?: string;           // Search query
  type?: string;        // Property type filter
  minPrice?: number;    // Minimum price
  maxPrice?: number;    // Maximum price
  bedrooms?: number;    // Number of bedrooms
  bathrooms?: number;   // Number of bathrooms
  location?: string;    // Location filter
  lat?: number;         // Latitude for geo search
  lng?: number;         // Longitude for geo search
  radius?: number;      // Search radius in km
  page?: number;        // Pagination page
  limit?: number;       // Results per page
  sortBy?: string;      // Sort field
  sortOrder?: 'asc' | 'desc'; // Sort direction
}
\`\`\`

**Response Schema**:
\`\`\`typescript
interface SearchResponse {
  properties: Property[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  filters: {
    priceRange: { min: number; max: number };
    locations: string[];
    types: string[];
  };
}
\`\`\`

**Error Responses**:
- `400`: Invalid query parameters
- `500`: Database connection error

**Rate Limit**: 100 requests per minute per IP

### POST /api/lead

**Purpose**: Capture lead information from contact forms

**File**: `app/api/lead/route.ts`

**Request Schema**:
\`\`\`typescript
interface LeadRequest {
  name: string;         // Required, min 2 chars
  email: string;        // Required, valid email
  phone?: string;       // Optional phone number
  message?: string;     // Optional message
  propertyId?: number;  // Optional property reference
  source: string;       // Lead source (form, modal, etc.)
  companyId: number;    // Tenant identifier
}
\`\`\`

**Response Schema**:
\`\`\`typescript
interface LeadResponse {
  success: boolean;
  leadId: number;
  message: string;
}
\`\`\`

**Validation**:
- Name: Required, 2-100 characters
- Email: Required, valid email format
- Phone: Optional, valid phone format
- Message: Optional, max 1000 characters

**Error Responses**:
- `400`: Validation errors
- `409`: Duplicate lead (same email + property)
- `500`: Database error

**Rate Limit**: 10 requests per minute per IP

### POST /api/favorites/toggle

**Purpose**: Add or remove property from user favorites

**File**: `app/api/favorites/toggle/route.ts`

**Request Schema**:
\`\`\`typescript
interface FavoriteRequest {
  propertyId: number;   // Required property ID
  userId?: string;      // Optional user ID (logged in)
  anonSession?: string; // Optional anonymous session
  companyId: number;    // Tenant identifier
}
\`\`\`

**Response Schema**:
\`\`\`typescript
interface FavoriteResponse {
  success: boolean;
  action: 'added' | 'removed';
  favoriteId?: number;
}
\`\`\`

**Business Logic**:
- Logged users: Use `userId` for favorites
- Anonymous users: Use `anonSession` for favorites
- Unique constraint per company/user/property combination

**Error Responses**:
- `400`: Missing required parameters
- `404`: Property not found
- `500`: Database error

**Rate Limit**: 30 requests per minute per IP

### POST /api/visit

**Purpose**: Schedule property visits

**File**: `app/api/visit/route.ts`

**Request Schema**:
\`\`\`typescript
interface VisitRequest {
  propertyId: number;     // Required property ID
  name: string;           // Visitor name
  email: string;          // Visitor email
  phone: string;          // Visitor phone
  preferredDate: string;  // ISO date string
  preferredTime: string;  // Time slot
  visitType: 'in-person' | 'virtual'; // Visit type
  message?: string;       // Optional message
  companyId: number;      // Tenant identifier
}
\`\`\`

**Response Schema**:
\`\`\`typescript
interface VisitResponse {
  success: boolean;
  visitId: number;
  confirmationCode: string;
  scheduledDateTime: string;
}
\`\`\`

**Validation**:
- Date: Must be future date
- Time: Must be valid time slot
- Email: Valid email format
- Phone: Valid phone format

**Error Responses**:
- `400`: Validation errors
- `409`: Time slot unavailable
- `500`: Database error

**Rate Limit**: 5 requests per minute per IP

### POST /api/schedule-call

**Purpose**: Schedule agent callback

**File**: `app/api/schedule-call/route.ts`

**Request Schema**:
\`\`\`typescript
interface CallRequest {
  name: string;           // Caller name
  email: string;          // Caller email
  phone: string;          // Caller phone
  preferredDate: string;  // ISO date string
  preferredTime: string;  // Time slot
  callType: 'phone' | 'video'; // Call type
  propertyId?: number;    // Optional property reference
  message?: string;       // Optional message
  companyId: number;      // Tenant identifier
}
\`\`\`

**Response Schema**:
\`\`\`typescript
interface CallResponse {
  success: boolean;
  callId: number;
  confirmationCode: string;
  scheduledDateTime: string;
}
\`\`\`

**Error Responses**:
- `400`: Validation errors
- `409`: Time slot unavailable
- `500`: Database error

**Rate Limit**: 5 requests per minute per IP

## Admin APIs

### POST /api/admin/auth/login

**Purpose**: Admin authentication

**File**: `app/api/admin/auth/login/route.ts`

**Request Schema**:
\`\`\`typescript
interface LoginRequest {
  email: string;    // Admin email
  password: string; // Admin password
}
\`\`\`

**Response Schema**:
\`\`\`typescript
interface LoginResponse {
  success: boolean;
  user: {
    id: number;
    email: string;
    name: string;
    role: string;
  };
  sessionToken: string;
}
\`\`\`

**Security**:
- Password hashing with bcrypt
- Session token generation
- Rate limiting: 5 attempts per minute

**Error Responses**:
- `400`: Missing credentials
- `401`: Invalid credentials
- `429`: Too many attempts

### POST /api/admin/auth/logout

**Purpose**: Admin logout

**File**: `app/api/admin/auth/logout/route.ts`

**Request**: No body required

**Response Schema**:
\`\`\`typescript
interface LogoutResponse {
  success: boolean;
  message: string;
}
\`\`\`

**Security**:
- Invalidates session token
- Clears authentication cookies

## Rate Limiting Policy

### Implementation
- **Library**: Custom middleware with Redis/Memory store
- **Strategy**: Token bucket algorithm
- **Identification**: IP address + endpoint

### Limits by Endpoint Type

| Endpoint Type | Requests/Minute | Burst Limit |
|---------------|-----------------|-------------|
| Search | 100 | 10 |
| Lead Capture | 10 | 3 |
| Favorites | 30 | 5 |
| Visit Booking | 5 | 2 |
| Call Scheduling | 5 | 2 |
| Admin Auth | 5 | 1 |

### Rate Limit Headers
\`\`\`
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1640995200
\`\`\`

## Error Handling

### Standard Error Response
\`\`\`typescript
interface ErrorResponse {
  error: {
    code: string;
    message: string;
    details?: any;
  };
  timestamp: string;
  path: string;
}
\`\`\`

### Common Error Codes
- `VALIDATION_ERROR`: Request validation failed
- `NOT_FOUND`: Resource not found
- `DUPLICATE_ENTRY`: Unique constraint violation
- `RATE_LIMIT_EXCEEDED`: Too many requests
- `INTERNAL_ERROR`: Server error

## CORS Configuration

### Allowed Origins
- `https://yourdomain.com`
- `https://www.yourdomain.com`
- `http://localhost:3000` (development)

### Allowed Methods
- `GET`, `POST`, `PUT`, `DELETE`, `OPTIONS`

### Allowed Headers
- `Content-Type`
- `Authorization`
- `X-Requested-With`

## API Versioning

### Current Version
- **Version**: v1 (implicit)
- **Strategy**: URL path versioning (future: `/api/v2/...`)
- **Backward Compatibility**: Maintained for 6 months

### Deprecation Policy
- **Notice Period**: 3 months minimum
- **Headers**: `X-API-Deprecated: true`
- **Documentation**: Migration guides provided
