import { createClient, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Only throw if we're in production or actually trying to use Supabase
let supabase: SupabaseClient | null = null;

try {
    if (supabaseUrl && supabaseAnonKey) {
        supabase = createClient(supabaseUrl, supabaseAnonKey);
        console.log('✅ Supabase client initialized');
    } else {
        console.warn('⚠️ Supabase environment variables not set. Memory features disabled.');
    }
} catch (error) {
    console.error('Failed to initialize Supabase:', error);
}

export { supabase };

/**
 * Check if Supabase is available
 */
export function isSupabaseAvailable(): boolean {
    return supabase !== null;
}
