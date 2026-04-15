import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Save, ArrowLeft, Eye, EyeOff, Loader2, AlertCircle, CheckCircle } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import RichEditor from '../../components/RichEditor';

const CATEGORIES = [
  'Corporate Law',
  'Real Estate',
  'Immigration',
  'Litigation',
  'Family Law',
  'Employment Law',
  'General Legal',
];

interface FormData {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: string;
  category: string;
  tags: string;
  featured_image: string;
  published: boolean;
}

const defaultForm: FormData = {
  title: '',
  slug: '',
  excerpt: '',
  content: '',
  author: 'Omire Law Advocates',
  category: 'Corporate Law',
  tags: '',
  featured_image: '',
  published: false,
};

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export default function BlogEditor() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  const [form, setForm] = useState<FormData>(defaultForm);
  const [slugManual, setSlugManual] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saved' | 'error'>('idle');
  const [loading, setLoading] = useState(isEditing);

  useEffect(() => {
    if (isEditing && id) loadPost(id);
  }, [id, isEditing]);

  const loadPost = async (postId: string) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data, error } = await (supabase as any)
      .from('blog_posts')
      .select('*')
      .eq('id', postId)
      .maybeSingle();

    if (error || !data) {
      navigate('/admin/blog');
      return;
    }

    setForm({
      title: data.title,
      slug: data.slug,
      excerpt: data.excerpt || '',
      content: data.content,
      author: data.author,
      category: data.category,
      tags: Array.isArray(data.tags) ? data.tags.join(', ') : '',
      featured_image: data.featured_image || '',
      published: data.published,
    });
    setSlugManual(true);
    setLoading(false);
  };

  const handleTitleChange = (value: string) => {
    setForm(prev => ({
      ...prev,
      title: value,
      slug: slugManual ? prev.slug : slugify(value),
    }));
  };

  const handleSlugChange = (value: string) => {
    setSlugManual(true);
    setForm(prev => ({ ...prev, slug: slugify(value) }));
  };

  const handleChange = useCallback((field: keyof FormData, value: string | boolean) => {
    setForm(prev => ({ ...prev, [field]: value }));
  }, []);

  const validate = () => {
    if (!form.title.trim()) return 'Title is required';
    if (!form.slug.trim()) return 'Slug is required';
    if (!form.content.trim()) return 'Content is required';
    if (!form.author.trim()) return 'Author is required';
    return null;
  };

  const handleSave = async (publishOverride?: boolean) => {
    const error = validate();
    if (error) {
      alert(error);
      return;
    }

    setSaving(true);
    setSaveStatus('idle');

    const shouldPublish = publishOverride !== undefined ? publishOverride : form.published;
    const tagsArray = form.tags
      .split(',')
      .map(t => t.trim())
      .filter(Boolean);

    const payload = {
      title: form.title.trim(),
      slug: form.slug.trim(),
      excerpt: form.excerpt.trim() || null,
      content: form.content.trim(),
      author: form.author.trim(),
      category: form.category,
      tags: tagsArray,
      featured_image: form.featured_image.trim() || null,
      published: shouldPublish,
      published_at: shouldPublish ? (isEditing ? undefined : new Date().toISOString()) : null,
      updated_at: new Date().toISOString(),
    };

    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const db = supabase as any;
      if (isEditing && id) {
        const { error: updateError } = await db
          .from('blog_posts')
          .update(payload)
          .eq('id', id);
        if (updateError) throw updateError;
      } else {
        const { data: newPost, error: insertError } = await db
          .from('blog_posts')
          .insert([{ ...payload, created_at: new Date().toISOString() }])
          .select('id')
          .single();
        if (insertError) throw insertError;
        navigate(`/admin/blog/${newPost.id}`, { replace: true });
      }

      setForm(prev => ({ ...prev, published: shouldPublish }));
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus('idle'), 3000);
    } catch {
      setSaveStatus('error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Loader2 className="w-8 h-8 animate-spin text-[#003366]" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Editor toolbar */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/admin/blog" className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors text-sm">
              <ArrowLeft className="w-4 h-4" />
              All Articles
            </Link>
            <span className="text-gray-300">|</span>
            <span className="text-sm text-gray-500">{isEditing ? 'Edit Article' : 'New Article'}</span>
          </div>

          <div className="flex items-center gap-3">
            {saveStatus === 'saved' && (
              <span className="flex items-center gap-1.5 text-green-600 text-sm font-medium">
                <CheckCircle className="w-4 h-4" /> Saved
              </span>
            )}
            {saveStatus === 'error' && (
              <span className="flex items-center gap-1.5 text-red-600 text-sm font-medium">
                <AlertCircle className="w-4 h-4" /> Error saving
              </span>
            )}

            <button
              onClick={() => handleSave(false)}
              disabled={saving}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
            >
              {saving && !form.published ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <EyeOff className="w-4 h-4" />
              )}
              Save Draft
            </button>

            <button
              onClick={() => handleSave(true)}
              disabled={saving}
              className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#003366] rounded-lg hover:bg-[#BFA14A] transition-colors disabled:opacity-50"
            >
              {saving && form.published ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
              {form.published ? 'Update & Publish' : 'Publish'}
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 max-w-7xl mx-auto w-full px-6 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main editor */}
        <div className="lg:col-span-2 space-y-6">
          {/* Title */}
          <div>
            <input
              type="text"
              placeholder="Article title..."
              value={form.title}
              onChange={e => handleTitleChange(e.target.value)}
              className="w-full text-3xl font-bold text-gray-900 placeholder-gray-300 border-0 border-b-2 border-gray-100 focus:border-[#BFA14A] pb-3 outline-none bg-transparent"
            />
            <div className="flex items-center gap-2 mt-2">
              <span className="text-xs text-gray-400">Slug:</span>
              <input
                type="text"
                value={form.slug}
                onChange={e => handleSlugChange(e.target.value)}
                className="text-xs text-[#BFA14A] bg-transparent border-0 outline-none flex-1 font-mono"
                placeholder="auto-generated-slug"
              />
            </div>
          </div>

          {/* Excerpt */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Excerpt <span className="text-gray-400">(150–160 chars for best SEO)</span></label>
            <textarea
              value={form.excerpt}
              onChange={e => handleChange('excerpt', e.target.value)}
              rows={2}
              placeholder="Short description shown in listings and as the meta description..."
              className="w-full px-4 py-3 border border-gray-200 rounded-lg outline-none focus:border-[#BFA14A] resize-none text-sm text-gray-700 bg-white"
            />
            <div className="text-right text-xs text-gray-400 mt-1">{form.excerpt.length} chars</div>
          </div>

          {/* Content */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Content</label>
            <RichEditor
              value={form.content}
              onChange={html => handleChange('content', html)}
            />
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          {/* Status */}
          <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
            <h3 className="font-semibold text-gray-900 mb-4">Status</h3>
            <div className="flex items-center gap-3">
              <button
                onClick={() => handleChange('published', !form.published)}
                className={`relative w-11 h-6 rounded-full transition-colors ${form.published ? 'bg-green-500' : 'bg-gray-200'}`}
              >
                <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${form.published ? 'translate-x-5' : 'translate-x-0.5'}`} />
              </button>
              <span className={`text-sm font-medium ${form.published ? 'text-green-600' : 'text-gray-500'}`}>
                {form.published ? 'Published' : 'Draft'}
              </span>
            </div>
          </div>

          {/* Category */}
          <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
            <h3 className="font-semibold text-gray-900 mb-3">Category</h3>
            <select
              value={form.category}
              onChange={e => handleChange('category', e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg outline-none focus:border-[#BFA14A] text-sm text-gray-700 bg-white"
            >
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          {/* Author */}
          <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
            <h3 className="font-semibold text-gray-900 mb-3">Author</h3>
            <input
              type="text"
              value={form.author}
              onChange={e => handleChange('author', e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg outline-none focus:border-[#BFA14A] text-sm text-gray-700 bg-white"
            />
          </div>

          {/* Featured Image */}
          <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
            <h3 className="font-semibold text-gray-900 mb-3">Featured Image URL</h3>
            <input
              type="url"
              value={form.featured_image}
              onChange={e => handleChange('featured_image', e.target.value)}
              placeholder="https://..."
              className="w-full px-3 py-2 border border-gray-200 rounded-lg outline-none focus:border-[#BFA14A] text-sm text-gray-700 bg-white"
            />
            {form.featured_image && (
              <div className="mt-3 rounded-lg overflow-hidden h-32 bg-gray-100">
                <img src={form.featured_image} alt="Preview" className="w-full h-full object-cover" />
              </div>
            )}
          </div>

          {/* Tags */}
          <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
            <h3 className="font-semibold text-gray-900 mb-1">Tags</h3>
            <p className="text-xs text-gray-400 mb-3">Comma-separated</p>
            <input
              type="text"
              value={form.tags}
              onChange={e => handleChange('tags', e.target.value)}
              placeholder="company formation, M&A, Kenya..."
              className="w-full px-3 py-2 border border-gray-200 rounded-lg outline-none focus:border-[#BFA14A] text-sm text-gray-700 bg-white"
            />
          </div>

          {/* SEO preview */}
          <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
            <h3 className="font-semibold text-gray-900 mb-3">SEO Preview</h3>
            <div className="text-[#1a0dab] text-sm font-medium truncate">
              {form.title || 'Article Title'} | Omire Law Advocates
            </div>
            <div className="text-[#006621] text-xs mt-1 truncate">
              omirelawadvocates.co.ke/blog/{form.slug || 'article-slug'}
            </div>
            <div className="text-[#545454] text-xs mt-1 line-clamp-2 leading-relaxed">
              {form.excerpt || 'Article excerpt will appear here as the meta description.'}
            </div>
          </div>

          {/* Quick save */}
          <button
            onClick={() => handleSave()}
            disabled={saving}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-[#003366] text-white font-semibold rounded-lg hover:bg-[#BFA14A] transition-colors disabled:opacity-50"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            {form.published ? 'Save Changes' : 'Save Draft'}
          </button>
        </div>
      </div>
    </div>
  );
}
