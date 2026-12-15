import {
  CatalogFilters,
  Product,
  SortOption,
  SupportedCurrency,
} from '../types/catalog';

const CURRENCY_LOCALE_MAP: Record<SupportedCurrency, { locale: string; symbol?: string }> = {
  EUR: { locale: 'en-IE' },
  PLN: { locale: 'pl-PL' },
  CZK: { locale: 'cs-CZ' },
  HUF: { locale: 'hu-HU' },
  RON: { locale: 'ro-RO' },
  BGN: { locale: 'bg-BG' },
  RSD: { locale: 'sr-RS' },
  ALL: { locale: 'sq-AL' },
  BAM: { locale: 'bs-BA' },
  GBP: { locale: 'en-GB' },
};

export function formatOriginalPrice(
  amount: number | null | undefined,
  currency: SupportedCurrency
): string {
  if (amount === null || amount === undefined || Number.isNaN(amount)) {
    return 'Price unavailable';
  }
  const zeroDecimal = currency === 'HUF' || currency === 'RSD' || currency === 'ALL';
  try {
    const formatter = new Intl.NumberFormat(CURRENCY_LOCALE_MAP[currency]?.locale || 'en-EU', {
      style: 'currency',
      currency,
      minimumFractionDigits: zeroDecimal ? 0 : 2,
      maximumFractionDigits: zeroDecimal ? 0 : 2,
    });
    return formatter.format(amount);
  } catch {
    return `${amount.toFixed(zeroDecimal ? 0 : 2)} ${currency}`;
  }
}

export function calculateDiscountPercentage(
  current: number | null | undefined,
  previous: number | null | undefined
): number | null {
  if (
    current === null ||
    current === undefined ||
    previous === null ||
    previous === undefined ||
    previous <= 0 ||
    current >= previous
  ) {
    return null;
  }
  return Math.round(((previous - current) / previous) * 100);
}

export function validateAffiliateUrl(rawUrl: string): {
  valid: boolean;
  reason?: string;
  destinationDomain?: string;
  normalizedUrl?: string;
} {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return { valid: false, reason: 'Affiliate URL is required.' };
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return { valid: false, reason: 'Only http:// and https:// affiliate URLs are allowed.' };
    }
    if (!parsed.hostname || !parsed.hostname.includes('.')) {
      return { valid: false, reason: 'Affiliate URL must point to a valid external domain.' };
    }
    // Preserve exact URL and UTM parameters without mutating query string
    return {
      valid: true,
      destinationDomain: parsed.hostname.toLowerCase(),
      normalizedUrl: trimmed,
    };
  } catch {
    return { valid: false, reason: 'Affiliate URL is not a valid URL format.' };
  }
}

export function isSafeMediaUrl(url: string | undefined): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  if (trimmed.startsWith('/src/assets/images/') || trimmed.startsWith('preset://') || trimmed.startsWith('demo://')) {
    return true;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function getPrimaryCtaLabel(product: Product): string {
  if (product.pricing.current === null || product.pricing.current === undefined) {
    return 'Check Current Price';
  }
  const discount =
    product.pricing.discountPercentage ??
    calculateDiscountPercentage(product.pricing.current, product.pricing.previous);
  if (discount && discount >= 20) {
    return 'View Deal';
  }
  if (product.isFeatured) {
    return 'See Offer';
  }
  return 'Visit Retailer';
}

export function levenshteinDistance(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const dp: number[] = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= n; j++) {
      const temp = dp[j];
      if (a[i - 1] === b[j - 1]) {
        dp[j] = prev;
      } else {
        dp[j] = 1 + Math.min(prev, dp[j], dp[j - 1]);
      }
      prev = temp;
    }
  }
  return dp[n];
}

