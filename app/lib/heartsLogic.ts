import { supabase } from './supabase';
import { HeartState } from '../types';

export const HEARTS_MAX = 5;
export const HEART_REGEN_HOURS = 4;
export const HEART_REGEN_MS = HEART_REGEN_HOURS * 60 * 60 * 1000;

/**
 * Calls the `decrement-heart` edge function on a wrong answer.
 * All regen calculation and the decrement itself happen server-side —
 * the client has no UPDATE permission on user_hearts after migration 002.
 */
export async function decrementHeart(): Promise<HeartState | null> {
  const { data, error } = await supabase.functions.invoke('decrement-heart');

  if (error) {
    console.error('decrement-heart edge function error:', error);
    return null;
  }

  return data as HeartState;
}

/**
 * Calls the `get-hearts` edge function to fetch current heart state.
 * The function applies any pending regeneration server-side and writes
 * the result back before returning, so the client always sees an accurate count.
 *
 * Do not read user_hearts directly from the client for display purposes —
 * the raw DB row may be stale (regen not yet applied).
 */
export async function fetchHeartState(): Promise<HeartState | null> {
  const { data, error } = await supabase.functions.invoke('get-hearts');

  if (error) {
    console.error('get-hearts edge function error:', error);
    return null;
  }

  return data as HeartState;
}

/**
 * Creates the user_hearts row on first login.
 * Uses ignoreDuplicates: true so this becomes INSERT ... ON CONFLICT DO NOTHING —
 * only INSERT permission is required, not UPDATE. Safe to call on every login.
 */
export async function initializeHearts(userId: string): Promise<void> {
  const { error } = await supabase
    .from('user_hearts')
    .upsert(
      {
        user_id: userId,
        current_hearts: HEARTS_MAX,
        last_heart_lost_at: null,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'user_id', ignoreDuplicates: true },
    );

  if (error) console.error('Failed to initialize hearts:', error);
}

/** Returns formatted countdown string "H:MM:SS" until next heart regen */
export function formatRegenCountdown(nextRegenAt: string): string {
  const diff = Math.max(0, new Date(nextRegenAt).getTime() - Date.now());
  const totalSeconds = Math.floor(diff / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }
  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}
