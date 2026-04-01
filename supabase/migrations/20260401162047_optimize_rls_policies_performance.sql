/*
  # Optimize RLS Policies for Performance

  1. Changes
    - Replace all `auth.uid()` calls with `(select auth.uid())` in RLS policies
    - This prevents re-evaluation of auth functions for each row, improving query performance at scale
    
  2. Affected Tables
    - `user_progress` - 4 policies updated (select, insert, update, delete)
    - `user_profiles` - 3 policies updated (select, insert, update)
    - `daily_lesson_selections` - 4 policies updated (select, insert, update, delete)
    
  3. Performance Impact
    - Auth function now evaluated once per query instead of once per row
    - Significant performance improvement for queries returning multiple rows
*/

-- Drop and recreate user_progress policies with optimized auth calls
DROP POLICY IF EXISTS "Users can view own progress" ON user_progress;
DROP POLICY IF EXISTS "Users can insert own progress" ON user_progress;
DROP POLICY IF EXISTS "Users can update own progress" ON user_progress;
DROP POLICY IF EXISTS "Users can delete own progress" ON user_progress;

CREATE POLICY "Users can view own progress"
  ON user_progress
  FOR SELECT
  TO authenticated
  USING (user_id = (select auth.uid()));

CREATE POLICY "Users can insert own progress"
  ON user_progress
  FOR INSERT
  TO authenticated
  WITH CHECK (user_id = (select auth.uid()));

CREATE POLICY "Users can update own progress"
  ON user_progress
  FOR UPDATE
  TO authenticated
  USING (user_id = (select auth.uid()))
  WITH CHECK (user_id = (select auth.uid()));

CREATE POLICY "Users can delete own progress"
  ON user_progress
  FOR DELETE
  TO authenticated
  USING (user_id = (select auth.uid()));

-- Drop and recreate user_profiles policies with optimized auth calls
DROP POLICY IF EXISTS "Users can read own profile" ON user_profiles;
DROP POLICY IF EXISTS "Users can insert own profile" ON user_profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON user_profiles;

CREATE POLICY "Users can read own profile"
  ON user_profiles
  FOR SELECT
  TO authenticated
  USING (id = (select auth.uid()));

CREATE POLICY "Users can insert own profile"
  ON user_profiles
  FOR INSERT
  TO authenticated
  WITH CHECK (id = (select auth.uid()));

CREATE POLICY "Users can update own profile"
  ON user_profiles
  FOR UPDATE
  TO authenticated
  USING (id = (select auth.uid()))
  WITH CHECK (id = (select auth.uid()));

-- Drop and recreate daily_lesson_selections policies with optimized auth calls
DROP POLICY IF EXISTS "Users can view own daily selections" ON daily_lesson_selections;
DROP POLICY IF EXISTS "Users can insert own daily selections" ON daily_lesson_selections;
DROP POLICY IF EXISTS "Users can update own daily selections" ON daily_lesson_selections;
DROP POLICY IF EXISTS "Users can delete own daily selections" ON daily_lesson_selections;

CREATE POLICY "Users can view own daily selections"
  ON daily_lesson_selections
  FOR SELECT
  TO authenticated
  USING (user_id = (select auth.uid()));

CREATE POLICY "Users can insert own daily selections"
  ON daily_lesson_selections
  FOR INSERT
  TO authenticated
  WITH CHECK (user_id = (select auth.uid()));

CREATE POLICY "Users can update own daily selections"
  ON daily_lesson_selections
  FOR UPDATE
  TO authenticated
  USING (user_id = (select auth.uid()))
  WITH CHECK (user_id = (select auth.uid()));

CREATE POLICY "Users can delete own daily selections"
  ON daily_lesson_selections
  FOR DELETE
  TO authenticated
  USING (user_id = (select auth.uid()));
