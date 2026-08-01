import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseKey) {
  console.warn('Supabase credentials missing. Check your .env file.')
}

export const supabase = createClient(supabaseUrl || '', supabaseKey || '')

export const TABLES = {
  PRODUCTS: 'products',
  CATEGORIES: 'categories',
  INQUIRIES: 'inquiries',
  ADMIN_USERS: 'admin_users',
  COMPANY_STATS: 'company_stats' 
}