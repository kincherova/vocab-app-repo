/*
  # Add Spanish Translations to Phrases

  1. Changes
    - Add `meaning_es` column to `phrases` table to store Spanish translations of phrase meanings
    - Add `example_es` column to `phrases` table to store Spanish translations of examples
    - Make both columns nullable to allow gradual population of translations
  
  2. Notes
    - Existing data will remain unchanged
    - Spanish translations can be added gradually
    - The app will fall back to English if Spanish translation is not available
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'phrases' AND column_name = 'meaning_es'
  ) THEN
    ALTER TABLE phrases ADD COLUMN meaning_es text;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'phrases' AND column_name = 'example_es'
  ) THEN
    ALTER TABLE phrases ADD COLUMN example_es text;
  END IF;
END $$;
