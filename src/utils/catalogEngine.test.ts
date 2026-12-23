import test from 'node:test';
import assert from 'node:assert/strict';
import { DEMO_PRODUCTS } from '../data/demoProducts';
import { ITALY_AFFILIATE_PRODUCTS } from '../data/italyAffiliateProducts';
import {
  buildProductJsonLd,
  calculateDiscountPercentage,
  evaluateEditorialCompliance,
  filterAndSortProducts,
  formatOriginalPrice,
  getPrimaryCtaLabel,
  parseFiltersFromSearchParams,
  serializeFiltersToSearchParams,
  validateAffiliateUrl,
} from './catalogEngine';
import { DEFAULT_CATEGORIES } from '../data/categories';
import { DEFAULT_COUNTRIES } from '../data/countries';
import {
  buildRobotsTxt,
  buildRssXml,
  buildSitemapXml,
  buildStaticRouteEntries,
  injectRouteMeta,
} from './seoFeeds';

test('formatOriginalPrice formats European currencies cleanly and handles null price', () => {
  assert.equal(formatOriginalPrice(null, 'RON'), 'Price unavailable');
  assert.match(formatOriginalPrice(44.9, 'EUR'), /44\.90/);
  assert.match(formatOriginalPrice(449, 'PLN'), /449/);
  assert.match(formatOriginalPrice(28900, 'HUF'), /28/);
});

test('calculateDiscountPercentage computes rounded savings only when previous > current', () => {
  assert.equal(calculateDiscountPercentage(44.9, 59), 24);
  assert.equal(calculateDiscountPercentage(100, 100), null);
  assert.equal(calculateDiscountPercentage(null, 50), null);
});

test('validateAffiliateUrl preserves UTM parameters and blocks unsafe schemes', () => {
  const ok = validateAffiliateUrl(
    'https://example.com/offer/123?utm_source=shoptheworld&utm_campaign=eu'
  );
  assert.equal(ok.valid, true);
  assert.equal(ok.destinationDomain, 'example.com');
  assert.equal(
    ok.normalizedUrl,
    'https://example.com/offer/123?utm_source=shoptheworld&utm_campaign=eu'
  );

  const badJs = validateAffiliateUrl('javascript:alert(1)');
  assert.equal(badJs.valid, false);
});

test('filterAndSortProducts filters by country, discount, and sorts properly', () => {
  const italyOnly = filterAndSortProducts(DEMO_PRODUCTS, { country: 'italy' });
  assert.ok(italyOnly.length >= 2);
  assert.ok(italyOnly.every((p) => p.country.isoCode === 'IT'));

  const byDiscount = filterAndSortProducts(DEMO_PRODUCTS, { sort: 'discount' });
  assert.ok((byDiscount[0].pricing.discountPercentage || 0) >= 60);
});

test('search handles minor typos across product titles and countries', () => {
  const typoMatches = filterAndSortProducts(DEMO_PRODUCTS, { query: 'espreso' });
  assert.ok(typoMatches.some((p) => p.id === 'prod-it-espresso-01'));

  const countryTypo = filterAndSortProducts(DEMO_PRODUCTS, { query: 'portugl' });
  assert.ok(countryTypo.some((p) => p.country.slug === 'portugal'));
});

test('URL query parameter serialization round-trips filters accurately', () => {
  const params = serializeFiltersToSearchParams({
    country: 'italy',
    category: 'home-living',
    sort: 'discount',
    minDiscount: 20,
    onlyFeatured: true,
  });
  assert.equal(params.get('country'), 'italy');
  assert.equal(params.get('category'), 'home-living');
  assert.equal(params.get('sort'), 'discount');

  const parsed = parseFiltersFromSearchParams(params);
  assert.equal(parsed.country, 'italy');
  assert.equal(parsed.category, 'home-living');
  assert.equal(parsed.sort, 'discount');
  assert.equal(parsed.minDiscount, 20);
  assert.equal(parsed.onlyFeatured, true);
});

