/*
  # Create Daily Lesson Selections Table

  1. New Tables
    - `daily_lesson_selections`
      - `id` (uuid, primary key) - Unique identifier
      - `user_id` (uuid, foreign key) - References auth.users
      - `lesson_date` (date) - The date for this lesson selection
      - `phrase_ids` (uuid[]) - Array of 5 phrase IDs selected for the day
      - `created_at` (timestamptz) - When the selection was created
      - `completed` (boolean) - Whether the lesson was completed
      - `completed_at` (timestamptz) - When the lesson was completed

  2. Security
    - Enable RLS on the table
    - Users can only read/write their own daily selections
    
  3. Indexes
    - Index on user_id and lesson_date for fast lookups
*/

CREATE TABLE IF NOT EXISTS daily_lesson_selections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  lesson_date date NOT NULL,
  phrase_ids uuid[] NOT NULL,
  created_at timestamptz DEFAULT now(),
  completed boolean DEFAULT false,
  completed_at timestamptz,
  UNIQUE(user_id, lesson_date)
);

ALTER TABLE daily_lesson_selections ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own daily selections"
  ON daily_lesson_selections FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own daily selections"
  ON daily_lesson_selections FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own daily selections"
  ON daily_lesson_selections FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own daily selections"
  ON daily_lesson_selections FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS idx_daily_lesson_user_date ON daily_lesson_selections(user_id, lesson_date);
