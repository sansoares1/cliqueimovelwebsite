# Search & Geospatial Documentation

## Overview

The Clique Imóvel platform implements full-text search using PostgreSQL's built-in FTS capabilities and geospatial search using PostGIS extension.

## Full-Text Search Implementation

### Search Vector Column

**Table**: `properties`
**Column**: `search_vector` (TSVECTOR)

The search vector combines multiple text fields with different weights:

\`\`\`sql
-- Search vector composition
search_vector := 
  setweight(to_tsvector('portuguese', COALESCE(title, '')), 'A') ||
  setweight(to_tsvector('portuguese', COALESCE(description, '')), 'B') ||
  setweight(to_tsvector('portuguese', COALESCE(neighborhood, '')), 'C') ||
  setweight(to_tsvector('portuguese', COALESCE(city, '')), 'C');
\`\`\`

**Weight Priority**:
- **A**: Title (highest priority)
- **B**: Description (medium priority)  
- **C**: Location fields (lower priority)

### Search Vector Maintenance

#### Trigger Function
\`\`\`sql
CREATE OR REPLACE FUNCTION update_search_vector()
RETURNS TRIGGER AS $$
BEGIN
  NEW.search_vector := 
    setweight(to_tsvector('portuguese', COALESCE(NEW.title, '')), 'A') ||
    setweight(to_tsvector('portuguese', COALESCE(NEW.description, '')), 'B') ||
    setweight(to_tsvector('portuguese', COALESCE(NEW.neighborhood, '')), 'C') ||
    setweight(to_tsvector('portuguese', COALESCE(NEW.city, '')), 'C');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;
\`\`\`

#### Trigger Definition
\`\`\`sql
CREATE TRIGGER properties_search_vector_trigger
  BEFORE INSERT OR UPDATE ON properties
  FOR EACH ROW
  EXECUTE FUNCTION update_search_vector();
\`\`\`

### Search Index

#### GIN Index for Full-Text Search
\`\`\`sql
CREATE INDEX CONCURRENTLY properties_search_gin_idx 
ON properties USING GIN (search_vector);
\`\`\`

**Benefits**:
- Fast text search queries
- Supports ranking and relevance scoring
- Efficient for complex search terms

### Search Query Examples

#### Basic Text Search
\`\`\`sql
SELECT id, title, ts_rank(search_vector, query) as rank
FROM properties, plainto_tsquery('portuguese', 'apartamento luxo') query
WHERE search_vector @@ query
  AND company_id = $1
  AND is_published = true
ORDER BY rank DESC, created_at DESC;
\`\`\`

#### Advanced Search with Filters
\`\`\`sql
SELECT p.*, ts_rank(p.search_vector, query) as rank
FROM properties p, plainto_tsquery('portuguese', $1) query
WHERE p.search_vector @@ query
  AND p.company_id = $2
  AND p.is_published = true
  AND ($3::property_type_enum IS NULL OR p.property_type = $3)
  AND ($4::integer IS NULL OR p.bedrooms >= $4)
  AND ($5::decimal IS NULL OR p.price >= $5)
  AND ($6::decimal IS NULL OR p.price <= $6)
ORDER BY rank DESC, p.created_at DESC
LIMIT $7 OFFSET $8;
\`\`\`

#### Search with Highlighting
\`\`\`sql
SELECT 
  id,
  title,
  ts_headline('portuguese', description, query, 'MaxWords=20, MinWords=5') as highlighted_description,
  ts_rank(search_vector, query) as rank
FROM properties, plainto_tsquery('portuguese', $1) query
WHERE search_vector @@ query
  AND company_id = $2
  AND is_published = true
ORDER BY rank DESC;
\`\`\`

## Geospatial Search Implementation

### Location Storage

**Table**: `properties`
**Columns**:
- `latitude` (DECIMAL(10,8)) - Latitude coordinate
- `longitude` (DECIMAL(11,8)) - Longitude coordinate  
- `location` (GEOMETRY(POINT, 4326)) - PostGIS point geometry

### Location Update Trigger

#### Trigger Function
\`\`\`sql
CREATE OR REPLACE FUNCTION update_location_from_coordinates()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.latitude IS NOT NULL AND NEW.longitude IS NOT NULL THEN
    NEW.location := ST_SetSRID(ST_MakePoint(NEW.longitude, NEW.latitude), 4326);
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;
\`\`\`

#### Trigger Definition
\`\`\`sql
CREATE TRIGGER properties_location_trigger
  BEFORE INSERT OR UPDATE ON properties
  FOR EACH ROW
  EXECUTE FUNCTION update_location_from_coordinates();
\`\`\`

### Geospatial Index

#### GIST Index for Spatial Queries
\`\`\`sql
CREATE INDEX CONCURRENTLY properties_location_gist_idx 
ON properties USING GIST (location);
\`\`\`

**Benefits**:
- Fast proximity searches
- Efficient bounding box queries
- Supports complex geometric operations

### Geospatial Query Examples

#### Proximity Search (Distance in Meters)
\`\`\`sql
SELECT 
  id,
  title,
  latitude,
  longitude,
  ST_Distance(location, ST_SetSRID(ST_MakePoint($2, $1), 4326)::geography) as distance_meters
FROM properties
WHERE company_id = $3
  AND is_published = true
  AND ST_DWithin(
    location::geography, 
    ST_SetSRID(ST_MakePoint($2, $1), 4326)::geography, 
    $4 * 1000  -- Convert km to meters
  )
ORDER BY distance_meters ASC;
\`\`\`

#### Bounding Box Search
\`\`\`sql
SELECT id, title, latitude, longitude
FROM properties
WHERE company_id = $1
  AND is_published = true
  AND location && ST_MakeEnvelope($2, $3, $4, $5, 4326)  -- west, south, east, north
ORDER BY created_at DESC;
\`\`\`

#### Combined Text and Geo Search
\`\`\`sql
SELECT 
  p.id,
  p.title,
  p.latitude,
  p.longitude,
  ts_rank(p.search_vector, query) as text_rank,
  ST_Distance(p.location, center_point::geography) as distance_meters
FROM properties p, 
     plainto_tsquery('portuguese', $1) query,
     ST_SetSRID(ST_MakePoint($3, $2), 4326)::geography center_point
WHERE p.search_vector @@ query
  AND p.company_id = $4
  AND p.is_published = true
  AND ST_DWithin(p.location::geography, center_point, $5 * 1000)
ORDER BY 
  text_rank DESC,
  distance_meters ASC
LIMIT $6;
\`\`\`

## UI Filter Mapping

### Search Bar to SQL Mapping

| UI Filter | URL Parameter | SQL Field | Query Type |
|-----------|---------------|-----------|------------|
| Search Text | `q` | `search_vector` | Full-text search |
| Property Type | `type` | `property_type` | Exact match |
| Min Price | `minPrice` | `price` | Range filter (>=) |
| Max Price | `maxPrice` | `price` | Range filter (<=) |
| Bedrooms | `bedrooms` | `bedrooms` | Exact match |
| Bathrooms | `bathrooms` | `bathrooms` | Exact match |
| Location | `location` | `city, neighborhood` | Text search |
| Latitude | `lat` | `location` | Geospatial |
| Longitude | `lng` | `location` | Geospatial |
| Radius | `radius` | `location` | Distance filter |
| Sort By | `sortBy` | Various | ORDER BY |
| Sort Order | `sortOrder` | N/A | ASC/DESC |

### Filter Implementation Examples

#### Property Type Filter
\`\`\`typescript
// Frontend
const typeFilter = searchParams.get('type');

// Backend SQL
WHERE ($1::property_type_enum IS NULL OR property_type = $1)
\`\`\`

#### Price Range Filter
\`\`\`typescript
// Frontend
const minPrice = searchParams.get('minPrice');
const maxPrice = searchParams.get('maxPrice');

// Backend SQL
WHERE ($1::decimal IS NULL OR price >= $1)
  AND ($2::decimal IS NULL OR price <= $2)
\`\`\`

#### Bedroom Filter
\`\`\`typescript
// Frontend
const bedrooms = searchParams.get('bedrooms');

// Backend SQL
WHERE ($1::integer IS NULL OR bedrooms >= $1)
\`\`\`

#### Location Search
\`\`\`typescript
// Frontend
const location = searchParams.get('location');

// Backend SQL - Two approaches:

// 1. Text-based location search
WHERE ($1::text IS NULL OR 
  city ILIKE '%' || $1 || '%' OR 
  neighborhood ILIKE '%' || $1 || '%')

// 2. Geocoded location search
WHERE ($1::text IS NULL OR ST_DWithin(
  location::geography,
  (SELECT location FROM geocoded_locations WHERE name = $1)::geography,
  5000  -- 5km radius
))
\`\`\`

## Search Performance Optimization

### Query Optimization Strategies

#### 1. Index Usage Verification
\`\`\`sql
EXPLAIN (ANALYZE, BUFFERS) 
SELECT id, title FROM properties 
WHERE search_vector @@ plainto_tsquery('portuguese', 'apartamento')
  AND company_id = 1;
\`\`\`

#### 2. Composite Index for Common Filters
\`\`\`sql
CREATE INDEX CONCURRENTLY properties_search_filters_idx 
ON properties (company_id, is_published, property_type, price) 
WHERE is_published = true;
\`\`\`

#### 3. Partial Index for Published Properties
\`\`\`sql
CREATE INDEX CONCURRENTLY properties_published_search_idx 
ON properties USING GIN (search_vector) 
WHERE is_published = true;
\`\`\`

### Search Result Caching

#### Application-Level Caching
\`\`\`typescript
// Cache key generation
const cacheKey = `search:${companyId}:${JSON.stringify(filters)}:${page}`;

// Cache implementation
const cachedResults = await redis.get(cacheKey);
if (cachedResults) {
  return JSON.parse(cachedResults);
}

const results = await searchProperties(filters);
await redis.setex(cacheKey, 300, JSON.stringify(results)); // 5min cache
\`\`\`

#### Database Query Caching
\`\`\`sql
-- Materialized view for popular searches
CREATE MATERIALIZED VIEW popular_properties AS
SELECT id, title, price, bedrooms, bathrooms, city, neighborhood
FROM properties 
WHERE is_published = true 
  AND is_featured = true
ORDER BY created_at DESC;

-- Refresh strategy
REFRESH MATERIALIZED VIEW CONCURRENTLY popular_properties;
\`\`\`

## Search Analytics

### Search Tracking Schema
\`\`\`sql
CREATE TABLE search_analytics (
  id SERIAL PRIMARY KEY,
  company_id INTEGER NOT NULL,
  search_query TEXT,
  filters JSONB,
  results_count INTEGER,
  user_agent TEXT,
  ip_address INET,
  session_id TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX search_analytics_company_date_idx 
ON search_analytics (company_id, created_at DESC);
\`\`\`

### Popular Search Queries
\`\`\`sql
SELECT 
  search_query,
  COUNT(*) as search_count,
  AVG(results_count) as avg_results
FROM search_analytics 
WHERE company_id = $1 
  AND created_at >= NOW() - INTERVAL '30 days'
  AND search_query IS NOT NULL
GROUP BY search_query
ORDER BY search_count DESC
LIMIT 20;
\`\`\`

### Search Performance Metrics
\`\`\`sql
SELECT 
  DATE_TRUNC('day', created_at) as date,
  COUNT(*) as total_searches,
  COUNT(CASE WHEN results_count = 0 THEN 1 END) as zero_result_searches,
  AVG(results_count) as avg_results_per_search
FROM search_analytics 
WHERE company_id = $1 
  AND created_at >= NOW() - INTERVAL '30 days'
GROUP BY DATE_TRUNC('day', created_at)
ORDER BY date DESC;
\`\`\`

## Troubleshooting

### Common Search Issues

#### 1. Poor Search Relevance
**Problem**: Search results not relevant to query
**Solution**: 
- Adjust search vector weights
- Use `ts_rank_cd()` for better ranking
- Implement custom ranking factors

#### 2. Slow Geospatial Queries
**Problem**: Location-based searches are slow
**Solution**:
- Ensure GIST index exists on location column
- Use appropriate SRID (4326 for WGS84)
- Convert to geography type for distance calculations

#### 3. Missing Search Results
**Problem**: Expected properties not appearing in search
**Solution**:
- Verify search vector is updated (check trigger)
- Check RLS policies for data access
- Validate property publication status

### Search Debugging Queries

#### Check Search Vector Content
\`\`\`sql
SELECT id, title, search_vector, to_tsvector('portuguese', title)
FROM properties 
WHERE id = $1;
\`\`\`

#### Test Search Query Matching
\`\`\`sql
SELECT 
  id, 
  title,
  search_vector @@ plainto_tsquery('portuguese', $1) as matches,
  ts_rank(search_vector, plainto_tsquery('portuguese', $1)) as rank
FROM properties 
WHERE company_id = $2
ORDER BY rank DESC;
\`\`\`

#### Verify Geospatial Data
\`\`\`sql
SELECT 
  id,
  title,
  latitude,
  longitude,
  ST_AsText(location) as location_wkt,
  ST_IsValid(location) as is_valid_geometry
FROM properties 
WHERE location IS NOT NULL
LIMIT 10;
