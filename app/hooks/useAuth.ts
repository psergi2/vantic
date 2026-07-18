import { useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useStore } from '../lib/store';
import { fetchHeartState, initializeHearts } from '../lib/heartsLogic';
import { fetchStreakState, initializeStreak } from '../lib/streakLogic';
import { identify } from '../lib/analytics';

export function useAuthSetup() {
  const { setUser, setAuthLoading, setHearts, setStreak, setProgress } = useStore();

  useEffect(() => {
    // Load initial session
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (session?.user) {
        await hydrateUserData(session.user);
      }
      setAuthLoading(false);
    });

    // Subscribe to auth state changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        if (session?.user) {
          await hydrateUserData(session.user);
        } else {
          setUser(null);
        }
        setAuthLoading(false);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  async function hydrateUserData(authUser: { id: string; email?: string }) {
    setUser({
      id: authUser.id,
      email: authUser.email ?? '',
      name: null,
    });

    identify(authUser.id, { email: authUser.email ?? null });

    // Initialize game state tables on first login
    await Promise.all([
      initializeHearts(authUser.id),
      initializeStreak(authUser.id),
    ]);

    // Fetch current state via edge functions (client has no UPDATE permission
    // on user_hearts, so get-hearts applies regen server-side before returning)
    const [hearts, streak] = await Promise.all([
      fetchHeartState(),
      fetchStreakState(authUser.id),
    ]);

    if (hearts) setHearts(hearts);
    if (streak) setStreak(streak);

    // Load progress
    const { data: progressRows } = await supabase
      .from('user_progress')
      .select('lesson_id, path_id')
      .eq('user_id', authUser.id);

    if (progressRows) {
      setProgress(
        progressRows.map((r) => r.lesson_id),
        progressRows.map((r) => r.path_id),
      );
    }
  }
}