test('getPrimaryCtaLabel adapts to missing price and discounts', () => {
  const noPrice = DEMO_PRODUCTS.find((p) => p.pricing.current === null)!;
  assert.equal(getPrimaryCtaLabel(noPrice), 'Check Current Price');

  const highDiscount = DEMO_PRODUCTS.find((p) => (p.pricing.discountPercentage || 0) >= 20)!;
  assert.equal(getPrimaryCtaLabel(highDiscount), 'View Deal');
});

test('evaluateEditorialCompliance blocks unverified reviews, prohibited claims, and unapproved drafts', () => {
  const validProduct = { ...DEMO_PRODUCTS[0], status: 'approved' as const };
  const ok = evaluateEditorialCompliance(validProduct, DEMO_PRODUCTS.slice(1));
  assert.equal(ok.canPublish, true);

  const badProduct = {
    ...DEMO_PRODUCTS[0],
    status: 'draft' as const,
    affiliateDisclosureConfirmed: false,
    description: 'Clinically proven to cure disease and official partner guaranteed lowest price.',
    reviews: [{ text: 'Great product!', rating: 5, author: 'Anon' }],
  };
  const fail = evaluateEditorialCompliance(badProduct, DEMO_PRODUCTS.slice(1));
  assert.equal(fail.canPublish, false);
  assert.ok(fail.blockingErrors.length >= 4);
});

test('buildProductJsonLd omits AggregateRating and Review when not verified on page', () => {
  const noReviewProduct = DEMO_PRODUCTS.find((p) => !p.rating && (!p.reviews || p.reviews.length === 0))!;
  const { productSchema, breadcrumbSchema } = buildProductJsonLd(noReviewProduct);
  assert.equal(productSchema['@type'], 'Product');
  assert.equal('aggregateRating' in productSchema, false);
  assert.equal('review' in productSchema, false);
  assert.equal(breadcrumbSchema['@type'], 'BreadcrumbList');

  const withReviewProduct = DEMO_PRODUCTS.find((p) => Boolean(p.rating && p.reviews && p.reviews.length > 0))!;
  const withJson = buildProductJsonLd(withReviewProduct);
  assert.ok('aggregateRating' in withJson.productSchema);
  assert.ok('review' in withJson.productSchema);
});

test('all 48 live Italian affiliate listings preserve exact links, unique slugs, multi-image galleries, and pass compliance', () => {
  assert.equal(ITALY_AFFILIATE_PRODUCTS.length, 48);
  const slugs = new Set<string>();
  const urls = new Set<string>();

  for (const item of ITALY_AFFILIATE_PRODUCTS) {
    assert.equal(item.isDemo, false);
    assert.equal(item.country.isoCode, 'IT');
    assert.ok(!slugs.has(item.slug), `Duplicate slug: ${item.slug}`);
    slugs.add(item.slug);
    assert.ok(!urls.has(item.affiliateUrl), `Duplicate affiliateUrl: ${item.affiliateUrl}`);
    urls.add(item.affiliateUrl);
    assert.ok(item.images.length >= 2, `Expected multi-image gallery for ${item.id}`);

    const urlCheck = validateAffiliateUrl(item.affiliateUrl);
    assert.equal(urlCheck.valid, true, `Invalid URL for ${item.id}`);
    assert.equal(urlCheck.normalizedUrl, item.affiliateUrl);

    const compliance = evaluateEditorialCompliance(
      item,
      DEMO_PRODUCTS.filter((p) => p.id !== item.id)
    );
    assert.equal(
      compliance.canPublish,
      true,
      `Compliance failed for ${item.id}: ${compliance.blockingErrors.join('; ')}`
    );
    assert.equal(compliance.blockingErrors.length, 0);
    assert.equal(compliance.warnings.length, 0);

    const { productSchema } = buildProductJsonLd(item);
    assert.equal('aggregateRating' in productSchema, false);
    assert.equal('review' in productSchema, false);
  }
});

