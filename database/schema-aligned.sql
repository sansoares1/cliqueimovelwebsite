-- =====================================================
-- CLIQUE IMÓVEL - ALIGNED DATABASE SCHEMA
-- Based on Supabase Architecture Document
-- =====================================================

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "postgis";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";
CREATE EXTENSION IF NOT EXISTS "unaccent";

-- =====================================================
-- 1. CORE TABLES (Multi-tenant Architecture)
-- =====================================================

-- Companies (Multi-tenant root)
CREATE TABLE companies (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL UNIQUE,
    domain VARCHAR(255),
    logo_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Users (linked to auth.users)
CREATE TABLE users (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    role VARCHAR(20) DEFAULT 'agent',
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(20),
    avatar_url TEXT,
    agent_code VARCHAR(50),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    CONSTRAINT users_role_check CHECK (role IN ('admin', 'manager', 'agent', 'assistant'))
);

-- Property Categories (optional)
CREATE TABLE property_categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(100) NOT NULL,
    parent_id UUID REFERENCES property_categories(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    UNIQUE(company_id, slug)
);

-- Properties (resale/development)
CREATE TABLE properties (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    
    -- Classification
    kind VARCHAR(20) NOT NULL DEFAULT 'resale',
    type VARCHAR(50) NOT NULL,
    status VARCHAR(20) DEFAULT 'draft',
    is_published BOOLEAN DEFAULT false,
    
    -- Content
    title VARCHAR(255) NOT NULL,
    name VARCHAR(255),
    slug VARCHAR(255),
    description TEXT,
    
    -- Pricing
    price DECIMAL(12,2), -- for resale
    starting_price DECIMAL(12,2), -- for development
    builder_name VARCHAR(255),
    delivery_qtr VARCHAR(20), -- e.g., "Q4 2026"
    
    -- Location
    city VARCHAR(100),
    district VARCHAR(100),
    address TEXT,
    latitude DECIMAL(10,8),
    longitude DECIMAL(11,8),
    geom GEOGRAPHY(POINT, 4326),
    
    -- Details
    bedrooms INTEGER DEFAULT 0,
    bathrooms INTEGER DEFAULT 0,
    area_m2 DECIMAL(8,2),
    parking INTEGER DEFAULT 0,
    
    -- Features
    features JSONB DEFAULT '[]',
    amenities JSONB DEFAULT '[]',
    
    -- Counters
    views_count INTEGER DEFAULT 0,
    inquiries_count INTEGER DEFAULT 0,
    favorites_count INTEGER DEFAULT 0,
    
    -- Authorship
    created_by UUID REFERENCES users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    -- Full-text search
    fts TSVECTOR,
    
    CONSTRAINT properties_kind_check CHECK (kind IN ('resale', 'development')),
    CONSTRAINT properties_type_check CHECK (type IN ('apartment', 'house', 'penthouse', 'studio', 'loft', 'commercial', 'land')),
    CONSTRAINT properties_status_check CHECK (status IN ('draft', 'published', 'archived')),
    UNIQUE(company_id, slug)
);

-- Property Units (for developments only)
CREATE TABLE property_units (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    property_id UUID NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
    
    typology VARCHAR(20), -- T0, T1, T2, etc.
    area_m2 DECIMAL(8,2),
    bedrooms INTEGER DEFAULT 0,
    bathrooms INTEGER DEFAULT 0,
    parking INTEGER DEFAULT 0,
    floor INTEGER,
    price DECIMAL(12,2),
    available BOOLEAN DEFAULT true,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Property Images
CREATE TABLE property_images (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    property_id UUID NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
    url TEXT NOT NULL,
    position INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Property Documents
CREATE TABLE property_documents (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    property_id UUID NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
    url TEXT NOT NULL,
    name VARCHAR(255),
    type VARCHAR(50),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Leads
CREATE TABLE leads (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    property_id UUID REFERENCES properties(id),
    unit_id UUID REFERENCES property_units(id),
    agent_id UUID REFERENCES users(id),
    
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255),
    phone VARCHAR(20),
    message TEXT,
    source VARCHAR(50) DEFAULT 'website',
    status VARCHAR(20) DEFAULT 'new',
    utm JSONB DEFAULT '{}',
    score INTEGER DEFAULT 0,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    CONSTRAINT leads_status_check CHECK (status IN ('new', 'contacted', 'qualified', 'proposal', 'negotiation', 'closed_won', 'closed_lost', 'nurturing'))
);

-- Lead Interactions
CREATE TABLE lead_interactions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    lead_id UUID NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
    agent_id UUID REFERENCES users(id),
    
    kind VARCHAR(50) NOT NULL,
    content TEXT,
    meta JSONB DEFAULT '{}',
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Contacts
CREATE TABLE contacts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    lead_id UUID REFERENCES leads(id),
    
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255),
    phone VARCHAR(20),
    preferences JSONB DEFAULT '{}',
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Visits
CREATE TABLE visits (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    property_id UUID REFERENCES properties(id),
    lead_id UUID REFERENCES leads(id),
    agent_id UUID REFERENCES users(id),
    
    scheduled_at TIMESTAMP WITH TIME ZONE NOT NULL,
    status VARCHAR(20) DEFAULT 'scheduled',
    notes TEXT,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    CONSTRAINT visits_status_check CHECK (status IN ('scheduled', 'confirmed', 'completed', 'cancelled', 'no_show'))
);

-- Visit Feedback
CREATE TABLE visit_feedback (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    visit_id UUID NOT NULL REFERENCES visits(id) ON DELETE CASCADE,
    
    rating INTEGER NOT NULL,
    comments TEXT,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    CONSTRAINT visit_feedback_rating_check CHECK (rating >= 1 AND rating <= 5)
);

-- Proposals
CREATE TABLE proposals (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    property_id UUID REFERENCES properties(id),
    lead_id UUID REFERENCES leads(id),
    agent_id UUID REFERENCES users(id),
    
    amount DECIMAL(12,2) NOT NULL,
    status VARCHAR(20) DEFAULT 'draft',
    payload JSONB DEFAULT '{}',
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    CONSTRAINT proposals_status_check CHECK (status IN ('draft', 'sent', 'accepted', 'rejected', 'expired'))
);

-- Contracts
CREATE TABLE contracts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    property_id UUID REFERENCES properties(id),
    lead_id UUID REFERENCES leads(id),
    agent_id UUID REFERENCES users(id),
    
    amount DECIMAL(12,2) NOT NULL,
    commission_pct DECIMAL(5,2),
    status VARCHAR(20) DEFAULT 'draft',
    starts_at DATE,
    ends_at DATE,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    CONSTRAINT contracts_status_check CHECK (status IN ('draft', 'active', 'completed', 'cancelled'))
);

-- Testimonials
CREATE TABLE testimonials (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    
    author_name VARCHAR(255) NOT NULL,
    rating INTEGER NOT NULL,
    comment TEXT NOT NULL,
    approved BOOLEAN DEFAULT false,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    CONSTRAINT testimonials_rating_check CHECK (rating >= 1 AND rating <= 5)
);

-- Favorites
CREATE TABLE favorites (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id),
    anon_session VARCHAR(255),
    property_id UUID NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    CONSTRAINT favorites_user_or_session CHECK (user_id IS NOT NULL OR anon_session IS NOT NULL)
);

