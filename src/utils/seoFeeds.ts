import { CategoryConfig, CountryConfig, Product } from '../types/catalog';
import { formatOriginalPrice } from './catalogEngine';

export const DEFAULT_SITE_ORIGIN = 'https://shoptheworld.eu';

export function escapeXml(value: string): string {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function buildRobotsTxt(siteOrigin = DEFAULT_SITE_ORIGIN): string {
  const origin = siteOrigin.replace(/\/$/, '');
  return [
    'User-agent: *',
    'Allow: /',
    'Disallow: /admin',
    'Disallow: /api/',
    `Sitemap: ${origin}/sitemap.xml`,
    '',
  ].join('\n');
}

export function buildSitemapXml(
  countries: CountryConfig[],
  categories: CategoryConfig[],
  products: Product[],
  siteOrigin = DEFAULT_SITE_ORIGIN
): string {
  const origin = siteOrigin.replace(/\/$/, '');
  const nowDate = new Date().toISOString().slice(0, 10);

  const staticRoutes: { path: string; changefreq: string; priority: string; lastmod?: string }[] = [
    { path: '/', changefreq: 'daily', priority: '1.0', lastmod: nowDate },
    { path: '/shop', changefreq: 'daily', priority: '0.9', lastmod: nowDate },
    { path: '/about', changefreq: 'monthly', priority: '0.5' },
    { path: '/contact', changefreq: 'monthly', priority: '0.4' },
    { path: '/editorial-policy', changefreq: 'monthly', priority: '0.5' },
    { path: '/affiliate-disclosure', changefreq: 'monthly', priority: '0.5' },
    { path: '/privacy-policy', changefreq: 'monthly', priority: '0.3' },
    { path: '/cookie-policy', changefreq: 'monthly', priority: '0.3' },
    { path: '/terms-of-use', changefreq: 'monthly', priority: '0.3' },
  ];

  const countryRoutes = countries
    .filter((c) => c.isActive)
    .map((c) => ({
      path: `/country/${c.slug}`,
      changefreq: 'daily',
      priority: '0.8',
      lastmod: nowDate,
    }));

  const categoryRoutes = categories
    .filter((c) => c.isVisible)
    .map((c) => ({
      path: `/category/${c.slug}`,
      changefreq: 'weekly',
      priority: '0.7',
      lastmod: nowDate,
    }));

  const productRoutes = products
    .filter((p) => p.status === 'published')
    .sort(
      (a, b) =>
        new Date(b.updatedAt || b.createdAt).getTime() -
        new Date(a.updatedAt || a.createdAt).getTime()
    )
    .map((p) => ({
      path: `/product/${p.slug}`,
      changefreq: 'daily',
      priority: p.isDemo ? '0.6' : '0.9',
      lastmod: (p.updatedAt || p.createdAt || nowDate).slice(0, 10),
    }));

  const entries = [...staticRoutes, ...countryRoutes, ...categoryRoutes, ...productRoutes];

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries.map((entry) => {
      const lines = [
        '  <url>',
        `    <loc>${escapeXml(`${origin}${entry.path}`)}</loc>`,
      ];
      if (entry.lastmod) {
        lines.push(`    <lastmod>${escapeXml(entry.lastmod)}</lastmod>`);
      }
      lines.push(`    <changefreq>${entry.changefreq}</changefreq>`);
      lines.push(`    <priority>${entry.priority}</priority>`);
      lines.push('  </url>');
      return lines.join('\n');
    }),
    '</urlset>',
    '',
  ].join('\n');
}