test('buildSitemapXml, buildRssXml, and buildRobotsTxt generate valid XML and cover live catalog', () => {
  const origin = 'https://shoptheworld.eu';
  const robots = buildRobotsTxt(origin);
  assert.match(robots, /Sitemap: https:\/\/shoptheworld\.eu\/sitemap\.xml/);

  const sitemap = buildSitemapXml(DEFAULT_COUNTRIES, DEFAULT_CATEGORIES, DEMO_PRODUCTS, origin);
  assert.ok(sitemap.startsWith('<?xml version="1.0" encoding="UTF-8"?>'));
  assert.match(sitemap, /<loc>https:\/\/shoptheworld\.eu\/country\/italy<\/loc>/);
  assert.match(
    sitemap,
    /<loc>https:\/\/shoptheworld\.eu\/product\/keto-brucia-integratore-alimentare-compresse-italia<\/loc>/
  );

  const rss = buildRssXml(DEMO_PRODUCTS, origin);
  assert.ok(rss.includes('<rss version="2.0"'));
  assert.ok(rss.includes('href="https://shoptheworld.eu/rss.xml" rel="self"'));
  assert.ok(rss.includes('&amp;'));
  const itemCount = (rss.match(/<item>/g) || []).length;
  const publishedCount = DEMO_PRODUCTS.filter((p) => p.status === 'published').length;
  assert.equal(itemCount, publishedCount);
});

test('every product across the entire catalog includes a bespoke editorial image asset', () => {
  assert.equal(DEMO_PRODUCTS.length, 60);
  for (const product of DEMO_PRODUCTS) {
    assert.ok(
      product.images.some((img) => img.url.startsWith('/src/assets/images/')),
      `Missing bespoke editorial image on ${product.id}`
    );
  }
});

test('buildStaticRouteEntries and injectRouteMeta cover all sitemap routes and escape metadata cleanly', () => {
  const origin = 'https://shoptheworld.eu';
  const routes = buildStaticRouteEntries(DEFAULT_COUNTRIES, DEFAULT_CATEGORIES, DEMO_PRODUCTS, origin);
  const routeSet = new Set(routes.map((r) => r.routePath));

  assert.ok(routeSet.has('/shop'));
  assert.ok(routeSet.has('/country/italy'));
  assert.ok(routeSet.has('/category/beauty-personal-care'));
  assert.ok(routeSet.has('/product/mentalip-alito-spray-orale-tea-tree-menta-eucalipto-limone-2x1-italia'));
  assert.ok(routeSet.has('/admin'));
  assert.ok(routeSet.has('/search'));
  assert.equal(routes.length, 10 + DEFAULT_COUNTRIES.filter((c) => c.isActive).length + DEFAULT_CATEGORIES.filter((c) => c.isVisible).length + DEMO_PRODUCTS.filter((p) => p.status === 'published').length);

  const baseHtml = `<!doctype html><html><head><title>Base</title><meta name="description" content="Base" /><meta property="og:title" content="Base" /><meta property="og:description" content="Base" /><meta name="twitter:title" content="Base" /><meta name="twitter:description" content="Base" /></head><body></body></html>`;
  const injected = injectRouteMeta(
    baseHtml,
    {
      routePath: '/product/test-item',
      title: 'Test & "Item" <1>',
      description: 'Desc & more',
      ogImage: 'https://shoptheworld.eu/src/assets/images/test.jpg',
    },
    origin
  );
  assert.ok(injected.includes('<title>Test &amp; &quot;Item&quot; &lt;1&gt;</title>'));
  assert.ok(injected.includes('<link rel="canonical" href="https://shoptheworld.eu/product/test-item" />'));
  assert.ok(injected.includes('<meta property="og:image" content="https://shoptheworld.eu/src/assets/images/test.jpg" />'));

  const adminHtml = injectRouteMeta(baseHtml, routes.find((r) => r.routePath === '/admin')!, origin);
  assert.ok(adminHtml.includes('<meta name="robots" content="noindex, nofollow" />'));
});

