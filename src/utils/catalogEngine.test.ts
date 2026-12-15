import test from 'node:test';
import assert from 'node:assert/strict';
import { DEMO_PRODUCTS } from '../data/demoProducts';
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
  assert.equal(byDiscount[0].pricing.discountPercentage, 28);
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

test('live Italian Keto Brucia listing preserves exact affiliate link and passes compliance', () => {
  const keto = DEMO_PRODUCTS.find((p) => p.id === 'prod-it-ketobrucia-01')!;
  assert.ok(keto);
  assert.equal(keto.isDemo, false);
  assert.equal(
    keto.affiliateUrl,
    'https://offerte2019.space/affiliateproject/tracker/click/?pub_id=162d18156abe&land_id=10329'
  );
  const urlCheck = validateAffiliateUrl(keto.affiliateUrl);
  assert.equal(urlCheck.valid, true);
  assert.equal(urlCheck.normalizedUrl, keto.affiliateUrl);

  const compliance = evaluateEditorialCompliance(
    keto,
    DEMO_PRODUCTS.filter((p) => p.id !== keto.id)
  );
  assert.equal(compliance.canPublish, true);
  assert.equal(compliance.blockingErrors.length, 0);
  assert.equal(compliance.warnings.length, 0);

  const { productSchema } = buildProductJsonLd(keto);
  assert.equal('aggregateRating' in productSchema, false);
  assert.equal('review' in productSchema, false);
});