export function buildRssXml(
  products: Product[],
  siteOrigin = DEFAULT_SITE_ORIGIN
): string {
  const origin = siteOrigin.replace(/\/$/, '');
  const published = products
    .filter((p) => p.status === 'published')
    .sort(
      (a, b) =>
        new Date(b.updatedAt || b.createdAt).getTime() -
        new Date(a.updatedAt || a.createdAt).getTime()
    );

  const latestDate =
    published[0]?.updatedAt || published[0]?.createdAt || new Date().toISOString();

  const itemsXml = published.map((product) => {
    const productUrl = `${origin}/product/${product.slug}`;
    const priceLabel =
      product.pricing.current !== null && product.pricing.current !== undefined
        ? formatOriginalPrice(product.pricing.current, product.pricing.currency)
        : product.pricing.priceLabel || 'Price unavailable';
    const summaryText =
      product.editorialSections?.shortSummary ||
      product.shortDescription ||
      product.description.slice(0, 260);
    const descriptionBody = `${summaryText} (${product.country.name} · ${priceLabel} · ${product.retailer.name})`;
    const pubDate = new Date(product.createdAt || product.updatedAt).toUTCString();

    return [
      '    <item>',
      `      <title>${escapeXml(product.title)}</title>`,
      `      <link>${escapeXml(productUrl)}</link>`,
      `      <guid isPermaLink="true">${escapeXml(productUrl)}</guid>`,
      `      <pubDate>${escapeXml(pubDate)}</pubDate>`,
      `      <category>${escapeXml(product.country.name)}</category>`,
      `      <category>${escapeXml(product.category.name)}</category>`,
      `      <description>${escapeXml(descriptionBody)}</description>`,
      '    </item>',
    ].join('\n');
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    '    <title>Shop the World – Curated Retail Offers Across Europe</title>',
    `    <link>${escapeXml(`${origin}/`)}</link>`,
    `    <atom:link href="${escapeXml(`${origin}/rss.xml`)}" rel="self" type="application/rss+xml" />`,
    '    <description>Curated product discoveries and special retail offers from external merchants across 19 European markets.</description>',
    '    <language>en</language>',
    `    <lastBuildDate>${escapeXml(new Date(latestDate).toUTCString())}</lastBuildDate>`,
    ...itemsXml,
    '  </channel>',
    '</rss>',
    '',
  ].join('\n');
}

export function buildProductsJsonFeed(
  products: Product[],
  siteOrigin = DEFAULT_SITE_ORIGIN
) {
  const origin = siteOrigin.replace(/\/$/, '');
  return {
    source: 'Shop the World',
    domain: origin,
    disclaimer:
      'Prices and availability are provided by external retailers and may change. Review merchant terms before purchasing.',
    items: products
      .filter((p) => p.status === 'published')
      .map((p) => ({
        id: p.id,
        slug: p.slug,
        url: `${origin}/product/${p.slug}`,
        title: p.title,
        country: p.country,
        category: p.category,
        pricing: p.pricing,
        retailer: p.retailer.name,
        isDemo: Boolean(p.isDemo),
        updatedAt: p.updatedAt,
      })),
  };
}

export interface StaticRouteEntry {
  routePath: string;
  title: string;
  description: string;
  ogImage?: string;
  noIndex?: boolean;
}

export function buildStaticRouteEntries(
  countries: CountryConfig[],
  categories: CategoryConfig[],
  products: Product[],
  siteOrigin = DEFAULT_SITE_ORIGIN
): StaticRouteEntry[] {
  const origin = siteOrigin.replace(/\/$/, '');

  const staticPages: StaticRouteEntry[] = [
    {
      routePath: '/shop',
      title: 'Shop All European Offers | Shop the World',
      description:
        'Browse and filter curated European retail offers by country, category, price, and merchant with transparent affiliate disclosure.',
    },
    {
      routePath: '/about',
      title: 'About Shop the World',
      description:
        'Learn how Shop the World curates retail offers across 19 European markets with clear editorial standards and transparent merchant attribution.',
    },
    {
      routePath: '/contact',
      title: 'Contact Shop the World',
      description:
        'Get in touch with the Shop the World editorial team regarding listings, corrections, partnerships, or privacy requests.',
    },
    {
      routePath: '/editorial-policy',
      title: 'Editorial Policy | Shop the World',
      description:
        'Read our editorial guidelines, fact-checking rules, prohibited claim checks, and review attribution standards.',
    },
    {
      routePath: '/affiliate-disclosure',
      title: 'Affiliate Disclosure | Shop the World',
      description:
        'Understand how Shop the World participates in affiliate programs and links directly to external European retailers.',
    },
    {
      routePath: '/privacy-policy',
      title: 'Privacy Policy | Shop the World',
      description:
        'Review how Shop the World handles privacy, essential storage, consent preferences, and GDPR rights.',
    },
    {
      routePath: '/cookie-policy',
      title: 'Cookie Policy | Shop the World',
      description:
        'Information on essential local storage and optional consent-based analytics used on Shop the World.',
    },
    {
      routePath: '/terms-of-use',
      title: 'Terms of Use | Shop the World',
      description:
        'Terms governing access to Shop the World product listings, external merchant links, and informational content.',
    },
    {
      routePath: '/search',
      title: 'Search Offers | Shop the World',
      description: 'Search curated European products by title, ingredient, country, or retailer.',
      noIndex: true,
    },
    {
      routePath: '/admin',
      title: 'Editorial CMS Dashboard | Shop the World',
      description: 'Editorial catalog management dashboard for Shop the World.',
      noIndex: true,
    },
  ];

  const countryPages: StaticRouteEntry[] = countries
    .filter((c) => c.isActive)
    .map((c) => ({
      routePath: `/country/${c.slug}`,
      title: c.seoTitle || `Best Deals from ${c.name} | Shop the World`,
      description:
        c.seoDescription ||
        c.introText ||
        `Discover curated retail offers and products available from external merchants in ${c.name}.`,
    }));

  const categoryPages: StaticRouteEntry[] = categories
    .filter((cat) => cat.isVisible)
    .map((cat) => ({
      routePath: `/category/${cat.slug}`,
      title: `${cat.name} | Shop the World`,
      description:
        cat.description ||
        `Explore curated ${cat.name} product offers across European retail markets.`,
    }));

  const productPages: StaticRouteEntry[] = products
    .filter((p) => p.status === 'published')
    .map((p) => {
      const firstImage = p.images?.[0]?.url;
      const ogImage =
        firstImage && !firstImage.startsWith('preset://') && !firstImage.startsWith('demo://')
          ? firstImage.startsWith('http')
            ? firstImage
            : `${origin}${firstImage}`
          : undefined;
      return {
        routePath: `/product/${p.slug}`,
        title: p.seo?.metaTitle || `${p.title} | Shop the World`,
        description: p.seo?.metaDescription || p.shortDescription || p.description.slice(0, 160),
        ogImage,
      };
    });

  return [...staticPages, ...countryPages, ...categoryPages, ...productPages];
}

export function injectRouteMeta(
  baseHtml: string,
  route: StaticRouteEntry,
  siteOrigin = DEFAULT_SITE_ORIGIN
): string {
  const origin = siteOrigin.replace(/\/$/, '');
  const canonicalUrl =
    route.routePath === '/' ? `${origin}/` : `${origin}${route.routePath}`;
  const safeTitle = escapeXml(route.title);
  const safeDesc = escapeXml(route.description);
  const safeCanonical = escapeXml(canonicalUrl);

  let html = baseHtml
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/?>/i,
      `<meta name="description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/?>/i,
      `<meta property="og:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/?>/i,
      `<meta property="og:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/?>/i,
      `<meta name="twitter:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/?>/i,
      `<meta name="twitter:description" content="${safeDesc}" />`
    );

  const extraHeadTags = [
    `<link rel="canonical" href="${safeCanonical}" />`,
    `<meta property="og:url" content="${safeCanonical}" />`,
  ];
  if (route.ogImage) {
    const safeImage = escapeXml(route.ogImage);
    extraHeadTags.push(`<meta property="og:image" content="${safeImage}" />`);
    extraHeadTags.push(`<meta name="twitter:image" content="${safeImage}" />`);
  }
  if (route.noIndex) {
    extraHeadTags.push('<meta name="robots" content="noindex, nofollow" />');
  }

  html = html.replace(/<\/head>/i, `    ${extraHeadTags.join('\n    ')}\n  </head>`);
  return html;
}

