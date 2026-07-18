// Edge Function: get-hearts
// Deploy: supabase functions deploy get-hearts
//
// Fetches the caller's current heart state, applying any pending regeneration
// server-side before returning. This is necessary because the client no longer
// has UPDATE permission on user_hearts (migration 002), so regen writes must
// go through an edge function.
//
// The existing SELECT policy means a plain `supabase.from('user_hearts').select()`
// call would return the *raw* DB row — which may not yet reflect regen that has
// accrued since the last decrement. This function ensures the client always sees
// an accurate, up-to-date count.

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const HEARTS_MAX = 5;
const HEART_REGEN_MS = 4 * 60 * 60 * 1000;

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: CORS_HEADERS });
  }

  try {
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return json({ error: 'Missing authorization header' }, 401);
    }

    const userClient = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_ANON_KEY')!,
      { global: { headers: { Authorization: authHeader } } },
    );

    const { data: { user }, error: authError } = await userClient.auth.getUser();
    if (authError || !user) {
      return json({ error: 'Invalid or expired token' }, 401);
    }

    const admin = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
    );

    const serverNow = new Date();

    const { data: row, error: fetchError } = await admin
      .from('user_hearts')
      .select('current_hearts, last_heart_lost_at')
      .eq('user_id', user.id)
      .single();

    if (fetchError || !row) {
      return json({ error: 'Hearts record not found for user' }, 404);
    }

    let hearts = row.current_hearts as number;
    let lastLostAt: Date | null = row.last_heart_lost_at
      ? new Date(row.last_heart_lost_at as string)
      : null;

    // ── Apply pending regen ───────────────────────────────────────────────────
    let regenApplied = false;
    if (hearts < HEARTS_MAX && lastLostAt !== null) {
      const elapsed = serverNow.getTime() - lastLostAt.getTime();
      const regenCount = Math.floor(elapsed / HEART_REGEN_MS);
      if (regenCount > 0) {
        hearts = Math.min(HEARTS_MAX, hearts + regenCount);
        lastLostAt = hearts >= HEARTS_MAX
          ? null
          : new Date(lastLostAt.getTime() + regenCount * HEART_REGEN_MS);
        regenApplied = true;
      }
    }

    // Write regen back only when the count actually changed — avoids a
    // spurious UPDATE on every app-open when the player already has full hearts.
    if (regenApplied) {
      const { error: writeError } = await admin
        .from('user_hearts')
        .update({
          current_hearts: hearts,
          last_heart_lost_at: lastLostAt ? lastLostAt.toISOString() : null,
          updated_at: serverNow.toISOString(),
        })
        .eq('user_id', user.id);

      if (writeError) {
        // Non-fatal: return the computed state even if the write fails.
        // The next call will recompute from the stale DB row, which is fine.
        console.warn('get-hearts regen write error (non-fatal):', writeError);
      }
    }

    const nextRegenAt = hearts < HEARTS_MAX && lastLostAt
      ? new Date(lastLostAt.getTime() + HEART_REGEN_MS).toISOString()
      : null;

    return json({
      current: hearts,
      max: HEARTS_MAX,
      lastLostAt: lastLostAt ? lastLostAt.toISOString() : null,
      nextRegenAt,
    });
  } catch (err) {
    console.error('get-hearts unhandled error:', err);
    return json({ error: 'Internal server error' }, 500);
  }
});

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
  });
}
