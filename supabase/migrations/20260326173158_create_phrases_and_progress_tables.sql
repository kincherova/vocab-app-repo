/*
  # Vocabulary Learning App Schema

  ## Overview
  Creates the database structure for a vocabulary learning application that helps users master 5 new phrases per day.

  ## New Tables
  
  ### `phrases`
  Stores all available phrases for learning
  - `id` (uuid, primary key) - Unique identifier for each phrase
  - `phrase` (text) - The actual phrase or expression
  - `meaning` (text) - Simple explanation of what the phrase means
  - `example` (text) - Example sentence showing the phrase in context
  - `difficulty` (text) - Difficulty level: 'beginner', 'intermediate', 'advanced'
  - `category` (text) - Category like 'conversation', 'business', 'social', etc.
  - `created_at` (timestamptz) - When the phrase was added

  ### `user_progress`
  Tracks each user's learning progress with phrases
  - `id` (uuid, primary key) - Unique identifier
  - `user_id` (uuid, foreign key) - References auth.users
  - `phrase_id` (uuid, foreign key) - References phrases table
  - `status` (text) - Learning status: 'new', 'learning', 'mastered'
  - `last_reviewed` (timestamptz) - Last time the phrase was reviewed
  - `next_review` (timestamptz) - When the phrase should be reviewed next (spaced repetition)
  - `review_count` (integer) - Number of times reviewed
  - `created_at` (timestamptz) - When learning started

  ## Security
  - Enable RLS on both tables
  - Phrases table: Public read access for all authenticated users
  - User_progress table: Users can only read/write their own progress data
*/

-- Create phrases table
CREATE TABLE IF NOT EXISTS phrases (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  phrase text NOT NULL,
  meaning text NOT NULL,
  example text NOT NULL,
  difficulty text DEFAULT 'beginner' CHECK (difficulty IN ('beginner', 'intermediate', 'advanced')),
  category text DEFAULT 'conversation',
  created_at timestamptz DEFAULT now()
);

-- Create user_progress table
CREATE TABLE IF NOT EXISTS user_progress (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  phrase_id uuid REFERENCES phrases(id) ON DELETE CASCADE,
  status text DEFAULT 'new' CHECK (status IN ('new', 'learning', 'mastered')),
  last_reviewed timestamptz DEFAULT now(),
  next_review timestamptz DEFAULT now(),
  review_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  UNIQUE(user_id, phrase_id)
);

-- Enable RLS
ALTER TABLE phrases ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;

-- Phrases policies: All authenticated users can read phrases
CREATE POLICY "Anyone can view phrases"
  ON phrases FOR SELECT
  TO authenticated
  USING (true);

-- User progress policies: Users can only see their own progress
CREATE POLICY "Users can view own progress"
  ON user_progress FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own progress"
  ON user_progress FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own progress"
  ON user_progress FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own progress"
  ON user_progress FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_user_progress_user_id ON user_progress(user_id);
CREATE INDEX IF NOT EXISTS idx_user_progress_phrase_id ON user_progress(phrase_id);
CREATE INDEX IF NOT EXISTS idx_user_progress_next_review ON user_progress(next_review);
CREATE INDEX IF NOT EXISTS idx_phrases_difficulty ON phrases(difficulty);
CREATE INDEX IF NOT EXISTS idx_phrases_category ON phrases(category);