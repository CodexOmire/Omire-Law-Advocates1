import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ArrowRight, BookOpen, Search } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { supabase } from '../lib/supabase';

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  author: string;
  category: string;
  tags: string[];
  featured_image: string | null;
  published_at: string | null;
  created_at: string;
}

const CATEGORIES = ['All', 'Corporate Law', 'Real Estate', 'Immigration', 'Litigation', 'Family Law', 'Employment Law'];

const FALLBACK_IMAGE = 'https://images.pexels.com/photos/5668772/pexels-photo-5668772.jpeg?auto=compress&cs=tinysrgb&w=800';

export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [filtered, setFiltered] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchPosts();
  }, []);

  useEffect(() => {
    let result = posts;
    if (activeCategory !== 'All') {
      result = result.filter(p => p.category === activeCategory);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(p =>
        p.title.toLowerCase().includes(q) ||
        (p.excerpt?.toLowerCase().includes(q))
      );
    }
    setFiltered(result);
  }, [posts, activeCategory, search]);

  const fetchPosts = async () => {
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const { data, error } = await (supabase as any)
        .from('blog_posts')
        .select('id, title, slug, excerpt, author, category, tags, featured_image, published_at, created_at')
        .eq('published', true)
        .order('published_at', { ascending: false });

      if (error) throw error;
      setPosts(data || []);
    } catch {
      setPosts([]);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (d: string | null) => {
    if (!d) return '';
    return new Date(d).toLocaleDateString('en-KE', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "name": "Omire Law Advocates Legal Blog",
    "url": "https://omirelawadvocates.co.ke/blog",
    "description": "Legal insights, guides and news from Omire Law Advocates — Kenya's leading law firm.",
    "publisher": {
      "@type": "Organization",
      "name": "Omire Law Advocates",
      "url": "https://omirelawadvocates.co.ke"
    }
  };

  return (
    <div className="pt-24 min-h-screen bg-white">
      <SEOHead
        title="Legal Insights Blog | Omire Law Advocates Kenya"
        description="Expert legal articles, guides and news from Omire Law Advocates. Stay informed on corporate law, real estate, immigration, family law and employment law in Kenya."
        keywords="Kenya legal blog, law articles Kenya, legal guides Kenya, corporate law news Kenya, immigration updates Kenya, employment law Kenya"
        canonicalUrl="https://omirelawadvocates.co.ke/blog"
        structuredData={structuredData}
      />

      {/* Hero */}
      <section className="bg-gradient-to-br from-[#003366] to-[#002244] py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-5 py-2 bg-white/10 rounded-full mb-6">
            <BookOpen className="w-4 h-4 text-[#BFA14A]" />
            <span className="text-white/90 text-sm font-medium">Legal Insights</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Legal Knowledge Hub
          </h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto mb-10">
            Expert articles, legal guides, and news from Kenya's trusted law firm
          </p>
          <div className="relative max-w-xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#777777]" />
            <input
              type="search"
              placeholder="Search articles..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-xl text-[#222222] outline-none focus:ring-2 focus:ring-[#BFA14A]"
            />
          </div>
        </div>
      </section>

      {/* Category filter */}
      <section className="border-b border-gray-100 sticky top-20 z-40 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-3 flex gap-2 overflow-x-auto scrollbar-hide">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeCategory === cat
                  ? 'bg-[#003366] text-white'
                  : 'bg-[#F4F4F4] text-[#555555] hover:bg-[#BFA14A]/10 hover:text-[#BFA14A]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Posts grid */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="animate-pulse bg-[#F4F4F4] rounded-xl h-80" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-24">
              <BookOpen className="w-16 h-16 text-[#BFA14A]/30 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-[#003366] mb-2">No articles found</h2>
              <p className="text-[#777777]">
                {posts.length === 0
                  ? 'Legal guides and articles will appear here soon.'
                  : 'Try a different search or category.'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map(post => (
                <article key={post.id} className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col">
                  <Link to={`/blog/${post.slug}`} className="block overflow-hidden h-52 bg-gray-100 flex-shrink-0">
                    <img
                      src={post.featured_image || FALLBACK_IMAGE}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </Link>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-xs font-semibold px-3 py-1 bg-[#BFA14A]/10 text-[#BFA14A] rounded-full">
                        {post.category}
                      </span>
                    </div>
                    <Link to={`/blog/${post.slug}`}>
                      <h2 className="text-lg font-bold text-[#003366] mb-3 group-hover:text-[#BFA14A] transition-colors line-clamp-2 leading-snug">
                        {post.title}
                      </h2>
                    </Link>
                    {post.excerpt && (
                      <p className="text-[#777777] text-sm leading-relaxed mb-4 line-clamp-3 flex-1">
                        {post.excerpt}
                      </p>
                    )}
                    <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
                      <div className="flex items-center gap-2 text-xs text-[#999999]">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{formatDate(post.published_at || post.created_at)}</span>
                      </div>
                      <Link
                        to={`/blog/${post.slug}`}
                        className="flex items-center gap-1 text-sm font-semibold text-[#003366] hover:text-[#BFA14A] transition-colors"
                      >
                        Read more <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-6 bg-[#F4F4F4]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-[#003366] mb-4">Need Legal Advice?</h2>
          <p className="text-[#777777] mb-8">
            Our team of expert advocates is ready to assist you. Schedule a consultation today.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#003366] text-white font-bold rounded-lg hover:bg-[#BFA14A] transition-colors"
          >
            Book a Consultation <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
