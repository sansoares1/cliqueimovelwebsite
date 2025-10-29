-- =====================================================
-- CLIQUE IMÓVEL - COMPLETE DATABASE SCHEMA
-- PostgreSQL with Supabase RLS Support
-- =====================================================

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "postgis";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";
CREATE EXTENSION IF NOT EXISTS "unaccent";

-- =====================================================
-- 1. CORE TABLES
-- =====================================================

-- Companies (Multi-tenant support)
CREATE TABLE companies (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL,
    email VARCHAR(255),
    phone VARCHAR(20),
    whatsapp VARCHAR(20),
    
    -- Address
    address_street VARCHAR(255),
    address_number VARCHAR(20),
    address_complement VARCHAR(100),
    address_neighborhood VARCHAR(100),
    address_city VARCHAR(100),
    address_state VARCHAR(50),
    address_zipcode VARCHAR(20),
    address_country VARCHAR(50) DEFAULT 'Portugal',
    
    -- Branding
    logo_url TEXT,
    logo_horizontal_url TEXT,
    favicon_url TEXT,
    primary_color VARCHAR(7) DEFAULT '#1d2972',
    secondary_color VARCHAR(7) DEFAULT '#cf2643',
    accent_color VARCHAR(7) DEFAULT '#f8f9fa',
    
    -- Domain & SEO
    domain VARCHAR(255),
    custom_domain VARCHAR(255),
    meta_title VARCHAR(255),
    meta_description TEXT,
    google_analytics_id VARCHAR(50),
    facebook_pixel_id VARCHAR(50),
    
    -- Business Info
    license_number VARCHAR(100),
    tax_number VARCHAR(50),
    founded_year INTEGER,
    about_text TEXT,
    
    -- Settings
    settings JSONB DEFAULT '{}',
    features JSONB DEFAULT '[]',
    
    -- Subscription
    subscription_plan VARCHAR(50) DEFAULT 'basic',
    subscription_status VARCHAR(20) DEFAULT 'active',
    subscription_expires_at TIMESTAMP WITH TIME ZONE,
    
    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    -- Constraints
    CONSTRAINT companies_slug_format CHECK (slug ~ '^[a-z0-9-]+$'),
    CONSTRAINT companies_email_format CHECK (email ~ '^[^@]+@[^@]+\.[^@]+$'),
    CONSTRAINT companies_subscription_plan_check CHECK (subscription_plan IN ('basic', 'professional', 'enterprise')),
    CONSTRAINT companies_subscription_status_check CHECK (subscription_status IN ('active', 'suspended', 'cancelled'))
);

-- Users (Agents, Managers, Admins)
CREATE TABLE users (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    
    -- Personal Info
    email VARCHAR(255) UNIQUE NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    avatar_url TEXT,
    phone VARCHAR(20),
    whatsapp VARCHAR(20),
    
    -- Professional Info
    role VARCHAR(20) DEFAULT 'agent',
    title VARCHAR(100),
    bio TEXT,
    specialties JSONB DEFAULT '[]',
    languages JSONB DEFAULT '["pt"]',
    experience_years INTEGER DEFAULT 0,
    license_number VARCHAR(100),
    
    -- Status & Permissions
    is_active BOOLEAN DEFAULT true,
    is_verified BOOLEAN DEFAULT false,
    permissions JSONB DEFAULT '{}',
    
    -- Performance Metrics
    total_sales INTEGER DEFAULT 0,
    total_revenue DECIMAL(15,2) DEFAULT 0,
    rating DECIMAL(3,2) DEFAULT 0,
    total_reviews INTEGER DEFAULT 0,
    
    -- Timestamps
    last_login_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    -- Constraints
    CONSTRAINT users_role_check CHECK (role IN ('admin', 'manager', 'agent', 'assistant')),
    CONSTRAINT users_email_format CHECK (email ~ '^[^@]+@[^@]+\.[^@]+$'),
    CONSTRAINT users_rating_range CHECK (rating >= 0 AND rating <= 5)
);

-- Property Categories
CREATE TABLE property_categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(100) NOT NULL,
    description TEXT,
    icon VARCHAR(50),
    sort_order INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    UNIQUE(company_id, slug)
);

-- Properties (Resale & Developments)
CREATE TABLE properties (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    category_id UUID REFERENCES property_categories(id),
    
    -- Basic Info
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255),
    description TEXT,
    short_description VARCHAR(500),
    
    -- Property Details
    property_type VARCHAR(50) NOT NULL,
    listing_type VARCHAR(20) NOT NULL,
    status VARCHAR(20) DEFAULT 'available',
    condition_status VARCHAR(30) DEFAULT 'good',
    
    -- Pricing
    price DECIMAL(12,2),
    price_per_sqm DECIMAL(8,2),
    rent_price DECIMAL(12,2),
    rent_price_per_sqm DECIMAL(8,2),
    condominium_fee DECIMAL(8,2),
    iptu_annual DECIMAL(8,2),
    
    -- Dimensions
    area_total DECIMAL(8,2),
    area_built DECIMAL(8,2),
    area_private DECIMAL(8,2),
    area_land DECIMAL(8,2),
    
    -- Rooms
    bedrooms INTEGER DEFAULT 0,
    bathrooms INTEGER DEFAULT 0,
    suites INTEGER DEFAULT 0,
    living_rooms INTEGER DEFAULT 0,
    kitchens INTEGER DEFAULT 0,
    parking_spaces INTEGER DEFAULT 0,
    
    -- Building Info
    floor INTEGER,
    total_floors INTEGER,
    units_per_floor INTEGER,
    year_built INTEGER,
    year_renovated INTEGER,
    
    -- Address
    address_street VARCHAR(255),
    address_number VARCHAR(20),
    address_complement VARCHAR(100),
    address_neighborhood VARCHAR(100),
    address_city VARCHAR(100),
    address_state VARCHAR(50),
    address_zipcode VARCHAR(20),
    address_country VARCHAR(50) DEFAULT 'Portugal',
    
    -- Geolocation
    latitude DECIMAL(10,8),
    longitude DECIMAL(11,8),
    location GEOGRAPHY(POINT, 4326),
    
    -- Features & Amenities
    features JSONB DEFAULT '[]',
    amenities JSONB DEFAULT '[]',
    nearby_places JSONB DEFAULT '[]',
    
    -- Media
    images JSONB DEFAULT '[]',
    videos JSONB DEFAULT '[]',
    virtual_tour_url TEXT,
    floor_plans JSONB DEFAULT '[]',
    documents JSONB DEFAULT '[]',
    
    -- Marketing
    is_featured BOOLEAN DEFAULT false,
    is_premium BOOLEAN DEFAULT false,
    is_exclusive BOOLEAN DEFAULT false,
    highlight_text VARCHAR(100),
    
    -- Development Specific
    is_development BOOLEAN DEFAULT false,
    developer_name VARCHAR(255),
    total_units INTEGER,
    available_units INTEGER,
    delivery_date DATE,
    construction_status VARCHAR(30),
    
    -- SEO
    meta_title VARCHAR(255),
    meta_description TEXT,
    meta_keywords TEXT,
    
    -- Ownership & Management
    owner_name VARCHAR(255),
    owner_phone VARCHAR(20),
    owner_email VARCHAR(255),
    agent_id UUID REFERENCES users(id),
    created_by UUID REFERENCES users(id),
    
    -- Analytics
    views_count INTEGER DEFAULT 0,
    favorites_count INTEGER DEFAULT 0,
    inquiries_count INTEGER DEFAULT 0,
    visits_count INTEGER DEFAULT 0,
    
    -- Timestamps
    published_at TIMESTAMP WITH TIME ZONE,
    expires_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    -- Constraints
    CONSTRAINT properties_type_check CHECK (property_type IN ('apartment', 'house', 'penthouse', 'studio', 'loft', 'commercial', 'land', 'warehouse', 'office')),
    CONSTRAINT properties_listing_check CHECK (listing_type IN ('sale', 'rent', 'both')),
    CONSTRAINT properties_status_check CHECK (status IN ('available', 'reserved', 'sold', 'rented', 'inactive', 'draft')),
    CONSTRAINT properties_condition_check CHECK (condition_status IN ('new', 'excellent', 'good', 'needs_renovation', 'under_construction')),
    CONSTRAINT properties_construction_status_check CHECK (construction_status IN ('planning', 'foundation', 'structure', 'finishing', 'completed')),
    CONSTRAINT properties_price_positive CHECK (price IS NULL OR price > 0),
    CONSTRAINT properties_area_positive CHECK (area_total IS NULL OR area_total > 0)
);

