-- Database Index Verification Script
-- Checks for performance-critical indexes

\echo '⚡ Database Index Verification'
\echo ''

-- Check GIN indexes for full-text search
\echo '📋 Checking Full-Text Search Indexes:'
SELECT 
  schemaname,
  tablename,
  indexname,
  CASE 
    WHEN indexdef LIKE '%gin%' AND indexdef LIKE '%search_vector%'
    THEN '✅ GIN index on search_vector exists'
    ELSE '❌ GIN index missing or incorrect'
  END as gin_status
FROM pg_indexes 
WHERE schemaname = 'public' 
AND tablename = 'properties'
AND indexdef LIKE '%search_vector%';

\echo ''

-- Check GIST indexes for geospatial queries
\echo '📋 Checking Geospatial Indexes:'
SELECT 
  schemaname,
  tablename,
  indexname,
  CASE 
    WHEN indexdef LIKE '%gist%' AND indexdef LIKE '%location%'
    THEN '✅ GIST index on location exists'
    ELSE '❌ GIST index missing or incorrect'
  END as gist_status
FROM pg_indexes 
WHERE schemaname = 'public' 
AND tablename = 'properties'
AND indexdef LIKE '%location%';

\echo ''

-- Check compound indexes for filtering
\echo '📋 Checking Compound Indexes:'

-- Properties filtering index
SELECT 
  CASE 
    WHEN EXISTS (
      SELECT 1 FROM pg_indexes 
      WHERE schemaname = 'public' 
      AND tablename = 'properties'
      AND indexdef LIKE '%company_id%'
      AND indexdef LIKE '%is_published%'
    )
    THEN '✅ Properties filtering index exists'
    ELSE '❌ Properties filtering index missing'
  END as properties_filter_index;

-- Leads management index
SELECT 
  CASE 
    WHEN EXISTS (
      SELECT 1 FROM pg_indexes 
      WHERE schemaname = 'public' 
      AND tablename = 'leads'
      AND indexdef LIKE '%company_id%'
      AND indexdef LIKE '%status%'
    )
    THEN '✅ Leads management index exists'
    ELSE '❌ Leads management index missing'
  END as leads_index;

\echo ''

-- Check unique indexes for favorites
\echo '📋 Checking Favorites Unique Indexes:'

-- User favorites unique index
SELECT 
  CASE 
    WHEN EXISTS (
      SELECT 1 FROM pg_indexes 
      WHERE schemaname = 'public' 
      AND tablename = 'favorites'
      AND indexdef LIKE '%UNIQUE%'
      AND indexdef LIKE '%user_id%'
      AND indexdef LIKE '%company_id%'
      AND indexdef LIKE '%property_id%'
    )
    THEN '✅ User favorites unique index exists'
    ELSE '❌ User favorites unique index missing'
  END as user_favorites_index;

-- Anonymous favorites unique index
SELECT 
  CASE 
    WHEN EXISTS (
      SELECT 1 FROM pg_indexes 
      WHERE schemaname = 'public' 
      AND tablename = 'favorites'
      AND indexdef LIKE '%UNIQUE%'
      AND indexdef LIKE '%anon_session%'
      AND indexdef LIKE '%company_id%'
      AND indexdef LIKE '%property_id%'
    )
    THEN '✅ Anonymous favorites unique index exists'
    ELSE '❌ Anonymous favorites unique index missing'
  END as anon_favorites_index;

\echo ''

-- Check foreign key indexes
\echo '📋 Checking Foreign Key Indexes:'
SELECT 
  t.table_name,
  t.column_name,
  CASE 
    WHEN i.indexname IS NOT NULL 
    THEN '✅ Indexed'
    ELSE '⚠️  Not indexed'
  END as index_status
FROM (
  SELECT 
    kcu.table_name,
    kcu.column_name
  FROM information_schema.key_column_usage kcu
  JOIN information_schema.table_constraints tc 
    ON kcu.constraint_name = tc.constraint_name
  WHERE tc.constraint_type = 'FOREIGN KEY'
  AND kcu.table_schema = 'public'
) t
LEFT JOIN (
  SELECT DISTINCT
    t.relname as table_name,
    a.attname as column_name,
    i.relname as indexname
  FROM pg_class t
  JOIN pg_index ix ON t.oid = ix.indrelid
  JOIN pg_class i ON i.oid = ix.indexrelid
  JOIN pg_attribute a ON a.attrelid = t.oid AND a.attnum = ANY(ix.indkey)
  WHERE t.relkind = 'r'
  AND t.relnamespace = (SELECT oid FROM pg_namespace WHERE nspname = 'public')
) i ON t.table_name = i.table_name AND t.column_name = i.column_name
ORDER BY t.table_name, t.column_name;

\echo ''

-- Index size and usage statistics
\echo '📋 Index Size Analysis:'
SELECT 
  schemaname,
  tablename,
  indexname,
  pg_size_pretty(pg_relation_size(indexrelid)) as index_size,
  CASE 
    WHEN pg_relation_size(indexrelid) > 10485760 -- 10MB
    THEN '⚠️  Large index'
    ELSE '✅ Normal size'
  END as size_status
FROM pg_stat_user_indexes 
WHERE schemaname = 'public'
ORDER BY pg_relation_size(indexrelid) DESC
LIMIT 10;

\echo ''

-- Check for missing indexes on commonly queried columns
\echo '📋 Checking Common Query Indexes:'

-- Check for indexes on timestamp columns
SELECT 
  table_name,
  column_name,
  CASE 
    WHEN EXISTS (
      SELECT 1 FROM pg_indexes 
      WHERE tablename = c.table_name 
      AND indexdef LIKE '%' || c.column_name || '%'
    )
    THEN '✅ Indexed'
    ELSE '⚠️  Consider indexing'
  END as timestamp_index_status
FROM information_schema.columns c
WHERE c.table_schema = 'public'
AND c.data_type LIKE '%timestamp%'
AND c.table_name IN ('properties', 'leads', 'visits', 'favorites')
ORDER BY c.table_name, c.column_name;

\echo ''

-- Summary
SELECT 
  COUNT(*) as total_indexes,
  COUNT(CASE WHEN indexdef LIKE '%UNIQUE%' THEN 1 END) as unique_indexes,
  COUNT(CASE WHEN indexdef LIKE '%gin%' THEN 1 END) as gin_indexes,
  COUNT(CASE WHEN indexdef LIKE '%gist%' THEN 1 END) as gist_indexes,
  CASE 
    WHEN COUNT(*) >= 15 
    THEN '✅ Good index coverage'
    ELSE '⚠️  Consider more indexes'
  END as coverage_status
FROM pg_indexes 
WHERE schemaname = 'public';

\echo ''
\echo '✅ Index verification completed'
