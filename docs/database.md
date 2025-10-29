# Estrutura do Banco de Dados

## Visão Geral

A plataforma utiliza PostgreSQL através do Supabase como banco de dados principal. O schema foi projetado para suportar todas as funcionalidades de CRM imobiliário com relacionamentos otimizados e índices para performance.

## Diagrama de Relacionamentos

\`\`\`mermaid
erDiagram
    users ||--o{ properties : creates
    users ||--o{ leads : manages
    users ||--o{ visits : schedules
    users ||--o{ proposals : creates
    users ||--o{ contracts : manages
    users ||--o{ audit_logs : generates
    
    properties ||--o{ property_images : has
    properties ||--o{ property_documents : has
    properties ||--o{ leads : interested_in
    properties ||--o{ visits : scheduled_for
    properties ||--o{ proposals : for
    properties ||--o{ contracts : subject_of
    
    leads ||--o{ lead_interactions : has
    leads ||--o{ visits : books
    leads ||--o{ proposals : receives
    
    visits ||--o{ visit_feedback : has
    
    proposals ||--o{ contracts : becomes
    
    email_templates ||--o{ email_campaigns : uses
    email_campaigns ||--o{ email_sends : generates
\`\`\`

## Tabelas Principais

### 1. Usuários e Autenticação

#### `users`
\`\`\`sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255),
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    avatar_url TEXT,
    role user_role DEFAULT 'agent',
    is_active BOOLEAN DEFAULT true,
    email_verified BOOLEAN DEFAULT false,
    last_login TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TYPE user_role AS ENUM ('admin', 'manager', 'agent', 'assistant');

-- Índices
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_active ON users(is_active);
\`\`\`

#### `user_sessions`
\`\`\`sql
CREATE TABLE user_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    session_token VARCHAR(255) UNIQUE NOT NULL,
    expires_at TIMESTAMPTZ NOT NULL,
    ip_address INET,
    user_agent TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Índices
CREATE INDEX idx_sessions_token ON user_sessions(session_token);
CREATE INDEX idx_sessions_user ON user_sessions(user_id);
CREATE INDEX idx_sessions_expires ON user_sessions(expires_at);
\`\`\`

### 2. Imóveis

#### `properties`
\`\`\`sql
CREATE TABLE properties (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    description TEXT,
    property_type property_type_enum NOT NULL,
    transaction_type transaction_type_enum NOT NULL,
    price DECIMAL(12,2) NOT NULL,
    price_per_sqm DECIMAL(10,2),
    
    -- Localização
    address TEXT NOT NULL,
    neighborhood VARCHAR(100),
    city VARCHAR(100) NOT NULL,
    state VARCHAR(50) NOT NULL,
    zip_code VARCHAR(20),
    country VARCHAR(50) DEFAULT 'Brasil',
    latitude DECIMAL(10,8),
    longitude DECIMAL(11,8),
    
    -- Características
    bedrooms INTEGER,
    bathrooms INTEGER,
    parking_spaces INTEGER,
    total_area DECIMAL(8,2),
    built_area DECIMAL(8,2),
    land_area DECIMAL(8,2),
    floor_number INTEGER,
    total_floors INTEGER,
    
    -- Características adicionais
    has_elevator BOOLEAN DEFAULT false,
    has_pool BOOLEAN DEFAULT false,
    has_gym BOOLEAN DEFAULT false,
    has_garden BOOLEAN DEFAULT false,
    has_balcony BOOLEAN DEFAULT false,
    has_garage BOOLEAN DEFAULT false,
    is_furnished BOOLEAN DEFAULT false,
    allows_pets BOOLEAN DEFAULT false,
    
    -- Gestão
    status property_status DEFAULT 'available',
    is_featured BOOLEAN DEFAULT false,
    is_published BOOLEAN DEFAULT true,
    views_count INTEGER DEFAULT 0,
    leads_count INTEGER DEFAULT 0,
    
    -- Datas
    available_from DATE,
    created_by UUID REFERENCES users(id),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TYPE property_type_enum AS ENUM (
    'apartment', 'house', 'condo', 'penthouse', 'studio', 
    'loft', 'duplex', 'triplex', 'commercial', 'land', 'farm'
);

CREATE TYPE transaction_type_enum AS ENUM ('sale', 'rent', 'both');

CREATE TYPE property_status AS ENUM (
    'available', 'reserved', 'sold', 'rented', 'inactive'
);

-- Índices
CREATE INDEX idx_properties_type ON properties(property_type);
CREATE INDEX idx_properties_transaction ON properties(transaction_type);
CREATE INDEX idx_properties_status ON properties(status);
CREATE INDEX idx_properties_city ON properties(city);
CREATE INDEX idx_properties_price ON properties(price);
CREATE INDEX idx_properties_bedrooms ON properties(bedrooms);
CREATE INDEX idx_properties_location ON properties USING GIST(ll_to_earth(latitude, longitude));
CREATE INDEX idx_properties_featured ON properties(is_featured) WHERE is_featured = true;
CREATE INDEX idx_properties_published ON properties(is_published) WHERE is_published = true;
\`\`\`

#### `property_images`
\`\`\`sql
CREATE TABLE property_images (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    property_id UUID REFERENCES properties(id) ON DELETE CASCADE,
    url TEXT NOT NULL,
    alt_text VARCHAR(255),
    is_primary BOOLEAN DEFAULT false,
    sort_order INTEGER DEFAULT 0,
    file_size INTEGER,
    width INTEGER,
    height INTEGER,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Índices
CREATE INDEX idx_property_images_property ON property_images(property_id);
CREATE INDEX idx_property_images_primary ON property_images(property_id, is_primary);
CREATE INDEX idx_property_images_order ON property_images(property_id, sort_order);
\`\`\`

#### `property_documents`
\`\`\`sql
CREATE TABLE property_documents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    property_id UUID REFERENCES properties(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    document_type document_type_enum NOT NULL,
    url TEXT NOT NULL,
    file_size INTEGER,
    mime_type VARCHAR(100),
    uploaded_by UUID REFERENCES users(id),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TYPE document_type_enum AS ENUM (
    'deed', 'registration', 'tax_document', 'floor_plan', 
    'energy_certificate', 'inspection_report', 'other'
);

-- Índices
CREATE INDEX idx_property_docs_property ON property_documents(property_id);
CREATE INDEX idx_property_docs_type ON property_documents(document_type);
\`\`\`

### 3. CRM - Leads e Contatos

#### `leads`
\`\`\`sql
CREATE TABLE leads (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    
    -- Informações pessoais
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    
    -- Preferências
    property_type property_type_enum[],
    transaction_type transaction_type_enum,
    min_price DECIMAL(12,2),
    max_price DECIMAL(12,2),
    min_bedrooms INTEGER,
    max_bedrooms INTEGER,
    preferred_locations TEXT[],
    
    -- Gestão
    status lead_status DEFAULT 'new',
    source lead_source DEFAULT 'website',
    score INTEGER DEFAULT 0,
    assigned_to UUID REFERENCES users(id),
    
    -- Interesse específico
    interested_property_id UUID REFERENCES properties(id),
    
    -- Tracking
    utm_source VARCHAR(100),
    utm_medium VARCHAR(100),
    utm_campaign VARCHAR(100),
    referrer_url TEXT,
    
    -- Notas e observações
    notes TEXT,
    tags TEXT[],
    
    -- Datas importantes
    last_contact_date TIMESTAMPTZ,
    next_follow_up_date TIMESTAMPTZ,
    converted_at TIMESTAMPTZ,
    
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TYPE lead_status AS ENUM (
    'new', 'contacted', 'qualified', 'proposal_sent', 
    'negotiating', 'converted', 'lost', 'inactive'
);

CREATE TYPE lead_source AS ENUM (
    'website', 'facebook', 'instagram', 'google', 'referral', 
    'phone', 'email', 'walk_in', 'event', 'other'
);

-- Índices
CREATE INDEX idx_leads_email ON leads(email);
CREATE INDEX idx_leads_phone ON leads(phone);
CREATE INDEX idx_leads_status ON leads(status);
CREATE INDEX idx_leads_source ON leads(source);
CREATE INDEX idx_leads_assigned ON leads(assigned_to);
CREATE INDEX idx_leads_score ON leads(score DESC);
CREATE INDEX idx_leads_follow_up ON leads(next_follow_up_date) WHERE next_follow_up_date IS NOT NULL;
CREATE INDEX idx_leads_property ON leads(interested_property_id);
\`\`\`

#### `lead_interactions`
\`\`\`sql
CREATE TABLE lead_interactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    lead_id UUID REFERENCES leads(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id),
    
    interaction_type interaction_type_enum NOT NULL,
    channel communication_channel NOT NULL,
    
    subject VARCHAR(255),
    content TEXT,
    
    -- Metadados
    duration_minutes INTEGER, -- Para chamadas
    email_opened BOOLEAN, -- Para emails
    email_clicked BOOLEAN,
    
    scheduled_at TIMESTAMPTZ,
    completed_at TIMESTAMPTZ,
    
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TYPE interaction_type_enum AS ENUM (
    'call', 'email', 'sms', 'whatsapp', 'meeting', 
    'property_view', 'website_visit', 'note'
);

CREATE TYPE communication_channel AS ENUM (
    'phone', 'email', 'sms', 'whatsapp', 'in_person', 
    'video_call', 'website', 'social_media'
);

-- Índices
CREATE INDEX idx_interactions_lead ON lead_interactions(lead_id);
CREATE INDEX idx_interactions_user ON lead_interactions(user_id);
CREATE INDEX idx_interactions_type ON lead_interactions(interaction_type);
CREATE INDEX idx_interactions_date ON lead_interactions(created_at);
\`\`\`

### 4. Visitas

#### `visits`
\`\`\`sql
CREATE TABLE visits (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    
    -- Relacionamentos
    property_id UUID REFERENCES properties(id) ON DELETE CASCADE,
    lead_id UUID REFERENCES leads(id),
    agent_id UUID REFERENCES users(id) NOT NULL,
    
    -- Informações do cliente (caso não seja lead)
    client_name VARCHAR(200),
    client_email VARCHAR(255),
    client_phone VARCHAR(20),
    
    -- Agendamento
    scheduled_date DATE NOT NULL,
    scheduled_time TIME NOT NULL,
    end_time TIME,
    duration_minutes INTEGER DEFAULT 60,
    
    -- Status e tipo
    status visit_status DEFAULT 'scheduled',
    visit_type visit_type_enum DEFAULT 'showing',
    
    -- Notas
    notes TEXT,
    preparation_notes TEXT,
    
    -- Confirmação
    confirmed_by_client BOOLEAN DEFAULT false,
    confirmed_at TIMESTAMPTZ,
    reminder_sent BOOLEAN DEFAULT false,
    
    -- Resultado
    client_showed_up BOOLEAN,
    feedback_collected BOOLEAN DEFAULT false,
    
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TYPE visit_status AS ENUM (
    'scheduled', 'confirmed', 'in_progress', 'completed', 
    'cancelled', 'no_show', 'rescheduled'
);

CREATE TYPE visit_type_enum AS ENUM (
    'showing', 'inspection', 'evaluation', 'second_visit', 'final_visit'
);

-- Índices
CREATE INDEX idx_visits_property ON visits(property_id);
CREATE INDEX idx_visits_lead ON visits(lead_id);
CREATE INDEX idx_visits_agent ON visits(agent_id);
CREATE INDEX idx_visits_date ON visits(scheduled_date);
CREATE INDEX idx_visits_status ON visits(status);
CREATE INDEX idx_visits_upcoming ON visits(scheduled_date, scheduled_time) 
    WHERE status IN ('scheduled', 'confirmed');
\`\`\`

#### `visit_feedback`
\`\`\`sql
CREATE TABLE visit_feedback (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    visit_id UUID REFERENCES visits(id) ON DELETE CASCADE,
    
    -- Avaliação geral
    overall_rating INTEGER CHECK (overall_rating >= 1 AND overall_rating <= 5),
    
    -- Aspectos específicos
    location_rating INTEGER CHECK (location_rating >= 1 AND location_rating <= 5),
    property_condition_rating INTEGER CHECK (property_condition_rating >= 1 AND property_condition_rating <= 5),
    price_perception price_perception_enum,
    
    -- Interesse
    interest_level interest_level_enum NOT NULL,
    likely_to_purchase BOOLEAN,
    
    -- Comentários
    positive_aspects TEXT[],
    negative_aspects TEXT[],
    additional_comments TEXT,
    
    -- Próximos passos
    wants_second_visit BOOLEAN DEFAULT false,
    ready_for_proposal BOOLEAN DEFAULT false,
    
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TYPE price_perception_enum AS ENUM ('too_low', 'fair', 'too_high');
CREATE TYPE interest_level_enum AS ENUM ('not_interested', 'low', 'medium', 'high', 'very_high');

-- Índices
CREATE INDEX idx_visit_feedback_visit ON visit_feedback(visit_id);
CREATE INDEX idx_visit_feedback_interest ON visit_feedback(interest_level);
\`\`\`

### 5. Propostas e Contratos

#### `proposals`
\`\`\`sql
CREATE TABLE proposals (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    proposal_number VARCHAR(50) UNIQUE NOT NULL,
    
    -- Relacionamentos
    property_id UUID REFERENCES properties(id) ON DELETE CASCADE,
    lead_id UUID REFERENCES leads(id),
    agent_id UUID REFERENCES users(id) NOT NULL,
    
    -- Valores
    proposed_price DECIMAL(12,2) NOT NULL,
    original_price DECIMAL(12,2) NOT NULL,
    discount_amount DECIMAL(12,2) DEFAULT 0,
    discount_percentage DECIMAL(5,2) DEFAULT 0,
    
    -- Condições
    payment_method payment_method_enum,
    down_payment_amount DECIMAL(12,2),
    financing_amount DECIMAL(12,2),
    installments_count INTEGER,
    installment_amount DECIMAL(12,2),
    
    -- Prazos
    valid_until DATE NOT NULL,
    closing_date DATE,
    possession_date DATE,
    
    -- Status
    status proposal_status DEFAULT 'draft',
    
    -- Documentos
    proposal_document_url TEXT,
    signed_document_url TEXT,
    
    -- Notas
    terms_and_conditions TEXT,
    special_conditions TEXT,
    notes TEXT,
    
    -- Histórico
    sent_at TIMESTAMPTZ,
    viewed_at TIMESTAMPTZ,
    responded_at TIMESTAMPTZ,
    
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TYPE payment_method_enum AS ENUM (
    'cash', 'financing', 'mixed', 'installments', 'exchange'
);

CREATE TYPE proposal_status AS ENUM (
    'draft', 'sent', 'viewed', 'under_review', 'negotiating',
    'accepted', 'rejected', 'expired', 'withdrawn'
);

-- Índices
CREATE INDEX idx_proposals_number ON proposals(proposal_number);
CREATE INDEX idx_proposals_property ON proposals(property_id);
CREATE INDEX idx_proposals_lead ON proposals(lead_id);
CREATE INDEX idx_proposals_agent ON proposals(agent_id);
CREATE INDEX idx_proposals_status ON proposals(status);
CREATE INDEX idx_proposals_valid_until ON proposals(valid_until);
\`\`\`

#### `contracts`
\`\`\`sql
CREATE TABLE contracts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    contract_number VARCHAR(50) UNIQUE NOT NULL,
    
    -- Relacionamentos
    property_id UUID REFERENCES properties(id) ON DELETE CASCADE,
    proposal_id UUID REFERENCES proposals(id),
    lead_id UUID REFERENCES leads(id),
    agent_id UUID REFERENCES users(id) NOT NULL,
    
    -- Partes do contrato
    buyer_name VARCHAR(200) NOT NULL,
    buyer_document VARCHAR(50) NOT NULL,
    buyer_email VARCHAR(255),
    buyer_phone VARCHAR(20),
    buyer_address TEXT,
    
    seller_name VARCHAR(200) NOT NULL,
    seller_document VARCHAR(50) NOT NULL,
    seller_email VARCHAR(255),
    seller_phone VARCHAR(20),
    
    -- Valores financeiros
    sale_price DECIMAL(12,2) NOT NULL,
    down_payment DECIMAL(12,2),
    financing_amount DECIMAL(12,2),
    commission_percentage DECIMAL(5,2),
    commission_amount DECIMAL(12,2),
    
    -- Datas importantes
    signature_date DATE NOT NULL,
    closing_date DATE,
    possession_date DATE,
    registration_date DATE,
    
    -- Status e progresso
    status contract_status DEFAULT 'signed',
    progress_percentage INTEGER DEFAULT 0,
    
    -- Documentos
    contract_document_url TEXT,
    signed_contract_url TEXT,
    registration_document_url TEXT,
    
    -- Condições especiais
    special_conditions TEXT,
    payment_schedule JSONB,
    
    -- Observações
    notes TEXT,
    
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TYPE contract_status AS ENUM (
    'signed', 'pending_documents', 'pending_financing', 
    'pending_registration', 'completed', 'cancelled'
);

-- Índices
CREATE INDEX idx_contracts_number ON contracts(contract_number);
CREATE INDEX idx_contracts_property ON contracts(property_id);
CREATE INDEX idx_contracts_proposal ON contracts(proposal_id);
CREATE INDEX idx_contracts_lead ON contracts(lead_id);
CREATE INDEX idx_contracts_agent ON contracts(agent_id);
CREATE INDEX idx_contracts_status ON contracts(status);
CREATE INDEX idx_contracts_signature_date ON contracts(signature_date);
\`\`\`

### 6. Sistema de Comunicações

#### `email_templates`
\`\`\`sql
CREATE TABLE email_templates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    subject VARCHAR(255) NOT NULL,
    template_type template_type_enum NOT NULL,
    
    -- Conteúdo
    html_content TEXT NOT NULL,
    text_content TEXT,
    
    -- Variáveis disponíveis
    available_variables JSONB,
    
    -- Configurações
    is_active BOOLEAN DEFAULT true,
    is_system BOOLEAN DEFAULT false,
    
    -- Estatísticas
    usage_count INTEGER DEFAULT 0,
    
    -- Metadados
    description TEXT,
    tags TEXT[],
    
    created_by UUID REFERENCES users(id),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TYPE template_type_enum AS ENUM (
    'welcome_lead', 'visit_confirmation', 'visit_reminder', 
    'proposal_sent', 'contract_update', 'follow_up', 
    'newsletter', 'custom'
);

-- Índices
CREATE INDEX idx_email_templates_type ON email_templates(template_type);
CREATE INDEX idx_email_templates_active ON email_templates(is_active) WHERE is_active = true;
\`\`\`

#### `email_campaigns`
\`\`\`sql
CREATE TABLE email_campaigns (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    template_id UUID REFERENCES email_templates(id),
    
    -- Configurações
    subject VARCHAR(255) NOT NULL,
    sender_name VARCHAR(100),
    sender_email VARCHAR(255),
    
    -- Segmentação
    target_audience JSONB, -- Critérios de segmentação
    
    -- Agendamento
    scheduled_at TIMESTAMPTZ,
    sent_at TIMESTAMPTZ,
    
    -- Status
    status campaign_status DEFAULT 'draft',
    
    -- Estatísticas
    total_recipients INTEGER DEFAULT 0,
    sent_count INTEGER DEFAULT 0,
    delivered_count INTEGER DEFAULT 0,
    opened_count INTEGER DEFAULT 0,
    clicked_count INTEGER DEFAULT 0,
    bounced_count INTEGER DEFAULT 0,
    unsubscribed_count INTEGER DEFAULT 0,
    
    created_by UUID REFERENCES users(id),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TYPE campaign_status AS ENUM ('draft', 'scheduled', 'sending', 'sent', 'cancelled');

-- Índices
CREATE INDEX idx_campaigns_status ON email_campaigns(status);
CREATE INDEX idx_campaigns_scheduled ON email_campaigns(scheduled_at);
\`\`\`

#### `email_sends`
\`\`\`sql
CREATE TABLE email_sends (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    campaign_id UUID REFERENCES email_campaigns(id),
    template_id UUID REFERENCES email_templates(id),
    lead_id UUID REFERENCES leads(id),
    
    -- Destinatário
    recipient_email VARCHAR(255) NOT NULL,
    recipient_name VARCHAR(200),
    
    -- Conteúdo personalizado
    personalized_subject VARCHAR(255),
    personalized_content TEXT,
    
    -- Status de entrega
    status email_send_status DEFAULT 'pending',
    sent_at TIMESTAMPTZ,
    delivered_at TIMESTAMPTZ,
    opened_at TIMESTAMPTZ,
    clicked_at TIMESTAMPTZ,
    bounced_at TIMESTAMPTZ,
    
    -- Metadados
    message_id VARCHAR(255), -- ID do provedor de email
    bounce_reason TEXT,
    error_message TEXT,
    
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TYPE email_send_status AS ENUM (
    'pending', 'sent', 'delivered', 'opened', 'clicked', 
    'bounced', 'failed', 'unsubscribed'
);

-- Índices
CREATE INDEX idx_email_sends_campaign ON email_sends(campaign_id);
CREATE INDEX idx_email_sends_lead ON email_sends(lead_id);
CREATE INDEX idx_email_sends_status ON email_sends(status);
CREATE INDEX idx_email_sends_recipient ON email_sends(recipient_email);
\`\`\`

### 7. Auditoria e Logs

#### `audit_logs`
\`\`\`sql
CREATE TABLE audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    
    -- Quem fez a ação
    user_id UUID REFERENCES users(id),
    user_email VARCHAR(255),
    
    -- O que foi feito
    action audit_action NOT NULL,
    entity_type VARCHAR(100) NOT NULL,
    entity_id UUID,
    
    -- Detalhes da mudança
    old_values JSONB,
    new_values JSONB,
    changes JSONB,
    
    -- Contexto
    ip_address INET,
    user_agent TEXT,
    request_id VARCHAR(100),
    
    -- Metadados
    description TEXT,
    severity log_severity DEFAULT 'info',
    
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TYPE audit_action AS ENUM (
    'create', 'update', 'delete', 'login', 'logout', 
    'view', 'export', 'import', 'send_email', 'call'
);

CREATE TYPE log_severity AS ENUM ('debug', 'info', 'warning', 'error', 'critical');

-- Índices
CREATE INDEX idx_audit_logs_user ON audit_logs(user_id);
CREATE INDEX idx_audit_logs_action ON audit_logs(action);
CREATE INDEX idx_audit_logs_entity ON audit_logs(entity_type, entity_id);
CREATE INDEX idx_audit_logs_date ON audit_logs(created_at);
CREATE INDEX idx_audit_logs_severity ON audit_logs(severity);
\`\`\`

### 8. Configurações do Sistema

#### `system_settings`
\`\`\`sql
CREATE TABLE system_settings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    key VARCHAR(100) UNIQUE NOT NULL,
    value JSONB NOT NULL,
    description TEXT,
    category VARCHAR(50),
    is_public BOOLEAN DEFAULT false,
    updated_by UUID REFERENCES users(id),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Índices
CREATE INDEX idx_system_settings_key ON system_settings(key);
CREATE INDEX idx_system_settings_category ON system_settings(category);
CREATE INDEX idx_system_settings_public ON system_settings(is_public) WHERE is_public = true;
\`\`\`

## Views e Funções Úteis

### View: Estatísticas de Propriedades
\`\`\`sql
CREATE VIEW property_stats AS
SELECT 
    p.id,
    p.title,
    p.price,
    p.status,
    COUNT(DISTINCT l.id) as leads_count,
    COUNT(DISTINCT v.id) as visits_count,
    COUNT(DISTINCT pr.id) as proposals_count,
    COUNT(DISTINCT c.id) as contracts_count,
    p.views_count,
    p.created_at
FROM properties p
LEFT JOIN leads l ON l.interested_property_id = p.id
LEFT JOIN visits v ON v.property_id = p.id
LEFT JOIN proposals pr ON pr.property_id = p.id
LEFT JOIN contracts c ON c.property_id = p.id
GROUP BY p.id;
\`\`\`

### View: Pipeline de Vendas
\`\`\`sql
CREATE VIEW sales_pipeline AS
SELECT 
    l.status,
    COUNT(*) as count,
    AVG(l.score) as avg_score,
    COUNT(CASE WHEN l.created_at >= NOW() - INTERVAL '30 days' THEN 1 END) as new_this_month
FROM leads l
WHERE l.status != 'lost'
GROUP BY l.status
ORDER BY 
    CASE l.status
        WHEN 'new' THEN 1
        WHEN 'contacted' THEN 2
        WHEN 'qualified' THEN 3
        WHEN 'proposal_sent' THEN 4
        WHEN 'negotiating' THEN 5
        WHEN 'converted' THEN 6
    END;
\`\`\`

### Função: Calcular Score do Lead
\`\`\`sql
CREATE OR REPLACE FUNCTION calculate_lead_score(lead_id UUID)
RETURNS INTEGER AS $$
DECLARE
    score INTEGER := 0;
    lead_record leads%ROWTYPE;
    interaction_count INTEGER;
    visit_count INTEGER;
BEGIN
    SELECT * INTO lead_record FROM leads WHERE id = lead_id;
    
    -- Score base por fonte
    CASE lead_record.source
        WHEN 'referral' THEN score := score + 30;
        WHEN 'website' THEN score := score + 20;
        WHEN 'facebook' THEN score := score + 15;
        WHEN 'google' THEN score := score + 25;
        ELSE score := score + 10;
    END CASE;
    
    -- Score por orçamento definido
    IF lead_record.max_price IS NOT NULL THEN
        score := score + 20;
    END IF;
    
    -- Score por interações
    SELECT COUNT(*) INTO interaction_count 
    FROM lead_interactions 
    WHERE lead_id = lead_record.id;
    score := score + (interaction_count * 5);
    
    -- Score por visitas
    SELECT COUNT(*) INTO visit_count 
    FROM visits 
    WHERE lead_id = lead_record.id;
    score := score + (visit_count * 15);
    
    -- Limitar score entre 0 e 100
    score := GREATEST(0, LEAST(100, score));
    
    RETURN score;
END;
$$ LANGUAGE plpgsql;
\`\`\`

## Triggers e Automações

### Trigger: Atualizar Score do Lead
\`\`\`sql
CREATE OR REPLACE FUNCTION update_lead_score_trigger()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE leads 
    SET score = calculate_lead_score(NEW.lead_id),
        updated_at = NOW()
    WHERE id = NEW.lead_id;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_lead_score
    AFTER INSERT OR UPDATE ON lead_interactions
    FOR EACH ROW
    EXECUTE FUNCTION update_lead_score_trigger();
\`\`\`

### Trigger: Log de Auditoria
\`\`\`sql
CREATE OR REPLACE FUNCTION audit_trigger()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO audit_logs (
        user_id,
        action,
        entity_type,
        entity_id,
        old_values,
        new_values
    ) VALUES (
        current_setting('app.current_user_id', true)::UUID,
        TG_OP::audit_action,
        TG_TABLE_NAME,
        COALESCE(NEW.id, OLD.id),
        CASE WHEN TG_OP = 'DELETE' THEN to_jsonb(OLD) ELSE NULL END,
        CASE WHEN TG_OP = 'INSERT' THEN to_jsonb(NEW) 
             WHEN TG_OP = 'UPDATE' THEN to_jsonb(NEW) 
             ELSE NULL END
    );
    
    RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql;

-- Aplicar trigger nas tabelas principais
CREATE TRIGGER audit_properties AFTER INSERT OR UPDATE OR DELETE ON properties
    FOR EACH ROW EXECUTE FUNCTION audit_trigger();

CREATE TRIGGER audit_leads AFTER INSERT OR UPDATE OR DELETE ON leads
    FOR EACH ROW EXECUTE FUNCTION audit_trigger();
\`\`\`

## Políticas de Segurança (RLS)

### Row Level Security para Leads
\`\`\`sql
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

-- Agentes só veem seus próprios leads
CREATE POLICY leads_agent_policy ON leads
    FOR ALL TO authenticated
    USING (assigned_to = auth.uid() OR auth.jwt() ->> 'role' IN ('admin', 'manager'));

-- Managers veem todos os leads da empresa
CREATE POLICY leads_manager_policy ON leads
    FOR ALL TO authenticated
    USING (auth.jwt() ->> 'role' IN ('admin', 'manager'));
\`\`\`

## Índices de Performance

### Índices Compostos
\`\`\`sql
-- Busca de propriedades por filtros
CREATE INDEX idx_properties_search ON properties(
    property_type, transaction_type, city, price, bedrooms
) WHERE is_published = true;

-- Leads por agente e status
CREATE INDEX idx_leads_agent_status ON leads(assigned_to, status, created_at);

-- Visitas por data e agente
CREATE INDEX idx_visits_agent_date ON visits(agent_id, scheduled_date, status);
\`\`\`

### Índices Parciais
\`\`\`sql
-- Apenas propriedades ativas
CREATE INDEX idx_properties_active ON properties(created_at DESC) 
WHERE status = 'available' AND is_published = true;

-- Leads que precisam de follow-up
CREATE INDEX idx_leads_follow_up ON leads(next_follow_up_date, assigned_to) 
WHERE next_follow_up_date IS NOT NULL AND status NOT IN ('converted', 'lost');
\`\`\`

Esta estrutura de banco de dados suporta todas as funcionalidades da plataforma CRM imobiliária com performance otimizada e integridade referencial.
