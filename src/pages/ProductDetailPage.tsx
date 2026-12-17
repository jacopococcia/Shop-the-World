import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  AlertCircle,
  Bookmark,
  CheckCircle2,
  Clock,
  ExternalLink,
  Globe,
  ShieldCheck,
  Store,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { usePageSeo } from '../hooks/usePageSeo';
import {
  buildProductJsonLd,
  formatOriginalPrice,
  getPrimaryCtaLabel,
  validateAffiliateUrl,
} from '../utils/catalogEngine';
import {
  AffiliateDisclosure,
  Breadcrumbs,
  CountryBadge,
  ExternalLinkNotice,
  PriceDisplay,
  RatingDisplay,
} from '../components/CatalogPrimitives';
import { CountryFlag } from '../components/CountryFlag';
import {
  ProductGallery,
  ProductSpecifications,
  RelatedProducts,
  ReviewSection,
} from '../components/ProductDetailParts';
import { NotFoundPage } from './StaticContentPages';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { products, wishlist, toggleWishlist, trackAffiliateClick, consent } = useStore();
  const [clickNotice, setClickNotice] = useState<string | null>(null);

  const product = useMemo(
    () =>
      products.find(
        (p) =>
          p.status === 'published' &&
          (p.slug === slug || (p.previousSlugs && slug && p.previousSlugs.includes(slug)))
      ),
    [products, slug]
  );

  // Clean redirect when slug was updated
  useEffect(() => {
    if (product && slug && product.slug !== slug) {
      navigate(`/product/${product.slug}`, { replace: true });
    }
  }, [product, slug, navigate]);

  const jsonLd = useMemo(() => {
    if (!product) return [];
    const origin =
      typeof window !== 'undefined' ? window.location.origin : 'https://shoptheworld.eu';
    const { productSchema, breadcrumbSchema } = buildProductJsonLd(product, origin);
    return [productSchema, breadcrumbSchema];
  }, [product]);

  usePageSeo({
    title: product
      ? product.seo?.metaTitle || `${product.title} (${product.country.name}) | Shop the World`
      : 'Offer Unavailable | Shop the World',
    description: product
      ? product.seo?.metaDescription || product.shortDescription
      : 'This product listing is no longer available on Shop the World.',
    canonicalPath: product ? `/product/${product.slug}` : '/shop',
    ogType: product ? 'product' : 'website',
    ogImage: product?.images[0]?.url?.startsWith('preset://') ? undefined : product?.images[0]?.url,
    jsonLd,
  });

  if (!product) {
    return <NotFoundPage />;
  }

  const isSaved = wishlist.includes(product.id);
  const urlCheck = validateAffiliateUrl(product.affiliateUrl);
  const ctaText = getPrimaryCtaLabel(product);
  const updatedDateLabel = new Date(product.priceUpdatedAt || product.updatedAt).toLocaleDateString(
    'en-GB',
    { year: 'numeric', month: 'short', day: 'numeric' }
  );

  const handleAffiliateClick = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!urlCheck.valid) {
      e.preventDefault();
      setClickNotice('This retailer link is currently unavailable or invalid. Please check back later.');
      return;
    }
    await trackAffiliateClick(product);
    setClickNotice(
      consent.analytics
        ? `Opening ${product.retailer.name} in a new tab (anonymous click logged).`
        : `Opening ${product.retailer.name} in a new tab.`
    );
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 pb-24 sm:px-6 lg:px-8 lg:pb-12">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: product.country.name, to: `/country/${product.country.slug}` },
          { label: product.category.name, to: `/category/${product.category.slug}` },
          { label: product.title },
        ]}
      />

      {product.isDemo && (
        <div
          role="note"
          className="mb-6 flex items-start gap-2.5 rounded-xl border border-[#e9a23b]/50 bg-[#fdf8ef] px-4 py-3 text-xs text-[#694813]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#b6791b]" aria-hidden="true" />
          <span>
            <strong>Demo Catalog Listing:</strong> This entry demonstrates the European editorial
            storefront structure using placeholder external links ({urlCheck.destinationDomain}).
            Replace with authorized affiliate offers in the Editorial CMS before production launch.
          </span>
        </div>
      )}

      {/* Primary 2-column Contiguous Offer Section */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left: Gallery & Video */}
        <div className="lg:col-span-7">
          <ProductGallery
            key={product.id}
            images={product.images}
            videos={product.videos}
            productTitle={product.title}
            countryCode={product.country.isoCode}
            categoryName={product.category.name}
          />
        </div>

        {/* Right: Contiguous Offer Module */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-[#e1e7ec] bg-white p-6 lg:sticky lg:top-24">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5a6876]">
              <div className="flex flex-wrap items-center gap-2">
                <Link to={`/country/${product.country.slug}`} className="hover:underline">
                  <CountryBadge name={product.country.name} isoCode={product.country.isoCode} />
                </Link>
                <span aria-hidden="true">·</span>
                <Link
                  to={`/category/${product.category.slug}`}
                  className="hover:text-[#12304a] hover:underline"
                >
                  {product.category.name}
                </Link>
              </div>
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-pressed={isSaved}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#e1e7ec] px-2.5 text-xs font-medium text-[#12304a] hover:bg-[#f7f9fb]"
              >
                <Bookmark
                  className={`h-3.5 w-3.5 ${isSaved ? 'fill-[#12304a]' : ''}`}
                  aria-hidden="true"
                />
                <span>{isSaved ? 'Saved' : 'Save'}</span>
              </button>
            </div>

            <h1 className="mt-3 text-2xl font-bold leading-snug text-[#17202a] sm:text-3xl">
              {product.title}
            </h1>

            <div className="mt-3">
              <RatingDisplay rating={product.rating} showSource />
            </div>

            <div className="mt-5 border-y border-[#eef2f6] py-5">
              <PriceDisplay pricing={product.pricing} size="lg" />
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#5a6876]">
                <span className="inline-flex items-center gap-1.5">
                  <Store className="h-3.5 w-3.5 text-[#12304a]" aria-hidden="true" />
                  <span>Merchant: {product.retailer.name}</span>
                </span>
                {product.availability && (
                  <span className="inline-flex items-center gap-1 text-[#2f8f68]">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{product.availability}</span>
                  </span>
                )}
              </div>
              <p className="mt-2 flex items-center gap-1.5 text-xs text-[#5a6876]">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Price & offer details updated: {updatedDateLabel}</span>
              </p>
            </div>

            {/* Primary Outbound Affiliate CTA */}
            <div className="mt-5 space-y-3">
              {urlCheck.valid ? (
                <a
                  href={urlCheck.normalizedUrl}
                  target="_blank"
                  rel="sponsored noopener noreferrer"
                  onClick={handleAffiliateClick}
                  className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-[#12304a] px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-[#0b2033]"
                >
                  <span>{ctaText}</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <div
                  role="alert"
                  className="rounded-lg border border-[#d96c4f]/40 bg-[#fff5f2] px-4 py-3 text-xs text-[#9c3b23]"
                >
                  External merchant link is currently invalid or under editorial review.
                </div>
              )}

              <ExternalLinkNotice retailerName={product.retailer.name} />

              {clickNotice && (
                <p role="status" className="text-xs font-medium text-[#2f8f68]">
                  {clickNotice}
                </p>
              )}

              <AffiliateDisclosure compact />
            </div>

            {/* Required Offer Information transparency block */}
            <div className="mt-5 rounded-xl bg-[#f7f9fb] p-4 text-xs leading-relaxed text-[#5a6876]">
              <p className="font-semibold text-[#17202a]">Offer information</p>
              <p className="mt-1">
                Prices, availability and delivery terms are provided by the external retailer and
                may change. Please verify the latest details on the retailer’s website.
              </p>
              {product.dataSourceNote && (
                <p className="mt-1.5 text-[11px] text-[#5a6876]">
                  Source note: {product.dataSourceNote}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Editorial Product Content */}
      <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="space-y-10 lg:col-span-8">
          <section
            aria-labelledby="editorial-overview-heading"
            className="rounded-2xl border border-[#e1e7ec] bg-white p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#eef2f6] pb-4">
              <h2 id="editorial-overview-heading" className="text-xl font-bold text-[#17202a]">
                Editorial Overview
              </h2>
              <span className="inline-flex items-center gap-1.5 text-xs text-[#5a6876]">
                <Globe className="h-3.5 w-3.5 text-[#12304a]" aria-hidden="true" />
                <span>
                  Original product language:{' '}
                  <strong className="uppercase text-[#17202a]">{product.sourceLanguage}</strong>
                </span>
              </span>
            </div>

            {product.editorialSections?.shortSummary && (
              <p className="mt-5 text-base font-medium leading-relaxed text-[#12304a]">
                {product.editorialSections.shortSummary}
              </p>
            )}

            <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#17202a]">
              {product.description.split('\n\n').map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {product.benefits.length > 0 && (
              <div className="mt-8">
                <h3 className="text-base font-semibold text-[#17202a]">Main Benefits</h3>
                <ul className="mt-3 space-y-2">
                  {product.benefits.map((b, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-[#17202a]">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#2f8f68]"
                        aria-hidden="true"
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {product.features.length > 0 && (
              <div className="mt-8">
                <h3 className="text-base font-semibold text-[#17202a]">Key Features</h3>
                <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {product.features.map((f, idx) => (
                    <li
                      key={idx}
                      className="rounded-lg border border-[#eef2f6] bg-[#f7f9fb] px-3.5 py-2.5 text-sm text-[#17202a]"
                    >
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#eef2f6] pt-6 sm:grid-cols-2">
              {product.editorialSections?.howItCanBeUsed && (
                <div>
                  <h3 className="text-sm font-semibold text-[#12304a]">How It Can Be Used</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5a6876]">
                    {product.editorialSections.howItCanBeUsed}
                  </p>
                </div>
              )}
              {product.editorialSections?.whoItIsSuitableFor && (
                <div>
                  <h3 className="text-sm font-semibold text-[#12304a]">Who It May Be Suitable For</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5a6876]">
                    {product.editorialSections.whoItIsSuitableFor}
                  </p>
                </div>
              )}
              {product.editorialSections?.whatMakesOfferInteresting && (
                <div>
                  <h3 className="text-sm font-semibold text-[#12304a]">
                    What Makes This Offer Interesting
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5a6876]">
                    {product.editorialSections.whatMakesOfferInteresting}
                  </p>
                </div>
              )}
              {product.editorialSections?.buyingConsiderations && (
                <div>
                  <h3 className="text-sm font-semibold text-[#12304a]">Buying Considerations</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5a6876]">
                    {product.editorialSections.buyingConsiderations}
                  </p>
                </div>
              )}
            </div>
          </section>

          {/* Specifications & Merchant Delivery Accordion on Mobile / Open Sections on Desktop */}
          <section aria-labelledby="specs-heading" className="space-y-4">
            <h2 id="specs-heading" className="text-xl font-bold text-[#17202a]">
              Product Details & Specifications
            </h2>
            <ProductSpecifications specifications={product.specifications} />

            {(product.shippingInformation ||
              product.returnInformation ||
              product.editorialSections?.merchantDeliveryNotes) && (
              <details
                open
                className="rounded-xl border border-[#e1e7ec] bg-white p-5 open:space-y-3"
              >
                <summary className="cursor-pointer text-sm font-semibold text-[#12304a]">
                  Merchant & Delivery Notes (From External Source)
                </summary>
                <div className="space-y-2 text-sm text-[#5a6876]">
                  {product.editorialSections?.merchantDeliveryNotes && (
                    <p>{product.editorialSections.merchantDeliveryNotes}</p>
                  )}
                  {product.shippingInformation && (
                    <p>
                      <strong className="text-[#17202a]">Shipping:</strong>{' '}
                      {product.shippingInformation}
                    </p>
                  )}
                  {product.returnInformation && (
                    <p>
                      <strong className="text-[#17202a]">Returns:</strong>{' '}
                      {product.returnInformation}
                    </p>
                  )}
                </div>
              </details>
            )}
          </section>

          {/* Verified Reviews OR Transparent Retailer Highlights */}
          <ReviewSection product={product} />
        </div>

        {/* Editorial Verification Sidebar */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="rounded-2xl border border-[#e1e7ec] bg-white p-6">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#12304a]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>Transparency Summary</span>
            </div>
            <dl className="mt-4 space-y-3 text-xs">
              <div className="flex justify-between gap-2 border-b border-[#eef2f6] pb-2.5">
                <dt className="text-[#5a6876]">Offer country</dt>
                <dd className="inline-flex items-center gap-1.5 font-medium text-[#17202a]">
                  <CountryFlag isoCode={product.country.isoCode} />
                  <span>
                    {product.country.name} ({product.country.isoCode})
                  </span>
                </dd>
              </div>
              <div className="flex justify-between gap-2 border-b border-[#eef2f6] pb-2.5">
                <dt className="text-[#5a6876]">Original currency</dt>
                <dd className="font-mono-tabular font-medium text-[#17202a]">
                  {product.pricing.currency}
                </dd>
              </div>
              <div className="flex justify-between gap-2 border-b border-[#eef2f6] pb-2.5">
                <dt className="text-[#5a6876]">Merchant</dt>
                <dd className="font-medium text-[#17202a]">{product.retailer.name}</dd>
              </div>
              <div className="flex justify-between gap-2 border-b border-[#eef2f6] pb-2.5">
                <dt className="text-[#5a6876]">Checkout handled by</dt>
                <dd className="font-medium text-[#17202a]">External retailer</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#5a6876]">Last updated</dt>
                <dd className="font-mono-tabular text-[#17202a]">{updatedDateLabel}</dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>

      <RelatedProducts currentProduct={product} allProducts={products} />

      {/* Mobile Slim Sticky Bottom CTA (only shown after cookie banner decision to prevent fixed overlay overlap and respect 15% mobile sticky cap) */}
      {consent.decided && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#e1e7ec] bg-white/95 px-4 py-2.5 shadow-lg backdrop-blur-xs lg:hidden">
          <div className="mx-auto flex max-w-xl items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate text-xs text-[#5a6876]">{product.retailer.name}</p>
              <p className="font-mono-tabular text-sm font-bold text-[#12304a]">
                {formatOriginalPrice(product.pricing.current, product.pricing.currency)}
              </p>
            </div>
            {urlCheck.valid && (
              <a
                href={urlCheck.normalizedUrl}
                target="_blank"
                rel="sponsored noopener noreferrer"
                onClick={handleAffiliateClick}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-lg bg-[#12304a] px-4 py-2 text-xs font-semibold text-white"
              >
                <span>{ctaText}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