-- Email Templates
CREATE TABLE email_templates (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL,
    subject VARCHAR(255) NOT NULL,
    html_content TEXT NOT NULL,
    variables JSONB DEFAULT '[]',
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    UNIQUE(company_id, slug)
);

-- Email Campaigns
CREATE TABLE email_campaigns (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    template_id UUID REFERENCES email_templates(id),
    
    name VARCHAR(255) NOT NULL,
    status VARCHAR(20) DEFAULT 'draft',
    scheduled_at TIMESTAMP WITH TIME ZONE,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    CONSTRAINT campaigns_status_check CHECK (status IN ('draft', 'scheduled', 'sending', 'sent', 'cancelled'))
);

-- Email Sends
CREATE TABLE email_sends (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    campaign_id UUID REFERENCES email_campaigns(id),
    template_id UUID REFERENCES email_templates(id),
    
    to_email VARCHAR(255) NOT NULL,
    subject VARCHAR(255),
    status VARCHAR(20) DEFAULT 'pending',
    sent_at TIMESTAMP WITH TIME ZONE,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    CONSTRAINT email_sends_status_check CHECK (status IN ('pending', 'sent', 'delivered', 'bounced', 'failed'))
);

-- System Settings
CREATE TABLE system_settings (
    key VARCHAR(255) PRIMARY KEY,
    value JSONB,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Audit Logs
CREATE TABLE audit_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID REFERENCES companies(id),
    table_name VARCHAR(100) NOT NULL,
    action VARCHAR(20) NOT NULL,
    record_id UUID,
    changed_by UUID REFERENCES users(id),
    payload JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    CONSTRAINT audit_logs_action_check CHECK (action IN ('INSERT', 'UPDATE', 'DELETE'))
);

