import { createBrowserClient } from '@supabase/ssr'
import type { Database } from '@/types/supabase'

// Client-side Supabase client for use in Client Components
export const createClient = () => {
  return createBrowserClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}

// Singleton instance for client-side usage
export const supabase = createClient()