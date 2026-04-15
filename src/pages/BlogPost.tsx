import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Calendar, Tag, ArrowLeft, ArrowRight, User } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { supabase } from '../lib/supabase';

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  author: string;
  category: string;
  tags: string[];
  featured_image: string | null;
  published_at: string | null;
  created_at: string;
}

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [related, setRelated] = useState<BlogPost[]>([]);

  useEffect(() => {
    if (slug) fetchPost(slug);
  }, [slug]);

  const fetchPost = async (postSlug: string) => {
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const db = supabase as any;
      const { data, error } = await db
        .from('blog_posts')
        .select('*')
        .eq('slug', postSlug)
        .eq('published', true)
        .maybeSingle();

      if (error || !data) {
        navigate('/blog', { replace: true });
        return;
      }

      setPost(data);

      // Fetch related posts from same category
      const { data: relatedData } = await db
        .from('blog_posts')
        .select('id, title, slug, excerpt, featured_image, published_at, created_at, category')
        .eq('published', true)
        .eq('category', data.category)
        .neq('id', data.id)
        .limit(3);

      setRelated(relatedData || []);
    } catch {
      navigate('/blog', { replace: true });
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (d: string | null) =>
    d ? new Date(d).toLocaleDateString('en-KE', { year: 'numeric', month: 'long', day: 'numeric' }) : '';

  const readTime = (content: string) => {
    const words = content.trim().split(/\s+/).length;
    return `${Math.max(1, Math.ceil(words / 200))} min read`;
  };

  if (loading) {
    return (
      <div className="pt-24 min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-[#003366] border-t-[#BFA14A] rounded-full animate-spin" />
      </div>
    );
  }

  if (!post) return null;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "description": post.excerpt || '',
    "image": post.featured_image || '',
    "author": {
      "@type": "Person",
      "name": post.author,
      "worksFor": {
        "@type": "Organization",
        "name": "Omire Law Advocates"
      }
    },
    "publisher": {
      "@type": "Organization",
      "name": "Omire Law Advocates",
      "logo": {
        "@type": "ImageObject",
        "url": "https://omirelawadvocates.co.ke/OLA%20LOGO2.png"
      }
    },
    "datePublished": post.published_at || post.created_at,
    "dateModified": post.published_at || post.created_at,
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://omirelawadvocates.co.ke/blog/${post.slug}`
    },
    "keywords": post.tags?.join(', ') || post.category,
    "articleSection": post.category,
    "url": `https://omirelawadvocates.co.ke/blog/${post.slug}`
  };

  return (
    <div className="pt-24 min-h-screen bg-white">
      <SEOHead
        title={post.title}
        description={post.excerpt || `${post.title} — legal insights from Omire Law Advocates, Kenya's trusted law firm.`}
        keywords={post.tags?.join(', ') || post.category}
        canonicalUrl={`https://omirelawadvocates.co.ke/blog/${post.slug}`}
        ogType="article"
        ogImage={post.featured_image || undefined}
        structuredData={structuredData}
      />

      {/* Featured image */}
      {post.featured_image && (
        <div className="w-full h-72 md:h-96 overflow-hidden">
          <img
            src={post.featured_image}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-[#777777] mb-8">
          <Link to="/" className="hover:text-[#BFA14A] transition-colors">Home</Link>
          <span>/</span>
          <Link to="/blog" className="hover:text-[#BFA14A] transition-colors">Blog</Link>
          <span>/</span>
          <span className="text-[#003366] font-medium line-clamp-1">{post.title}</span>
        </nav>

        {/* Category & meta */}
        <div className="flex flex-wrap items-center gap-4 mb-6">
          <span className="px-3 py-1 bg-[#BFA14A]/10 text-[#BFA14A] text-sm font-semibold rounded-full">
            {post.category}
          </span>
          <div className="flex items-center gap-1.5 text-sm text-[#777777]">
            <Calendar className="w-4 h-4" />
            <span>{formatDate(post.published_at || post.created_at)}</span>
          </div>
          <div className="flex items-center gap-1.5 text-sm text-[#777777]">
            <User className="w-4 h-4" />
            <span>{post.author}</span>
          </div>
          <span className="text-sm text-[#999999]">{readTime(post.content)}</span>
        </div>

        {/* Title */}
        <h1 className="text-3xl md:text-4xl font-bold text-[#003366] mb-6 leading-tight">
          {post.title}
        </h1>

        {post.excerpt && (
          <p className="text-xl text-[#555555] leading-relaxed mb-8 border-l-4 border-[#BFA14A] pl-6 italic">
            {post.excerpt}
          </p>
        )}

        {/* Content */}
        <div
          className="prose prose-lg max-w-none text-[#444444] leading-relaxed
            prose-headings:text-[#003366] prose-headings:font-bold
            prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4
            prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3
            prose-p:mb-5 prose-p:leading-8
            prose-strong:text-[#003366]
            prose-a:text-[#BFA14A] prose-a:no-underline hover:prose-a:underline
            prose-ul:my-4 prose-li:mb-2
            prose-blockquote:border-l-4 prose-blockquote:border-[#BFA14A] prose-blockquote:pl-6 prose-blockquote:italic prose-blockquote:text-[#555555]"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="mt-10 pt-6 border-t border-gray-100">
            <div className="flex flex-wrap items-center gap-2">
              <Tag className="w-4 h-4 text-[#777777]" />
              {post.tags.map(tag => (
                <span key={tag} className="px-3 py-1 bg-[#F4F4F4] text-[#555555] text-sm rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="mt-12 pt-8 border-t border-gray-100 flex justify-between">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-[#003366] font-semibold hover:text-[#BFA14A] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Blog
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#003366] text-white text-sm font-semibold rounded-lg hover:bg-[#BFA14A] transition-colors"
          >
            Get Legal Advice <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Related posts */}
      {related.length > 0 && (
        <section className="py-16 px-6 bg-[#F4F4F4]">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl font-bold text-[#003366] mb-8">Related Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map(r => (
                <Link key={r.id} to={`/blog/${r.slug}`} className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300">
                  {r.featured_image && (
                    <div className="h-40 overflow-hidden">
                      <img src={r.featured_image} alt={r.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                    </div>
                  )}
                  <div className="p-5">
                    <span className="text-xs text-[#BFA14A] font-semibold">{r.category}</span>
                    <h3 className="mt-2 font-bold text-[#003366] group-hover:text-[#BFA14A] transition-colors line-clamp-2">{r.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-16 px-6 bg-gradient-to-r from-[#003366] to-[#002244] text-center">
        <h2 className="text-2xl font-bold text-white mb-4">Need Expert Legal Advice?</h2>
        <p className="text-white/80 mb-8">Our advocates are ready to assist you with your legal matters.</p>
        <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-[#BFA14A] text-white font-bold rounded-lg hover:bg-[#d4b560] transition-colors">
          Book a Consultation <ArrowRight className="w-5 h-5" />
        </Link>
      </section>
    </div>
  );
}
