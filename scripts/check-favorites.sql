-- Favorites System Verification Script
-- Tests favorites constraints and functionality

\echo '❤️  Favorites System Verification'
\echo ''

-- Check favorites table structure
\echo '📋 Checking Favorites Table Structure:'
SELECT 
  column_name,
  data_type,
  is_nullable,
  column_default,
  CASE 
    WHEN column_name IN ('id', 'company_id', 'property_id', 'user_id', 'anon_session', 'created_at')
    THEN '✅ Required column exists'
    ELSE '⚠️  Additional column'
  END as column_status
FROM information_schema.columns 
WHERE table_name = 'favorites' 
AND table_schema = 'public'
ORDER BY ordinal_position;

\echo ''

-- Check unique constraints
\echo '📋 Checking Unique Constraints:'

-- User favorites unique constraint
SELECT 
  CASE 
    WHEN EXISTS (
      SELECT 1 FROM pg_constraint c
      JOIN pg_class t ON c.conrelid = t.oid
      WHERE t.relname = 'favorites'
      AND c.contype = 'u'
      AND c.conname LIKE '%user%'
    )
    THEN '✅ User favorites unique constraint exists'
    ELSE '❌ User favorites unique constraint missing'
  END as user_unique_constraint;

-- Anonymous favorites unique constraint  
SELECT 
  CASE 
    WHEN EXISTS (
      SELECT 1 FROM pg_constraint c
      JOIN pg_class t ON c.conrelid = t.oid
      WHERE t.relname = 'favorites'
      AND c.contype = 'u'
      AND c.conname LIKE '%anon%'
    )
    THEN '✅ Anonymous favorites unique constraint exists'
    ELSE '❌ Anonymous favorites unique constraint missing'
  END as anon_unique_constraint;

\echo ''

-- Check check constraints
\echo '📋 Checking Check Constraints:'
SELECT 
  conname as constraint_name,
  pg_get_constraintdef(oid) as constraint_definition,
  CASE 
    WHEN pg_get_constraintdef(oid) LIKE '%user_i` as constraint_definition,
  CASE 
    WHEN pg_get_constraintdef(oid) LIKE '%user_id%' OR pg_get_constraintdef(oid) LIKE '%anon_session%'
    THEN '✅ User/session check constraint exists'
    ELSE '⚠️  Other constraint'
  END as constraint_status
FROM pg_constraint c
JOIN pg_class t ON c.conrelid = t.oid
WHERE t.relname = 'favorites'
AND c.contype = 'c'
ORDER BY conname;

\echo ''

-- Test favorites functionality with sample data
\echo '📋 Testing Favorites Functionality:'

-- Ensure test companies exist
INSERT INTO companies (name, slug, is_active) 
VALUES ('Test Company', 'test-company', true)
ON CONFLICT (slug) DO NOTHING;

-- Get test company ID
\set test_company_id (SELECT id FROM companies WHERE slug = 'test-company' LIMIT 1)

-- Ensure test property exists
INSERT INTO properties (company_id, title, property_type, is_published) 
VALUES (:test_company_id, 'Test Property for Favorites', 'apartment', true)
ON CONFLICT DO NOTHING;

-- Get test property ID
\set test_property_id (SELECT id FROM properties WHERE company_id = :test_company_id AND title = 'Test Property for Favorites' LIMIT 1)

-- Test user favorite insertion
BEGIN;
  INSERT INTO favorites (company_id, property_id, user_id) 
  VALUES (:test_company_id, :test_property_id, 'test-user-123');
  
  SELECT 
    CASE 
      WHEN COUNT(*) = 1 
      THEN '✅ User favorite insertion works'
      ELSE '❌ User favorite insertion failed'
    END as user_insert_test
  FROM favorites 
  WHERE company_id = :test_company_id 
  AND property_id = :test_property_id 
  AND user_id = 'test-user-123';
ROLLBACK;

-- Test anonymous favorite insertion
BEGIN;
  INSERT INTO favorites (company_id, property_id, anon_session) 
  VALUES (:test_company_id, :test_property_id, 'test-session-456');
  
  SELECT 
    CASE 
      WHEN COUNT(*) = 1 
      THEN '✅ Anonymous favorite insertion works'
      ELSE '❌ Anonymous favorite insertion failed'
    END as anon_insert_test
  FROM favorites 
  WHERE company_id = :test_company_id 
  AND property_id = :test_property_id 
  AND anon_session = 'test-session-456';
