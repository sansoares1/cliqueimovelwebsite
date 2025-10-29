# Row Level Security (RLS) Documentation

## Overview

Row Level Security (RLS) is enabled on all tables containing tenant-specific data to ensure complete data isolation between companies in the multi-tenant architecture.

## RLS Policies

### companies Table

**RLS Status**: ENABLED

#### Policy: companies_select_policy
\`\`\`sql
CREATE POLICY companies_select_policy ON companies
FOR SELECT
USING (
  -- Public access to basic company info for white-label routing
  id IN (
    SELECT id FROM companies 
    WHERE is_active = true
  )
);
\`\`\`

#### Policy: companies_update_policy
\`\`\`sql
CREATE POLICY companies_update_policy ON companies
FOR UPDATE
USING (
  -- Only company admins can update their own company
  id = get_current_company_id() AND
  current_user_role() IN ('admin', 'manager')
);
\`\`\`

### properties Table

**RLS Status**: ENABLED

#### Policy: properties_select_public
\`\`\`sql
CREATE POLICY properties_select_public ON properties
FOR SELECT
USING (
  -- Public access to published properties
  is_published = true AND
  status IN ('available', 'reserved')
);
\`\`\`

#### Policy: properties_select_company
\`\`\`sql
CREATE POLICY properties_select_company ON properties
FOR SELECT
USING (
  -- Company users can see all their properties
  company_id = get_current_company_id() AND
  current_user_role() IS NOT NULL
);
\`\`\`

#### Policy: properties_insert_company
\`\`\`sql
CREATE POLICY properties_insert_company ON properties
FOR INSERT
WITH CHECK (
  -- Only company staff can insert properties
  company_id = get_current_company_id() AND
  current_user_role() IN ('admin', 'manager', 'agent')
);
\`\`\`

#### Policy: properties_update_company
\`\`\`sql
CREATE POLICY properties_update_company ON properties
FOR UPDATE
USING (
  -- Company staff can update their properties
  company_id = get_current_company_id() AND
  current_user_role() IN ('admin', 'manager', 'agent')
);
\`\`\`

#### Policy: properties_delete_company
\`\`\`sql
CREATE POLICY properties_delete_company ON properties
FOR DELETE
USING (
  -- Only admins and managers can delete properties
  company_id = get_current_company_id() AND
  current_user_role() IN ('admin', 'manager')
);
\`\`\`

### property_units Table

**RLS Status**: ENABLED

#### Policy: property_units_select_public
\`\`\`sql
CREATE POLICY property_units_select_public ON property_units
FOR SELECT
USING (
  -- Public access through published parent property
  property_id IN (
    SELECT id FROM properties 
    WHERE is_published = true AND company_id = get_current_company_id()
  )
);
\`\`\`

#### Policy: property_units_company_access
\`\`\`sql
CREATE POLICY property_units_company_access ON property_units
FOR ALL
USING (
  -- Company users have full access to their units
  company_id = get_current_company_id() AND
  current_user_role() IS NOT NULL
)
WITH CHECK (
  company_id = get_current_company_id() AND
  current_user_role() IN ('admin', 'manager', 'agent')
);
\`\`\`

### leads Table

**RLS Status**: ENABLED

#### Policy: leads_company_access
\`\`\`sql
CREATE POLICY leads_company_access ON leads
FOR ALL
USING (
  -- Only company users can access their leads
  company_id = get_current_company_id() AND
  current_user_role() IS NOT NULL
)
WITH CHECK (
  company_id = get_current_company_id()
);
\`\`\`

### favorites Table

**RLS Status**: ENABLED

#### Policy: favorites_user_access
\`\`\`sql
CREATE POLICY favorites_user_access ON favorites
FOR ALL
USING (
  -- Users can access their own favorites
  (
    user_id = current_user_id() OR
    anon_session = current_session_id()
  ) AND
  company_id = get_current_company_id()
)
WITH CHECK (
  (
    user_id = current_user_id() OR
    anon_session = current_session_id()
  ) AND
  company_id = get_current_company_id()
);
\`\`\`

#### Policy: favorites_company_access
\`\`\`sql
CREATE POLICY favorites_company_access ON favorites
FOR SELECT
USING (
  -- Company staff can view all favorites for analytics
  company_id = get_current_company_id() AND
  current_user_role() IN ('admin', 'manager')
);
\`\`\`

### visits Table

**RLS Status**: ENABLED

#### Policy: visits_company_access
\`\`\`sql
CREATE POLICY visits_company_access ON visits
FOR ALL
USING (
  -- Company users can access their visits
  company_id = get_current_company_id() AND
  current_user_role() IS NOT NULL
)
WITH CHECK (
  company_id = get_current_company_id()
);
\`\`\`

### users Table

**RLS Status**: ENABLED

#### Policy: users_company_access
\`\`\`sql
CREATE POLICY users_company_access ON users
FOR ALL
USING (
  -- Users can access other users in their company
  company_id = get_current_company_id() AND
  current_user_role() IS NOT NULL
)
WITH CHECK (
  company_id = get_current_company_id() AND
  current_user_role() IN ('admin', 'manager')
);
\`\`\`

#### Policy: users_self_access
\`\`\`sql
CREATE POLICY users_self_access ON users
FOR ALL
USING (
  -- Users can always access their own record
  id = current_user_id()
)
WITH CHECK (
  id = current_user_id()
);
\`\`\`

## Security Functions

### get_current_company_id()
\`\`\`sql
CREATE OR REPLACE FUNCTION get_current_company_id()
RETURNS INTEGER AS $$
BEGIN
  -- Extract company_id from JWT token or session
  RETURN COALESCE(
    current_setting('app.current_company_id', true)::INTEGER,
    (SELECT company_id FROM users WHERE id = current_user_id())
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
\`\`\`

### current_user_role()
\`\`\`sql
CREATE OR REPLACE FUNCTION current_user_role()
RETURNS TEXT AS $$
BEGIN
  -- Get user role from JWT token or session
  RETURN COALESCE(
    current_setting('app.current_user_role', true),
    (SELECT role::TEXT FROM users WHERE id = current_user_id())
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
\`\`\`

### current_user_id()
\`\`\`sql
CREATE OR REPLACE FUNCTION current_user_id()
RETURNS INTEGER AS $$
BEGIN
  -- Extract user_id from JWT token or session
  RETURN current_setting('app.current_user_id', true)::INTEGER;
EXCEPTION
  WHEN OTHERS THEN
    RETURN NULL;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
\`\`\`

### current_session_id()
\`\`\`sql
CREATE OR REPLACE FUNCTION current_session_id()
RETURNS TEXT AS $$
BEGIN
  -- Get anonymous session ID from request context
  RETURN current_setting('app.current_session_id', true);
EXCEPTION
  WHEN OTHERS THEN
    RETURN NULL;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
\`\`\`

## RLS Testing Queries

### Test Company Isolation

#### Setup Test Data
\`\`\`sql
-- Create test companies
INSERT INTO companies (name, slug) VALUES 
('Company A', 'company-a'),
('Company B', 'company-b');

-- Create test properties
INSERT INTO properties (company_id, title, is_published) VALUES 
(1, 'Property A1', true),
(1, 'Property A2', false),
(2, 'Property B1', true),
(2, 'Property B2', false);
\`\`\`

#### Test Public Access (No Authentication)
\`\`\`sql
-- Should only see published properties from all companies
SELECT company_id, title, is_published 
FROM properties 
ORDER BY company_id, title;

-- Expected: Only published properties visible
\`\`\`

#### Test Company A User Access
\`\`\`sql
-- Set company context
SELECT set_config('app.current_company_id', '1', true);
SELECT set_config('app.current_user_role', 'agent', true);

-- Should see all Company A properties
SELECT company_id, title, is_published 
FROM properties 
ORDER BY company_id, title;

-- Expected: All Company A properties, no Company B properties
\`\`\`

#### Test Cross-Tenant Data Leakage
\`\`\`sql
-- Set Company A context
SELECT set_config('app.current_company_id', '1', true);

-- Try to access Company B data
SELECT COUNT(*) FROM properties WHERE company_id = 2;

-- Expected: 0 rows (should be blocked by RLS)
\`\`\`

### Test Lead Isolation

#### Setup Lead Test Data
\`\`\`sql
INSERT INTO leads (company_id, name, email) VALUES 
(1, 'Lead A1', 'lead.a1@example.com'),
(1, 'Lead A2', 'lead.a2@example.com'),
(2, 'Lead B1', 'lead.b1@example.com'),
(2, 'Lead B2', 'lead.b2@example.com');
\`\`\`

#### Test Company Lead Access
\`\`\`sql
-- Set Company A context
SELECT set_config('app.current_company_id', '1', true);
SELECT set_config('app.current_user_role', 'agent', true);

-- Should only see Company A leads
SELECT company_id, name, email FROM leads ORDER BY name;

-- Expected: Only Company A leads visible
\`\`\`

### Test Favorites Isolation

#### Setup Favorites Test Data
\`\`\`sql
INSERT INTO favorites (company_id, property_id, user_id) VALUES 
(1, 1, 'user-a1'),
(1, 1, 'user-a2'),
(2, 3, 'user-b1'),
(2, 3, 'user-b2');
\`\`\`

#### Test User Favorites Access
\`\`\`sql
-- Set user context
SELECT set_config('app.current_company_id', '1', true);
SELECT set_config('app.current_user_id', 'user-a1', true);

-- Should only see own favorites
SELECT company_id, property_id, user_id FROM favorites;

-- Expected: Only user-a1 favorites visible
\`\`\`

### Test Anonymous Session Favorites
\`\`\`sql
-- Set anonymous session context
SELECT set_config('app.current_company_id', '1', true);
SELECT set_config('app.current_session_id', 'anon-session-123', true);

-- Insert anonymous favorite
INSERT INTO favorites (company_id, property_id, anon_session) 
VALUES (1, 1, 'anon-session-123');

-- Should see own anonymous favorites
SELECT company_id, property_id, anon_session FROM favorites 
WHERE anon_session IS NOT NULL;

-- Expected: Only own anonymous session favorites
\`\`\`

## RLS Performance Considerations

### Index Optimization for RLS
\`\`\`sql
-- Compound indexes for RLS performance
CREATE INDEX CONCURRENTLY properties_company_published_idx 
ON properties (company_id, is_published, status);

CREATE INDEX CONCURRENTLY leads_company_status_idx 
ON leads (company_id, status, created_at DESC);

CREATE INDEX CONCURRENTLY favorites_user_company_idx 
ON favorites (user_id, company_id) WHERE user_id IS NOT NULL;

CREATE INDEX CONCURRENTLY favorites_anon_company_idx 
ON favorites (anon_session, company_id) WHERE anon_session IS NOT NULL;
\`\`\`

### RLS Policy Optimization
- Policies use indexed columns (`company_id`) for efficient filtering
- Function calls are minimized in policy conditions
- Compound conditions leverage multi-column indexes

## Security Audit Checklist

### ✅ RLS Verification Steps

1. **Enable RLS on all tenant tables**
   \`\`\`sql
   SELECT schemaname, tablename, rowsecurity 
   FROM pg_tables 
   WHERE schemaname = 'public' 
   AND rowsecurity = false;
   \`\`\`

2. **Verify policy coverage**
   \`\`\`sql
   SELECT schemaname, tablename, policyname, cmd, qual 
   FROM pg_policies 
   WHERE schemaname = 'public' 
   ORDER BY tablename, policyname;
   \`\`\`

3. **Test cross-tenant isolation**
   - Run test queries with different company contexts
   - Verify no data leakage between tenants
   - Confirm public access restrictions

4. **Performance validation**
   - Check query execution plans include RLS filters
   - Verify indexes are used effectively
   - Monitor query performance with RLS enabled

### 🔒 Security Best Practices

- **Principle of Least Privilege**: Users only access necessary data
- **Defense in Depth**: Application-level checks complement RLS
- **Regular Audits**: Periodic review of policies and access patterns
- **Monitoring**: Log and alert on policy violations
- **Testing**: Automated tests verify RLS effectiveness
