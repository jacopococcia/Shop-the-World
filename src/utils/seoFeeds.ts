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