-- Property Units (for developments)
CREATE TABLE property_units (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    property_id UUID NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    
    -- Unit Details
    unit_number VARCHAR(20),
    floor INTEGER,
    typology VARCHAR(20),
    
    -- Dimensions
    area_total DECIMAL(8,2),
    area_private DECIMAL(8,2),
    
    -- Rooms
    bedrooms INTEGER DEFAULT 0,
    bathrooms INTEGER DEFAULT 0,
    parking_spaces INTEGER DEFAULT 0,
    
    -- Pricing
    price DECIMAL(12,2),
    price_per_sqm DECIMAL(8,2),
    
    -- Status
    status VARCHAR(20) DEFAULT 'available',
    
    -- Features
    features JSONB DEFAULT '[]',
    orientation VARCHAR(20),
    balcony_area DECIMAL(6,2),
    storage_area DECIMAL(6,2),
    
    -- Media
    floor_plan_url TEXT,
    images JSONB DEFAULT '[]',
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    CONSTRAINT units_status_check CHECK (status IN ('available', 'reserved', 'sold', 'inactive'))
);

-- Leads
CREATE TABLE leads (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    
    -- Personal Info
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255),
    phone VARCHAR(20),
    whatsapp VARCHAR(20),
    
    -- Lead Source
    source VARCHAR(50) DEFAULT 'website',
    source_details JSONB DEFAULT '{}',
    utm_source VARCHAR(100),
    utm_medium VARCHAR(100),
    utm_campaign VARCHAR(100),
    utm_content VARCHAR(100),
    utm_term VARCHAR(100),
    referrer_url TEXT,
    landing_page TEXT,
    
    -- Interest
    interest_type VARCHAR(20),
    budget_min DECIMAL(12,2),
    budget_max DECIMAL(12,2),
    preferred_locations JSONB DEFAULT '[]',
    property_types JSONB DEFAULT '[]',
    message TEXT,
    
    -- Related Property
    property_id UUID REFERENCES properties(id),
    unit_id UUID REFERENCES property_units(id),
    
    -- Status & Assignment
    status VARCHAR(20) DEFAULT 'new',
    priority VARCHAR(10) DEFAULT 'medium',
    assigned_to UUID REFERENCES users(id),
    
    -- Communication
    last_contact_date TIMESTAMP WITH TIME ZONE,
    next_followup_date TIMESTAMP WITH TIME ZONE,
    contact_attempts INTEGER DEFAULT 0,
    notes TEXT,
    
    -- Scoring
    lead_score INTEGER DEFAULT 0,
    qualification_notes TEXT,
    
    -- Conversion
    converted_to_contact BOOLEAN DEFAULT false,
    conversion_date TIMESTAMP WITH TIME ZONE,
    
    -- GDPR Compliance
    consent_marketing BOOLEAN DEFAULT false,
    consent_date TIMESTAMP WITH TIME ZONE,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    CONSTRAINT leads_source_check CHECK (source IN ('website', 'facebook', 'google', 'instagram', 'referral', 'phone', 'whatsapp', 'email', 'event', 'outdoor')),
    CONSTRAINT leads_status_check CHECK (status IN ('new', 'contacted', 'qualified', 'proposal', 'negotiation', 'closed_won', 'closed_lost', 'nurturing')),
    CONSTRAINT leads_priority_check CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
    CONSTRAINT leads_interest_check CHECK (interest_type IN ('buy', 'rent', 'sell', 'evaluate', 'invest'))
);

-- Contacts (Converted Leads + Direct Contacts)
CREATE TABLE contacts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    lead_id UUID REFERENCES leads(id),
    
    -- Personal Info
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255),
    phone VARCHAR(20),
    whatsapp VARCHAR(20),
    cpf VARCHAR(14),
    rg VARCHAR(20),
    birth_date DATE,
    nationality VARCHAR(50),
    marital_status VARCHAR(20),
    profession VARCHAR(100),
    company_name VARCHAR(255),
    
    -- Address
    address_street VARCHAR(255),
    address_number VARCHAR(20),
    address_complement VARCHAR(100),
    address_neighborhood VARCHAR(100),
    address_city VARCHAR(100),
    address_state VARCHAR(50),
    address_zipcode VARCHAR(20),
    address_country VARCHAR(50) DEFAULT 'Portugal',
    
    -- Financial Info
    monthly_income DECIMAL(12,2),
    has_financing_pre_approval BOOLEAN DEFAULT false,
    bank_name VARCHAR(100),
    
    -- Preferences
    budget_min DECIMAL(12,2),
    budget_max DECIMAL(12,2),
    preferred_locations JSONB DEFAULT '[]',
    property_types JSONB DEFAULT '[]',
    must_have_features JSONB DEFAULT '[]',
    
    -- Relationship
    contact_type VARCHAR(20) DEFAULT 'buyer',
    assigned_to UUID REFERENCES users(id),
    tags JSONB DEFAULT '[]',
    
    -- Status
    status VARCHAR(20) DEFAULT 'active',
    vip_status BOOLEAN DEFAULT false,
    
    -- Communication Preferences
    preferred_contact_method VARCHAR(20) DEFAULT 'phone',
    best_contact_time VARCHAR(50),
    communication_frequency VARCHAR(20) DEFAULT 'normal',
    
    -- GDPR
    consent_marketing BOOLEAN DEFAULT false,
    consent_date TIMESTAMP WITH TIME ZONE,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    CONSTRAINT contacts_type_check CHECK (contact_type IN ('buyer', 'seller', 'tenant', 'landlord', 'investor', 'developer')),
    CONSTRAINT contacts_status_check CHECK (status IN ('active', 'inactive', 'blacklist')),
    CONSTRAINT contacts_marital_check CHECK (marital_status IN ('single', 'married', 'divorced', 'widowed', 'other')),
    CONSTRAINT contacts_contact_method_check CHECK (preferred_contact_method IN ('phone', 'whatsapp', 'email', 'sms')),
    CONSTRAINT contacts_frequency_check CHECK (communication_frequency IN ('low', 'normal', 'high'))
);

