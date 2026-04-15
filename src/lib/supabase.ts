import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

let _client: ReturnType<typeof createClient> | null = null;

function getClient() {
  if (!_client) {
    if (!supabaseUrl || !supabaseAnonKey) {
      throw new Error('Supabase not configured. Check VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.');
    }
    _client = createClient(supabaseUrl, supabaseAnonKey);
  }
  return _client;
}

// Proxy-based lazy export: supabase.auth, supabase.from(...), etc. all work correctly
export const supabase = new Proxy({} as ReturnType<typeof createClient>, {
  get(_: unknown, prop: string | symbol) {
    return Reflect.get(getClient(), prop as string);
  }
}) as ReturnType<typeof createClient>;

export interface ContactInquiry {
  id?: string;
  full_name: string;
  email: string;
  phone: string;
  legal_matter: string;
  urgency: string;
  message: string;
  status?: string;
  created_at?: string;
  updated_at?: string;
}

export interface ChatbotMessage {
  id?: string;
  session_id: string;
  message_text: string;
  sender: 'user' | 'bot';
  user_email?: string;
  user_phone?: string;
  created_at?: string;
}

export async function submitContactInquiry(inquiry: Omit<ContactInquiry, 'id' | 'status' | 'created_at' | 'updated_at'>) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data, error } = await (supabase as any)
    .from('contact_inquiries')
    .insert([inquiry])
    .select()
    .maybeSingle();

  if (error) {
    console.error('Error submitting contact inquiry:', error);
    throw error;
  }

  return data;
}

export async function saveChatbotMessage(message: Omit<ChatbotMessage, 'id' | 'created_at'>) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data, error } = await (supabase as any)
    .from('chatbot_conversations')
    .insert([message])
    .select()
    .maybeSingle();

  if (error) {
    console.error('Error saving chatbot message:', error);
    throw error;
  }

  return data;
}
