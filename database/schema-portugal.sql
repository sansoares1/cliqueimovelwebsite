-- Portuguese Real Estate Database Schema
-- Adapted for Portuguese market with proper address structure, IMI tax, and energy certificates

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Portuguese Districts Table
CREATE TABLE distritos (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL UNIQUE,
    code VARCHAR(2) NOT NULL UNIQUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Portuguese Municipalities (Concelhos) Table
CREATE TABLE concelhos (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL,
    distrito_id UUID REFERENCES distritos(id),
    postal_code_prefix VARCHAR(4), -- First 4 digits of postal code
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(name, distrito_id)
);

-- Portuguese Parishes (Freguesias) Table
CREATE TABLE freguesias (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL,
    concelho_id UUID REFERENCES concelhos(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Properties Table (Portuguese Market)
CREATE TABLE properties (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(200) NOT NULL,
    description TEXT,
    property_type VARCHAR(50) NOT NULL, -- apartamento, moradia, penthouse, terreno, comercial, escritorio
    purpose VARCHAR(20) NOT NULL, -- venda, arrendamento, ambos
    
    -- Pricing (in EUR)
    sale_price DECIMAL(12, 2),
    rent_price DECIMAL(10, 2), -- Monthly rent
    
    -- Portuguese Address
    street VARCHAR(200) NOT NULL,
    number VARCHAR(20) NOT NULL,
    complement VARCHAR(100), -- Floor, door, etc.
    freguesia_id UUID REFERENCES freguesias(id),
    concelho_id UUID REFERENCES concelhos(id) NOT NULL,
    distrito_id UUID REFERENCES distritos(id) NOT NULL,
    postal_code VARCHAR(8) NOT NULL, -- 0000-000 format
    
    -- Property Details
    area_total DECIMAL(10, 2), -- Total area in m²
    area_useful DECIMAL(10, 2), -- Useful area in m²
    bedrooms INTEGER,
    bathrooms INTEGER,
    parking_spaces INTEGER,
    year_built INTEGER,
    
    -- Portuguese Specific
    energy_certificate VARCHAR(2), -- A+, A, B, B-, C, D, E, F
    imi_annual DECIMAL(10, 2), -- Annual IMI tax
    condominium_fee DECIMAL(8, 2), -- Monthly condominium fee
    
    -- Status
    status VARCHAR(20) DEFAULT 'disponivel', -- disponivel, vendido, reservado, arrendado
    featured BOOLEAN DEFAULT FALSE,
    published BOOLEAN DEFAULT TRUE,
    
    -- Location
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    
    -- Metadata
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    created_by UUID REFERENCES users(id),
    
    -- Indexes
    CONSTRAINT valid_energy_cert CHECK (energy_certificate IN ('A+', 'A', 'B', 'B-', 'C', 'D', 'E', 'F')),
    CONSTRAINT valid_status CHECK (status IN ('disponivel', 'vendido', 'reservado', 'arrendado')),
    CONSTRAINT valid_purpose CHECK (purpose IN ('venda', 'arrendamento', 'ambos'))
);

-- Property Images
CREATE TABLE property_images (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    property_id UUID REFERENCES properties(id) ON DELETE CASCADE,
    url TEXT NOT NULL,
    caption VARCHAR(200),
    display_order INTEGER DEFAULT 0,
    is_primary BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Property Amenities
CREATE TABLE amenities (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL,
    icon VARCHAR(50),
    category VARCHAR(50), -- lazer, fitness, seguranca, etc.
    active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE property_amenities (
    property_id UUID REFERENCES properties(id) ON DELETE CASCADE,
    amenity_id UUID REFERENCES amenities(id) ON DELETE CASCADE,
    PRIMARY KEY (property_id, amenity_id)
);

-- Developments (Lançamentos)
CREATE TABLE developments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(200) NOT NULL,
    developer VARCHAR(200) NOT NULL,
    description TEXT,
    
    -- Location
    concelho_id UUID REFERENCES concelhos(id) NOT NULL,
    distrito_id UUID REFERENCES distritos(id) NOT NULL,
    address TEXT,
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    
    -- Timeline
    launch_date DATE,
    delivery_date DATE,
    
    -- Units
    total_units INTEGER NOT NULL,
    sold_units INTEGER DEFAULT 0,
    available_units INTEGER,
    
    -- Pricing
    price_min DECIMAL(12, 2),
    price_max DECIMAL(12, 2),
    
    -- Status
    status VARCHAR(20) DEFAULT 'pre-lancamento', -- pre-lancamento, lancamento, em-construcao, entregue
    featured BOOLEAN DEFAULT FALSE,
    published BOOLEAN DEFAULT TRUE,
    
    -- Metadata
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    created_by UUID REFERENCES users(id),
    
    CONSTRAINT valid_dev_status CHECK (status IN ('pre-lancamento', 'lancamento', 'em-construcao', 'entregue'))
);

-- Development Units
CREATE TABLE development_units (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    development_id UUID REFERENCES developments(id) ON DELETE CASCADE,
    unit_number VARCHAR(20),
    typology VARCHAR(20), -- T0, T1, T2, T3, T4, T5
    area_total DECIMAL(10, 2),
    area_useful DECIMAL(10, 2),
    bedrooms INTEGER,
    bathrooms INTEGER,
    parking_spaces INTEGER,
    price DECIMAL(12, 2),
    energy_certificate VARCHAR(2),
    status VARCHAR(20) DEFAULT 'disponivel',
    floor INTEGER,
    orientation VARCHAR(50), -- Norte, Sul, Este, Oeste, Nascente, Poente
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    
    CONSTRAINT valid_unit_status CHECK (status IN ('disponivel', 'reservado', 'vendido'))
);

-- Indexes for performance
CREATE INDEX idx_properties_concelho ON properties(concelho_id);
CREATE INDEX idx_properties_distrito ON properties(distrito_id);
CREATE INDEX idx_properties_status ON properties(status);
CREATE INDEX idx_properties_purpose ON properties(purpose);
CREATE INDEX idx_properties_price ON properties(sale_price);
CREATE INDEX idx_properties_location ON properties USING GIST(ll_to_earth(latitude, longitude));
CREATE INDEX idx_properties_energy ON properties(energy_certificate);

CREATE INDEX idx_developments_concelho ON developments(concelho_id);
CREATE INDEX idx_developments_distrito ON developments(distrito_id);
CREATE INDEX idx_developments_status ON developments(status);
CREATE INDEX idx_developments_location ON developments USING GIST(ll_to_earth(latitude, longitude));

-- Triggers for updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_properties_updated_at BEFORE UPDATE ON properties
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_developments_updated_at BEFORE UPDATE ON developments
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Seed Portuguese Districts
INSERT INTO distritos (name, code) VALUES
    ('Aveiro', '01'),
    ('Beja', '02'),
    ('Braga', '03'),
    ('Bragança', '04'),
    ('Castelo Branco', '05'),
    ('Coimbra', '06'),
    ('Évora', '07'),
    ('Faro', '08'),
    ('Guarda', '09'),
    ('Leiria', '10'),
    ('Lisboa', '11'),
    ('Portalegre', '12'),
    ('Porto', '13'),
    ('Santarém', '14'),
    ('Setúbal', '15'),
    ('Viana do Castelo', '16'),
    ('Vila Real', '17'),
    ('Viseu', '18');

-- Seed Lisboa Concelhos
INSERT INTO concelhos (name, distrito_id, postal_code_prefix)
SELECT 'Lisboa', id, '1000' FROM distritos WHERE name = 'Lisboa'
UNION ALL
SELECT 'Cascais', id, '2750' FROM distritos WHERE name = 'Lisboa'
UNION ALL
SELECT 'Oeiras', id, '2780' FROM distritos WHERE name = 'Lisboa'
UNION ALL
SELECT 'Sintra', id, '2710' FROM distritos WHERE name = 'Lisboa'
UNION ALL
SELECT 'Amadora', id, '2700' FROM distritos WHERE name = 'Lisboa'
UNION ALL
SELECT 'Loures', id, '2670' FROM distritos WHERE name = 'Lisboa'
UNION ALL
SELECT 'Odivelas', id, '2675' FROM distritos WHERE name = 'Lisboa';

-- Seed Porto Concelhos
INSERT INTO concelhos (name, distrito_id, postal_code_prefix)
SELECT 'Porto', id, '4000' FROM distritos WHERE name = 'Porto'
UNION ALL
SELECT 'Vila Nova de Gaia', id, '4400' FROM distritos WHERE name = 'Porto'
UNION ALL
SELECT 'Matosinhos', id, '4450' FROM distritos WHERE name = 'Porto'
UNION ALL
SELECT 'Gondomar', id, '4420' FROM distritos WHERE name = 'Porto'
UNION ALL
SELECT 'Maia', id, '4470' FROM distritos WHERE name = 'Porto'
UNION ALL
SELECT 'Valongo', id, '4440' FROM distritos WHERE name = 'Porto';

-- Seed Common Amenities
INSERT INTO amenities (name, icon, category) VALUES
    ('Piscina', '🏊', 'Lazer'),
    ('Ginásio', '💪', 'Fitness'),
    ('Parque Infantil', '🎪', 'Infantil'),
    ('Campo de Ténis', '🎾', 'Desporto'),
    ('Sauna', '🧖', 'Bem-estar'),
    ('Churrasqueira', '🍖', 'Lazer'),
    ('Salão de Festas', '🎉', 'Eventos'),
    ('Coworking', '💻', 'Trabalho'),
    ('Pet Place', '🐕', 'Animais'),
    ('Bicicletário', '🚲', 'Mobilidade'),
    ('Terraço', '🏙️', 'Lazer'),
    ('Portaria 24h', '🛡️', 'Segurança'),
    ('Elevador', '🛗', 'Comodidade'),
    ('Ar Condicionado', '❄️', 'Conforto'),
    ('Garagem', '🚗', 'Estacionamento'),
    ('Jardim', '🌳', 'Exterior'),
    ('Vista Mar', '🌊', 'Vista'),
    ('Vista Cidade', '🏙️', 'Vista');
