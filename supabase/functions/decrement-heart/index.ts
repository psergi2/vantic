// Edge Function: decrement-heart
// Deploy: supabase functions deploy decrement-heart
//
// Called by the client whenever a quiz answer is wrong.
// Runs entirely server-side so heart state cannot be spoofed:
//   1. Verifies the caller's JWT.
//   2. Reads the current row with the service_role key (bypasses RLS).
//   3. Applies any pending regeneration using server time (spoof-proof).
//   4. Decrements one heart (floor 0).
//   5. Writes the result back with service_role (the only path that can UPDATE).
//   6. Returns the new HeartState to the client.

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const HEARTS_MAX = 5;
const HEART_REGEN_MS = 4 * 60 * 60 * 1000; // 4 hours in ms

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req: Request) => {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: CORS_HEADERS });
  }

  try {
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return json({ error: 'Missing authorization header' }, 401);
    }

    // Verify the caller's identity using their JWT.
    // We use the anon key + the user's Bearer token here — this is the standard
    // pattern for identifying the user server-side without trusting client-supplied IDs.
    const userClient = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_ANON_KEY')!,
      { global: { headers: { Authorization: authHeader } } },
    );

    const { data: { user }, error: authError } = await userClient.auth.getUser();
    if (authError || !user) {
      return json({ error: 'Invalid or expired token' }, 401);
    }

    // All DB mutations go through the service_role client — the only actor
    // that can UPDATE user_hearts after migration 002.
    const admin = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
    );

    // Server time — running in Deno on Supabase's infrastructure, so new Date()
    // here IS the server clock. No device-clock spoofing possible.
    const serverNow = new Date();

    const { data: row, error: fetchError } = await admin
      .from('user_hearts')
      .select('current_hearts, last_heart_lost_at')
      .eq('user_id', user.id)
      .single();

    if (fetchError || !row) {
      return json({ error: 'Hearts record not found for user' }, 404);
    }

    // ── Step 1: apply pending regen before decrementing ──────────────────────
    // This ensures a player who waited long enough gets their hearts back
    // before the decrement, rather than having the regen "swallowed" by the hit.
    let hearts = row.current_hearts as number;
    let lastLostAt: Date | null = row.last_heart_lost_at
      ? new Date(row.last_heart_lost_at as string)
      : null;

    if (hearts < HEARTS_MAX && lastLostAt !== null) {
      const elapsed = serverNow.getTime() - lastLostAt.getTime();
      const regenCount = Math.floor(elapsed / HEART_REGEN_MS);
      if (regenCount > 0) {
        hearts = Math.min(HEARTS_MAX, hearts + regenCount);
        // Advance the regen cursor by exactly the number of hearts that regenerated,
        // so partial progress toward the next heart is preserved.
        lastLostAt = hearts >= HEARTS_MAX
          ? null
          : new Date(lastLostAt.getTime() + regenCount * HEART_REGEN_MS);
      }
    }

    // ── Step 2: decrement ────────────────────────────────────────────────────
    const newHearts = Math.max(0, hearts - 1);

    // Every decrement resets last_heart_lost_at to now so the 4-hour regen
    // timer always measures from the most recent heart loss.
    const newLastLostAt = serverNow.toISOString();

    const { error: writeError } = await admin
      .from('user_hearts')
      .update({
        current_hearts: newHearts,
        last_heart_lost_at: newLastLostAt,
        updated_at: newLastLostAt,
      })
      .eq('user_id', user.id);

    if (writeError) {
      console.error('decrement-heart write error:', writeError);
      return json({ error: 'Failed to update hearts' }, 500);
    }

    // next regen is always 4 hours from this decrement's timestamp
    const nextRegenAt = newHearts < HEARTS_MAX
      ? new Date(serverNow.getTime() + HEART_REGEN_MS).toISOString()
      : null;

    return json({
      current: newHearts,
      max: HEARTS_MAX,
      lastLostAt: newLastLostAt,
      nextRegenAt,
    });
  } catch (err) {
    console.error('decrement-heart unhandled error:', err);
    return json({ error: 'Internal server error' }, 500);
  }
});

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS_HEADERS, 'Content-Type': 'application/json' },
  });
}
