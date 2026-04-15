import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { AlertCircle, TrendingUp, Users, MessageSquare, Mail, Phone, Clock } from 'lucide-react';

interface ContactInquiry {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  legal_matter: string;
  urgency: string;
  message: string;
  status: string;
  created_at: string;
  updated_at: string;
}

interface ChatbotConversation {
  id: string;
  session_id: string;
  message_text: string;
  sender: string;
  user_email: string | null;
  user_phone: string | null;
  created_at: string;
}

interface Stats {
  totalInquiries: number;
  newInquiries: number;
  urgentInquiries: number;
  totalConversations: number;
  uniqueSessions: number;
}

const Analytics = () => {
  const [inquiries, setInquiries] = useState<ContactInquiry[]>([]);
  const [conversations, setConversations] = useState<ChatbotConversation[]>([]);
  const [stats, setStats] = useState<Stats>({
    totalInquiries: 0,
    newInquiries: 0,
    urgentInquiries: 0,
    totalConversations: 0,
    uniqueSessions: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      setError(null);

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const db = supabase as any;
      const { data: inquiriesData, error: inquiriesError } = await db
        .from('contact_inquiries')
        .select('*')
        .order('created_at', { ascending: false });

      if (inquiriesError) throw inquiriesError;

      const { data: conversationsData, error: conversationsError } = await db
        .from('chatbot_conversations')
        .select('*')
        .order('created_at', { ascending: false });

      if (conversationsError) throw conversationsError;

      setInquiries(inquiriesData || []);
      setConversations(conversationsData || []);

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const uniqueSessionIds = new Set((conversationsData as any[])?.map((c: any) => c.session_id) || []);

      setStats({
        totalInquiries: (inquiriesData as any[])?.length || 0,
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        newInquiries: (inquiriesData as any[])?.filter((i: any) => i.status === 'new').length || 0,
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        urgentInquiries: (inquiriesData as any[])?.filter((i: any) => i.urgency === 'urgent' || i.urgency === 'very-urgent').length || 0,
        totalConversations: (conversationsData as any[])?.length || 0,
        uniqueSessions: uniqueSessionIds.size,
      });

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load analytics data');
      console.error('Analytics error:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-KE', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'very-urgent':
        return 'bg-red-100 text-red-800';
      case 'urgent':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-blue-100 text-blue-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new':
        return 'bg-green-100 text-green-800';
      case 'contacted':
        return 'bg-blue-100 text-blue-800';
      case 'in_progress':
        return 'bg-yellow-100 text-yellow-800';
      case 'resolved':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-900 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading analytics...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-md">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-900 mb-2 text-center">Unable to Load Analytics</h2>
          <p className="text-gray-600 text-center mb-4">{error}</p>
          <button
            onClick={fetchAnalytics}
            className="w-full bg-blue-900 text-white py-2 px-4 rounded-lg hover:bg-blue-800 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Website Analytics</h1>
          <p className="text-gray-600">Track visitor inquiries and chatbot interactions</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-2">
              <Users className="w-8 h-8 text-blue-900" />
              <span className="text-2xl font-bold text-gray-900">{stats.totalInquiries}</span>
            </div>
            <p className="text-sm text-gray-600">Total Inquiries</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-2">
              <TrendingUp className="w-8 h-8 text-green-600" />
              <span className="text-2xl font-bold text-gray-900">{stats.newInquiries}</span>
            </div>
            <p className="text-sm text-gray-600">New Inquiries</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-2">
              <AlertCircle className="w-8 h-8 text-red-600" />
              <span className="text-2xl font-bold text-gray-900">{stats.urgentInquiries}</span>
            </div>
            <p className="text-sm text-gray-600">Urgent Matters</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-2">
              <MessageSquare className="w-8 h-8 text-purple-600" />
              <span className="text-2xl font-bold text-gray-900">{stats.totalConversations}</span>
            </div>
            <p className="text-sm text-gray-600">Chat Messages</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-2">
              <Users className="w-8 h-8 text-indigo-600" />
              <span className="text-2xl font-bold text-gray-900">{stats.uniqueSessions}</span>
            </div>
            <p className="text-sm text-gray-600">Chat Sessions</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg shadow">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">Contact Inquiries</h2>
            </div>
            <div className="p-6">
              {inquiries.length === 0 ? (
                <p className="text-center text-gray-500 py-8">No inquiries yet</p>
              ) : (
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {inquiries.map((inquiry) => (
                    <div key={inquiry.id} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-semibold text-gray-900">{inquiry.full_name}</h3>
                          <p className="text-sm text-gray-600">{inquiry.legal_matter}</p>
                        </div>
                        <div className="flex gap-2">
                          <span className={`text-xs px-2 py-1 rounded-full ${getUrgencyColor(inquiry.urgency)}`}>
                            {inquiry.urgency}
                          </span>
                          <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(inquiry.status)}`}>
                            {inquiry.status}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
                        <span className="flex items-center gap-1">
                          <Mail className="w-4 h-4" />
                          {inquiry.email}
                        </span>
                        <span className="flex items-center gap-1">
                          <Phone className="w-4 h-4" />
                          {inquiry.phone}
                        </span>
                      </div>
                      <p className="text-sm text-gray-700 mb-2 line-clamp-2">{inquiry.message}</p>
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <Clock className="w-3 h-3" />
                        {formatDate(inquiry.created_at)}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">Recent Chatbot Conversations</h2>
            </div>
            <div className="p-6">
              {conversations.length === 0 ? (
                <p className="text-center text-gray-500 py-8">No conversations yet</p>
              ) : (
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {conversations.slice(0, 20).map((conv) => (
                    <div
                      key={conv.id}
                      className={`p-3 rounded-lg ${
                        conv.sender === 'user'
                          ? 'bg-blue-50 border border-blue-200 ml-4'
                          : 'bg-gray-50 border border-gray-200 mr-4'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-semibold text-gray-700">
                          {conv.sender === 'user' ? 'Visitor' : 'Bot'}
                        </span>
                        <span className="text-xs text-gray-500">
                          {formatDate(conv.created_at)}
                        </span>
                      </div>
                      <p className="text-sm text-gray-800">{conv.message_text}</p>
                      {conv.user_email && (
                        <p className="text-xs text-gray-600 mt-1">
                          <Mail className="w-3 h-3 inline mr-1" />
                          {conv.user_email}
                        </p>
                      )}
                      {conv.user_phone && (
                        <p className="text-xs text-gray-600 mt-1">
                          <Phone className="w-3 h-3 inline mr-1" />
                          {conv.user_phone}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
