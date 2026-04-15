import { useEffect } from 'react';

interface SEOHeadProps {
  title: string;
  description: string;
  keywords?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogType?: string;
  canonicalUrl?: string;
  structuredData?: object | object[];
  noSuffix?: boolean;
}

const SITE_NAME = 'Omire Law Advocates';
const DEFAULT_OG_IMAGE = 'https://omirelawadvocates.co.ke/OLA%20LOGO2.png';
const DEFAULT_KEYWORDS = 'law firm Nairobi, corporate lawyer Kenya, real estate lawyer Kenya, immigration lawyer Kenya, litigation Kenya, family lawyer Kenya, employment lawyer Kenya, best law firm Kenya, legal services Kenya';

function upsertMeta(selector: string, attr: string, value: string) {
  let el = document.querySelector(selector) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    const [attrName, attrVal] = attr.includes('=') ? attr.split('=').map(s => s.replace(/['"]/g, '')) : [attr, value];
    if (attrName === 'property') el.setAttribute('property', attrVal);
    else el.name = attrVal;
    document.head.appendChild(el);
  }
  el.content = value;
}

function upsertLink(rel: string, href: string) {
  let el = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.rel = rel;
    document.head.appendChild(el);
  }
  el.href = href;
}

function upsertScript(id: string, content: string) {
  let el = document.querySelector(`script[data-seo="${id}"]`) as HTMLScriptElement | null;
  if (!el) {
    el = document.createElement('script');
    el.type = 'application/ld+json';
    el.setAttribute('data-seo', id);
    document.head.appendChild(el);
  }
  el.textContent = content;
}

export default function SEOHead({
  title,
  description,
  keywords = DEFAULT_KEYWORDS,
  ogTitle,
  ogDescription,
  ogImage = DEFAULT_OG_IMAGE,
  ogType = 'website',
  canonicalUrl,
  structuredData,
  noSuffix = false,
}: SEOHeadProps) {
  useEffect(() => {
    const fullTitle = noSuffix ? title : `${title} | ${SITE_NAME}`;
    document.title = fullTitle;

    const resolvedOgTitle = ogTitle || title;
    const resolvedOgDesc = ogDescription || description;

    // Standard meta
    upsertMeta('meta[name="description"]', 'name=description', description);
    upsertMeta('meta[name="keywords"]', 'name=keywords', keywords);
    upsertMeta('meta[name="robots"]', 'name=robots', 'index, follow');

    // Open Graph
    upsertMeta('meta[property="og:type"]', 'property=og:type', ogType);
    upsertMeta('meta[property="og:site_name"]', 'property=og:site_name', SITE_NAME);
    upsertMeta('meta[property="og:title"]', 'property=og:title', resolvedOgTitle);
    upsertMeta('meta[property="og:description"]', 'property=og:description', resolvedOgDesc);
    upsertMeta('meta[property="og:image"]', 'property=og:image', ogImage);
    if (canonicalUrl) {
      upsertMeta('meta[property="og:url"]', 'property=og:url', canonicalUrl);
    }

    // Twitter Card
    upsertMeta('meta[name="twitter:card"]', 'name=twitter:card', 'summary_large_image');
    upsertMeta('meta[name="twitter:title"]', 'name=twitter:title', resolvedOgTitle);
    upsertMeta('meta[name="twitter:description"]', 'name=twitter:description', resolvedOgDesc);
    upsertMeta('meta[name="twitter:image"]', 'name=twitter:image', ogImage);

    // Canonical
    if (canonicalUrl) {
      upsertLink('canonical', canonicalUrl);
    }

    // Structured data
    if (structuredData) {
      const schemas = Array.isArray(structuredData) ? structuredData : [structuredData];
      schemas.forEach((schema, i) => {
        upsertScript(`page-schema-${i}`, JSON.stringify(schema));
      });
    }
  }, [title, description, keywords, ogTitle, ogDescription, ogImage, ogType, canonicalUrl, structuredData, noSuffix]);

  return null;
}
