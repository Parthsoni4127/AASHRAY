import { createClient } from '@supabase/supabase-js';

const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL || '').trim();
const supabaseAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY || '').trim();

const isPlaceholderUrl =
  !supabaseUrl ||
  supabaseUrl.includes('yourproject.supabase.co') ||
  supabaseUrl.includes('your_supabase_project_url');

const isPlaceholderKey =
  !supabaseAnonKey ||
  supabaseAnonKey === 'your_anon_key' ||
  supabaseAnonKey === 'your_supabase_anon_key';

export const isSupabaseConfigured =
  !isPlaceholderUrl && !isPlaceholderKey && supabaseUrl.startsWith('http');

export const supabase = isSupabaseConfigured ? createClient(supabaseUrl, supabaseAnonKey) : null;
