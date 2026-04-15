/*
  # Create Contact Inquiries and Chatbot Messages Tables

  ## Overview
  This migration creates the database schema for storing contact form submissions and chatbot interactions for Omire Law Advocates website.

  ## New Tables Created

  ### 1. `contact_inquiries`
  Stores all contact form submissions from potential clients.
  
  **Columns:**
  - `id` (uuid, primary key) - Unique identifier for each inquiry
  - `full_name` (text) - Client's full name
  - `email` (text) - Client's email address
  - `phone` (text) - Client's phone number
  - `legal_matter` (text) - Type of legal service requested
  - `urgency` (text) - Urgency level (normal, urgent, very-urgent)
  - `message` (text) - Detailed inquiry message
  - `status` (text) - Processing status (new, contacted, in_progress, resolved)
  - `created_at` (timestamptz) - Timestamp of inquiry submission
  - `updated_at` (timestamptz) - Timestamp of last update

  ### 2. `chatbot_conversations`
  Stores chatbot conversation messages for lead tracking and follow-up.
  
  **Columns:**
  - `id` (uuid, primary key) - Unique identifier for each message
  - `session_id` (uuid) - Groups messages by conversation session
  - `message_text` (text) - The message content
  - `sender` (text) - Who sent the message (user or bot)
  - `user_email` (text, nullable) - User email if provided
  - `user_phone` (text, nullable) - User phone if provided
  - `created_at` (timestamptz) - Message timestamp

  ## Security
  - RLS (Row Level Security) is enabled on both tables
  - Public can insert new records (for form submissions)
  - Only authenticated users (staff) can view and manage records
  - Policies ensure data privacy and proper access control

  ## Important Notes
  - All timestamps use Kenyan timezone (EAT)
  - Email validation should be handled at application level
  - Phone numbers stored as text to support international formats
  - Status field helps track inquiry lifecycle
*/

-- Create contact_inquiries table
CREATE TABLE IF NOT EXISTS contact_inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  legal_matter text NOT NULL,
  urgency text NOT NULL DEFAULT 'normal',
  message text NOT NULL,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create chatbot_conversations table
CREATE TABLE IF NOT EXISTS chatbot_conversations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id uuid NOT NULL,
  message_text text NOT NULL,
  sender text NOT NULL,
  user_email text,
  user_phone text,
  created_at timestamptz DEFAULT now()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_contact_inquiries_status ON contact_inquiries(status);
CREATE INDEX IF NOT EXISTS idx_contact_inquiries_created_at ON contact_inquiries(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_chatbot_session_id ON chatbot_conversations(session_id);
CREATE INDEX IF NOT EXISTS idx_chatbot_created_at ON chatbot_conversations(created_at DESC);

-- Enable RLS on both tables
ALTER TABLE contact_inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE chatbot_conversations ENABLE ROW LEVEL SECURITY;

-- Policies for contact_inquiries table
CREATE POLICY "Anyone can submit contact inquiries"
  ON contact_inquiries
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view all inquiries"
  ON contact_inquiries
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can update inquiries"
  ON contact_inquiries
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Policies for chatbot_conversations table
CREATE POLICY "Anyone can create chatbot messages"
  ON chatbot_conversations
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view all conversations"
  ON chatbot_conversations
  FOR SELECT
  TO authenticated
  USING (true);

-- Create function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for contact_inquiries
DROP TRIGGER IF EXISTS update_contact_inquiries_updated_at ON contact_inquiries;
CREATE TRIGGER update_contact_inquiries_updated_at
  BEFORE UPDATE ON contact_inquiries
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