export function scoreSearchMatch(product: Product, rawQuery: string): number {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return 1;

  const tokens = query.split(/\s+/).filter(Boolean);
  const fields: { text: string; weight: number }[] = [
    { text: product.title.toLowerCase(), weight: 10 },
    { text: (product.originalTitle || '').toLowerCase(), weight: 8 },
    { text: product.country.name.toLowerCase(), weight: 7 },
    { text: product.category.name.toLowerCase(), weight: 7 },
    { text: product.retailer.name.toLowerCase(), weight: 5 },
    { text: product.tags.join(' ').toLowerCase(), weight: 6 },
    { text: product.shortDescription.toLowerCase(), weight: 4 },
    { text: product.features.join(' ').toLowerCase(), weight: 3 },
  ];

  let totalScore = 0;

  for (const token of tokens) {
    let tokenBest = 0;
    for (const field of fields) {
      if (!field.text) continue;
      if (field.text.includes(token)) {
        tokenBest = Math.max(tokenBest, field.weight * 2);
      } else if (token.length >= 4) {
        const words = field.text.split(/[^a-z0-9à-ž]+/i).filter((w) => w.length >= 3);
        for (const w of words) {
          const maxDist = token.length >= 7 ? 2 : 1;
          if (Math.abs(w.length - token.length) <= maxDist) {
            const dist = levenshteinDistance(token, w);
            if (dist <= maxDist) {
              tokenBest = Math.max(tokenBest, field.weight);
            }
          }
        }
      }
    }
    if (tokenBest === 0) return 0;
    totalScore += tokenBest;
  }

  return totalScore;
}

export function filterAndSortProducts(
  products: Product[],
  filters: CatalogFilters,
  includeNonPublished = false
): Product[] {
  const query = filters.query?.trim() || '';

  const scored = products
    .filter((p) => (includeNonPublished ? true : p.status === 'published'))
    .filter((p) => {
      if (filters.country && p.country.slug !== filters.country) return false;
      if (filters.category && p.category.slug !== filters.category) return false;
      if (filters.language && p.sourceLanguage !== filters.language) return false;
      if (filters.productType && p.productType !== filters.productType) return false;
      if (filters.availability === 'in_stock') {
        const avail = (p.availability || '').toLowerCase();
        if (!avail.includes('in stock')) return false;
      }
      if (filters.onlyNew && !p.isNew) return false;
      if (filters.onlyFeatured && !p.isFeatured) return false;

      const discount =
        p.pricing.discountPercentage ??
        calculateDiscountPercentage(p.pricing.current, p.pricing.previous) ??
        0;

      if (filters.onlyBestDeal && discount < 20) return false;
      if (filters.minDiscount && discount < filters.minDiscount) return false;

      if (filters.minPrice !== undefined && filters.minPrice !== null) {
        if (p.pricing.current === null || p.pricing.current < filters.minPrice) return false;
      }
      if (filters.maxPrice !== undefined && filters.maxPrice !== null) {
        if (p.pricing.current === null || p.pricing.current > filters.maxPrice) return false;
      }

      return true;
    })
    .map((product) => ({
      product,
      searchScore: query ? scoreSearchMatch(product, query) : 1,
    }))
    .filter((entry) => entry.searchScore > 0);

  const sort: SortOption = filters.sort || 'recommended';

  scored.sort((a, b) => {
    if (query && b.searchScore !== a.searchScore) {
      return b.searchScore - a.searchScore;
    }
    const pa = a.product;
    const pb = b.product;
    switch (sort) {
      case 'newest':
        return new Date(pb.createdAt).getTime() - new Date(pa.createdAt).getTime();
      case 'price_asc': {
        const va = pa.pricing.current ?? Number.POSITIVE_INFINITY;
        const vb = pb.pricing.current ?? Number.POSITIVE_INFINITY;
        return va - vb;
      }
      case 'price_desc': {
        const va = pa.pricing.current ?? -1;
        const vb = pb.pricing.current ?? -1;
        return vb - va;
      }
      case 'discount': {
        const da =
          pa.pricing.discountPercentage ??
          calculateDiscountPercentage(pa.pricing.current, pa.pricing.previous) ??
          0;
        const db =
          pb.pricing.discountPercentage ??
          calculateDiscountPercentage(pb.pricing.current, pb.pricing.previous) ??
          0;
        return db - da;
      }
      case 'popular':
        return (pb.popularityScore || 0) - (pa.popularityScore || 0);
      case 'recommended':
      default: {
        const scoreA = (pa.isFeatured ? 50 : 0) + (pa.popularityScore || 0);
        const scoreB = (pb.isFeatured ? 50 : 0) + (pb.popularityScore || 0);
        return scoreB - scoreA;
      }
    }
  });

  return scored.map((entry) => entry.product);
}