-- =====================================================
-- 2. INDEXES FOR PERFORMANCE
-- =====================================================

-- Companies
CREATE INDEX idx_companies_domain ON companies(domain);

-- Users
CREATE INDEX idx_users_company_id ON users(company_id);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_email ON users(email);

-- Properties
CREATE INDEX idx_properties_company_status_published ON properties(company_id, status, is_published);
CREATE INDEX idx_properties_kind ON properties(kind);
CREATE INDEX idx_properties_city ON properties(city);
CREATE INDEX idx_properties_price ON properties(price);
CREATE INDEX idx_properties_starting_price ON properties(starting_price);
CREATE INDEX idx_properties_geom ON properties USING GIST(geom);
CREATE INDEX idx_properties_features ON properties USING GIN(features);
CREATE INDEX idx_properties_amenities ON properties USING GIN(amenities);
CREATE INDEX idx_properties_fts ON properties USING GIN(fts);

-- Property Units
CREATE INDEX idx_units_property_id ON property_units(property_id);
CREATE INDEX idx_units_available ON property_units(available);
CREATE INDEX idx_units_price ON property_units(price);

-- Leads
CREATE INDEX idx_leads_company_id ON leads(company_id);
CREATE INDEX idx_leads_status ON leads(status);
CREATE INDEX idx_leads_property_id ON leads(property_id);
CREATE INDEX idx_leads_agent_id ON leads(agent_id);
CREATE INDEX idx_leads_created_at ON leads(created_at);

-- Visits
CREATE INDEX idx_visits_company_id ON visits(company_id);
CREATE INDEX idx_visits_scheduled_at ON visits(scheduled_at);
CREATE INDEX idx_visits_agent_id ON visits(agent_id);
CREATE INDEX idx_visits_property_id ON visits(property_id);

-- Favorites (with partial unique indexes)
CREATE UNIQUE INDEX favorites_user_company_property_uidx
    ON favorites (company_id, user_id, property_id)
    WHERE user_id IS NOT NULL;

CREATE UNIQUE INDEX favorites_anon_company_property_uidx
    ON favorites (company_id, anon_session, property_id)
    WHERE user_id IS NULL AND anon_session IS NOT NULL;

-- =====================================================
-- 3. FUNCTIONS
-- =====================================================

-- Security functions
CREATE OR REPLACE FUNCTION get_user_company_id()
RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    RETURN (
        SELECT company_id 
        FROM users 
        WHERE id = auth.uid()
    );
END;
$$;

CREATE OR REPLACE FUNCTION get_user_role()
RETURNS TEXT
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    RETURN (
        SELECT role 
        FROM users 
        WHERE id = auth.uid()
    );
