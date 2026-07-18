-- Migration 002: Harden user_hearts RLS
--
-- Drops the overly permissive UPDATE policy that allowed any authenticated
-- user to overwrite current_hearts and last_heart_lost_at directly from
-- the client SDK. All heart mutations must now go through edge functions
-- that use the service_role key.
--
-- Policies remaining after this migration:
--   SELECT  — users can read their own row (needed for UI display)
--   INSERT  — users can insert their own row on first login (ignoreDuplicates
--             semantics, so ON CONFLICT DO NOTHING; requires only INSERT, not UPDATE)
--   UPDATE  — REMOVED. Only the service_role key (used by edge functions) can write.

DROP POLICY IF EXISTS "Users can update their own hearts" ON public.user_hearts;

-- Sanity-check: confirm the remaining policies are correct.
-- Expected result: two policies — SELECT and INSERT.
-- Run manually to verify:
--   SELECT policyname, cmd FROM pg_policies
--   WHERE tablename = 'user_hearts' ORDER BY cmd;
