/*
  # Add Admin Role Support

  1. Changes
    - Add `is_admin` column to user_profiles table
    - Add RLS policy to allow admins to insert phrases
    - Add RLS policy to allow admins to update phrases
    - Add RLS policy to allow admins to delete phrases
  
  2. Security
    - Only users with `is_admin = true` can modify phrases
    - All authenticated users can still read phrases
*/

-- Add is_admin column to user_profiles if it doesn't exist
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'user_profiles' AND column_name = 'is_admin'
  ) THEN
    ALTER TABLE user_profiles ADD COLUMN is_admin boolean DEFAULT false;
  END IF;
END $$;

-- Helper function to check if user is admin
CREATE OR REPLACE FUNCTION is_admin()
RETURNS boolean AS $$
BEGIN
  RETURN COALESCE(
    (SELECT is_admin FROM user_profiles WHERE user_id = auth.uid()),
    false
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Admin policies for phrases table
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