ROLLBACK;

-- Test duplicate prevention
BEGIN;
  -- Insert first favorite
  INSERT INTO favorites (company_id, property_id, user_id) 
  VALUES (:test_company_id, :test_property_id, 'test-user-duplicate');
  
  -- Try to insert duplicate (should fail)
  DO $$
  BEGIN
    BEGIN
      INSERT INTO favorites (company_id, property_id, user_id) 
      VALUES (1, 1, 'test-user-duplicate');
      RAISE NOTICE '❌ Duplicate prevention failed';
    EXCEPTION 
      WHEN unique_violation THEN
        RAISE NOTICE '✅ Duplicate prevention works';
    END;
  END $$;
ROLLBACK;

\echo ''

-- Test constraint violations
\echo '📋 Testing Constraint Violations:'

-- Test both user_id and anon_session (should fail if check constraint exists)
BEGIN;
  DO $$
  BEGIN
    BEGIN
      INSERT INTO favorites (company_id, property_id, user_id, anon_session) 
      VALUES (:test_company_id, :test_property_id, 'test-user', 'test-session');
      RAISE NOTICE '❌ Check constraint missing - both user_id and anon_session allowed';
    EXCEPTION 
      WHEN check_violation THEN
        RAISE NOTICE '✅ Check constraint works - prevents both user_id and anon_session';
    END;
  END $$;
ROLLBACK;

-- Test neither user_id nor anon_session (should fail)
BEGIN;
  DO $$
  BEGIN
    BEGIN
      INSERT INTO favorites (company_id, property_id) 
      VALUES (:test_company_id, :test_property_id);
      RAISE NOTICE '❌ Missing constraint - neither user_id nor anon_session required';
    EXCEPTION 
      WHEN check_violation OR not_null_violation THEN
        RAISE NOTICE '✅ Constraint works - requires either user_id or anon_session';
    END;
  END $$;
ROLLBACK;

\echo ''

-- Check foreign key constraints
\echo '📋 Checking Foreign Key Constraints:'
SELECT 
  tc.constraint_name,
  kcu.column_name,
  ccu.table_name AS foreign_table_name,
  ccu.column_name AS foreign_column_name,
  CASE 
    WHEN ccu.table_name IN ('companies', 'properties')
    THEN '✅ Valid foreign key'
    ELSE '⚠️  Unexpected foreign key'
  END as fk_status
FROM information_schema.table_constraints AS tc 
JOIN information_schema.key_column_usage AS kcu
  ON tc.constraint_name = kcu.constraint_name
  AND tc.table_schema = kcu.table_schema
JOIN information_schema.constraint_column_usage AS ccu
  ON ccu.constraint_name = tc.constraint_name
  AND ccu.table_schema = tc.table_schema
WHERE tc.constraint_type = 'FOREIGN KEY' 
AND tc.table_name = 'favorites'
AND tc.table_schema = 'public';

\echo ''

-- Performance check - ensure indexes exist
\echo '📋 Checking Performance Indexes:'
SELECT 
  indexname,
  indexdef,
  CASE 
    WHEN indexdef LIKE '%company_id%' AND indexdef LIKE '%property_id%'
    THEN '✅ Compound index exists'
    WHEN indexdef LIKE '%user_id%' OR indexdef LIKE '%anon_session%'
    THEN '✅ User/session index exists'
    ELSE '⚠️  Other index'
  END as index_purpose
FROM pg_indexes 
WHERE tablename = 'favorites' 
AND schemaname = 'public'
ORDER BY indexname;

\echo ''

-- Summary statistics
\echo '📋 Favorites System Summary:'
SELECT 
  COUNT(*) as total_favorites,
  COUNT(CASE WHEN user_id IS NOT NULL THEN 1 END) as user_favorites,
  COUNT(CASE WHEN anon_session IS NOT NULL THEN 1 END) as anonymous_favorites,
  COUNT(DISTINCT company_id) as companies_with_favorites,
  COUNT(DISTINCT property_id) as favorited_properties
FROM favorites;

\echo ''
\echo '✅ Favorites system verification completed'
\echo ''
\echo '💡 Notes:'
\echo '   - Unique constraints prevent duplicate favorites per user/session'
\echo '   - Check constraints ensure either user_id OR anon_session (not both)'
\echo '   - Foreign keys maintain referential integrity'
\echo '   - Indexes optimize query performance'
