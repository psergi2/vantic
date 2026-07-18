import { createClient } from '@supabase/supabase-js';
import { Platform } from 'react-native';

// TODO: Move these to environment variables via app.config.js / EAS secrets before shipping
const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL ?? 'https://YOUR_PROJECT.supabase.co';
const SUPABASE_ANON_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? 'YOUR_ANON_KEY';

// React Native doesn't have localStorage — Supabase needs a custom storage adapter.
// Using a simple in-memory store here; replace with AsyncStorage or SecureStore for
// persistent sessions in production.
const inMemoryStorage: Record<string, string> = {};

const customStorage = {
  getItem: (key: string): string | null => inMemoryStorage[key] ?? null,
  setItem: (key: string, value: string): void => { inMemoryStorage[key] = value; },
  removeItem: (key: string): void => { delete inMemoryStorage[key]; },
};

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    storage: customStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: Platform.OS === 'web',
  },
});
