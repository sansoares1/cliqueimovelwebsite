-- Row Level Security Verification Script
-- Tests RLS policies and data isolation

\echo '🔒 Row Level Security Verification'
\echo ''

-- Check RLS is enabled on required tables
\echo '📋 Checking RLS Status:'
SELECT 
  schemaname,
  tablename,
  CASE 
    WHEN rowsecurity = true 
    THEN '✅ RLS Enabled'
    ELSE '❌ RLS Disabled'
  END as rls_status
FROM pg_tables 
WHERE schemaname = 'public' 
AND tablename IN ('companies', 'properties', 'property_units', 'leads', 'favorites', 'visits', 'users')
ORDER BY tablename;

\echo ''

-- Check policies exist
\echo '📋 Checking RLS Policies:'
SELECT 
  schemaname,
  tablename,
  policyname,
  cmd as command,
  CASE 
    WHEN qual IS NOT NULL 
    THEN '✅ Has USING clause'
    ELSE '⚠️  No USING clause'
  END as using_status,
  CASE 
    WHEN with_check IS NOT NULL 
    THEN '✅ Has WITH CHECK clause'
    ELSE '⚠️  No WITH CHECK clause'
  END as with_check_status
FROM pg_policies 
WHERE schemaname = 'public'
ORDER BY tablename, policyname;

\echo ''

-- Test data isolation (requires test data)
\echo '📋 Testing Data Isolation:'

-- Create test companies if they don't exist
INSERT INTO companies (name, slug, is_active) 
VALUES 
  ('Test Company A', 'test-company-a', true),
  ('Test Company B', 'test-company-b', true)
ON CONFLICT (slug) DO NOTHING;

-- Get company IDs
\set company_a_id (SELECT id FROM companies WHERE slug = 'test-company-a')
\set company_b_id (SELECT id FROM companies WHERE slug = 'test-company-b')

-- Create test properties
INSERT INTO properties (company_id, title, is_published, property_type) 
VALUES 
  (:company_a_id, 'Test Property A1', true, 'apartment'),
  (:company_a_id, 'Test Property A2', false, 'house'),
  (:company_b_id, 'Test Property B1', true, 'apartment'),
  (:company_b_id, 'Test Property B2', false, 'house')
ON CONFLICT DO NOTHING;

-- Test public access (should only see published properties)
\echo 'Testing public access to properties:'
SELECT 
  COUNT(*) as visible_properties,
  CASE 
    WHEN COUNT(*) > 0 
    THEN '✅ Public can see published properties'
    ELSE '❌ Public cannot see any properties'
  END as public_access_status
FROM properties 
WHERE is_published = true;

-- Test cross-company isolation would require setting RLS context
-- This is a simplified check - full testing requires application context

\echo ''

-- Check security functions exist
\echo '📋 Checking Security Functions:'
SELECT 
  CASE 
    WHEN EXISTS (SELECT 1 FROM pg_proc WHERE proname = 'get_current_company_id') 
    THEN '✅ get_current_company_id function exists'
    ELSE '❌ get_current_company_id function missing'
  END as company_id_function;

SELECT 
  CASE 
    WHEN EXISTS (SELECT 1 FROM pg_proc WHERE proname = 'current_user_role') 
    THEN '✅ current_user_role function exists'
    ELSE '❌ current_user_role function missing'
  END as user_role_function;

SELECT 
  CASE 
    WHEN EXISTS (SELECT 1 FROM pg_proc WHERE proname = 'current_user_id') 
    THEN '✅ current_user_id function exists'
    ELSE '❌ current_user_id function missing'
  END as user_id_function;

\echo ''

-- Policy count summary
SELECT 
  COUNT(*) as total_policies,
  CASE 
    WHEN COUNT(*) >= 10 
    THEN '✅ Sufficient RLS policies'
    ELSE '❌ Insufficient RLS policies'
  END as policy_coverage
FROM pg_policies 
WHERE schemaname = 'public';

\echo ''
\echo '✅ RLS verification completed'
\echo ''
\echo '💡 Note: Full RLS testing requires application context with proper user sessions'
\echo '   This script verifies policy existence and basic structure only'
