# Database Schema Documentation

## Overview
The Clique Imóvel platform uses Supabase (PostgreSQL) as the primary database with Row Level Security (RLS) enabled for multi-tenant support.

## Core Tables

### 1. Companies (Multi-tenant Support)
\`\`\`sql
CREATE TABLE companies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(100) UNIQUE NOT NULL,
  logo_url TEXT,
  primary_color VARCHAR(7) DEFAULT '#3A86FF',
  accent_color VARCHAR(7) DEFAULT '#8338EC',
  cta_color VARCHAR(7) DEFAULT '#FF006E',
  domain VARCHAR(255),
  settings JSONB DEFAULT '{}',
  subscription_plan VARCHAR(50) DEFAULT 'basic',
  subscription_status VARCHAR(20) DEFAULT 'active',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- RLS Policy
ALTER TABLE companies ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Companies are viewable by authenticated users" ON companies
  FOR SELECT USING (auth.role() = 'authenticated');
\`\`\`

### 2. Users (Admin & Agents)
\`\`\`sql
CREATE TABLE users (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  company_id UUID REFERENCES companies(id) ON DELETE CASCADE,
  email VARCHAR(255) UNIQUE NOT NULL,
  full_name VARCHAR(255) NOT NULL,
  avatar_url TEXT,
  role VARCHAR(20) DEFAULT 'agent' CHECK (role IN ('admin', 'agent', 'manager')),
  phone VARCHAR(20),
  whatsapp VARCHAR(20),
  is_active BOOLEAN DEFAULT true,
  permissions JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- RLS Policy
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own company users" ON users
  FOR SELECT USING (company_id = get_user_company_id());
\`\`\`

### 3. Properties
\`\`\`sql
CREATE TABLE properties (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID REFERENCES companies(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  property_type VARCHAR(50) NOT NULL CHECK (property_type IN ('apartment', 'house', 'commercial', 'land', 'condo')),
  transaction_type VARCHAR(20) NOT NULL CHECK (transaction_type IN ('sale', 'rent', 'both')),
  price DECIMAL(12,2),
  rent_price DECIMAL(12,2),
  area_total DECIMAL(8,2),
  area_built DECIMAL(8,2),
  bedrooms INTEGER DEFAULT 0,
  bathrooms INTEGER DEFAULT 0,
  parking_spaces INTEGER DEFAULT 0,
  floor INTEGER,
  total_floors INTEGER,
  year_built INTEGER,
  
  -- Address
  address_street VARCHAR(255),
  address_number VARCHAR(20),
  address_complement VARCHAR(100),
  address_neighborhood VARCHAR(100),
  address_city VARCHAR(100),
  address_state VARCHAR(50),
  address_zipcode VARCHAR(20),
  address_country VARCHAR(50) DEFAULT 'Brasil',
  latitude DECIMAL(10,8),
  longitude DECIMAL(11,8),
  
  -- Features
  features JSONB DEFAULT '[]',
  amenities JSONB DEFAULT '[]',
  
  -- Media
  images JSONB DEFAULT '[]',
  videos JSONB DEFAULT '[]',
  virtual_tour_url TEXT,
  
  -- Status
  status VARCHAR(20) DEFAULT 'available' CHECK (status IN ('available', 'reserved', 'sold', 'rented', 'inactive')),
  is_featured BOOLEAN DEFAULT false,
  is_launch BOOLEAN DEFAULT false,
  launch_date DATE,
  
  -- SEO
  slug VARCHAR(255) UNIQUE,
  meta_title VARCHAR(255),
  meta_description TEXT,
  
  -- Ownership
  owner_id UUID REFERENCES users(id),
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_properties_company_id ON properties(company_id);
CREATE INDEX idx_properties_status ON properties(status);
CREATE INDEX idx_properties_type ON properties(property_type, transaction_type);
CREATE INDEX idx_properties_price ON properties(price);
CREATE INDEX idx_properties_location ON properties(address_city, address_neighborhood);
CREATE INDEX idx_properties_features ON properties USING GIN(features);

-- RLS Policy
ALTER TABLE properties ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Properties are viewable by company users" ON properties
  FOR SELECT USING (company_id = get_user_company_id());
\`\`\`

### 4. Leads
\`\`\`sql
CREATE TABLE leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID REFERENCES companies(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255),
  phone VARCHAR(20),
  whatsapp VARCHAR(20),
  
  -- Lead Source
  source VARCHAR(50) DEFAULT 'website' CHECK (source IN ('website', 'facebook', 'google', 'referral', 'phone', 'whatsapp', 'email')),
  source_details JSONB DEFAULT '{}',
  utm_source VARCHAR(100),
  utm_medium VARCHAR(100),
  utm_campaign VARCHAR(100),
  
  -- Interest
  interest_type VARCHAR(20) CHECK (interest_type IN ('buy', 'rent', 'sell', 'evaluate')),
  budget_min DECIMAL(12,2),
  budget_max DECIMAL(12,2),
  preferred_locations JSONB DEFAULT '[]',
  property_types JSONB DEFAULT '[]',
  
  -- Status & Assignment
  status VARCHAR(20) DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'qualified', 'proposal', 'negotiation', 'closed_won', 'closed_lost')),
  priority VARCHAR(10) DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
  assigned_to UUID REFERENCES users(id),
  
  -- Communication
  last_contact_date TIMESTAMP WITH TIME ZONE,
  next_followup_date TIMESTAMP WITH TIME ZONE,
  notes TEXT,
  
  -- Conversion
  converted_to_contact BOOLEAN DEFAULT false,
  conversion_date TIMESTAMP WITH TIME ZONE,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_leads_company_id ON leads(company_id);
CREATE INDEX idx_leads_status ON leads(status);
CREATE INDEX idx_leads_assigned_to ON leads(assigned_to);
CREATE INDEX idx_leads_source ON leads(source);
CREATE INDEX idx_leads_created_at ON leads(created_at);

-- RLS Policy
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Leads are viewable by company users" ON leads
  FOR SELECT USING (company_id = get_user_company_id());
\`\`\`

### 5. Contacts (Converted Leads)
\`\`\`sql
CREATE TABLE contacts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID REFERENCES companies(id) ON DELETE CASCADE,
  lead_id UUID REFERENCES leads(id),
  
  -- Personal Info
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255),
  phone VARCHAR(20),
  whatsapp VARCHAR(20),
  cpf VARCHAR(14),
  rg VARCHAR(20),
  birth_date DATE,
  profession VARCHAR(100),
  
  -- Address
  address_street VARCHAR(255),
  address_number VARCHAR(20),
  address_complement VARCHAR(100),
  address_neighborhood VARCHAR(100),
  address_city VARCHAR(100),
  address_state VARCHAR(50),
  address_zipcode VARCHAR(20),
  
  -- Preferences
  budget_min DECIMAL(12,2),
  budget_max DECIMAL(12,2),
  preferred_locations JSONB DEFAULT '[]',
  property_types JSONB DEFAULT '[]',
  
  -- Relationship
  contact_type VARCHAR(20) DEFAULT 'buyer' CHECK (contact_type IN ('buyer', 'seller', 'tenant', 'landlord', 'investor')),
  assigned_to UUID REFERENCES users(id),
  tags JSONB DEFAULT '[]',
  
  -- Status
  status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'blacklist')),
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- RLS Policy
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Contacts are viewable by company users" ON contacts
  FOR SELECT USING (company_id = get_user_company_id());
\`\`\`

### 6. Visits
\`\`\`sql
CREATE TABLE visits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID REFERENCES companies(id) ON DELETE CASCADE,
  property_id UUID REFERENCES properties(id) ON DELETE CASCADE,
  contact_id UUID REFERENCES contacts(id),
  lead_id UUID REFERENCES leads(id),
  
  -- Visit Details
  scheduled_date TIMESTAMP WITH TIME ZONE NOT NULL,
  duration_minutes INTEGER DEFAULT 60,
  visit_type VARCHAR(20) DEFAULT 'showing' CHECK (visit_type IN ('showing', 'evaluation', 'inspection', 'photography')),
  
  -- Participants
  agent_id UUID REFERENCES users(id) NOT NULL,
  attendees JSONB DEFAULT '[]',
  
  -- Status
  status VARCHAR(20) DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'confirmed', 'completed', 'cancelled', 'no_show')),
  
  -- Results
  feedback TEXT,
  interest_level INTEGER CHECK (interest_level BETWEEN 1 AND 5),
  next_steps TEXT,
  
  -- Notifications
  reminder_sent BOOLEAN DEFAULT false,
  confirmation_sent BOOLEAN DEFAULT false,
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_visits_scheduled_date ON visits(scheduled_date);
CREATE INDEX idx_visits_agent_id ON visits(agent_id);
CREATE INDEX idx_visits_property_id ON visits(property_id);
CREATE INDEX idx_visits_status ON visits(status);

-- RLS Policy
ALTER TABLE visits ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Visits are viewable by company users" ON visits
  FOR SELECT USING (company_id = get_user_company_id());
\`\`\`

### 7. Proposals
\`\`\`sql
CREATE TABLE proposals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID REFERENCES companies(id) ON DELETE CASCADE,
  property_id UUID REFERENCES properties(id) ON DELETE CASCADE,
  contact_id UUID REFERENCES contacts(id),
  
  -- Proposal Details
  proposal_type VARCHAR(20) NOT NULL CHECK (proposal_type IN ('purchase', 'rental')),
  proposed_price DECIMAL(12,2) NOT NULL,
  financing_type VARCHAR(30) CHECK (financing_type IN ('cash', 'financing', 'fgts', 'consortium')),
  down_payment DECIMAL(12,2),
  financing_amount DECIMAL(12,2),
  
  -- Terms
  conditions TEXT,
  validity_date DATE,
  
  -- Status
  status VARCHAR(20) DEFAULT 'draft' CHECK (status IN ('draft', 'sent', 'viewed', 'accepted', 'rejected', 'countered', 'expired')),
  
  -- Tracking
  sent_date TIMESTAMP WITH TIME ZONE,
  viewed_date TIMESTAMP WITH TIME ZONE,
  response_date TIMESTAMP WITH TIME ZONE,
  
  -- Documents
  documents JSONB DEFAULT '[]',
  
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- RLS Policy
ALTER TABLE proposals ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Proposals are viewable by company users" ON proposals
  FOR SELECT USING (company_id = get_user_company_id());
\`\`\`

### 8. Contracts
\`\`\`sql
CREATE TABLE contracts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID REFERENCES companies(id) ON DELETE CASCADE,
  property_id UUID REFERENCES properties(id) ON DELETE CASCADE,
  proposal_id UUID REFERENCES proposals(id),
  
  -- Parties
  buyer_contact_id UUID REFERENCES contacts(id),
  seller_contact_id UUID REFERENCES contacts(id),
  
  -- Contract Details
  contract_type VARCHAR(20) NOT NULL CHECK (contract_type IN ('sale', 'rental', 'lease')),
  contract_value DECIMAL(12,2) NOT NULL,
  commission_percentage DECIMAL(5,2),
  commission_amount DECIMAL(12,2),
  
  -- Dates
  signature_date DATE,
  start_date DATE,
  end_date DATE,
  key_delivery_date DATE,
  
  -- Status
  status VARCHAR(20) DEFAULT 'draft' CHECK (status IN ('draft', 'pending_signature', 'active', 'completed', 'cancelled')),
  
  -- Documents
  documents JSONB DEFAULT '[]',
  
  -- Payment
  payment_schedule JSONB DEFAULT '[]',
  
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- RLS Policy
ALTER TABLE contracts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Contracts are viewable by company users" ON contracts
  FOR SELECT USING (company_id = get_user_company_id());
\`\`\`

### 9. Activities (CRM Activity Log)
\`\`\`sql
CREATE TABLE activities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID REFERENCES companies(id) ON DELETE CASCADE,
  
  -- Activity Details
  type VARCHAR(50) NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  
  -- Related Entities
  lead_id UUID REFERENCES leads(id),
  contact_id UUID REFERENCES contacts(id),
  property_id UUID REFERENCES properties(id),
  visit_id UUID REFERENCES visits(id),
  proposal_id UUID REFERENCES proposals(id),
  contract_id UUID REFERENCES contracts(id),
  
  -- Metadata
  metadata JSONB DEFAULT '{}',
  
  -- User
  user_id UUID REFERENCES users(id),
  
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_activities_company_id ON activities(company_id);
CREATE INDEX idx_activities_type ON activities(type);
CREATE INDEX idx_activities_created_at ON activities(created_at);
CREATE INDEX idx_activities_lead_id ON activities(lead_id);
CREATE INDEX idx_activities_contact_id ON activities(contact_id);

-- RLS Policy
ALTER TABLE activities ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Activities are viewable by company users" ON activities
  FOR SELECT USING (company_id = get_user_company_id());
\`\`\`

### 10. Communications
\`\`\`sql
CREATE TABLE communications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID REFERENCES companies(id) ON DELETE CASCADE,
  
  -- Communication Details
  type VARCHAR(20) NOT NULL CHECK (type IN ('email', 'sms', 'whatsapp', 'call')),
  direction VARCHAR(10) NOT NULL CHECK (direction IN ('inbound', 'outbound')),
  
  -- Recipients
  to_email VARCHAR(255),
  to_phone VARCHAR(20),
  from_email VARCHAR(255),
  from_phone VARCHAR(20),
  
  -- Content
  subject VARCHAR(255),
  content TEXT,
  template_id UUID,
  
  -- Status
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'sent', 'delivered', 'failed', 'bounced')),
  
  -- Related Entities
  lead_id UUID REFERENCES leads(id),
  contact_id UUID REFERENCES contacts(id),
  
  -- Metadata
  external_id VARCHAR(255),
  metadata JSONB DEFAULT '{}',
  
  -- User
  user_id UUID REFERENCES users(id),
  
  sent_at TIMESTAMP WITH TIME ZONE,
  delivered_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- RLS Policy
ALTER TABLE communications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Communications are viewable by company users" ON communications
  FOR SELECT USING (company_id = get_user_company_id());
\`\`\`

## Helper Functions

### Get User Company ID
\`\`\`sql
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
\`\`\`

### Update Timestamps
\`\`\`sql
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply to all tables with updated_at
CREATE TRIGGER update_companies_updated_at BEFORE UPDATE ON companies
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_properties_updated_at BEFORE UPDATE ON properties
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ... (repeat for all tables with updated_at)
\`\`\`

## Views for Analytics

### Lead Conversion Funnel
\`\`\`sql
CREATE VIEW lead_conversion_funnel AS
SELECT 
  company_id,
  COUNT(*) FILTER (WHERE status = 'new') as new_leads,
  COUNT(*) FILTER (WHERE status = 'contacted') as contacted_leads,
  COUNT(*) FILTER (WHERE status = 'qualified') as qualified_leads,
  COUNT(*) FILTER (WHERE status = 'proposal') as proposal_leads,
  COUNT(*) FILTER (WHERE status = 'closed_won') as closed_won_leads,
  COUNT(*) FILTER (WHERE status = 'closed_lost') as closed_lost_leads
FROM leads
GROUP BY company_id;
\`\`\`

### Property Performance
\`\`\`sql
CREATE VIEW property_performance AS
SELECT 
  p.id,
  p.title,
  p.price,
  p.status,
  COUNT(v.id) as total_visits,
  COUNT(pr.id) as total_proposals,
  AVG(v.interest_level) as avg_interest_level,
  p.created_at,
  EXTRACT(DAYS FROM NOW() - p.created_at) as days_on_market
FROM properties p
LEFT JOIN visits v ON p.id = v.property_id
LEFT JOIN proposals pr ON p.id = pr.property_id
GROUP BY p.id, p.title, p.price, p.status, p.created_at;
\`\`\`

This schema provides a comprehensive foundation for the real estate CRM platform with proper multi-tenancy, relationships, and performance optimization.
