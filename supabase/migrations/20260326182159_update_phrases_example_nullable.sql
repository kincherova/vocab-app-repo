/*
  # Make example column nullable
  
  ## Changes
  1. Modify the phrases table to make the 'example' column nullable
     - This column is being replaced by example_sentence_1 and example_sentence_2
     - Keeping it for backward compatibility but making it optional
  
  2. No security changes
*/

-- Make the example column nullable
ALTER TABLE phrases ALTER COLUMN example DROP NOT NULL;