export function serializeFiltersToSearchParams(filters: CatalogFilters): URLSearchParams {
  const params = new URLSearchParams();
  if (filters.country) params.set('country', filters.country);
  if (filters.category) params.set('category', filters.category);
  if (filters.minPrice !== undefined && filters.minPrice !== null) {
    params.set('minPrice', String(filters.minPrice));
  }
  if (filters.maxPrice !== undefined && filters.maxPrice !== null) {
    params.set('maxPrice', String(filters.maxPrice));
  }
  if (filters.minDiscount) params.set('minDiscount', String(filters.minDiscount));
  if (filters.productType) params.set('type', filters.productType);
  if (filters.availability) params.set('availability', filters.availability);
  if (filters.language) params.set('lang', filters.language);
  if (filters.onlyNew) params.set('new', '1');
  if (filters.onlyFeatured) params.set('featured', '1');
  if (filters.onlyBestDeal) params.set('bestDeal', '1');
  if (filters.query) params.set('q', filters.query);
  if (filters.sort && filters.sort !== 'recommended') params.set('sort', filters.sort);
  if (filters.page && filters.page > 1) params.set('page', String(filters.page));
  return params;
}

export function parseFiltersFromSearchParams(params: URLSearchParams): CatalogFilters {
  const parseNum = (val: string | null): number | null => {
    if (!val) return null;
    const n = Number(val);
    return Number.isFinite(n) ? n : null;
  };
  const validSorts: SortOption[] = [
    'recommended',
    'newest',
    'price_asc',
    'price_desc',
    'discount',
    'popular',
  ];
  const rawSort = params.get('sort') as SortOption | null;

  return {
    country: params.get('country') || undefined,
    category: params.get('category') || undefined,
    minPrice: parseNum(params.get('minPrice')),
    maxPrice: parseNum(params.get('maxPrice')),
    minDiscount: parseNum(params.get('minDiscount')),
    productType: params.get('type') || undefined,
    availability: params.get('availability') || undefined,
    language: params.get('lang') || undefined,
    onlyNew: params.get('new') === '1',
    onlyFeatured: params.get('featured') === '1',
    onlyBestDeal: params.get('bestDeal') === '1',
    query: params.get('q') || undefined,
    sort: rawSort && validSorts.includes(rawSort) ? rawSort : 'recommended',
    page: Math.max(1, Number(params.get('page') || 1) || 1),
  };
}

export interface EditorialComplianceResult {
  canPublish: boolean;
  blockingErrors: string[];
  warnings: string[];
}

const PROHIBITED_CLAIM_PATTERNS = [
  /\bcures?\s+(cancer|diabetes|disease|depression|anxiety)\b/i,
  /\bguaranteed\s+weight\s+loss\b/i,
  /\bclinically\s+proven\s+to\s+cure\b/i,
  /\bofficial\s+partner\b/i,
  /\b100%\s+guaranteed\s+lowest\s+price\b/i,
  /\bthousands\s+of\s+customers\s+love\b/i,
];