END;
$$;

CREATE OR REPLACE FUNCTION user_is_staff()
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    RETURN (
        SELECT role IN ('admin', 'manager', 'agent')
        FROM users 
        WHERE id = auth.uid()
    );
END;
$$;

-- Content functions
CREATE OR REPLACE FUNCTION slugify(text)
RETURNS TEXT
LANGUAGE plpgsql
IMMUTABLE
AS $$
BEGIN
    RETURN lower(
        regexp_replace(
            regexp_replace(
                unaccent($1), 
                '[^a-zA-Z0-9\s]', '', 'g'
            ), 
            '\s+', '-', 'g'
        )
    );
END;
$$;

CREATE OR REPLACE FUNCTION generate_property_slug()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
DECLARE
    base_slug TEXT;
    final_slug TEXT;
    counter INTEGER := 0;
BEGIN
    base_slug := slugify(COALESCE(NEW.name, NEW.title));
    final_slug := base_slug;
    
    WHILE EXISTS (
        SELECT 1 FROM properties 
        WHERE slug = final_slug 
        AND company_id = NEW.company_id 
        AND id != COALESCE(NEW.id, '00000000-0000-0000-0000-000000000000')
    ) LOOP
        counter := counter + 1;
        final_slug := base_slug || '-' || counter;
    END LOOP;
    
    NEW.slug := final_slug;
    RETURN NEW;
END;
$$;

-- Geo function
CREATE OR REPLACE FUNCTION update_property_location()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    IF NEW.latitude IS NOT NULL AND NEW.longitude IS NOT NULL THEN
        NEW.geom := ST_SetSRID(ST_MakePoint(NEW.longitude, NEW.latitude), 4326)::geography;
    END IF;
    RETURN NEW;
END;
$$;

-- Full-text search function
CREATE OR REPLACE FUNCTION properties_fts_update()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.fts := 
        setweight(to_tsvector('portuguese', unaccent(coalesce(NEW.name,'') || ' ' || coalesce(NEW.title,''))), 'A') ||
        setweight(to_tsvector('portuguese', unaccent(coalesce(NEW.city,'') || ' ' || coalesce(NEW.district,''))), 'B') ||
        setweight(to_tsvector('portuguese', unaccent(coalesce(NEW.description,''))), 'C');
    RETURN NEW;
END;
$$;

-- Timestamp function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$;

-- Audit function
CREATE OR REPLACE FUNCTION log_activity()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    INSERT INTO audit_logs (
        company_id,
        table_name,
        action,
        record_id,
        changed_by,
        payload
    ) VALUES (
        COALESCE(NEW.company_id, OLD.company_id),
        TG_TABLE_NAME,
        TG_OP,
        COALESCE(NEW.id, OLD.id),
        auth.uid(),
        CASE 
            WHEN TG_OP = 'DELETE' THEN row_to_json(OLD)
            ELSE row_to_json(NEW)
        END
    );
    
    RETURN COALESCE(NEW, OLD);
END;
$$;

-- Counter functions
CREATE OR REPLACE FUNCTION bump_property_inquiries()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    IF NEW.property_id IS NOT NULL THEN
        UPDATE properties 
        SET inquiries_count = inquiries_count + 1 
        WHERE id = NEW.property_id;
    END IF;
    RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION bump_property_favorites()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    IF TG_OP = 'INSERT' THEN
        UPDATE properties 
        SET favorites_count = favorites_count + 1 
        WHERE id = NEW.property_id;
        RETURN NEW;
    ELSIF TG_OP = 'DELETE' THEN
        UPDATE properties 
        SET favorites_count = GREATEST(favorites_count - 1, 0) 
        WHERE id = OLD.property_id;
        RETURN OLD;
    END IF;
    RETURN NULL;
END;
$$;

-- =====================================================
-- 4. TRIGGERS
-- =====================================================

