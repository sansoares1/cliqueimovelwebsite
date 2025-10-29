import { createClient } from "@supabase/supabase-js"
import type { Database } from "@/lib/types/database"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

// Client for browser usage (with RLS)
export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey)

// Server client for Route Handlers (with Service Role)
export const supabaseAdmin = createClient<Database>(supabaseUrl, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
})

// Helper to get company ID for multi-tenant queries
export async function getUserCompanyId() {
  const { data, error } = await supabase.rpc("get_user_company_id")
  if (error) throw error
  return data
}

// Helper to check if user is staff
export async function userIsStaff() {
  const { data, error } = await supabase.rpc("user_is_staff")
  if (error) throw error
  return data
}