-- Visits/Appointments
CREATE TABLE visits (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    
    -- Related Entities
    property_id UUID NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
    unit_id UUID REFERENCES property_units(id),
    contact_id UUID REFERENCES contacts(id),
    lead_id UUID REFERENCES leads(id),
    
    -- Visit Details
    scheduled_date TIMESTAMP WITH TIME ZONE NOT NULL,
    duration_minutes INTEGER DEFAULT 60,
    visit_type VARCHAR(20) DEFAULT 'showing',
    
    -- Participants
    agent_id UUID NOT NULL REFERENCES users(id),
    attendees JSONB DEFAULT '[]',
    visitor_name VARCHAR(255),
    visitor_phone VARCHAR(20),
    visitor_email VARCHAR(255),
    
    -- Status
    status VARCHAR(20) DEFAULT 'scheduled',
    
    -- Results
    showed_up BOOLEAN,
    feedback TEXT,
    interest_level INTEGER,
    next_steps TEXT,
    follow_up_date DATE,
    
    -- Internal Notes
    agent_notes TEXT,
    preparation_notes TEXT,
    
    -- Notifications
    reminder_sent BOOLEAN DEFAULT false,
    confirmation_sent BOOLEAN DEFAULT false,
    follow_up_sent BOOLEAN DEFAULT false,
    
    -- Cancellation
    cancelled_at TIMESTAMP WITH TIME ZONE,
    cancellation_reason TEXT,
    cancelled_by VARCHAR(20),
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    CONSTRAINT visits_type_check CHECK (visit_type IN ('showing', 'evaluation', 'inspection', 'photography', 'measurement', 'virtual')),
    CONSTRAINT visits_status_check CHECK (status IN ('scheduled', 'confirmed', 'completed', 'cancelled', 'no_show', 'rescheduled')),
    CONSTRAINT visits_interest_check CHECK (interest_level IS NULL OR (interest_level >= 1 AND interest_level <= 5)),
    CONSTRAINT visits_cancelled_by_check CHECK (cancelled_by IN ('agent', 'client', 'system'))
);

-- Proposals
CREATE TABLE proposals (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    
    -- Related Entities
    property_id UUID NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
    unit_id UUID REFERENCES property_units(id),
    contact_id UUID REFERENCES contacts(id),
    
    -- Proposal Details
    proposal_type VARCHAR(20) NOT NULL,
    proposed_price DECIMAL(12,2) NOT NULL,
    original_price DECIMAL(12,2),
    
    -- Financing
    financing_type VARCHAR(30),
    down_payment DECIMAL(12,2),
    financing_amount DECIMAL(12,2),
    monthly_payment DECIMAL(10,2),
    financing_term_months INTEGER,
    
    -- Terms & Conditions
    conditions TEXT,
    special_clauses TEXT,
    validity_date DATE,
    closing_date DATE,
    
    -- Status & Tracking
    status VARCHAR(20) DEFAULT 'draft',
    version INTEGER DEFAULT 1,
    
    -- Communication
    sent_date TIMESTAMP WITH TIME ZONE,
    viewed_date TIMESTAMP WITH TIME ZONE,
    response_date TIMESTAMP WITH TIME ZONE,
    
    -- Counter Proposals
    parent_proposal_id UUID REFERENCES proposals(id),
    counter_offer_price DECIMAL(12,2),
    counter_offer_terms TEXT,
    
    -- Documents
    documents JSONB DEFAULT '[]',
    contract_template_id UUID,
    
    -- Internal
    agent_notes TEXT,
    commission_percentage DECIMAL(5,2),
    commission_amount DECIMAL(12,2),
    
    created_by UUID REFERENCES users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    CONSTRAINT proposals_type_check CHECK (proposal_type IN ('purchase', 'rental', 'lease')),
    CONSTRAINT proposals_status_check CHECK (status IN ('draft', 'sent', 'viewed', 'accepted', 'rejected', 'countered', 'expired', 'withdrawn')),
    CONSTRAINT proposals_financing_check CHECK (financing_type IN ('cash', 'bank_financing', 'fgts', 'consortium', 'seller_financing', 'mixed'))
);

-- Contracts
CREATE TABLE contracts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    
    -- Related Entities
    property_id UUID NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
    unit_id UUID REFERENCES property_units(id),
    proposal_id UUID REFERENCES proposals(id),
    
    -- Parties
    buyer_contact_id UUID REFERENCES contacts(id),
    seller_contact_id UUID REFERENCES contacts(id),
    
    -- Contract Details
    contract_number VARCHAR(50) UNIQUE,
    contract_type VARCHAR(20) NOT NULL,
    contract_value DECIMAL(12,2) NOT NULL,
    
    -- Commission
    commission_percentage DECIMAL(5,2),
    commission_amount DECIMAL(12,2),
    commission_split JSONB DEFAULT '[]',
    
    -- Important Dates
    signature_date DATE,
    start_date DATE,
    end_date DATE,
    key_delivery_date DATE,
    registration_date DATE,
    
    -- Status
    status VARCHAR(20) DEFAULT 'draft',
    
    -- Documents
    documents JSONB DEFAULT '[]',
    digital_signatures JSONB DEFAULT '[]',
    
    -- Payment Schedule
    payment_schedule JSONB DEFAULT '[]',
    payment_status VARCHAR(20) DEFAULT 'pending',
    
    -- Legal
    notary_name VARCHAR(255),
    notary_contact VARCHAR(255),
    registration_number VARCHAR(100),
    
    -- Internal
    agent_notes TEXT,
    legal_notes TEXT,
    
    created_by UUID REFERENCES users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    CONSTRAINT contracts_type_check CHECK (contract_type IN ('sale', 'rental', 'lease', 'option')),
    CONSTRAINT contracts_status_check CHECK (status IN ('draft', 'pending_signature', 'signed', 'active', 'completed', 'cancelled', 'terminated')),
    CONSTRAINT contracts_payment_status_check CHECK (payment_status IN ('pending', 'partial', 'completed', 'overdue'))
);

