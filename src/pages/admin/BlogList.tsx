import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit2, Trash2, Eye, EyeOff, BookOpen, Calendar, RefreshCw } from 'lucide-react';
import { supabase } from '../../lib/supabase';

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  category: string;
  published: boolean;
  published_at: string | null;
  created_at: string;
  author: string;
}

export default function AdminBlogList() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [togglingId, setTogglingId] = useState<string | null>(null);

  useEffect(() => {
    fetchPosts();
  }, []);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const db = supabase as any;

  const fetchPosts = async () => {
    setLoading(true);
    const { data } = await db
      .from('blog_posts')
      .select('id, title, slug, category, published, published_at, created_at, author')
      .order('created_at', { ascending: false });
    setPosts(data || []);
    setLoading(false);
  };

  const handleTogglePublish = async (post: BlogPost) => {
    setTogglingId(post.id);
    const updates = {
      published: !post.published,
      published_at: !post.published ? new Date().toISOString() : null,
    };
    await db.from('blog_posts').update(updates).eq('id', post.id);
    await fetchPosts();
    setTogglingId(null);
  };

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Delete "${title}"? This cannot be undone.`)) return;
    setDeletingId(id);
    await db.from('blog_posts').delete().eq('id', id);
    await fetchPosts();
    setDeletingId(null);
  };

  const formatDate = (d: string) =>
    new Date(d).toLocaleDateString('en-KE', { year: 'numeric', month: 'short', day: 'numeric' });

  const published = posts.filter(p => p.published).length;
  const drafts = posts.filter(p => !p.published).length;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-1">
              <BookOpen className="w-6 h-6 text-[#003366]" />
              <span className="text-2xl font-bold text-gray-900">{posts.length}</span>
            </div>
            <p className="text-sm text-gray-500">Total Articles</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-1">
              <Eye className="w-6 h-6 text-green-600" />
              <span className="text-2xl font-bold text-gray-900">{published}</span>
            </div>
            <p className="text-sm text-gray-500">Published</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-1">
              <EyeOff className="w-6 h-6 text-amber-500" />
              <span className="text-2xl font-bold text-gray-900">{drafts}</span>
            </div>
            <p className="text-sm text-gray-500">Drafts</p>
          </div>
        </div>

        {/* Actions bar */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">All Articles</h2>
          <div className="flex items-center gap-3">
            <button onClick={fetchPosts} className="p-2 text-gray-500 hover:text-gray-700 transition-colors" title="Refresh">
              <RefreshCw className="w-5 h-5" />
            </button>
            <Link
              to="/admin/blog/new"
              className="flex items-center gap-2 px-5 py-2.5 bg-[#003366] text-white font-semibold rounded-lg hover:bg-[#BFA14A] transition-colors text-sm"
            >
              <Plus className="w-4 h-4" />
              New Article
            </Link>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          {loading ? (
            <div className="p-12 text-center text-gray-400">Loading articles...</div>
          ) : posts.length === 0 ? (
            <div className="p-16 text-center">
              <BookOpen className="w-12 h-12 text-gray-200 mx-auto mb-4" />
              <p className="text-gray-500 mb-4">No articles yet</p>
              <Link to="/admin/blog/new" className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#003366] text-white font-semibold rounded-lg hover:bg-[#BFA14A] transition-colors text-sm">
                <Plus className="w-4 h-4" /> Write your first article
              </Link>
            </div>
          ) : (
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50">
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Title</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">Category</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden lg:table-cell">Author</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">Date</th>
                  <th className="text-right px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody>
                {posts.map((post, i) => (
                  <tr key={post.id} className={`border-b border-gray-50 hover:bg-gray-50/50 transition-colors ${i % 2 === 0 ? '' : 'bg-gray-50/20'}`}>
                    <td className="px-6 py-4">
                      <div className="font-medium text-gray-900 line-clamp-1 max-w-xs">{post.title}</div>
                      <div className="text-xs text-gray-400 mt-0.5">/blog/{post.slug}</div>
                    </td>
                    <td className="px-4 py-4 hidden md:table-cell">
                      <span className="px-2.5 py-1 bg-[#003366]/5 text-[#003366] text-xs rounded-full font-medium">{post.category}</span>
                    </td>
                    <td className="px-4 py-4 text-sm text-gray-500 hidden lg:table-cell">{post.author}</td>
                    <td className="px-4 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${
                        post.published ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                      }`}>
                        {post.published ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                        {post.published ? 'Published' : 'Draft'}
                      </span>
                    </td>
                    <td className="px-4 py-4 hidden md:table-cell">
                      <div className="flex items-center gap-1 text-xs text-gray-400">
                        <Calendar className="w-3.5 h-3.5" />
                        {formatDate(post.published_at || post.created_at)}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => handleTogglePublish(post)}
                          disabled={togglingId === post.id}
                          className={`p-2 rounded-lg transition-colors ${
                            post.published
                              ? 'text-amber-500 hover:bg-amber-50'
                              : 'text-green-600 hover:bg-green-50'
                          }`}
                          title={post.published ? 'Unpublish' : 'Publish'}
                        >
                          {togglingId === post.id ? (
                            <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                          ) : post.published ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                        <Link
                          to={`/admin/blog/${post.id}`}
                          className="p-2 text-[#003366] hover:bg-[#003366]/5 rounded-lg transition-colors"
                          title="Edit"
                        >
                          <Edit2 className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => handleDelete(post.id, post.title)}
                          disabled={deletingId === post.id}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                          title="Delete"
                        >
                          {deletingId === post.id ? (
                            <div className="w-4 h-4 border-2 border-red-500 border-t-transparent rounded-full animate-spin" />
                          ) : (
                            <Trash2 className="w-4 h-4" />
                          )}
                        </button>
                        {post.published && (
                          <Link
                            to={`/blog/${post.slug}`}
                            target="_blank"
                            className="p-2 text-gray-400 hover:bg-gray-100 rounded-lg transition-colors"
                            title="View live"
                          >
                            <Eye className="w-4 h-4" />
                          </Link>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
