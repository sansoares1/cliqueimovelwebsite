-- Database Schema Verification Script
-- Verifies that all required tables, columns, indexes, and constraints exist

\echo '🔍 Database Schema Verification'
\echo ''

-- Check if required extensions are installed
\echo '📋 Checking Extensions:'
SELECT 
  CASE 
    WHEN EXISTS (SELECT 1 FROM pg_extension WHERE extname = 'postgis') 
    THEN '✅ PostGIS extension installed'
    ELSE '❌ PostGIS extension missing'
  END as postgis_status;

SELECT 
  CASE 
    WHEN EXISTS (SELECT 1 FROM pg_extension WHERE extname = 'uuid-ossp') 
    THEN '✅ UUID extension installed'
    ELSE '❌ UUID extension missing'
  END as uuid_status;

\echo ''

-- Check core tables exist
\echo '📋 Checking Core Tables:'
DO $$
DECLARE
  table_name TEXT;
  table_exists BOOLEAN;
  required_tables TEXT[] := ARRAY[
    'companies',
    'properties', 
    'property_units',
    'leads',
    'favorites',
    'visits',
    'users'
  ];
BEGIN
  FOREACH table_name IN ARRAY required_tables
  LOOP
    SELECT EXISTS (
      SELECT 1 FROM information_schema.tables 
      WHERE table_schema = 'public' 
      AND table_name = table_name
    ) INTO table_exists;
    
    IF table_exists THEN
      RAISE NOTICE '✅ Table % exists', table_name;
    ELSE
      RAISE NOTICE '❌ Table % missing', table_name;
    END IF;
  END LOOP;
END $$;

\echo ''

-- Check table structures
\echo '📋 Checking Table Structures:'

-- Companies table structure
SELECT 
  CASE 
    WHEN COUNT(*) >= 10 
    THEN '✅ Companies table has required columns'
    ELSE '❌ Companies table missing columns'
  END as companies_structure
FROM information_schema.columns 
WHERE table_name = 'companies' 
AND column_name IN ('id', 'name', 'slug', 'domain', 'logo_url', 'primary_color', 'secondary_color', 'contact_email', 'settings', 'is_active');

-- Properties table structure  
SELECT 
  CASE 
    WHEN COUNT(*) >= 20 
    THEN '✅ Properties table has required columns'
    ELSE '❌ Properties table missing columns'
  END as properties_structure
FROM information_schema.columns 
WHERE table_name = 'properties' 
AND column_name IN ('id', 'company_id', 'title', 'description', 'property_type', 'status', 'price', 'bedrooms', 'bathrooms', 'location', 'search_vector', 'is_published');

-- Favorites table structure
SELECT 
  CASE 
    WHEN COUNT(*) >= 5 
    THEN '✅ Favorites table has required columns'
    ELSE '❌ Favorites table missing columns'
  END as favorites_structure
FROM information_schema.columns 
WHERE table_name = 'favorites' 
AND column_name IN ('id', 'company_id', 'property_id', 'user_id', 'anon_session');

\echo ''

-- Check enum types
\echo '📋 Checking Enum Types:'
SELECT 
  CASE 
    WHEN EXISTS (SELECT 1 FROM pg_type WHERE typname = 'property_type_enum') 
    THEN '✅ property_type_enum exists'
    ELSE '❌ property_type_enum missing'
  END as property_type_enum;

SELECT 
  CASE 
    WHEN EXISTS (SELECT 1 FROM pg_type WHERE typname = 'property_status_enum') 
    THEN '✅ property_status_enum exists'
    ELSE '❌ property_status_enum missing'
  END as property_status_enum;

SELECT 
  CASE 
    WHEN EXISTS (SELECT 1 FROM pg_type WHERE typname = 'lead_status_enum') 
    THEN '✅ lead_status_enum exists'
    ELSE '❌ lead_status_enum missing'
  END as lead_status_enum;

\echo ''

-- Check primary keys
\echo '📋 Checking Primary Keys:'
SELECT 
  t.table_name,
  CASE 
    WHEN c.constraint_name IS NOT NULL 
    THEN '✅ Has primary key'
    ELSE '❌ Missing primary key'
  END as pk_status
FROM (
  VALUES 
    ('companies'),
    ('properties'),
    ('property_units'),
    ('leads'),
    ('favorites'),
    ('visits'),
    ('users')
) AS t(table_name)
LEFT JOIN information_schema.table_constraints c 
  ON c.table_name = t.table_name 
  AND c.constraint_type = 'PRIMARY KEY'
ORDER BY t.table_name;

\echo ''

-- Check foreign keys
\echo '📋 Checking Foreign Key Constraints:'
SELECT 
  COUNT(*) as foreign_key_count,
  CASE 
    WHEN COUNT(*) >= 8 
    THEN '✅ Sufficient foreign key constraints'
    ELSE '❌ Missing foreign key constraints'
  END as fk_status
FROM information_schema.table_constraints 
WHERE constraint_type = 'FOREIGN KEY'
AND table_schema = 'public';

\echo ''

-- Check functions exist
\echo '📋 Checking Functions:'
SELECT 
  CASE 
    WHEN EXISTS (SELECT 1 FROM pg_proc WHERE proname = 'update_search_vector') 
    THEN '✅ update_search_vector function exists'
    ELSE '❌ update_search_vector function missing'
  END as search_vector_function;

SELECT 
  CASE 
    WHEN EXISTS (SELECT 1 FROM pg_proc WHERE proname = 'update_location_from_coordinates') 
    THEN '✅ update_location_from_coordinates function exists'
    ELSE '❌ update_location_from_coordinates function missing'
  END as location_function;

\echo ''

-- Check triggers exist
\echo '📋 Checking Triggers:'
SELECT 
  COUNT(*) as trigger_count,
  CASE 
    WHEN COUNT(*) >= 3 
    THEN '✅ Required triggers exist'
    ELSE '❌ Missing triggers'
  END as trigger_status
FROM information_schema.triggers 
WHERE trigger_schema = 'public'
AND trigger_name LIKE '%search_vector%' 
   OR trigger_name LIKE '%location%' 
   OR trigger_name LIKE '%updated_at%';

\echo ''

-- Check views exist
\echo '📋 Checking Views:'
SELECT 
  CASE 
    WHEN EXISTS (SELECT 1 FROM information_schema.views WHERE table_name = 'property_search') 
    THEN '✅ property_search view exists'
    ELSE '❌ property_search view missing'
  END as property_search_view;

\echo ''
\echo '✅ Database schema verification completed'
