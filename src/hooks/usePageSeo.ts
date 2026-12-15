import { useEffect } from 'react';

interface PageSeoOptions {
  title: string;
  description: string;
  canonicalPath?: string;
  ogType?: 'website' | 'product' | 'article';
  ogImage?: string;
  jsonLd?: Record<string, unknown>[];
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function usePageSeo({
  title,
  description,
  canonicalPath,
  ogType = 'website',
  ogImage,
  jsonLd,
}: PageSeoOptions) {
  useEffect(() => {
    document.title = title;

    const origin =
      typeof window !== 'undefined' ? window.location.origin : 'https://shoptheworld.eu';
    const path =
      canonicalPath ||
      (typeof window !== 'undefined' ? window.location.pathname : '/');
    const canonicalUrl = `${origin}${path}`;

    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);

    if (ogImage) {
      const resolvedImage = ogImage.startsWith('http') ? ogImage : `${origin}${ogImage}`;
      upsertMeta('property', 'og:image', resolvedImage);
      upsertMeta('name', 'twitter:image', resolvedImage);
    }

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    // Replace managed JSON-LD scripts cleanly
    const existingScripts = document.querySelectorAll('script[data-stw-jsonld="true"]');
    existingScripts.forEach((node) => node.remove());

    if (jsonLd && jsonLd.length > 0) {
      for (const schema of jsonLd) {
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.dataset.stwJsonld = 'true';
        script.textContent = JSON.stringify(schema);
        document.head.appendChild(script);
      }
    }

    return () => {
      const scripts = document.querySelectorAll('script[data-stw-jsonld="true"]');
      scripts.forEach((node) => node.remove());
    };
  }, [title, description, canonicalPath, ogType, ogImage, jsonLd]);
}
