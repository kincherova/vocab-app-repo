/*
  # Allow Anonymous Access to Phrases
  
  ## Changes
  1. Drop existing restrictive policy for phrases
  2. Create new policy that allows both authenticated and anonymous users to view phrases
     - This enables the lesson system to work without authentication
  
  ## Security
  - Read-only access for all users
  - Write access still requires authentication (not modified)
*/

-- Drop the existing policy
DROP POLICY IF EXISTS "Anyone can view phrases" ON phrases;

-- Create new policy that allows anonymous access
CREATE POLICY "Public can view phrases"
  ON phrases FOR SELECT
  TO anon, authenticated
  USING (true);