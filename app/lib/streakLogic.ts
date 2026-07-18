import { supabase } from './supabase';
import { StreakState } from '../types';

/**
 * Called after a lesson is completed. Increments streak if it's the first
 * lesson completed today in the user's local timezone.
 * Returns updated StreakState.
 */
export async function recordLessonComplete(userId: string): Promise<StreakState | null> {
  const { data, error } = await supabase
    .from('user_streaks')
    .select('current_streak, longest_streak, last_completed_date')
    .eq('user_id', userId)
    .single();

  if (error || !data) return null;

  // Use local date for the "calendar day" check — user's timezone is the
  // right reference for daily streaks. If you need server-enforced timezone,
  // move this into a Supabase Edge Function that reads the user's stored timezone.
  const todayStr = getLocalDateString();
  const lastDate = data.last_completed_date;

  if (lastDate === todayStr) {
    // Already completed a lesson today — no change
    return {
      current: data.current_streak,
      longest: data.longest_streak,
      lastCompletedDate: lastDate,
    };
  }

  const yesterdayStr = getLocalDateString(-1);
  const isConsecutive = lastDate === yesterdayStr;

  const newStreak = isConsecutive ? data.current_streak + 1 : 1;
  const newLongest = Math.max(data.longest_streak, newStreak);
  const now = new Date().toISOString();

  const { error: updateError } = await supabase
    .from('user_streaks')
    .update({
      current_streak: newStreak,
      longest_streak: newLongest,
      last_completed_date: todayStr,
      updated_at: now,
    })
    .eq('user_id', userId);

  if (updateError) return null;

  return { current: newStreak, longest: newLongest, lastCompletedDate: todayStr };
}

export async function fetchStreakState(userId: string): Promise<StreakState | null> {
  const { data, error } = await supabase
    .from('user_streaks')
    .select('current_streak, longest_streak, last_completed_date')
    .eq('user_id', userId)
    .single();

  if (error || !data) return null;

  // Check if streak should be reset (missed a day)
  const todayStr = getLocalDateString();
  const yesterdayStr = getLocalDateString(-1);
  const lastDate = data.last_completed_date;

  const isActiveStreak =
    lastDate === todayStr || lastDate === yesterdayStr || lastDate === null;

  if (!isActiveStreak && data.current_streak > 0) {
    // Streak broken — reset
    await supabase
      .from('user_streaks')
      .update({ current_streak: 0, updated_at: new Date().toISOString() })
      .eq('user_id', userId);

    return { current: 0, longest: data.longest_streak, lastCompletedDate: lastDate };
  }

  return {
    current: data.current_streak,
    longest: data.longest_streak,
    lastCompletedDate: lastDate,
  };
}

export async function initializeStreak(userId: string): Promise<void> {
  const { error } = await supabase
    .from('user_streaks')
    .upsert({
      user_id: userId,
      current_streak: 0,
      longest_streak: 0,
      last_completed_date: null,
      updated_at: new Date().toISOString(),
    }, { onConflict: 'user_id' });

  if (error) console.error('Failed to initialize streak:', error);
}

function getLocalDateString(offsetDays = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().split('T')[0]; // "YYYY-MM-DD"
}