-- Property triggers
CREATE TRIGGER trg_properties_slug
    BEFORE INSERT OR UPDATE ON properties
    FOR EACH ROW EXECUTE FUNCTION generate_property_slug();

CREATE TRIGGER trg_properties_location
    BEFORE INSERT OR UPDATE ON properties
    FOR EACH ROW EXECUTE FUNCTION update_property_location();

CREATE TRIGGER trg_properties_fts
    BEFORE INSERT OR UPDATE OF name, title, city, district, description ON properties
    FOR EACH ROW EXECUTE FUNCTION properties_fts_update();

-- Timestamp triggers
CREATE TRIGGER trg_companies_updated_at
    BEFORE UPDATE ON companies
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_users_updated_at
    BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_properties_updated_at
    BEFORE UPDATE ON properties
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_property_units_updated_at
    BEFORE UPDATE ON property_units
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_leads_updated_at
    BEFORE UPDATE ON leads
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_contacts_updated_at
    BEFORE UPDATE ON contacts
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_visits_updated_at
    BEFORE UPDATE ON visits
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_proposals_updated_at
    BEFORE UPDATE ON proposals
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_contracts_updated_at
    BEFORE UPDATE ON contracts
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_testimonials_updated_at
    BEFORE UPDATE ON testimonials
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_email_templates_updated_at
    BEFORE UPDATE ON email_templates
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER trg_email_campaigns_updated_at
    BEFORE UPDATE ON email_campaigns
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Audit triggers
CREATE TRIGGER trg_properties_audit
    AFTER INSERT OR UPDATE OR DELETE ON properties
    FOR EACH ROW EXECUTE FUNCTION log_activity();

CREATE TRIGGER trg_leads_audit
    AFTER INSERT OR UPDATE OR DELETE ON leads
    FOR EACH ROW EXECUTE FUNCTION log_activity();

CREATE TRIGGER trg_visits_audit
    AFTER INSERT OR UPDATE OR DELETE ON visits
    FOR EACH ROW EXECUTE FUNCTION log_activity();

-- Counter triggers
CREATE TRIGGER trg_leads_inquiries
    AFTER INSERT ON leads
    FOR EACH ROW EXECUTE FUNCTION bump_property_inquiries();

CREATE TRIGGER trg_favorites_counter
    AFTER INSERT OR DELETE ON favorites
    FOR EACH ROW EXECUTE FUNCTION bump_property_favorites();

-- =====================================================
-- 5. VIEWS
-- =====================================================

-- Property Search View (main view for frontend)
CREATE VIEW property_search AS
SELECT 
    p.id,
    p.company_id,
    p.kind,
    p.type,
    p.status,
    p.is_published,
    p.title,
    p.name,
    p.slug,
    p.description,
    p.city,
    p.district,
    p.address,
    p.latitude,
    p.longitude,
    p.geom,
    p.bedrooms,
    p.bathrooms,
    p.area_m2,
    p.parking,
    p.features,
    p.amenities,
    p.views_count,
    p.inquiries_count,
    p.favorites_count,
    p.builder_name,
    p.delivery_qtr,
    p.created_at,
    p.updated_at,
    
    -- Price handling (resale vs development)
    CASE 
        WHEN p.kind = 'resale' THEN p.price
        WHEN p.kind = 'development' AND units.min_price IS NOT NULL THEN units.min_price
        ELSE p.starting_price
    END as price_min,
    
    CASE 
        WHEN p.kind = 'resale' THEN p.price
        WHEN p.kind = 'development' AND units.max_price IS NOT NULL THEN units.max_price
        ELSE p.starting_price
    END as price_max,
    
    p.starting_price,
    
    -- Images
    COALESCE(images.urls, '[]'::jsonb) as images
    
