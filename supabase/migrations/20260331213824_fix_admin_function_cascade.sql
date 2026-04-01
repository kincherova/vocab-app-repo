/*
  # Fix Admin Function with CASCADE

  ## Changes
  1. Drop existing policies and function
  2. Recreate the is_admin() function with correct column reference (id instead of user_id)
  3. Recreate all admin policies for phrases table
  
  ## Security
  - Only users with is_admin = true can insert, update, or delete phrases
  - All users can still read phrases
*/

-- Drop existing policies
DROP POLICY IF EXISTS "Admins can insert phrases" ON phrases;
DROP POLICY IF EXISTS "Admins can update phrases" ON phrases;
DROP POLICY IF EXISTS "Admins can delete phrases" ON phrases;

-- Drop and recreate the function with correct column reference
DROP FUNCTION IF EXISTS is_admin() CASCADE;

CREATE OR REPLACE FUNCTION is_admin()
RETURNS boolean AS $$
BEGIN
  RETURN COALESCE(
    (SELECT is_admin FROM user_profiles WHERE id = auth.uid()),
    false
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Recreate admin policies for phrases table
CREATE POLICY "Admins can insert phrases"
  ON phrases FOR INSERT
  TO authenticated
  WITH CHECK (is_admin());

CREATE POLICY "Admins can update phrases"
  ON phrases FOR UPDATE
  TO authenticated
  USING (is_admin())
  WITH CHECK (is_admin());

CREATE POLICY "Admins can delete phrases"
  ON phrases FOR DELETE
  TO authenticated
  USING (is_admin());