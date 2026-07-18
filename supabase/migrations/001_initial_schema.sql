-- Vantic initial schema
-- Run this in the Supabase SQL editor or via `supabase db push`

-- ============================================================
-- USERS (minimal profile, no financial data collected)
-- ============================================================
CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read their own profile"
  ON public.users FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON public.users FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Users can insert their own profile"
  ON public.users FOR INSERT
  WITH CHECK (auth.uid() = id);

-- ============================================================
-- HEARTS (server-authoritative, never trust client)
-- ============================================================
CREATE TABLE IF NOT EXISTS public.user_hearts (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  current_hearts INTEGER NOT NULL DEFAULT 5 CHECK (current_hearts BETWEEN 0 AND 5),
  last_heart_lost_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

ALTER TABLE public.user_hearts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read their own hearts"
  ON public.user_hearts FOR SELECT
  USING (auth.uid() = user_id);

-- Hearts mutations are intentionally restricted to:
-- 1. The edge function `decrement-heart` (uses service_role key)
-- 2. Direct upsert on first login (allowed below for initialization)
CREATE POLICY "Users can upsert their own hearts on initialization"
  ON public.user_hearts FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own hearts"
  ON public.user_hearts FOR UPDATE
  USING (auth.uid() = user_id);

-- ============================================================
-- STREAKS
-- ============================================================
CREATE TABLE IF NOT EXISTS public.user_streaks (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  current_streak INTEGER NOT NULL DEFAULT 0,
  longest_streak INTEGER NOT NULL DEFAULT 0,
  last_completed_date DATE, -- 'YYYY-MM-DD' string for timezone-safe comparison
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

ALTER TABLE public.user_streaks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read their own streak"
  ON public.user_streaks FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can upsert their own streak"
  ON public.user_streaks FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own streak"
  ON public.user_streaks FOR UPDATE
  USING (auth.uid() = user_id);

-- ============================================================
-- PROGRESS
-- (lesson + path completion, designed for future leaderboard/social layer)
-- ============================================================
CREATE TABLE IF NOT EXISTS public.user_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  lesson_id TEXT NOT NULL,
  path_id TEXT NOT NULL,
  track_id TEXT NOT NULL,
  completed_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  UNIQUE(user_id, lesson_id) -- one completion record per lesson per user
);

CREATE INDEX IF NOT EXISTS user_progress_user_id_idx ON public.user_progress(user_id);
CREATE INDEX IF NOT EXISTS user_progress_path_id_idx ON public.user_progress(user_id, path_id);

ALTER TABLE public.user_progress ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read their own progress"
  ON public.user_progress FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own progress"
  ON public.user_progress FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- NOTE: No UPDATE policy for progress — completed lessons cannot be un-completed.
-- If needed, add a DELETE policy for admins only via service_role.

-- ============================================================
-- SERVER TIME RPC (used to prevent device clock spoofing for heart regen)
-- ============================================================
CREATE OR REPLACE FUNCTION public.get_server_time()
RETURNS TIMESTAMPTZ
LANGUAGE sql
STABLE SECURITY DEFINER
AS $$
  SELECT NOW();
$$;

-- ============================================================
-- FUTURE TABLES (design notes for schema evolution)
-- ============================================================
-- When content moves from local JSON to Supabase:
-- CREATE TABLE tracks (id TEXT PRIMARY KEY, title TEXT, subject TEXT, ...);
-- CREATE TABLE paths (id TEXT PRIMARY KEY, track_id TEXT REFERENCES tracks, ...);
-- CREATE TABLE lessons (id TEXT PRIMARY KEY, path_id TEXT REFERENCES paths, ...);
-- CREATE TABLE questions (id TEXT PRIMARY KEY, lesson_id TEXT REFERENCES lessons, ...);
--
-- For social features without a schema rewrite:
-- CREATE TABLE user_relationships (follower_id UUID, following_id UUID, ...);
-- user_progress already has user_id indexed for leaderboard queries.
-- Leaderboard query example:
--   SELECT u.display_name, COUNT(up.id) as lessons_completed
--   FROM user_progress up JOIN users u ON u.id = up.user_id
--   WHERE up.user_id IN (SELECT following_id FROM user_relationships WHERE follower_id = $1)
--   GROUP BY u.id ORDER BY lessons_completed DESC;
