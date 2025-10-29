# Database Schema Documentation

## Overview

Complete database schema for the Clique Imóvel platform using PostgreSQL with PostGIS extension for geospatial data.

## Core Tables

### companies
**Purpose**: Multi-tenant company configuration

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | SERIAL | PRIMARY KEY | Company identifier |
| name | VARCHAR(255) | NOT NULL | Company name |
| slug | VARCHAR(100) | NOT NULL, UNIQUE | URL-friendly identifier |
| domain | VARCHAR(255) | UNIQUE | Custom domain |
| logo_url | TEXT | | Company logo URL |
| primary_color | VARCHAR(7) | DEFAULT '#3B82F6' | Brand primary color |
| secondary_color | VARCHAR(7) | DEFAULT '#1E40AF' | Brand secondary color |
| contact_email | VARCHAR(255) | | Contact email |
| contact_phone | VARCHAR(50) | | Contact phone |
| address | TEXT | | Company address |
| settings | JSONB | DEFAULT '{}' | Company settings |
| is_active | BOOLEAN | DEFAULT true | Company status |
| created_at | TIMESTAMPTZ | DEFAULT NOW() | Creation timestamp |
| updated_at | TIMESTAMPTZ | DEFAULT NOW() | Update timestamp |

**Indexes**:
- `companies_slug_idx` (UNIQUE) on `slug`
- `companies_domain_idx` (UNIQUE) on `domain`
- `companies_active_idx` on `is_active`

### properties
**Purpose**: Property listings and details

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | SERIAL | PRIMARY KEY | Property identifier |
| company_id | INTEGER | NOT NULL, FK → companies.id | Tenant reference |
| title | VARCHAR(255) | NOT NULL | Property title |
| description | TEXT | | Property description |
| property_type | property_type_enum | NOT NULL | Type of property |
| status | property_status_enum | DEFAULT 'available' | Property status |
| price | DECIMAL(15,2) | | Property price |
| price_currency | VARCHAR(3) | DEFAULT 'BRL' | Price currency |
| bedrooms | INTEGER | | Number of bedrooms |
| bathrooms | INTEGER | | Number of bathrooms |
| area_total | DECIMAL(10,2) | | Total area in m² |
| area_built | DECIMAL(10,2) | | Built area in m² |
| parking_spaces | INTEGER | DEFAULT 0 | Parking spaces |
| address | TEXT | | Property address |
| neighborhood | VARCHAR(255) | | Neighborhood |
| city | VARCHAR(255) | | City |
| state | VARCHAR(100) | | State/Province |
| postal_code | VARCHAR(20) | | Postal code |
| country | VARCHAR(100) | DEFAULT 'Brazil' | Country |
| latitude | DECIMAL(10,8) | | Latitude coordinate |
| longitude | DECIMAL(11,8) | | Longitude coordinate |
| location | GEOMETRY(POINT, 4326) | | PostGIS point |
| amenities | TEXT[] | DEFAULT '{}' | Property amenities |
| images | JSONB | DEFAULT '[]' | Property images |
| documents | JSONB | DEFAULT '[]' | Property documents |
| features | JSONB | DEFAULT '{}' | Additional features |
| seo_title | VARCHAR(255) | | SEO title |
| seo_description | TEXT | | SEO description |
| search_vector | TSVECTOR | | Full-text search vector |
| is_featured | BOOLEAN | DEFAULT false | Featured property |
| is_published | BOOLEAN | DEFAULT true | Published status |
| published_at | TIMESTAMPTZ | | Publication date |
| created_at | TIMESTAMPTZ | DEFAULT NOW() | Creation timestamp |
| updated_at | TIMESTAMPTZ | DEFAULT NOW() | Update timestamp |

