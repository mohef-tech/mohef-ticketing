import { createClient } from '@supabase/supabase-js'

// Menarik kunci rahasia dari file .env.local
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

// Membuat jembatan (client) untuk dipanggil di halaman web nanti
export const supabase = createClient(supabaseUrl, supabaseAnonKey)