-- Communications Log
CREATE TABLE communications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    
    -- Communication Details
    type VARCHAR(20) NOT NULL,
    direction VARCHAR(10) NOT NULL,
    channel VARCHAR(20),
    
    -- Recipients
    to_email VARCHAR(255),
    to_phone VARCHAR(20),
    to_name VARCHAR(255),
    from_email VARCHAR(255),
    from_phone VARCHAR(20),
    from_name VARCHAR(255),
    
    -- Content
    subject VARCHAR(255),
    content TEXT,
    html_content TEXT,
    template_id UUID,
    template_name VARCHAR(100),
    
    -- Status & Tracking
    status VARCHAR(20) DEFAULT 'pending',
    delivery_status VARCHAR(20),
    read_status BOOLEAN DEFAULT false,
    
    -- Related Entities
    lead_id UUID REFERENCES leads(id),
    contact_id UUID REFERENCES contacts(id),
    property_id UUID REFERENCES properties(id),
    visit_id UUID REFERENCES visits(id),
    
    -- External Integration
    external_id VARCHAR(255),
    provider VARCHAR(50),
    provider_response JSONB,
    
    -- Metadata
    metadata JSONB DEFAULT '{}',
    attachments JSONB DEFAULT '[]',
    
    -- User
    user_id UUID REFERENCES users(id),
    
    -- Timestamps
    sent_at TIMESTAMP WITH TIME ZONE,
    delivered_at TIMESTAMP WITH TIME ZONE,
    read_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    CONSTRAINT communications_type_check CHECK (type IN ('email', 'sms', 'whatsapp', 'call', 'meeting', 'note')),
    CONSTRAINT communications_direction_check CHECK (direction IN ('inbound', 'outbound')),
    CONSTRAINT communications_status_check CHECK (status IN ('pending', 'sent', 'delivered', 'failed', 'bounced', 'spam')),
    CONSTRAINT communications_channel_check CHECK (channel IN ('manual', 'automated', 'triggered', 'bulk'))
);

-- Activities (CRM Activity Log)
CREATE TABLE activities (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    
    -- Activity Details
    type VARCHAR(50) NOT NULL,
    action VARCHAR(50) NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    
    -- Related Entities (polymorphic)
    entity_type VARCHAR(50),
    entity_id UUID,
    
    -- Specific Relations
    lead_id UUID REFERENCES leads(id),
    contact_id UUID REFERENCES contacts(id),
    property_id UUID REFERENCES properties(id),
    visit_id UUID REFERENCES visits(id),
    proposal_id UUID REFERENCES proposals(id),
    contract_id UUID REFERENCES contracts(id),
    
    -- Metadata
    metadata JSONB DEFAULT '{}',
    old_values JSONB,
    new_values JSONB,
    
    -- Context
    ip_address INET,
    user_agent TEXT,
    
    -- User
    user_id UUID REFERENCES users(id),
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    CONSTRAINT activities_type_check CHECK (type IN ('lead', 'contact', 'property', 'visit', 'proposal', 'contract', 'communication', 'system')),
    CONSTRAINT activities_action_check CHECK (action IN ('created', 'updated', 'deleted', 'viewed', 'contacted', 'visited', 'assigned', 'converted', 'imported', 'exported'))
);

-- Favorites
CREATE TABLE favorites (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    
    -- User (can be anonymous via session)
    user_id UUID REFERENCES users(id),
    session_id VARCHAR(255),
    
    -- Property
    property_id UUID NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
    unit_id UUID REFERENCES property_units(id),
    
    -- Contact Info (for anonymous users)
    contact_name VARCHAR(255),
    contact_email VARCHAR(255),
    contact_phone VARCHAR(20),
    
    -- Metadata
    notes TEXT,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    CONSTRAINT favorites_user_or_session CHECK (user_id IS NOT NULL OR session_id IS NOT NULL),
    UNIQUE(property_id, user_id),
    UNIQUE(property_id, session_id)
);

-- Testimonials/Reviews
CREATE TABLE testimonials (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    
    -- Reviewer
    contact_id UUID REFERENCES contacts(id),
    reviewer_name VARCHAR(255) NOT NULL,
    reviewer_email VARCHAR(255),
    reviewer_phone VARCHAR(20),
    reviewer_avatar TEXT,
    
    -- Review Details
    rating INTEGER NOT NULL,
    title VARCHAR(255),
    content TEXT NOT NULL,
    
    -- Related Entities
    property_id UUID REFERENCES properties(id),
    agent_id UUID REFERENCES users(id),
    contract_id UUID REFERENCES contracts(id),
    
    -- Status
    status VARCHAR(20) DEFAULT 'pending',
    is_featured BOOLEAN DEFAULT false,
    
    -- Verification
    is_verified BOOLEAN DEFAULT false,
    verification_method VARCHAR(50),
    
    -- Response
    company_response TEXT,
    response_date TIMESTAMP WITH TIME ZONE,
    response_by UUID REFERENCES users(id),
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    CONSTRAINT testimonials_rating_check CHECK (rating >= 1 AND rating <= 5),
    CONSTRAINT testimonials_status_check CHECK (status IN ('pending', 'approved', 'rejected', 'hidden'))
);

-- Email Templates
CREATE TABLE email_templates (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    
    -- Template Details
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL,
    category VARCHAR(50),
    
    -- Content
    subject VARCHAR(255) NOT NULL,
    html_content TEXT NOT NULL,
    text_content TEXT,
    
    -- Variables
    variables JSONB DEFAULT '[]',
    
    -- Status
    is_active BOOLEAN DEFAULT true,
    is_default BOOLEAN DEFAULT false,
    
    -- Usage Stats
    usage_count INTEGER DEFAULT 0,
    last_used_at TIMESTAMP WITH TIME ZONE,
    
    created_by UUID REFERENCES users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    UNIQUE(company_id, slug)
);

-- =====================================================
-- 2. INDEXES FOR PERFORMANCE
-- =====================================================

-- Companies
CREATE INDEX idx_companies_slug ON companies(slug);
CREATE INDEX idx_companies_domain ON companies(domain);
CREATE INDEX idx_companies_subscription ON companies(subscription_plan, subscription_status);

-- Users
CREATE INDEX idx_users_company_id ON users(company_id);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_active ON users(is_active);
CREATE INDEX idx_users_email ON users(email);

-- Properties
CREATE INDEX idx_properties_company_id ON properties(company_id);
CREATE INDEX idx_properties_status ON properties(status);
CREATE INDEX idx_properties_type ON properties(property_type, listing_type);
CREATE INDEX idx_properties_price ON properties(price);
CREATE INDEX idx_properties_location ON properties(address_city, address_neighborhood);
CREATE INDEX idx_properties_features ON properties USING GIN(features);
CREATE INDEX idx_properties_amenities ON properties USING GIN(amenities);
CREATE INDEX idx_properties_agent ON properties(agent_id);
CREATE INDEX idx_properties_featured ON properties(is_featured) WHERE is_featured = true;
CREATE INDEX idx_properties_development ON properties(is_development) WHERE is_development = true;
CREATE INDEX idx_properties_published ON properties(published_at) WHERE published_at IS NOT NULL;
CREATE INDEX idx_properties_location_gist ON properties USING GIST(location);
CREATE INDEX idx_properties_search ON properties USING GIN(to_tsvector('portuguese', title || ' ' || COALESCE(description, '')));