**Enums**:
\`\`\`sql
CREATE TYPE property_type_enum AS ENUM (
  'apartment', 'house', 'commercial', 'land', 'industrial'
);

CREATE TYPE property_status_enum AS ENUM (
  'available', 'sold', 'rented', 'reserved', 'off_market'
);
\`\`\`

**Indexes**:
- `properties_company_id_idx` on `company_id`
- `properties_type_idx` on `property_type`
- `properties_status_idx` on `status`
- `properties_price_idx` on `price`
- `properties_location_gist_idx` (GIST) on `location`
- `properties_search_gin_idx` (GIN) on `search_vector`
- `properties_published_idx` on `is_published, published_at`
- `properties_featured_idx` on `is_featured`

### property_units
**Purpose**: Individual units within developments

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | SERIAL | PRIMARY KEY | Unit identifier |
| property_id | INTEGER | NOT NULL, FK → properties.id | Parent property |
| company_id | INTEGER | NOT NULL, FK → companies.id | Tenant reference |
| unit_number | VARCHAR(50) | NOT NULL | Unit number/identifier |
| floor | INTEGER | | Floor number |
| unit_type | VARCHAR(100) | | Unit type (studio, 1BR, etc.) |
| bedrooms | INTEGER | | Number of bedrooms |
| bathrooms | INTEGER | | Number of bathrooms |
| area_total | DECIMAL(10,2) | | Total area in m² |
| area_built | DECIMAL(10,2) | | Built area in m² |
| price | DECIMAL(15,2) | | Unit price |
| status | unit_status_enum | DEFAULT 'available' | Unit status |
| features | JSONB | DEFAULT '{}' | Unit-specific features |
| floor_plan_url | TEXT | | Floor plan image URL |
| created_at | TIMESTAMPTZ | DEFAULT NOW() | Creation timestamp |
| updated_at | TIMESTAMPTZ | DEFAULT NOW() | Update timestamp |

**Enums**:
\`\`\`sql
CREATE TYPE unit_status_enum AS ENUM (
  'available', 'reserved', 'sold', 'rented'
);
\`\`\`

**Indexes**:
- `property_units_property_id_idx` on `property_id`
- `property_units_company_id_idx` on `company_id`
- `property_units_status_idx` on `status`
- `property_units_unique_idx` (UNIQUE) on `property_id, unit_number`

### leads
**Purpose**: Customer inquiries and lead tracking

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | SERIAL | PRIMARY KEY | Lead identifier |
| company_id | INTEGER | NOT NULL, FK → companies.id | Tenant reference |
| property_id | INTEGER | FK → properties.id | Related property |
| name | VARCHAR(255) | NOT NULL | Lead name |
| email | VARCHAR(255) | NOT NULL | Lead email |
| phone | VARCHAR(50) | | Lead phone |
| message | TEXT | | Lead message |
| source | VARCHAR(100) | | Lead source |
| status | lead_status_enum | DEFAULT 'new' | Lead status |
| assigned_to | INTEGER | FK → users.id | Assigned agent |
| tags | TEXT[] | DEFAULT '{}' | Lead tags |
| metadata | JSONB | DEFAULT '{}' | Additional data |
| last_contact_at | TIMESTAMPTZ | | Last contact date |
| created_at | TIMESTAMPTZ | DEFAULT NOW() | Creation timestamp |
| updated_at | TIMESTAMPTZ | DEFAULT NOW() | Update timestamp |

**Enums**:
\`\`\`sql
CREATE TYPE lead_status_enum AS ENUM (
  'new', 'contacted', 'qualified', 'proposal', 'closed', 'lost'
);
\`\`\`

**Indexes**:
- `leads_company_id_idx` on `company_id`
- `leads_property_id_idx` on `property_id`
- `leads_email_idx` on `email`
- `leads_status_idx` on `status`
- `leads_created_at_idx` on `created_at`

### favorites
**Purpose**: User property favorites (logged and anonymous)

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | SERIAL | PRIMARY KEY | Favorite identifier |
| company_id | INTEGER | NOT NULL, FK → companies.id | Tenant reference |
| property_id | INTEGER | NOT NULL, FK → properties.id | Favorited property |
| user_id | VARCHAR(255) | | User identifier (logged) |
| anon_session | VARCHAR(255) | | Anonymous session ID |
| created_at | TIMESTAMPTZ | DEFAULT NOW() | Creation timestamp |

**Constraints**:
- Either `user_id` OR `anon_session` must be NOT NULL
- Unique combination per company/user/property

**Indexes**:
- `favorites_company_id_idx` on `company_id`
- `favorites_property_id_idx` on `property_id`
- `favorites_user_company_property_uidx` (UNIQUE) on `company_id, user_id, property_id` WHERE `user_id IS NOT NULL`
- `favorites_anon_company_property_uidx` (UNIQUE) on `company_id, anon_session, property_id` WHERE `user_id IS NULL AND anon_session IS NOT NULL`

### visits
**Purpose**: Scheduled property visits

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | SERIAL | PRIMARY KEY | Visit identifier |
| company_id | INTEGER | NOT NULL, FK → companies.id | Tenant reference |
| property_id | INTEGER | NOT NULL, FK → properties.id | Property to visit |
| lead_id | INTEGER | FK → leads.id | Related lead |
| visitor_name | VARCHAR(255) | NOT NULL | Visitor name |
| visitor_email | VARCHAR(255) | NOT NULL | Visitor email |
| visitor_phone | VARCHAR(50) | | Visitor phone |
| scheduled_date | DATE | NOT NULL | Visit date |
| scheduled_time | TIME | NOT NULL | Visit time |
| visit_type | visit_type_enum | DEFAULT 'in-person' | Visit type |
| status | visit_status_enum | DEFAULT 'scheduled' | Visit status |
| agent_id | INTEGER | FK → users.id | Assigned agent |
| notes | TEXT | | Visit notes |
| confirmation_code | VARCHAR(50) | UNIQUE | Confirmation code |
| created_at | TIMESTAMPTZ | DEFAULT NOW() | Creation timestamp |
| updated_at | TIMESTAMPTZ | DEFAULT NOW() | Update timestamp |

**Enums**:
\`\`\`sql
CREATE TYPE visit_type_enum AS ENUM (
  'in-person', 'virtual'
);

CREATE TYPE visit_status_enum AS ENUM (
  'scheduled', 'confirmed', 'completed', 'cancelled', 'no-show'
);
\`\`\`

**Indexes**:
- `visits_company_id_idx` on `company_id`
- `visits_property_id_idx` on `property_id`
- `visits_scheduled_date_idx` on `scheduled_date`
- `visits_status_idx` on `status`
- `visits_confirmation_code_idx` (UNIQUE) on `confirmation_code`

### users
**Purpose**: System users (agents, admins)

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | SERIAL | PRIMARY KEY | User identifier |
| company_id | INTEGER | NOT NULL, FK → companies.id | Tenant reference |
| email | VARCHAR(255) | NOT NULL, UNIQUE | User email |
| password_hash | VARCHAR(255) | NOT NULL | Hashed password |
| name | VARCHAR(255) | NOT NULL | User name |
| role | user_role_enum | DEFAULT 'agent' | User role |
| avatar_url | TEXT | | Profile picture URL |
| phone | VARCHAR(50) | | User phone |
| is_active | BOOLEAN | DEFAULT true | User status |
| last_login_at | TIMESTAMPTZ | | Last login timestamp |
| created_at | TIMESTAMPTZ | DEFAULT NOW() | Creation timestamp |
| updated_at | TIMESTAMPTZ | DEFAULT NOW() | Update timestamp |

**Enums**:
\`\`\`sql
CREATE TYPE user_role_enum AS ENUM (
  'admin', 'manager', 'agent', 'viewer'
);
\`\`\`

**Indexes**:
- `users_company_id_idx` on `company_id`
- `users_email_idx` (UNIQUE) on `email`
- `users_role_idx` on `role`
- `users_active_idx` on `is_active`

## Views

### property_search
**Purpose**: Optimized view for property search with computed fields

\`\`\`sql
CREATE VIEW property_search AS
SELECT 
  p.id,
  p.company_id,
  p.title,
  p.description,
  p.property_type,
  p.status,
  p.price,
  p.bedrooms,
  p.bathrooms,
  p.area_total,
  p.address,
  p.neighborhood,
  p.city,
  p.state,
  p.location,
  p.amenities,
  p.images,
  p.is_featured,
  p.published_at,
  -- Computed fields
  CASE 
    WHEN p.price IS NOT NULL THEN p.price::TEXT
    ELSE 'Price on request'
  END as price_display,
  -- Unit count for developments
  (SELECT COUNT(*) FROM property_units pu WHERE pu.property_id = p.id) as unit_count,
  -- Available units
  (SELECT COUNT(*) FROM property_units pu WHERE pu.property_id = p.id AND pu.status = 'available') as available_units
FROM properties p
WHERE p.is_published = true;
\`\`\`

### company_stats
**Purpose**: Company statistics and metrics

\`\`\`sql
CREATE VIEW company_stats AS
SELECT 
  c.id as company_id,
  c.name as company_name,
  -- Property counts
  COUNT(DISTINCT p.id) as total_properties,
  COUNT(DISTINCT CASE WHEN p.status = 'available' THEN p.id END) as available_properties,
  COUNT(DISTINCT CASE WHEN p.is_featured THEN p.id END) as featured_properties,
  -- Lead counts
  COUNT(DISTINCT l.id) as total_leads,
  COUNT(DISTINCT CASE WHEN l.status = 'new' THEN l.id END) as new_leads,
  COUNT(DISTINCT CASE WHEN l.created_at >= CURRENT_DATE - INTERVAL '30 days' THEN l.id END) as leads_last_30_days,
  -- Visit counts
  COUNT(DISTINCT v.id) as total_visits,
  COUNT(DISTINCT CASE WHEN v.status = 'scheduled' THEN v.id END) as scheduled_visits
FROM companies c
LEFT JOIN properties p ON p.company_id = c.id
LEFT JOIN leads l ON l.company_id = c.id
LEFT JOIN visits v ON v.company_id = c.id
WHERE c.is_active = true
GROUP BY c.id, c.name;
\`\`\`

## Functions

### update_search_vector()
**Purpose**: Maintain full-text search vector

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

### update_location_from_coordinates()
**Purpose**: Update PostGIS point from lat/lng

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

## Triggers

### Properties Search Vector Trigger
\`\`\`sql
CREATE TRIGGER properties_search_vector_trigger
  BEFORE INSERT OR UPDATE ON properties
  FOR EACH ROW
  EXECUTE FUNCTION update_search_vector();
\`\`\`

### Properties Location Trigger
\`\`\`sql
CREATE TRIGGER properties_location_trigger
  BEFORE INSERT OR UPDATE ON properties
  FOR EACH ROW
  EXECUTE FUNCTION update_location_from_coordinates();
\`\`\`

### Updated At Triggers
\`\`\`sql
-- Generic function for updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply to all tables with updated_at
CREATE TRIGGER companies_updated_at_trigger
  BEFORE UPDATE ON companies
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER properties_updated_at_trigger
  BEFORE UPDATE ON properties
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- ... (similar for other tables)
\`\`\`

## Performance Indexes

### Critical Performance Indexes
\`\`\`sql
-- Property search performance
CREATE INDEX CONCURRENTLY properties_search_performance_idx 
ON properties (company_id, is_published, status, property_type, price);

-- Geospatial search
CREATE INDEX CONCURRENTLY properties_location_gist_idx 
ON properties USING GIST (location);

-- Full-text search
CREATE INDEX CONCURRENTLY properties_search_gin_idx 
ON properties USING GIN (search_vector);

-- Lead management
CREATE INDEX CONCURRENTLY leads_management_idx 
ON leads (company_id, status, created_at DESC);

-- Visit scheduling
CREATE INDEX CONCURRENTLY visits_scheduling_idx 
ON visits (company_id, scheduled_date, status);
\`\`\`

## Data Integrity Constraints

### Foreign Key Constraints
- All `company_id` columns reference `companies.id` with CASCADE DELETE
- Property relationships maintain referential integrity
- User assignments use RESTRICT to prevent data loss

### Check Constraints
\`\`\`sql
-- Price validation
ALTER TABLE properties ADD CONSTRAINT properties_price_positive 
CHECK (price IS NULL OR price > 0);

-- Coordinate validation
ALTER TABLE properties ADD CONSTRAINT properties_coordinates_valid 
CHECK (
  (latitude IS NULL AND longitude IS NULL) OR 
  (latitude BETWEEN -90 AND 90 AND longitude BETWEEN -180 AND 180)
);

-- Area validation
ALTER TABLE properties ADD CONSTRAINT properties_area_positive 
CHECK (area_total IS NULL OR area_total > 0);
