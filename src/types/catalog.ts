export type ProductStatus =
  | 'draft'
  | 'needs_review'
  | 'approved'
  | 'published'
  | 'archived';

export type SupportedCurrency =
  | 'EUR'
  | 'PLN'
  | 'CZK'
  | 'HUF'
  | 'RON'
  | 'BGN'
  | 'RSD'
  | 'ALL'
  | 'BAM'
  | 'GBP';

export type UiLanguage = 'en' | 'it' | 'de' | 'es' | 'pl';

export interface CountryConfig {
  id: string;
  name: string;
  localName: string;
  isoCode: string;
  slug: string;
  currency: SupportedCurrency;
  introText: string;
  seoTitle: string;
  seoDescription: string;
  isActive: boolean;
  displayOrder: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface CategoryConfig {
  id: string;
  name: string;
  slug: string;
  description: string;
  displayOrder: number;
  isVisible: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface ProductImage {
  url: string;
  alt: string;
  width?: number;
  height?: number;
  source?: string;
  visualPreset?: string;
}

export interface ProductVideo {
  url: string;
  poster?: string;
  source?: string;
  title?: string;
  durationLabel?: string;
}

export interface ProductPricing {
  current: number | null;
  previous?: number | null;
  currency: SupportedCurrency;
  discountPercentage?: number | null;
  priceLabel?: string;
}

export interface ProductRetailer {
  name: string;
  url: string;
  logo?: string;
}

export interface ProductRating {
  value: number;
  count?: number;
  source?: string;
  verifiedSourceUrl?: string;
}

export interface ProductReview {
  text: string;
  rating?: number;
  author?: string;
  date?: string;
  source?: string;
  sourceUrl?: string;
}

export interface ProductEditorialSections {
  shortSummary?: string;
  howItCanBeUsed?: string;
  whoItIsSuitableFor?: string;
  whatMakesOfferInteresting?: string;
  buyingConsiderations?: string;
  merchantDeliveryNotes?: string;
}

export interface ProductSeo {
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string[];
  ogImage?: string;
}

export interface Product {
  id: string;
  slug: string;
  previousSlugs?: string[];
  title: string;
  originalTitle?: string;
  sourceLanguage: string;

  country: {
    name: string;
    slug: string;
    isoCode: string;
  };

  category: {
    name: string;
    slug: string;
  };

  subcategory?: string;
  productType?: string;

  description: string;
  shortDescription: string;
  editorialSections?: ProductEditorialSections;
  benefits: string[];
  features: string[];
  specifications: Record<string, string>;

  images: ProductImage[];
  videos?: ProductVideo[];

  pricing: ProductPricing;
  retailer: ProductRetailer;

  affiliateUrl: string;
  canonicalSourceUrl?: string;

  rating?: ProductRating | null;
  reviews?: ProductReview[];

  availability?: string;
  shippingInformation?: string;
  returnInformation?: string;

  tags: string[];
  isFeatured: boolean;
  isNew: boolean;
  isDemo?: boolean;
  popularityScore?: number;

  priceUpdatedAt: string;
  dataSourceNote?: string;
  affiliateDisclosureConfirmed: boolean;

  seo?: ProductSeo;

  status: ProductStatus;
  createdAt: string;
  updatedAt: string;
}

export interface AffiliateClickEvent {
  event: 'affiliate_click';
  productId: string;
  productSlug: string;
  country: string;
  category: string;
  retailer: string;
  destinationDomain: string;
  createdAt?: string;
}

export type SortOption =
  | 'recommended'
  | 'newest'
  | 'price_asc'
  | 'price_desc'
  | 'discount'
  | 'popular';

export interface CatalogFilters {
  country?: string;
  category?: string;
  minPrice?: number | null;
  maxPrice?: number | null;
  minDiscount?: number | null;
  productType?: string;
  availability?: string;
  language?: string;
  onlyNew?: boolean;
  onlyFeatured?: boolean;
  onlyBestDeal?: boolean;
  query?: string;
  sort?: SortOption;
  page?: number;
}

export interface CookieConsentState {
  necessary: true;
  analytics: boolean;
  preferences: boolean;
  decided: boolean;
  updatedAt?: string;
}
