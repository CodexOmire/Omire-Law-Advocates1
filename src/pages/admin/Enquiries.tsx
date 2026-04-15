import { useState, useEffect } from 'react';
import { Mail, Phone, Clock, AlertCircle, Search, Filter, RefreshCw, ChevronDown, ChevronUp, User } from 'lucide-react';
import { supabase } from '../../lib/supabase';

interface Inquiry {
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

const URGENCY_OPTIONS = ['all', 'not-urgent', 'urgent', 'very-urgent'];
const STATUS_OPTIONS = ['all', 'new', 'contacted', 'in_progress', 'resolved'];

const URGENCY_LABELS: Record<string, string> = {
  'not-urgent': 'Not Urgent',
  'urgent': 'Urgent',
  'very-urgent': 'Very Urgent',
};

const STATUS_LABELS: Record<string, string> = {
  new: 'New',
  contacted: 'Contacted',
  in_progress: 'In Progress',
  resolved: 'Resolved',
};

const URGENCY_COLORS: Record<string, string> = {
  'very-urgent': 'bg-red-100 text-red-700 border-red-200',
  'urgent': 'bg-orange-100 text-orange-700 border-orange-200',
  'not-urgent': 'bg-blue-100 text-blue-700 border-blue-200',
};

const STATUS_COLORS: Record<string, string> = {
  new: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  contacted: 'bg-blue-100 text-blue-700 border-blue-200',
  in_progress: 'bg-amber-100 text-amber-700 border-amber-200',
  resolved: 'bg-gray-100 text-gray-600 border-gray-200',
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const db = supabase as any;

export default function AdminEnquiries() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [filtered, setFiltered] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [urgencyFilter, setUrgencyFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  useEffect(() => {
    fetchInquiries();
  }, []);

  useEffect(() => {
    let result = inquiries;
    if (urgencyFilter !== 'all') result = result.filter(i => i.urgency === urgencyFilter);
    if (statusFilter !== 'all') result = result.filter(i => i.status === statusFilter);
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(i =>
        i.full_name.toLowerCase().includes(q) ||
        i.email.toLowerCase().includes(q) ||
        i.legal_matter?.toLowerCase().includes(q) ||
        i.message?.toLowerCase().includes(q)
      );
    }
    setFiltered(result);
  }, [inquiries, urgencyFilter, statusFilter, search]);

  const fetchInquiries = async () => {
    setLoading(true);
    const { data } = await db
      .from('contact_inquiries')
      .select('*')
      .order('created_at', { ascending: false });
    setInquiries(data || []);
    setLoading(false);
  };

  const updateStatus = async (id: string, status: string) => {
    setUpdatingId(id);
    await db
      .from('contact_inquiries')
      .update({ status, updated_at: new Date().toISOString() })
      .eq('id', id);
    setInquiries(prev => prev.map(i => i.id === id ? { ...i, status } : i));
    setUpdatingId(null);
  };

  const formatDate = (d: string) =>
    new Date(d).toLocaleString('en-KE', {
      year: 'numeric', month: 'short', day: 'numeric',
      hour: '2-digit', minute: '2-digit',
    });

  const stats = {
    total: inquiries.length,
    new: inquiries.filter(i => i.status === 'new').length,
    urgent: inquiries.filter(i => i.urgency === 'urgent' || i.urgency === 'very-urgent').length,
    resolved: inquiries.filter(i => i.status === 'resolved').length,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-8">

        {/* Page header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Client Enquiries</h1>
            <p className="text-sm text-gray-500 mt-1">Manage and respond to incoming contact requests</p>
          </div>
          <button
            onClick={fetchInquiries}
            className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total', value: stats.total, color: 'text-[#003366]' },
            { label: 'New', value: stats.new, color: 'text-emerald-600' },
            { label: 'Urgent', value: stats.urgent, color: 'text-red-600' },
            { label: 'Resolved', value: stats.resolved, color: 'text-gray-500' },
          ].map(({ label, value, color }) => (
            <div key={label} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
              <div className={`text-3xl font-bold ${color} mb-1`}>{value}</div>
              <div className="text-sm text-gray-500">{label}</div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 mb-6 flex flex-wrap gap-3 items-center">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="search"
              placeholder="Search by name, email or matter..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#BFA14A]"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-400" />
            <select
              value={urgencyFilter}
              onChange={e => setUrgencyFilter(e.target.value)}
              className="px-3 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#BFA14A] bg-white text-gray-700"
            >
              {URGENCY_OPTIONS.map(u => (
                <option key={u} value={u}>{u === 'all' ? 'All Urgency' : URGENCY_LABELS[u]}</option>
              ))}
            </select>
            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              className="px-3 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:border-[#BFA14A] bg-white text-gray-700"
            >
              {STATUS_OPTIONS.map(s => (
                <option key={s} value={s}>{s === 'all' ? 'All Status' : STATUS_LABELS[s]}</option>
              ))}
            </select>
          </div>
        </div>

        {/* List */}
        {loading ? (
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="animate-pulse bg-white rounded-xl h-20 border border-gray-100" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-16 text-center">
            <Mail className="w-12 h-12 text-gray-200 mx-auto mb-4" />
            <p className="text-gray-500">
              {inquiries.length === 0 ? 'No enquiries yet.' : 'No results match your filters.'}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map(inquiry => {
              const isExpanded = expandedId === inquiry.id;
              return (
                <div
                  key={inquiry.id}
                  className={`bg-white rounded-xl border shadow-sm transition-all duration-200 ${
                    inquiry.status === 'new'
                      ? 'border-emerald-200 shadow-emerald-50'
                      : 'border-gray-100'
                  }`}
                >
                  {/* Row header */}
                  <div
                    className="flex items-center gap-4 px-6 py-4 cursor-pointer select-none"
                    onClick={() => setExpandedId(isExpanded ? null : inquiry.id)}
                  >
                    <div className="flex-shrink-0 w-9 h-9 rounded-full bg-[#003366]/10 flex items-center justify-center">
                      <User className="w-4 h-4 text-[#003366]" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 flex-wrap">
                        <span className="font-semibold text-gray-900 text-sm">{inquiry.full_name}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${URGENCY_COLORS[inquiry.urgency] || 'bg-gray-100 text-gray-600 border-gray-200'}`}>
                          {URGENCY_LABELS[inquiry.urgency] || inquiry.urgency}
                        </span>
                        <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${STATUS_COLORS[inquiry.status] || 'bg-gray-100 text-gray-600 border-gray-200'}`}>
                          {STATUS_LABELS[inquiry.status] || inquiry.status}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 mt-1 text-xs text-gray-400">
                        <span>{inquiry.legal_matter}</span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {formatDate(inquiry.created_at)}
                        </span>
                      </div>
                    </div>

                    {/* Status changer */}
                    <div className="flex-shrink-0" onClick={e => e.stopPropagation()}>
                      <select
                        value={inquiry.status}
                        disabled={updatingId === inquiry.id}
                        onChange={e => updateStatus(inquiry.id, e.target.value)}
                        className="px-3 py-1.5 border border-gray-200 rounded-lg text-xs outline-none focus:border-[#BFA14A] bg-white text-gray-700 disabled:opacity-50"
                      >
                        {STATUS_OPTIONS.filter(s => s !== 'all').map(s => (
                          <option key={s} value={s}>{STATUS_LABELS[s]}</option>
                        ))}
                      </select>
                    </div>

                    <div className="flex-shrink-0 text-gray-400">
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </div>

                  {/* Expanded details */}
                  {isExpanded && (
                    <div className="border-t border-gray-100 px-6 py-5 bg-gray-50/50 rounded-b-xl">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Contact Details</h4>
                          <div className="space-y-2">
                            <a
                              href={`mailto:${inquiry.email}`}
                              className="flex items-center gap-2 text-sm text-[#003366] hover:text-[#BFA14A] transition-colors"
                            >
                              <Mail className="w-4 h-4 flex-shrink-0" />
                              {inquiry.email}
                            </a>
                            <a
                              href={`tel:${inquiry.phone}`}
                              className="flex items-center gap-2 text-sm text-[#003366] hover:text-[#BFA14A] transition-colors"
                            >
                              <Phone className="w-4 h-4 flex-shrink-0" />
                              {inquiry.phone}
                            </a>
                          </div>

                          <div className="mt-4 flex gap-3">
                            <a
                              href={`mailto:${inquiry.email}?subject=Re: Your Legal Enquiry — Omire Law Advocates`}
                              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#003366] text-white text-xs font-semibold rounded-lg hover:bg-[#BFA14A] transition-colors"
                            >
                              <Mail className="w-3.5 h-3.5" />
                              Reply via Email
                            </a>
                            <a
                              href={`tel:${inquiry.phone}`}
                              className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#003366] text-[#003366] text-xs font-semibold rounded-lg hover:bg-[#003366] hover:text-white transition-colors"
                            >
                              <Phone className="w-3.5 h-3.5" />
                              Call
                            </a>
                          </div>
                        </div>

                        <div>
                          <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Message</h4>
                          <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line bg-white border border-gray-100 rounded-lg p-4">
                            {inquiry.message}
                          </p>
                          {inquiry.updated_at && inquiry.updated_at !== inquiry.created_at && (
                            <p className="text-xs text-gray-400 mt-2 flex items-center gap-1">
                              <AlertCircle className="w-3 h-3" />
                              Last updated {formatDate(inquiry.updated_at)}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
