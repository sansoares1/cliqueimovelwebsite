// Database types aligned with the schema
export interface Database {
  public: {
    Tables: {
      companies: {
        Row: {
          id: string
          name: string
          domain: string | null
          logo_url: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          domain?: string | null
          logo_url?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          domain?: string | null
          logo_url?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      users: {
        Row: {
          id: string
          company_id: string
          role: "admin" | "manager" | "agent" | "assistant"
          full_name: string
          email: string
          phone: string | null
          avatar_url: string | null
          agent_code: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          company_id: string
          role?: "admin" | "manager" | "agent" | "assistant"
          full_name: string
          email: string
          phone?: string | null
          avatar_url?: string | null
          agent_code?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          company_id?: string
          role?: "admin" | "manager" | "agent" | "assistant"
          full_name?: string
          email?: string
          phone?: string | null
          avatar_url?: string | null
          agent_code?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      properties: {
        Row: {
          id: string
          company_id: string
          kind: "resale" | "development"
          type: "apartment" | "house" | "penthouse" | "studio" | "loft" | "commercial" | "land"
          status: "draft" | "published" | "archived"
          is_published: boolean
          title: string
          name: string | null
          slug: string | null
          description: string | null
          price: number | null
          starting_price: number | null
          builder_name: string | null
          delivery_qtr: string | null
          city: string | null
          district: string | null
          address: string | null
          latitude: number | null
          longitude: number | null
          geom: unknown | null
          bedrooms: number
          bathrooms: number
          area_m2: number | null
          parking: number
          features: unknown
          amenities: unknown
          views_count: number
          inquiries_count: number
          favorites_count: number
          created_by: string | null
          created_at: string
          updated_at: string
          fts: unknown | null
        }
        Insert: {
          id?: string
          company_id: string
          kind?: "resale" | "development"
          type: "apartment" | "house" | "penthouse" | "studio" | "loft" | "commercial" | "land"
          status?: "draft" | "published" | "archived"
          is_published?: boolean
          title: string
          name?: string | null
          slug?: string | null
          description?: string | null
          price?: number | null
          starting_price?: number | null
          builder_name?: string | null
          delivery_qtr?: string | null
          city?: string | null
          district?: string | null
          address?: string | null
          latitude?: number | null
          longitude?: number | null
          geom?: unknown | null
          bedrooms?: number
          bathrooms?: number
          area_m2?: number | null
          parking?: number
          features?: unknown
          amenities?: unknown
          views_count?: number
          inquiries_count?: number
          favorites_count?: number
          created_by?: string | null
          created_at?: string
          updated_at?: string
          fts?: unknown | null
        }
        Update: {
          id?: string
          company_id?: string
          kind?: "resale" | "development"
          type?: "apartment" | "house" | "penthouse" | "studio" | "loft" | "commercial" | "land"
          status?: "draft" | "published" | "archived"
          is_published?: boolean
          title?: string
          name?: string | null
          slug?: string | null
          description?: string | null
          price?: number | null
          starting_price?: number | null
          builder_name?: string | null
          delivery_qtr?: string | null
          city?: string | null
          district?: string | null
          address?: string | null
          latitude?: number | null
          longitude?: number | null
          geom?: unknown | null
          bedrooms?: number
          bathrooms?: number
          area_m2?: number | null
          parking?: number
          features?: unknown
          amenities?: unknown
          views_count?: number
          inquiries_count?: number
          favorites_count?: number
          created_by?: string | null
          created_at?: string
          updated_at?: string
          fts?: unknown | null
        }
      }
      property_units: {
        Row: {
          id: string
          company_id: string
          property_id: string
          typology: string | null
          area_m2: number | null
          bedrooms: number
          bathrooms: number
          parking: number
          floor: number | null
          price: number | null
          available: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          company_id: string
          property_id: string
          typology?: string | null
          area_m2?: number | null
          bedrooms?: number
          bathrooms?: number
          parking?: number
          floor?: number | null
          price?: number | null
          available?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          company_id?: string
          property_id?: string
          typology?: string | null
          area_m2?: number | null
          bedrooms?: number
          bathrooms?: number
          parking?: number
          floor?: number | null
          price?: number | null
          available?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      property_images: {
        Row: {
          id: string
          company_id: string
          property_id: string
          url: string
          position: number
          created_at: string
        }
        Insert: {
          id?: string
          company_id: string
          property_id: string
          url: string
          position?: number
          created_at?: string
        }
        Update: {
          id?: string
          company_id?: string
          property_id?: string
          url?: string
          position?: number
          created_at?: string
        }
      }
      leads: {
        Row: {
          id: string
          company_id: string
          property_id: string | null
          unit_id: string | null
          agent_id: string | null
          full_name: string
          email: string | null
          phone: string | null
          message: string | null
          source: string
          status:
            | "new"
            | "contacted"
            | "qualified"
            | "proposal"
            | "negotiation"
            | "closed_won"
            | "closed_lost"
            | "nurturing"
          utm: unknown
          score: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          company_id: string
          property_id?: string | null
          unit_id?: string | null
          agent_id?: string | null
          full_name: string
          email?: string | null
          phone?: string | null
          message?: string | null
          source?: string
          status?:
            | "new"
            | "contacted"
            | "qualified"
            | "proposal"
            | "negotiation"
            | "closed_won"
            | "closed_lost"
            | "nurturing"
          utm?: unknown
          score?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          company_id?: string
          property_id?: string | null
          unit_id?: string | null
          agent_id?: string | null
          full_name?: string
          email?: string | null
          phone?: string | null
          message?: string | null
          source?: string
          status?:
            | "new"
            | "contacted"
            | "qualified"
            | "proposal"
            | "negotiation"
            | "closed_won"
            | "closed_lost"
            | "nurturing"
          utm?: unknown
          score?: number
          created_at?: string
          updated_at?: string
        }
      }
      visits: {
        Row: {
          id: string
          company_id: string
          property_id: string | null
          lead_id: string | null
          agent_id: string | null
          scheduled_at: string
          status: "scheduled" | "confirmed" | "completed" | "cancelled" | "no_show"
          notes: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          company_id: string
          property_id?: string | null
          lead_id?: string | null
          agent_id?: string | null
          scheduled_at: string
          status?: "scheduled" | "confirmed" | "completed" | "cancelled" | "no_show"
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          company_id?: string
          property_id?: string | null
          lead_id?: string | null
          agent_id?: string | null
          scheduled_at?: string
          status?: "scheduled" | "confirmed" | "completed" | "cancelled" | "no_show"
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      testimonials: {
        Row: {
          id: string
          company_id: string
          author_name: string
          rating: number
          comment: string
          approved: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          company_id: string
          author_name: string
          rating: number
          comment: string
          approved?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          company_id?: string
          author_name?: string
          rating?: number
          comment?: string
          approved?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      favorites: {
        Row: {
          id: string
          company_id: string
          user_id: string | null
          anon_session: string | null
          property_id: string
          created_at: string
        }
        Insert: {
          id?: string
          company_id: string
          user_id?: string | null
          anon_session?: string | null
          property_id: string
          created_at?: string
        }
        Update: {
          id?: string
          company_id?: string
          user_id?: string | null
          anon_session?: string | null
          property_id?: string
          created_at?: string
        }
      }
    }
    Views: {
      property_search: {
        Row: {
          id: string
          company_id: string
          kind: "resale" | "development"
          type: "apartment" | "house" | "penthouse" | "studio" | "loft" | "commercial" | "land"
          status: "draft" | "published" | "archived"
          is_published: boolean
          title: string
          name: string | null
          slug: string | null
          description: string | null
          city: string | null
          district: string | null
          address: string | null
          latitude: number | null
          longitude: number | null
          geom: unknown | null
          bedrooms: number
          bathrooms: number
          area_m2: number | null
          parking: number
          features: unknown
          amenities: unknown
          views_count: number
          inquiries_count: number
          favorites_count: number
          builder_name: string | null
          delivery_qtr: string | null
          created_at: string
          updated_at: string
          price_min: number | null
          price_max: number | null
          starting_price: number | null
          images: unknown
        }
      }
    }
    Functions: {
      get_user_company_id: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      get_user_role: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      user_is_staff: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
    }
  }
}

// Convenience types
export type Property = Database["public"]["Tables"]["properties"]["Row"]
export type PropertyInsert = Database["public"]["Tables"]["properties"]["Insert"]
export type PropertyUpdate = Database["public"]["Tables"]["properties"]["Update"]

export type PropertyUnit = Database["public"]["Tables"]["property_units"]["Row"]
export type PropertyUnitInsert = Database["public"]["Tables"]["property_units"]["Insert"]
export type PropertyUnitUpdate = Database["public"]["Tables"]["property_units"]["Update"]

export type PropertyImage = Database["public"]["Tables"]["property_images"]["Row"]
export type PropertyImageInsert = Database["public"]["Tables"]["property_images"]["Insert"]

export type Lead = Database["public"]["Tables"]["leads"]["Row"]
export type LeadInsert = Database["public"]["Tables"]["leads"]["Insert"]
export type LeadUpdate = Database["public"]["Tables"]["leads"]["Update"]

export type Visit = Database["public"]["Tables"]["visits"]["Row"]
export type VisitInsert = Database["public"]["Tables"]["visits"]["Insert"]
export type VisitUpdate = Database["public"]["Tables"]["visits"]["Update"]

export type Testimonial = Database["public"]["Tables"]["testimonials"]["Row"]
export type TestimonialInsert = Database["public"]["Tables"]["testimonials"]["Insert"]

export type Favorite = Database["public"]["Tables"]["favorites"]["Row"]
export type FavoriteInsert = Database["public"]["Tables"]["favorites"]["Insert"]

export type User = Database["public"]["Tables"]["users"]["Row"]
export type UserInsert = Database["public"]["Tables"]["users"]["Insert"]
export type UserUpdate = Database["public"]["Tables"]["users"]["Update"]

export type Company = Database["public"]["Tables"]["companies"]["Row"]

// View types
export type PropertySearchResult = Database["public"]["Views"]["property_search"]["Row"]

// Frontend-specific types
export interface PropertyListItem {
  id: string
  title: string
  slug: string | null
  city: string | null
  district: string | null
  kind: "resale" | "development"
  is_published: boolean
  status: "draft" | "published" | "archived"
  price_min: number | null
  price_max: number | null
  starting_price: number | null
  builder_name: string | null
  delivery_qtr: string | null
  latitude: number | null
  longitude: number | null
  features: unknown
  amenities: unknown
  images: unknown
  bedrooms: number
  bathrooms: number
  area_m2: number | null
  parking: number
}

export interface SearchFilters {
  q?: string
  city?: string
  type?: "resale" | "development" | "all"
  minPrice?: number
  maxPrice?: number
  bedrooms?: number
  lat?: number
  lng?: number
  radiusKm?: number
  sort?: string
  limit?: number
  offset?: number
}

export interface LeadFormData {
  fullName: string
  email?: string
  phone?: string
  message?: string
  propertyId?: string
  unitId?: string
  source?: string
  utm?: Record<string, string>
}

export interface FavoriteToggleData {
  propertyId: string
  userId?: string
  anonSession?: string
}
