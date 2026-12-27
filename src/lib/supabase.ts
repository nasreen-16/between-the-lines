import { createClient } from '@supabase/supabase-js';
import type { Database } from './database.types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim();

let configurationError: string | null = null;
if (!supabaseUrl || !supabasePublishableKey) {
  configurationError = 'Set VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY in the root .env.local file.';
} else {
  try {
    const endpoint = new URL(supabaseUrl);
    const isLocalHttp = endpoint.protocol === 'http:' && ['localhost', '127.0.0.1'].includes(endpoint.hostname);
    if ((!isLocalHttp && endpoint.protocol !== 'https:') || endpoint.pathname !== '/' || endpoint.search || endpoint.hash) {
      configurationError = 'VITE_SUPABASE_URL must be the project root URL with no /rest/v1 path, query, or fragment.';
    }
  } catch {
    configurationError = 'VITE_SUPABASE_URL must be a valid absolute URL.';
  }
}

export const supabaseConfigError = configurationError;
export const isSupabaseConfigured = configurationError === null;

if (configurationError) {
  console.error(`Supabase configuration is invalid. ${configurationError}`);
}

export const supabase = isSupabaseConfigured
  ? createClient<Database>(supabaseUrl!, supabasePublishableKey!, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;