-- Property Units
CREATE INDEX idx_units_property_id ON property_units(property_id);
CREATE INDEX idx_units_status ON property_units(status);
CREATE INDEX idx_units_price ON property_units(price);

-- Leads
CREATE INDEX idx_leads_company_id ON leads(company_id);
CREATE INDEX idx_leads_status ON leads(status);
CREATE INDEX idx_leads_assigned_to ON leads(assigned_to);
CREATE INDEX idx_leads_source ON leads(source);
CREATE INDEX idx_leads_created_at ON leads(created_at);
CREATE INDEX idx_leads_property ON leads(property_id);
CREATE INDEX idx_leads_followup ON leads(next_followup_date) WHERE next_followup_date IS NOT NULL;

-- Contacts
CREATE INDEX idx_contacts_company_id ON contacts(company_id);
CREATE INDEX idx_contacts_assigned_to ON contacts(assigned_to);
CREATE INDEX idx_contacts_status ON contacts(status);
CREATE INDEX idx_contacts_type ON contacts(contact_type);
CREATE INDEX idx_contacts_email ON contacts(email);
CREATE INDEX idx_contacts_phone ON contacts(phone);

-- Visits
CREATE INDEX idx_visits_company_id ON visits(company_id);
CREATE INDEX idx_visits_scheduled_date ON visits(scheduled_date);
CREATE INDEX idx_visits_agent_id ON visits(agent_id);
CREATE INDEX idx_visits_property_id ON visits(property_id);
CREATE INDEX idx_visits_status ON visits(status);
CREATE INDEX idx_visits_contact ON visits(contact_id);

-- Proposals
CREATE INDEX idx_proposals_company_id ON proposals(company_id);
CREATE INDEX idx_proposals_property_id ON proposals(property_id);
CREATE INDEX idx_proposals_contact_id ON proposals(contact_id);
CREATE INDEX idx_proposals_status ON proposals(status);
CREATE INDEX idx_proposals_created_at ON proposals(created_at);

-- Contracts
CREATE INDEX idx_contracts_company_id ON contracts(company_id);
CREATE INDEX idx_contracts_property_id ON contracts(property_id);
CREATE INDEX idx_contracts_status ON contracts(status);
CREATE INDEX idx_contracts_signature_date ON contracts(signature_date);
CREATE INDEX idx_contracts_number ON contracts(contract_number);

-- Communications
CREATE INDEX idx_communications_company_id ON communications(company_id);
CREATE INDEX idx_communications_type ON communications(type);
CREATE INDEX idx_communications_status ON communications(status);
CREATE INDEX idx_communications_created_at ON communications(created_at);
CREATE INDEX idx_communications_lead_id ON communications(lead_id);
CREATE INDEX idx_communications_contact_id ON communications(contact_id);

-- Activities
CREATE INDEX idx_activities_company_id ON activities(company_id);
CREATE INDEX idx_activities_type ON activities(type);
CREATE INDEX idx_activities_created_at ON activities(created_at);
CREATE INDEX idx_activities_user_id ON activities(user_id);
CREATE INDEX idx_activities_entity ON activities(entity_type, entity_id);

-- Favorites
CREATE INDEX idx_favorites_property_id ON favorites(property_id);
CREATE INDEX idx_favorites_user_id ON favorites(user_id);
CREATE INDEX idx_favorites_session_id ON favorites(session_id);

-- Testimonials
CREATE INDEX idx_testimonials_company_id ON testimonials(company_id);
CREATE INDEX idx_testimonials_status ON testimonials(status);
CREATE INDEX idx_testimonials_featured ON testimonials(is_featured) WHERE is_featured = true;
CREATE INDEX idx_testimonials_agent ON testimonials(agent_id);
CREATE INDEX idx_testimonials_property ON testimonials(property_id);

-- =====================================================
-- 3. VIEWS FOR COMMON QUERIES
-- =====================================================

-- Property Search View
CREATE VIEW property_search AS
SELECT 
    p.id,
    p.company_id,
    p.title,
    p.slug,
    p.description,
    p.property_type,
    p.listing_type,
    p.status,
    p.price,
    p.rent_price,
    p.area_total,
    p.bedrooms,
    p.bathrooms,
    p.parking_spaces,
    p.address_city,
    p.address_neighborhood,
    p.address_state,
    p.latitude,
    p.longitude,
    p.features,
    p.amenities,
    p.images,
    p.is_featured,
    p.is_development,
    p.views_count,
    p.favorites_count,
    p.created_at,
    p.updated_at,
    u.full_name as agent_name,
    u.phone as agent_phone,
    u.email as agent_email,
    u.avatar_url as agent_avatar,
    c.name as company_name,
    c.logo_url as company_logo
FROM properties p
LEFT JOIN users u ON p.agent_id = u.id
LEFT JOIN companies c ON p.company_id = c.id
WHERE p.status IN ('available', 'reserved')
AND p.published_at IS NOT NULL;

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
    COUNT(*) FILTER (WHERE status = 'closed_lost') as closed_lost_leads,
    COUNT(*) FILTER (WHERE converted_to_contact = true) as converted_leads
FROM leads
GROUP BY company_id, DATE_TRUNC('month', created_at);

-- Property Performance
CREATE VIEW property_performance AS
SELECT 
    p.id,
    p.company_id,
    p.title,
    p.price,
    p.status,
    p.created_at,
    EXTRACT(DAYS FROM NOW() - p.created_at) as days_on_market,
    p.views_count,
    p.favorites_count,
    COUNT(v.id) as total_visits,
    COUNT(pr.id) as total_proposals,
    AVG(v.interest_level) as avg_interest_level,
    COUNT(l.id) as total_inquiries
FROM properties p
LEFT JOIN visits v ON p.id = v.property_id AND v.status = 'completed'
LEFT JOIN proposals pr ON p.id = pr.property_id
LEFT JOIN leads l ON p.id = l.property_id
GROUP BY p.id, p.company_id, p.title, p.price, p.status, p.created_at, p.views_count, p.favorites_count;

-- Agent Performance
CREATE VIEW agent_performance AS
SELECT 
    u.id,
    u.company_id,
    u.full_name,
    u.total_sales,
    u.total_revenue,
    u.rating,
    u.total_reviews,
    COUNT(DISTINCT p.id) as active_listings,
    COUNT(DISTINCT l.id) as total_leads,
    COUNT(DISTINCT c.id) as total_contacts,
    COUNT(DISTINCT v.id) as total_visits,
    COUNT(DISTINCT pr.id) as total_proposals,
    COUNT(DISTINCT ct.id) as total_contracts,
    AVG(t.rating) as avg_testimonial_rating
