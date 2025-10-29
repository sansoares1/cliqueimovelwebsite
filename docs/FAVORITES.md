# Favorites System Documentation

## Overview

The favorites system allows both logged-in users and anonymous visitors to save properties for later viewing. The system maintains separate tracking for authenticated users and anonymous sessions while ensuring data isolation per company.

## Database Schema

### favorites Table Structure

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | SERIAL | PRIMARY KEY | Favorite identifier |
| company_id | INTEGER | NOT NULL, FK → companies.id | Tenant reference |
| property_id | INTEGER | NOT NULL, FK → properties.id | Favorited property |
| user_id | VARCHAR(255) | | User identifier (logged users) |
| anon_session | VARCHAR(255) | | Anonymous session ID |
| created_at | TIMESTAMPTZ | DEFAULT NOW() | Creation timestamp |

### Unique Constraints

#### Logged User Favorites
\`\`\`sql
CREATE UNIQUE INDEX favorites_user_company_property_uidx 
ON favorites (company_id, user_id, property_id) 
WHERE user_id IS NOT NULL;
\`\`\`

#### Anonymous Session Favorites
\`\`\`sql
CREATE UNIQUE INDEX favorites_anon_company_property_uidx 
ON favorites (company_id, anon_session, property_id) 
WHERE user_id IS NULL AND anon_session IS NOT NULL;
\`\`\`

### Data Integrity Constraints

#### Either User or Session Required
\`\`\`sql
ALTER TABLE favorites ADD CONSTRAINT favorites_user_or_session_check 
CHECK (
  (user_id IS NOT NULL AND anon_session IS NULL) OR
  (user_id IS NULL AND anon_session IS NOT NULL)
);
\`\`\`

## Behavior Patterns

### Logged User Favorites

#### Adding Favorites
\`\`\`typescript
// API Request
POST /api/favorites/toggle
{
  "propertyId": 123,
  "userId": "user_abc123",
  "companyId": 1
}
\`\`\`

#### Database Operation
\`\`\`sql
INSERT INTO favorites (company_id, property_id, user_id)
VALUES ($1, $2, $3)
ON CONFLICT (company_id, user_id, property_id) 
DO NOTHING
RETURNING id;
\`\`\`

#### Removing Favorites
\`\`\`sql
DELETE FROM favorites 
WHERE company_id = $1 
  AND user_id = $2 
  AND property_id = $3
RETURNING id;
\`\`\`

### Anonymous User Favorites

#### Session Management
\`\`\`typescript
// Generate anonymous session ID
const anonSession = `anon_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

