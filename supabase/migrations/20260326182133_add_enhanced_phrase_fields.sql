/*
  # Enhanced Phrase Fields for Lesson System
  
  ## Changes
  1. Add new fields to phrases table:
    - `audio_url` (text) - URL for pronunciation audio
    - `definition` (text) - Simple definition for B1 students
    - `example_sentence_1` (text) - First example sentence
    - `example_sentence_2` (text) - Second example sentence
    - `common_mistake` (text) - Warning or tip about common mistakes
    - `spanish_translation` (text) - Optional Spanish translation
  
  2. No security changes - existing RLS policies remain in place
*/

-- Add new columns to phrases table if they don't exist
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'phrases' AND column_name = 'audio_url'
  ) THEN
    ALTER TABLE phrases ADD COLUMN audio_url text;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'phrases' AND column_name = 'definition'
  ) THEN
    ALTER TABLE phrases ADD COLUMN definition text;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'phrases' AND column_name = 'example_sentence_1'
  ) THEN
    ALTER TABLE phrases ADD COLUMN example_sentence_1 text;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'phrases' AND column_name = 'example_sentence_2'
  ) THEN
    ALTER TABLE phrases ADD COLUMN example_sentence_2 text;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'phrases' AND column_name = 'common_mistake'
  ) THEN
    ALTER TABLE phrases ADD COLUMN common_mistake text;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'phrases' AND column_name = 'spanish_translation'
  ) THEN
    ALTER TABLE phrases ADD COLUMN spanish_translation text;
  END IF;
END $$;