FROM properties p
LEFT JOIN (
    SELECT 
        property_id,
        MIN(price) as min_price,
        MAX(price) as max_price
    FROM property_units
    WHERE available = true
    GROUP BY property_id
) units ON p.id = units.property_id
LEFT JOIN (
    SELECT 
        property_id,
        jsonb_agg(url ORDER BY position) as urls
    FROM property_images
    GROUP BY property_id
) images ON p.id = images.property_id;

-- Lead Conversion Funnel
CREATE VIEW lead_conversion_funnel AS
SELECT 
    company_id,
    DATE_TRUNC('month', created_at) as month,
    COUNT(*) as total_leads,
    COUNT(*) FILTER (WHERE status = 'new') as new_leads,
    COUNT(*) FILTER (WHERE status = 'contacted') as contacted_leads,
    COUNT(*) FILTER (WHERE status = 'qualified') as qualified_leads,
    COUNT(*) FILTER (WHERE status = 'proposal') as proposal_leads,
    COUNT(*) FILTER (WHERE status = 'closed_won') as closed_won_leads,
    COUNT(*) FILTER (WHERE status = 'closed_lost') as closed_lost_leads
FROM leads
GROUP BY company_id, DATE_TRUNC('month', created_at);

-- Property Performance
CREATE VIEW property_performance AS
SELECT 
    p.id,
    p.company_id,
    p.title,
    p.kind,
    p.status,
    p.is_published,
    EXTRACT(DAYS FROM NOW() - p.created_at) as days_on_market,
    p.views_count,
    p.inquiries_count,
    p.favorites_count,
    COUNT(v.id) as total_visits,
    COUNT(pr.id) as total_proposals,
    AVG(vf.rating) as avg_visit_rating
FROM properties p
LEFT JOIN visits v ON p.id = v.property_id AND v.status = 'completed'
LEFT JOIN proposals pr ON p.id = pr.property_id
LEFT JOIN visit_feedback vf ON v.id = vf.visit_id
GROUP BY p.id, p.company_id, p.title, p.kind, p.status, p.is_published, p.created_at, p.views_count, p.inquiries_count, p.favorites_count;

-- Agent Performance
CREATE VIEW agent_performance AS
SELECT 
    u.id,
    u.company_id,
    u.full_name,
    u.role,
    COUNT(DISTINCT p.id) as active_listings,
    COUNT(DISTINCT l.id) as total_leads,
    COUNT(DISTINCT v.id) as total_visits,
    COUNT(DISTINCT pr.id) as total_proposals,
    COUNT(DISTINCT c.id) as total_contracts,
    AVG(vf.rating) as avg_visit_rating
FROM users u
LEFT JOIN properties p ON u.id = p.created_by AND p.status = 'published'
LEFT JOIN leads l ON u.id = l.agent_id
LEFT JOIN visits v ON u.id = v.agent_id
LEFT JOIN proposals pr ON u.id = pr.agent_id
LEFT JOIN contracts c ON u.id = c.agent_id
LEFT JOIN visit_feedback vf ON v.id = vf.visit_id
WHERE u.role IN ('agent', 'manager')
GROUP BY u.id, u.company_id, u.full_name, u.role;

-- Company Dashboard Stats
CREATE VIEW company_dashboard_stats AS
SELECT 
    c.id as company_id,
    c.name as company_name,
    
    -- Properties
    COUNT(DISTINCT p.id) as total_properties,
    COUNT(DISTINCT p.id) FILTER (WHERE p.status = 'published' AND p.is_published = true) as published_properties,
    COUNT(DISTINCT p.id) FILTER (WHERE p.kind = 'resale') as resale_properties,
    COUNT(DISTINCT p.id) FILTER (WHERE p.kind = 'development') as development_properties,
    
    -- Leads
    COUNT(DISTINCT l.id) as total_leads,
    COUNT(DISTINCT l.id) FILTER (WHERE l.status = 'new') as new_leads,
    COUNT(DISTINCT l.id) FILTER (WHERE l.created_at >= CURRENT_DATE - INTERVAL '30 days') as leads_last_30_days,
    
    -- Visits & Proposals
    COUNT(DISTINCT v.id) as total_visits,
    COUNT(DISTINCT v.id) FILTER (WHERE v.scheduled_at >= CURRENT_DATE) as upcoming_visits,
    COUNT(DISTINCT pr.id) as total_proposals,
    COUNT(DISTINCT pr.id) FILTER (WHERE pr.status = 'sent') as pending_proposals,
    
    -- Contracts
    COUNT(DISTINCT ct.id) as total_contracts,
    COUNT(DISTINCT ct.id) FILTER (WHERE ct.status = 'active') as active_contracts,
    
    -- Users
    COUNT(DISTINCT u.id) as total_users,
    COUNT(DISTINCT u.id) FILTER (WHERE u.role = 'agent') as total_agents
    