export function evaluateEditorialCompliance(
  product: Product,
  existingProducts: Product[] = []
): EditorialComplianceResult {
  const blockingErrors: string[] = [];
  const warnings: string[] = [];

  if (!product.title || product.title.trim().length < 3) {
    blockingErrors.push('Product title is required (minimum 3 characters).');
  }
  if (!product.country?.slug || !product.country?.isoCode) {
    blockingErrors.push('Product must be assigned to a European country.');
  }
  if (!product.category?.slug) {
    blockingErrors.push('Product must be assigned to a category.');
  }
  if (!product.images || product.images.length === 0 || !isSafeMediaUrl(product.images[0]?.url)) {
    blockingErrors.push('A valid primary product image is required.');
  }
  if (product.pricing.current !== null && product.pricing.current !== undefined) {
    if (!product.pricing.currency) {
      blockingErrors.push('Currency is required whenever a numeric price is provided.');
    }
    if (!product.priceUpdatedAt) {
      blockingErrors.push('A price update timestamp is required before publishing numeric prices.');
    }
  } else if (!product.pricing.priceLabel) {
    blockingErrors.push('When price is omitted, explicitly set "Price unavailable" label.');
  }

  const urlCheck = validateAffiliateUrl(product.affiliateUrl);
  if (!urlCheck.valid) {
    blockingErrors.push(urlCheck.reason || 'Valid affiliate URL is required.');
  }

  if (!product.retailer?.name?.trim()) {
    blockingErrors.push('External merchant / retailer name is required.');
  }

  if (!product.description || product.description.trim().length < 40) {
    blockingErrors.push('Editorial description must be at least 40 characters.');
  }

  if (!product.affiliateDisclosureConfirmed) {
    blockingErrors.push('Affiliate disclosure confirmation must be checked before publishing.');
  }

  if (product.status !== 'approved' && product.status !== 'published') {
    blockingErrors.push('Editorial status must be set to Approved before publishing.');
  }

  // Block unverified reviews without explicit source
  if (product.reviews && product.reviews.length > 0) {
    const missingSource = product.reviews.some((r) => !r.source || !r.source.trim());
    if (missingSource) {
      blockingErrors.push(
        'Every imported review must include an explicit authorized source attribution.'
      );
    }
  }

  // Block unsupported health or deceptive partner claims
  const combinedCopy = `${product.title} ${product.shortDescription} ${product.description}`;
  for (const pattern of PROHIBITED_CLAIM_PATTERNS) {
    if (pattern.test(combinedCopy)) {
      blockingErrors.push(
        `Editorial copy contains a restricted claim matching ${pattern.source}. Remove unverified medical, partner, or savings claims.`
      );
    }
  }

  // Duplicate description check against other products
  const normalizedDesc = product.description.trim().toLowerCase();
  const duplicate = existingProducts.find(
    (other) =>
      other.id !== product.id &&
      other.description.trim().toLowerCase() === normalizedDesc &&
      normalizedDesc.length > 40
  );
  if (duplicate) {
    blockingErrors.push(`Editorial description duplicates existing product "${duplicate.title}".`);
  }

  if (product.isDemo) {
    warnings.push('This item is marked as demo data. Replace placeholder affiliate URLs before production launch.');
  }
  if (product.affiliateUrl.includes('example.com')) {
    warnings.push('Affiliate link currently uses an example.com placeholder URL.');
  }

  return {
    canPublish: blockingErrors.length === 0,
    blockingErrors,
    warnings,
  };
}

export function buildProductJsonLd(product: Product, origin = 'https://shoptheworld.eu') {
  const productUrl = `${origin}/product/${product.slug}`;
  const validImages = product.images
    .filter((img) => img.url && !img.url.startsWith('preset://'))
    .map((img) => (img.url.startsWith('http') ? img.url : `${origin}${img.url}`));

  const availabilityUrl =
    product.availability?.toLowerCase().includes('in stock')
      ? 'https://schema.org/InStock'
      : 'https://schema.org/LimitedAvailability';

  const productSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    description: product.shortDescription,
    sku: product.id,
    category: product.category.name,
    countryOfOrigin: {
      '@type': 'Country',
      name: product.country.name,
    },
    brand: {
      '@type': 'Brand',
      name: product.retailer.name,
    },
  };

  if (validImages.length > 0) {
    productSchema.image = validImages;
  }

  if (product.pricing.current !== null && product.pricing.current !== undefined) {
    productSchema.offers = {
      '@type': 'Offer',
      url: productUrl,
      priceCurrency: product.pricing.currency,
      price: String(product.pricing.current),
      availability: availabilityUrl,
      seller: {
        '@type': 'Organization',
        name: product.retailer.name,
      },
    };
  }

  // Only emit AggregateRating when verified real rating & source are present
  if (product.rating && product.rating.value > 0 && product.rating.count && product.rating.source) {
    productSchema.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: product.rating.value,
      reviewCount: product.rating.count,
    };
  }

  // Only emit Review when authorized source-attributed reviews are present
  const verifiedReviews = (product.reviews || []).filter((r) => r.text && r.source);
  if (verifiedReviews.length > 0) {
    productSchema.review = verifiedReviews.map((r) => ({
      '@type': 'Review',
      reviewBody: r.text,
      author: {
        '@type': 'Person',
        name: r.author || 'Retailer Customer',
      },
      ...(r.date ? { datePublished: r.date } : {}),
      ...(r.rating
        ? {
            reviewRating: {
              '@type': 'Rating',
              ratingValue: r.rating,
              bestRating: 5,
            },
          }
        : {}),
    }));
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: origin },
      {
        '@type': 'ListItem',
        position: 2,
        name: product.country.name,
        item: `${origin}/country/${product.country.slug}`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: product.category.name,
        item: `${origin}/category/${product.category.slug}`,
      },
      { '@type': 'ListItem', position: 4, name: product.title, item: productUrl },
    ],
  };

  return { productSchema, breadcrumbSchema };
}

export function slugify(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 120);
}