// Store in browser
localStorage.setItem('anonSession', anonSession);
\`\`\`

#### Adding Anonymous Favorites
\`\`\`typescript
// API Request
POST /api/favorites/toggle
{
  "propertyId": 123,
  "anonSession": "anon_1640995200_abc123def",
  "companyId": 1
}
\`\`\`

#### Database Operation
\`\`\`sql
INSERT INTO favorites (company_id, property_id, anon_session)
VALUES ($1, $2, $3)
ON CONFLICT (company_id, anon_session, property_id) 
DO NOTHING
RETURNING id;
\`\`\`

### Session Migration (Anonymous to Logged)

#### Migration Process
\`\`\`sql
-- Update anonymous favorites to logged user
UPDATE favorites 
SET user_id = $1, anon_session = NULL
WHERE company_id = $2 
  AND anon_session = $3
  AND NOT EXISTS (
    SELECT 1 FROM favorites f2 
    WHERE f2.company_id = $2 
      AND f2.user_id = $1 
      AND f2.property_id = favorites.property_id
  );

-- Remove duplicate anonymous favorites
DELETE FROM favorites 
WHERE company_id = $2 
  AND anon_session = $3;
\`\`\`

## API Implementation

### Toggle Favorite Endpoint

**File**: `app/api/favorites/toggle/route.ts`

\`\`\`typescript
export async function POST(request: Request) {
  try {
    const { propertyId, userId, anonSession, companyId } = await request.json();
    
    // Validation
    if (!propertyId || !companyId) {
      return NextResponse.json(
        { error: 'Missing required fields' }, 
        { status: 400 }
      );
    }
    
    if (!userId && !anonSession) {
      return NextResponse.json(
        { error: 'Either userId or anonSession required' }, 
        { status: 400 }
      );
    }
    
    // Check if favorite exists
    const existingFavorite = await supabase
      .from('favorites')
      .select('id')
      .eq('company_id', companyId)
      .eq('property_id', propertyId)
      .eq(userId ? 'user_id' : 'anon_session', userId || anonSession)
      .single();
    
    if (existingFavorite.data) {
      // Remove favorite
      await supabase
        .from('favorites')
        .delete()
        .eq('id', existingFavorite.data.id);
      
      return NextResponse.json({
        success: true,
        action: 'removed'
      });
    } else {
      // Add favorite
      const { data } = await supabase
        .from('favorites')
        .insert({
          company_id: companyId,
          property_id: propertyId,
          user_id: userId || null,
          anon_session: anonSession || null
        })
        .select('id')
        .single();
      
      return NextResponse.json({
        success: true,
        action: 'added',
        favoriteId: data.id
      });
    }
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' }, 
      { status: 500 }
    );
  }
}
\`\`\`

### Get User Favorites

\`\`\`typescript
// Get logged user favorites
export async function getUserFavorites(userId: string, companyId: number) {
  const { data } = await supabase
    .from('favorites')
    .select(`
      id,
      created_at,
      properties (
        id,
        title,
        price,
        bedrooms,
        bathrooms,
        images,
        city,
        neighborhood
      )
    `)
    .eq('company_id', companyId)
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  
  return data || [];
}

// Get anonymous favorites
export async function getAnonFavorites(anonSession: string, companyId: number) {
  const { data } = await supabase
    .from('favorites')
    .select(`
      id,
      created_at,
      properties (
        id,
        title,
        price,
        bedrooms,
        bathrooms,
        images,
        city,
        neighborhood
      )
    `)
    .eq('company_id', companyId)
    .eq('anon_session', anonSession)
    .order('created_at', { ascending: false });
  
  return data || [];
}
\`\`\`

## Frontend Implementation

### React Hook for Favorites

\`\`\`typescript
// hooks/useFavorites.ts
import { useState, useEffect } from 'react';

interface UseFavoritesProps {
  userId?: string;
  companyId: number;
}

export function useFavorites({ userId, companyId }: UseFavoritesProps) {
  const [favorites, setFavorites] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Get anonymous session
  const anonSession = !userId ? localStorage.getItem('anonSession') : null;
  
  useEffect(() => {
    loadFavorites();
  }, [userId, companyId]);
  
  const loadFavorites = async () => {
    try {
      const response = await fetch('/api/favorites', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          anonSession,
          companyId
        })
      });
      
      const data = await response.json();
      setFavorites(data.favorites.map(f => f.property_id));
    } catch (error) {
      console.error('Failed to load favorites:', error);
    } finally {
      setLoading(false);
    }
  };
  
  const toggleFavorite = async (propertyId: number) => {
    try {
      const response = await fetch('/api/favorites/toggle', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          propertyId,
          userId,
          anonSession,
          companyId
        })
      });
      
      const data = await response.json();
      
      if (data.success) {
        setFavorites(prev => 
          data.action === 'added' 
            ? [...prev, propertyId]
            : prev.filter(id => id !== propertyId)
        );
      }
    } catch (error) {
      console.error('Failed to toggle favorite:', error);
    }
  };
  
  const isFavorite = (propertyId: number) => favorites.includes(propertyId);
  
  return {
    favorites,
    loading,
    toggleFavorite,
    isFavorite
  };
}
\`\`\`

### Favorite Button Component

\`\`\`typescript
// components/FavoriteButton.tsx
'use client'

import { Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useFavorites } from '@/hooks/useFavorites';

interface FavoriteButtonProps {
  propertyId: number;
  userId?: string;
  companyId: number;
  className?: string;
}

export function FavoriteButton({ 
  propertyId, 
  userId, 
  companyId, 
  className 
}: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite } = useFavorites({ userId, companyId });
  
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(propertyId);
  };
  
  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={handleClick}
      className={className}
      aria-label={isFavorite(propertyId) ? 'Remove from favorites' : 'Add to favorites'}
    >
      <Heart 
        className={`h-4 w-4 ${
          isFavorite(propertyId) 
            ? 'fill-red-500 text-red-500' 
            : 'text-gray-400'
        }`} 
      />
    </Button>
  );
}
\`\`\`

## Edge Cases and Behavior

### Anonymous Session Persistence

#### Session Storage Strategy
\`\`\`typescript
// Generate session on first visit
function getOrCreateAnonSession(): string {
  let session = localStorage.getItem('anonSession');
  
  if (!session) {
    session = `anon_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    localStorage.setItem('anonSession', session);
  }
  
  return session;
}
\`\`\`

#### Session Expiration
\`\`\`sql
-- Clean up old anonymous sessions (30 days)
DELETE FROM favorites 
WHERE anon_session IS NOT NULL 
  AND created_at < NOW() - INTERVAL '30 days';
\`\`\`

### Cross-Device Synchronization

#### Logged Users
- Favorites sync automatically across devices
- Based on user authentication
- Consistent experience on all platforms

#### Anonymous Users
- Favorites are device/browser specific
- No cross-device synchronization
- Lost when clearing browser data

### Company Isolation

#### Data Separation
\`\`\`sql
-- Users can only see favorites for current company
SELECT f.*, p.title 
FROM favorites f
JOIN properties p ON p.id = f.property_id
WHERE f.company_id = get_current_company_id()
  AND (f.user_id = current_user_id() OR f.anon_session = current_session_id());
\`\`\`

#### Cross-Company Property Access
\`\`\`sql
-- Prevent favoriting properties from other companies
INSERT INTO favorites (company_id, property_id, user_id)
SELECT $1, $2, $3
WHERE EXISTS (
  SELECT 1 FROM properties 
  WHERE id = $2 AND company_id = $1
);
\`\`\`

## Performance Considerations

### Index Strategy

#### Primary Indexes
\`\`\`sql
-- Fast lookups by user/session
CREATE INDEX favorites_user_id_idx ON favorites (user_id) 
WHERE user_id IS NOT NULL;

CREATE INDEX favorites_anon_session_idx ON favorites (anon_session) 
WHERE anon_session IS NOT NULL;

-- Company-based queries
CREATE INDEX favorites_company_property_idx ON favorites (company_id, property_id);
\`\`\`

#### Query Optimization
\`\`\`sql
-- Efficient favorite check
EXPLAIN (ANALYZE, BUFFERS)
SELECT 1 FROM favorites 
WHERE company_id = $1 
  AND property_id = $2 
  AND user_id = $3;
\`\`\`

### Caching Strategy

#### Application-Level Caching
\`\`\`typescript
// Cache user favorites for 5 minutes
const cacheKey = `favorites:${userId || anonSession}:${companyId}`;
const cached = await redis.get(cacheKey);

if (cached) {
  return JSON.parse(cached);
}

const favorites = await getFavorites(userId, anonSession, companyId);
await redis.setex(cacheKey, 300, JSON.stringify(favorites));
\`\`\`

## Analytics and Insights

### Favorite Analytics Schema
\`\`\`sql
CREATE TABLE favorite_analytics (
  id SERIAL PRIMARY KEY,
  company_id INTEGER NOT NULL,
  property_id INTEGER NOT NULL,
  action VARCHAR(20) NOT NULL, -- 'added' or 'removed'
  user_type VARCHAR(20) NOT NULL, -- 'logged' or 'anonymous'
  session_id TEXT,
  user_agent TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
\`\`\`

### Popular Properties Query
\`\`\`sql
SELECT 
  p.id,
  p.title,
  COUNT(f.id) as favorite_count,
  COUNT(CASE WHEN f.user_id IS NOT NULL THEN 1 END) as logged_favorites,
  COUNT(CASE WHEN f.anon_session IS NOT NULL THEN 1 END) as anon_favorites
FROM properties p
LEFT JOIN favorites f ON f.property_id = p.id
WHERE p.company_id = $1
  AND p.is_published = true
GROUP BY p.id, p.title
ORDER BY favorite_count DESC
LIMIT 20;
\`\`\`

### Favorite Conversion Tracking
\`\`\`sql
-- Track favorites that convert to leads
SELECT 
  DATE_TRUNC('week', f.created_at) as week,
  COUNT(DISTINCT f.property_id) as favorited_properties,
  COUNT(DISTINCT l.property_id) as properties_with_leads,
  ROUND(
    COUNT(DISTINCT l.property_id)::decimal / 
    NULLIF(COUNT(DISTINCT f.property_id), 0) * 100, 
    2
  ) as conversion_rate
FROM favorites f
LEFT JOIN leads l ON l.property_id = f.property_id 
  AND l.company_id = f.company_id
  AND l.created_at >= f.created_at
WHERE f.company_id = $1
  AND f.created_at >= NOW() - INTERVAL '3 months'
GROUP BY DATE_TRUNC('week', f.created_at)
ORDER BY week DESC;