FROM companies c
LEFT JOIN properties p ON c.id = p.company_id
LEFT JOIN leads l ON c.id = l.company_id
LEFT JOIN visits v ON c.id = v.company_id
LEFT JOIN proposals pr ON c.id = pr.company_id
LEFT JOIN contracts ct ON c.id = ct.company_id
LEFT JOIN users u ON c.id = u.company_id
GROUP BY c.id, c.name;

-- =====================================================
-- 6. ROW LEVEL SECURITY (RLS)
-- =====================================================

-- Enable RLS on all tables
ALTER TABLE companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE property_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE property_units ENABLE ROW LEVEL SECURITY;
ALTER TABLE property_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE property_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE lead_interactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE visits ENABLE ROW LEVEL SECURITY;
ALTER TABLE visit_feedback ENABLE ROW LEVEL SECURITY;
ALTER TABLE proposals ENABLE ROW LEVEL SECURITY;
ALTER TABLE contracts ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE email_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE email_campaigns ENABLE ROW LEVEL SECURITY;
ALTER TABLE email_sends ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

-- Public policies (anon access)
CREATE POLICY "Published properties are publicly viewable" ON properties
    FOR SELECT USING (is_published = true AND status = 'published');

CREATE POLICY "Property images are publicly viewable for published properties" ON property_images
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM properties p 
            WHERE p.id = property_images.property_id 
            AND p.is_published = true 
            AND p.status = 'published'
        )
    );

CREATE POLICY "Property units are publicly viewable for published properties" ON property_units
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM properties p 
            WHERE p.id = property_units.property_id 
            AND p.is_published = true 
            AND p.status = 'published'
        )
    );

CREATE POLICY "Approved testimonials are publicly viewable" ON testimonials
    FOR SELECT USING (approved = true);

-- Authenticated user policies
CREATE POLICY "Users can view own company data" ON companies
    FOR SELECT USING (id = get_user_company_id());

CREATE POLICY "Users can view company users" ON users
    FOR SELECT USING (company_id = get_user_company_id());

CREATE POLICY "Users can update own profile" ON users
    FOR UPDATE USING (id = auth.uid());

-- Company data access policies (template for all company-scoped tables)
CREATE POLICY "Company data access" ON property_categories
    FOR ALL USING (company_id = get_user_company_id() AND user_is_staff());

CREATE POLICY "Company data access" ON properties
    FOR ALL USING (company_id = get_user_company_id() AND user_is_staff());

CREATE POLICY "Company data access" ON property_units
    FOR ALL USING (company_id = get_user_company_id() AND user_is_staff());

CREATE POLICY "Company data access" ON property_images
    FOR ALL USING (company_id = get_user_company_id() AND user_is_staff());

CREATE POLICY "Company data access" ON property_documents
    FOR ALL USING (company_id = get_user_company_id() AND user_is_staff());

CREATE POLICY "Company data access" ON leads
    FOR ALL USING (company_id = get_user_company_id() AND user_is_staff());

CREATE POLICY "Company data access" ON lead_interactions
    FOR ALL USING (company_id = get_user_company_id() AND user_is_staff());

