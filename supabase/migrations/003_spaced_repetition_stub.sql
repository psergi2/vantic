-- ============================================================
-- Migration 003: user_concept_strength — spaced repetition stub
--
-- PURPOSE
-- -------
-- Tracks per-user, per-concept strength as a foundation for a
-- future spaced repetition (SR) system. When SR is fully
-- implemented, this table will drive which concepts are
-- re-surfaced across lessons based on the user's recall streak
-- and elapsed time since last exposure.
--
-- CURRENT BEHAVIOR (stub)
-- -----------------------
-- The table is created and RLS is enabled, but no application
-- logic reads from it yet. correct_streak and last_seen_at are
-- populated but not yet used to reorder lesson queues.
--
-- V2 INTEGRATION HOOK
-- -------------------
-- Location: app/lib/lessonSession.ts  →  advanceSession()
--
-- When a lesson completes (isSessionComplete() returns true),
-- the caller in LessonScreen should upsert one row per mastered
-- concept into this table:
--
--   INSERT INTO user_concept_strength
--     (user_id, concept_id, correct_streak, last_seen_at)
--   VALUES
--     ($userId, $conceptId, 1, now())
--   ON CONFLICT (user_id, concept_id) DO UPDATE
--     SET correct_streak  = user_concept_strength.correct_streak + 1,
--         last_seen_at    = EXCLUDED.last_seen_at;
--
-- The SR algorithm (to be designed in v2) will query rows where:
--   last_seen_at < now() - (interval based on correct_streak)
-- and inject those weak concepts into subsequent lesson queues.
--
-- SCHEMA EVOLUTION NOTES
-- ----------------------
-- - Add `next_review_at TIMESTAMPTZ` when implementing the
--   spaced repetition interval calculation.
-- - Add `ease_factor NUMERIC DEFAULT 2.5` if adopting an
--   SM-2-style algorithm.
-- - The primary key (user_id, concept_id) intentionally scopes
--   strength to the authenticated user — no cross-user data.
-- ============================================================

CREATE TABLE IF NOT EXISTS public.user_concept_strength (
  user_id        UUID        NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  concept_id     TEXT        NOT NULL,
  correct_streak INTEGER     NOT NULL DEFAULT 0,
  last_seen_at   TIMESTAMPTZ,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT now(),

  PRIMARY KEY (user_id, concept_id)
);

CREATE INDEX IF NOT EXISTS user_concept_strength_user_id_idx
  ON public.user_concept_strength (user_id);

-- ── Row Level Security ─────────────────────────────────────────────────────────

ALTER TABLE public.user_concept_strength ENABLE ROW LEVEL SECURITY;

-- Users may read their own concept strength rows.
CREATE POLICY "Users can read their own concept strength"
  ON public.user_concept_strength
  FOR SELECT
  USING (auth.uid() = user_id);

-- Users may insert new concept strength rows for themselves.
CREATE POLICY "Users can insert their own concept strength"
  ON public.user_concept_strength
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Users may update their own concept strength rows
-- (e.g., incrementing correct_streak after re-exposure).
CREATE POLICY "Users can update their own concept strength"
  ON public.user_concept_strength
  FOR UPDATE
  USING (auth.uid() = user_id);

-- NOTE: No DELETE policy for users — concept strength rows are
-- permanent records. Admin cleanup via service_role only.
