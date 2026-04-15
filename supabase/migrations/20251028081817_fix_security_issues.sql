/*
  # Fix Security Issues

  This migration addresses security concerns identified in the database:

  1. **Remove Unused Indexes**
     - Drop `idx_contact_inquiries_status` (unused)
     - Drop `idx_contact_inquiries_created_at` (unused)
     - Drop `idx_chatbot_session_id` (unused)
     - Drop `idx_chatbot_created_at` (unused)

  2. **Fix Function Search Path**
     - Recreate `update_updated_at_column` function with immutable search_path
     - This prevents potential SQL injection through search_path manipulation

  ## Notes
  - Unused indexes consume storage and slow down write operations
  - Setting search_path in functions prevents security vulnerabilities
  - If these indexes are needed in the future, they can be recreated
*/

-- Drop unused indexes
DROP INDEX IF EXISTS idx_contact_inquiries_status;
DROP INDEX IF EXISTS idx_contact_inquiries_created_at;
DROP INDEX IF EXISTS idx_chatbot_session_id;
DROP INDEX IF EXISTS idx_chatbot_created_at;

-- Drop existing function
DROP FUNCTION IF EXISTS update_updated_at_column() CASCADE;

-- Recreate function with secure search_path
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER
SECURITY DEFINER
SET search_path = public, pg_temp
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- Recreate triggers if they existed
DROP TRIGGER IF EXISTS update_contact_inquiries_updated_at ON contact_inquiries;
CREATE TRIGGER update_contact_inquiries_updated_at
  BEFORE UPDATE ON contact_inquiries
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_blog_posts_updated_at ON blog_posts;
CREATE TRIGGER update_blog_posts_updated_at
  BEFORE UPDATE ON blog_posts
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