CREATE POLICY "Company data access" ON contacts
    FOR ALL USING (company_id = get_user_company_id() AND user_is_staff());

CREATE POLICY "Company data access" ON visits
    FOR ALL USING (company_id = get_user_company_id() AND user_is_staff());

CREATE POLICY "Company data access" ON visit_feedback
    FOR ALL USING (company_id = get_user_company_id() AND user_is_staff());

CREATE POLICY "Company data access" ON proposals
    FOR ALL USING (company_id = get_user_company_id() AND user_is_staff());

CREATE POLICY "Company data access" ON contracts
    FOR ALL USING (company_id = get_user_company_id() AND user_is_staff());

CREATE POLICY "Company data access" ON testimonials
    FOR ALL USING (company_id = get_user_company_id() AND user_is_staff());

CREATE POLICY "Company data access" ON favorites
    FOR ALL USING (company_id = get_user_company_id());

CREATE POLICY "Company data access" ON email_templates
    FOR ALL USING (company_id = get_user_company_id() AND user_is_staff());

CREATE POLICY "Company data access" ON email_campaigns
    FOR ALL USING (company_id = get_user_company_id() AND user_is_staff());

CREATE POLICY "Company data access" ON email_sends
    FOR ALL USING (company_id = get_user_company_id() AND user_is_staff());

CREATE POLICY "Company data access" ON audit_logs
    FOR SELECT USING (company_id = get_user_company_id() AND user_is_staff());

-- =====================================================
-- 7. SAMPLE DATA
-- =====================================================

-- Insert sample company
INSERT INTO companies (id, name, domain, logo_url) VALUES 
('550e8400-e29b-41d4-a716-446655440000', 'Clique Imóvel', 'cliqueimovel.pt', '/clique-imovel-logo.png');

-- Insert sample categories
INSERT INTO property_categories (company_id, name, slug) VALUES
('550e8400-e29b-41d4-a716-446655440000', 'Apartamentos', 'apartamentos'),
('550e8400-e29b-41d4-a716-446655440000', 'Moradias', 'moradias'),
('550e8400-e29b-41d4-a716-446655440000', 'Penthouses', 'penthouses'),
('550e8400-e29b-41d4-a716-446655440000', 'Comercial', 'comercial');

-- Insert sample testimonials
INSERT INTO testimonials (company_id, author_name, rating, comment, approved) VALUES
('550e8400-e29b-41d4-a716-446655440000', 'Maria Silva', 5, 'Excelente serviço! Encontrei o apartamento perfeito.', true),
('550e8400-e29b-41d4-a716-446655440000', 'João Santos', 5, 'Profissionais muito competentes e atenciosos.', true),
('550e8400-e29b-41d4-a716-446655440000', 'Ana Costa', 4, 'Boa experiência, recomendo!', true);

-- Insert sample email templates
INSERT INTO email_templates (company_id, name, slug, subject, html_content, variables) VALUES
('550e8400-e29b-41d4-a716-446655440000', 'Welcome Lead', 'welcome-lead', 'Obrigado pelo seu interesse', '<h1>Olá {{name}}</h1><p>Obrigado pelo interesse no imóvel {{property_title}}.</p>', '["name", "property_title"]'),
('550e8400-e29b-41d4-a716-446655440000', 'Visit Confirmation', 'visit-confirmation', 'Confirmação de Visita', '<h1>Visita Confirmada</h1><p>A sua visita está confirmada para {{date}}.</p>', '["name", "date", "property_title"]');

-- Grant permissions
GRANT USAGE ON SCHEMA public TO authenticated, anon;
GRANT SELECT ON property_search TO authenticated, anon;
GRANT SELECT ON testimonials TO authenticated, anon WHERE approved = true;
GRANT ALL ON ALL TABLES IN SCHEMA public TO authenticated;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO authenticated;

COMMENT ON DATABASE postgres IS 'Clique Imóvel - Aligned Real Estate Platform Database';