FROM users u
LEFT JOIN properties p ON u.id = p.agent_id AND p.status = 'available'
LEFT JOIN leads l ON u.id = l.assigned_to
LEFT JOIN contacts c ON u.id = c.assigned_to
LEFT JOIN visits v ON u.id = v.agent_id
LEFT JOIN proposals pr ON u.id = pr.created_by
LEFT JOIN contracts ct ON u.id = ct.created_by
LEFT JOIN testimonials t ON u.id = t.agent_id AND t.status = 'approved'
WHERE u.role IN ('agent', 'manager')
GROUP BY u.id, u.company_id, u.full_name, u.total_sales, u.total_revenue, u.rating, u.total_reviews;

-- Company Dashboard Stats
CREATE VIEW company_dashboard_stats AS
SELECT 
    c.id as company_id,
    c.name as company_name,
    
    -- Properties
    COUNT(DISTINCT p.id) as total_properties,
    COUNT(DISTINCT p.id) FILTER (WHERE p.status = 'available') as available_properties,
    COUNT(DISTINCT p.id) FILTER (WHERE p.status = 'sold') as sold_properties,
    COUNT(DISTINCT p.id) FILTER (WHERE p.is_development = true) as total_developments,
    
    -- Leads & Contacts
    COUNT(DISTINCT l.id) as total_leads,
    COUNT(DISTINCT l.id) FILTER (WHERE l.status = 'new') as new_leads,
    COUNT(DISTINCT l.id) FILTER (WHERE l.created_at >= CURRENT_DATE - INTERVAL '30 days') as leads_last_30_days,
    COUNT(DISTINCT co.id) as total_contacts,
    
    -- Visits & Proposals
    COUNT(DISTINCT v.id) as total_visits,
    COUNT(DISTINCT v.id) FILTER (WHERE v.scheduled_date >= CURRENT_DATE) as upcoming_visits,
    COUNT(DISTINCT pr.id) as total_proposals,
    COUNT(DISTINCT pr.id) FILTER (WHERE pr.status = 'sent') as pending_proposals,
    
    -- Contracts & Revenue
    COUNT(DISTINCT ct.id) as total_contracts,
    COUNT(DISTINCT ct.id) FILTER (WHERE ct.status = 'active') as active_contracts,
    SUM(ct.contract_value) as total_contract_value,
    SUM(ct.commission_amount) as total_commission,
    
    -- Users
    COUNT(DISTINCT u.id) as total_users,
    COUNT(DISTINCT u.id) FILTER (WHERE u.role = 'agent') as total_agents
    
FROM companies c
LEFT JOIN properties p ON c.id = p.company_id
LEFT JOIN leads l ON c.id = l.company_id
LEFT JOIN contacts co ON c.id = co.company_id
LEFT JOIN visits v ON c.id = v.company_id
LEFT JOIN proposals pr ON c.id = pr.company_id
LEFT JOIN contracts ct ON c.id = ct.company_id
LEFT JOIN users u ON c.id = u.company_id
GROUP BY c.id, c.name;

-- =====================================================
-- 4. FUNCTIONS
-- =====================================================

-- Get User Company ID (for RLS)
CREATE OR REPLACE FUNCTION get_user_company_id()
RETURNS UUID AS $$
BEGIN
    RETURN (
        SELECT company_id 
        FROM users 
        WHERE id = auth.uid()
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Update Property Location from Address
CREATE OR REPLACE FUNCTION update_property_location()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.latitude IS NOT NULL AND NEW.longitude IS NOT NULL THEN
        NEW.location = ST_SetSRID(ST_MakePoint(NEW.longitude, NEW.latitude), 4326);
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Generate Property Slug
CREATE OR REPLACE FUNCTION generate_property_slug()
RETURNS TRIGGER AS $$
DECLARE
    base_slug TEXT;
    final_slug TEXT;
    counter INTEGER := 0;
BEGIN
    -- Generate base slug from title
    base_slug := lower(regexp_replace(
        unaccent(NEW.title), 
        '[^a-zA-Z0-9\s]', '', 'g'
    ));
    base_slug := regexp_replace(base_slug, '\s+', '-', 'g');
    base_slug := trim(both '-' from base_slug);
    
    -- Ensure uniqueness
    final_slug := base_slug;
    WHILE EXISTS (SELECT 1 FROM properties WHERE slug = final_slug AND id != COALESCE(NEW.id, '00000000-0000-0000-0000-000000000000')) LOOP
        counter := counter + 1;
        final_slug := base_slug || '-' || counter;
    END LOOP;
    
    NEW.slug := final_slug;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Calculate Property Price per SQM
CREATE OR REPLACE FUNCTION calculate_price_per_sqm()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.price IS NOT NULL AND NEW.area_total IS NOT NULL AND NEW.area_total > 0 THEN
        NEW.price_per_sqm := NEW.price / NEW.area_total;
    END IF;
    
    IF NEW.rent_price IS NOT NULL AND NEW.area_total IS NOT NULL AND NEW.area_total > 0 THEN
        NEW.rent_price_per_sqm := NEW.rent_price / NEW.area_total;
    END IF;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Update Timestamps
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Log Activity
CREATE OR REPLACE FUNCTION log_activity()
RETURNS TRIGGER AS $$
DECLARE
    activity_type TEXT;
    activity_action TEXT;
    activity_title TEXT;
    entity_type TEXT;
BEGIN
    -- Determine entity type from table name
    entity_type := TG_TABLE_NAME;
    
    -- Determine action
    IF TG_OP = 'INSERT' THEN
        activity_action := 'created';
        activity_title := 'New ' || entity_type || ' created';
    ELSIF TG_OP = 'UPDATE' THEN
        activity_action := 'updated';
        activity_title := entity_type || ' updated';
    ELSIF TG_OP = 'DELETE' THEN
        activity_action := 'deleted';
        activity_title := entity_type || ' deleted';
    END IF;
    
    -- Insert activity log
    INSERT INTO activities (
        company_id,
        type,
        action,
        title,
        entity_type,
        entity_id,
        old_values,
        new_values,
        user_id
    ) VALUES (
        COALESCE(NEW.company_id, OLD.company_id),
        entity_type,
        activity_action,
        activity_title,
        entity_type,
        COALESCE(NEW.id, OLD.id),
        CASE WHEN TG_OP = 'UPDATE' THEN row_to_json(OLD) ELSE NULL END,
        CASE WHEN TG_OP != 'DELETE' THEN row_to_json(NEW) ELSE NULL END,
        auth.uid()
    );
    
    RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql;

-- Update Property Counters
CREATE OR REPLACE FUNCTION update_property_counters()
RETURNS TRIGGER AS $$
BEGIN
    IF TG_TABLE_NAME = 'favorites' THEN
        IF TG_OP = 'INSERT' THEN
            UPDATE properties SET favorites_count = favorites_count + 1 WHERE id = NEW.property_id;
        ELSIF TG_OP = 'DELETE' THEN
            UPDATE properties SET favorites_count = GREATEST(favorites_count - 1, 0) WHERE id = OLD.property_id;
        END IF;
    ELSIF TG_TABLE_NAME = 'leads' THEN
        IF TG_OP = 'INSERT' AND NEW.property_id IS NOT NULL THEN
            UPDATE properties SET inquiries_count = inquiries_count + 1 WHERE id = NEW.property_id;
        END IF;
    ELSIF TG_TABLE_NAME = 'visits' THEN
        IF TG_OP = 'INSERT' THEN
            UPDATE properties SET visits_count = visits_count + 1 WHERE id = NEW.property_id;
        END IF;
    END IF;
    
    RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql;

-- =====================================================
-- 5. TRIGGERS
-- =====================================================

-- Update timestamps
CREATE TRIGGER update_companies_updated_at BEFORE UPDATE ON companies
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_properties_updated_at BEFORE UPDATE ON properties
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_units_updated_at BEFORE UPDATE ON property_units
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_leads_updated_at BEFORE UPDATE ON leads
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_contacts_updated_at BEFORE UPDATE ON contacts
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_visits_updated_at BEFORE UPDATE ON visits
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_proposals_updated_at BEFORE UPDATE ON proposals
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_contracts_updated_at BEFORE UPDATE ON contracts
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_testimonials_updated_at BEFORE UPDATE ON testimonials
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_templates_updated_at BEFORE UPDATE ON email_templates
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Property-specific triggers
CREATE TRIGGER properties_location_trigger BEFORE INSERT OR UPDATE ON properties
    FOR EACH ROW EXECUTE FUNCTION update_property_location();

CREATE TRIGGER properties_slug_trigger BEFORE INSERT OR UPDATE ON properties
    FOR EACH ROW EXECUTE FUNCTION generate_property_slug();

CREATE TRIGGER properties_price_per_sqm_trigger BEFORE INSERT OR UPDATE ON properties
    FOR EACH ROW EXECUTE FUNCTION calculate_price_per_sqm();

-- Activity logging triggers
CREATE TRIGGER properties_activity_trigger AFTER INSERT OR UPDATE OR DELETE ON properties
    FOR EACH ROW EXECUTE FUNCTION log_activity();

CREATE TRIGGER leads_activity_trigger AFTER INSERT OR UPDATE OR DELETE ON leads
    FOR EACH ROW EXECUTE FUNCTION log_activity();

CREATE TRIGGER contacts_activity_trigger AFTER INSERT OR UPDATE OR DELETE ON contacts
    FOR EACH ROW EXECUTE FUNCTION log_activity();

CREATE TRIGGER visits_activity_trigger AFTER INSERT OR UPDATE OR DELETE ON visits
    FOR EACH ROW EXECUTE FUNCTION log_activity();

CREATE TRIGGER proposals_activity_trigger AFTER INSERT OR UPDATE OR DELETE ON proposals
    FOR EACH ROW EXECUTE FUNCTION log_activity();

CREATE TRIGGER contracts_activity_trigger AFTER INSERT OR UPDATE OR DELETE ON contracts
    FOR EACH ROW EXECUTE FUNCTION log_activity();

-- Counter update triggers
CREATE TRIGGER favorites_counter_trigger AFTER INSERT OR DELETE ON favorites
    FOR EACH ROW EXECUTE FUNCTION update_property_counters();

CREATE TRIGGER leads_counter_trigger AFTER INSERT ON leads
    FOR EACH ROW EXECUTE FUNCTION update_property_counters();

CREATE TRIGGER visits_counter_trigger AFTER INSERT ON visits
    FOR EACH ROW EXECUTE FUNCTION update_property_counters();

-- =====================================================
-- 6. ROW LEVEL SECURITY (RLS)
-- =====================================================

-- Enable RLS on all tables
ALTER TABLE companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE property_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE property_units ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE visits ENABLE ROW LEVEL SECURITY;
ALTER TABLE proposals ENABLE ROW LEVEL SECURITY;
ALTER TABLE contracts ENABLE ROW LEVEL SECURITY;
ALTER TABLE communications ENABLE ROW LEVEL SECURITY;
ALTER TABLE activities ENABLE ROW LEVEL SECURITY;
ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE email_templates ENABLE ROW LEVEL SECURITY;

-- Companies policies
CREATE POLICY "Companies are viewable by authenticated users" ON companies
    FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Users can view own company" ON companies
    FOR SELECT USING (id = get_user_company_id());

-- Users policies
CREATE POLICY "Users can view own company users" ON users
    FOR SELECT USING (company_id = get_user_company_id());

CREATE POLICY "Users can update own profile" ON users
    FOR UPDATE USING (id = auth.uid());

-- Properties policies
CREATE POLICY "Properties are viewable by company users" ON properties
    FOR SELECT USING (company_id = get_user_company_id());

CREATE POLICY "Properties are manageable by company users" ON properties
    FOR ALL USING (company_id = get_user_company_id());

-- Public property view for website
CREATE POLICY "Published properties are publicly viewable" ON properties
    FOR SELECT USING (status IN ('available', 'reserved') AND published_at IS NOT NULL);

-- Similar policies for other tables
CREATE POLICY "Company data access" ON property_categories
    FOR ALL USING (company_id = get_user_company_id());

CREATE POLICY "Company data access" ON property_units
    FOR ALL USING (company_id = get_user_company_id());

CREATE POLICY "Company data access" ON leads
    FOR ALL USING (company_id = get_user_company_id());

CREATE POLICY "Company data access" ON contacts
    FOR ALL USING (company_id = get_user_company_id());

CREATE POLICY "Company data access" ON visits
    FOR ALL USING (company_id = get_user_company_id());

CREATE POLICY "Company data access" ON proposals
    FOR ALL USING (company_id = get_user_company_id());

CREATE POLICY "Company data access" ON contracts
    FOR ALL USING (company_id = get_user_company_id());

CREATE POLICY "Company data access" ON communications
    FOR ALL USING (company_id = get_user_company_id());

CREATE POLICY "Company data access" ON activities
    FOR ALL USING (company_id = get_user_company_id());

CREATE POLICY "Company data access" ON favorites
    FOR ALL USING (company_id = get_user_company_id());

CREATE POLICY "Company data access" ON testimonials
    FOR ALL USING (company_id = get_user_company_id());

CREATE POLICY "Company data access" ON email_templates
    FOR ALL USING (company_id = get_user_company_id());

-- Public testimonials view
CREATE POLICY "Approved testimonials are publicly viewable" ON testimonials
    FOR SELECT USING (status = 'approved');

-- =====================================================
-- 7. SAMPLE DATA INSERTION
-- =====================================================

-- Insert sample company
INSERT INTO companies (
    id,
    name,
    slug,
    email,
    phone,
    whatsapp,
    address_street,
    address_city,
    address_state,
    address_country,
    logo_url,
    logo_horizontal_url,
    primary_color,
    secondary_color,
    domain,
    meta_title,
    meta_description,
    license_number,
    founded_year,
    about_text
) VALUES (
    '550e8400-e29b-41d4-a716-446655440000',
    'Clique Imóvel',
    'clique-imovel',
    'info@cliqueimovel.pt',
    '+351 21 123 4567',
    '+351 91 123 4567',
    'Avenida da Liberdade, 123',
    'Lisboa',
    'Lisboa',
    'Portugal',
    '/clique-imovel-logo.png',
    '/clique-imovel-logo-horizontal.png',
    '#1d2972',
    '#cf2643',
    'cliqueimovel.pt',
    'Clique Imóvel - Encontre o seu imóvel ideal',
    'A Clique Imóvel é uma imobiliária moderna que oferece os melhores imóveis em Portugal. Apartamentos, moradias e investimentos.',
    'AMI 12345',
    2020,
    'A Clique Imóvel nasceu com o objetivo de revolucionar o mercado imobiliário português, oferecendo um serviço personalizado e tecnológico para encontrar o imóvel ideal.'
);

-- Insert sample categories
INSERT INTO property_categories (company_id, name, slug, description, icon, sort_order) VALUES
('550e8400-e29b-41d4-a716-446655440000', 'Apartamentos', 'apartamentos', 'Apartamentos T0 a T5 em várias localizações', 'building', 1),
('550e8400-e29b-41d4-a716-446655440000', 'Moradias', 'moradias', 'Moradias isoladas, geminadas e em banda', 'home', 2),
('550e8400-e29b-41d4-a716-446655440000', 'Penthouses', 'penthouses', 'Coberturas de luxo com terraço', 'crown', 3),
('550e8400-e29b-41d4-a716-446655440000', 'Comercial', 'comercial', 'Espaços comerciais e escritórios', 'briefcase', 4),
('550e8400-e29b-41d4-a716-446655440000', 'Terrenos', 'terrenos', 'Terrenos para construção', 'map', 5);

-- Insert sample email templates
INSERT INTO email_templates (
    company_id,
    name,
    slug,
    category,
    subject,
    html_content,
    text_content,
    variables,
    is_active,
    is_default
) VALUES
(
    '550e8400-e29b-41d4-a716-446655440000',
    'Boas-vindas Lead',
    'welcome-lead',
    'leads',
    'Obrigado pelo seu interesse - {{property_title}}',
    '<h1>Olá {{lead_name}}</h1><p>Obrigado pelo seu interesse no imóvel <strong>{{property_title}}</strong>.</p><p>Entraremos em contacto brevemente.</p>',
    'Olá {{lead_name}}, obrigado pelo seu interesse no imóvel {{property_title}}. Entraremos em contacto brevemente.',
    '["lead_name", "property_title", "agent_name", "agent_phone"]',
    true,
    true
),
(
    '550e8400-e29b-41d4-a716-446655440000',
    'Confirmação de Visita',
    'visit-confirmation',
    'visits',
    'Confirmação de Visita - {{property_title}}',
    '<h1>Visita Confirmada</h1><p>A sua visita ao imóvel <strong>{{property_title}}</strong> está confirmada para <strong>{{visit_date}}</strong>.</p>',
    'A sua visita ao imóvel {{property_title}} está confirmada para {{visit_date}}.',
    '["contact_name", "property_title", "visit_date", "agent_name"]',
    true,
    true
);

-- Create indexes on JSONB columns for better performance
CREATE INDEX idx_properties_features_gin ON properties USING GIN(features);
CREATE INDEX idx_properties_amenities_gin ON properties USING GIN(amenities);
CREATE INDEX idx_leads_property_types_gin ON leads USING GIN(property_types);
CREATE INDEX idx_contacts_preferred_locations_gin ON contacts USING GIN(preferred_locations);

-- Create composite indexes for common queries
CREATE INDEX idx_properties_company_status_type ON properties(company_id, status, property_type);
CREATE INDEX idx_properties_city_price ON properties(address_city, price) WHERE status = 'available';
CREATE INDEX idx_leads_company_status_assigned ON leads(company_id, status, assigned_to);
CREATE INDEX idx_visits_agent_date ON visits(agent_id, scheduled_date);

-- =====================================================
-- 8. ADDITIONAL CONSTRAINTS
-- =====================================================

-- Ensure property has either price or rent_price
ALTER TABLE properties ADD CONSTRAINT properties_has_price 
    CHECK (price IS NOT NULL OR rent_price IS NOT NULL);

-- Ensure visit is in the future when created
ALTER TABLE visits ADD CONSTRAINT visits_future_date 
    CHECK (scheduled_date > created_at);

-- Ensure proposal validity date is in the future
ALTER TABLE proposals ADD CONSTRAINT proposals_valid_date 
    CHECK (validity_date IS NULL OR validity_date > CURRENT_DATE);

-- Ensure contract dates are logical
ALTER TABLE contracts ADD CONSTRAINT contracts_date_logic 
    CHECK (end_date IS NULL OR start_date IS NULL OR end_date > start_date);

-- Ensure rating is within valid range
ALTER TABLE testimonials ADD CONSTRAINT testimonials_rating_valid 
    CHECK (rating >= 1 AND rating <= 5);

-- =====================================================
-- SCHEMA COMPLETE
-- =====================================================

-- Grant necessary permissions
GRANT USAGE ON SCHEMA public TO authenticated;
GRANT ALL ON ALL TABLES IN SCHEMA public TO authenticated;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO authenticated;

-- Create a view for public property listings (no RLS)
CREATE OR REPLACE VIEW public_properties AS
SELECT 
    p.id,
    p.title,
    p.slug,
    p.description,
    p.short_description,
    p.property_type,
    p.listing_type,
    p.price,
    p.rent_price,
    p.area_total,
    p.bedrooms,
    p.bathrooms,
    p.parking_spaces,
    p.address_city,
    p.address_neighborhood,
    p.address_state,
    p.latitude,
    p.longitude,
    p.features,
    p.amenities,
    p.images,
    p.is_featured,
    p.is_development,
    p.views_count,
    p.favorites_count,
    p.created_at,
    u.full_name as agent_name,
    u.phone as agent_phone,
    u.email as agent_email,
    u.avatar_url as agent_avatar,
    c.name as company_name,
    c.slug as company_slug,
    c.logo_url as company_logo,
    c.primary_color,
    c.secondary_color
FROM properties p
JOIN companies c ON p.company_id = c.id
LEFT JOIN users u ON p.agent_id = u.id
WHERE p.status IN ('available', 'reserved')
AND p.published_at IS NOT NULL
AND c.subscription_status = 'active';

-- Grant public access to the public view
GRANT SELECT ON public_properties TO anon;
GRANT SELECT ON public_properties TO authenticated;

COMMENT ON DATABASE postgres IS 'Clique Imóvel - Complete Real Estate CRM Database Schema';
