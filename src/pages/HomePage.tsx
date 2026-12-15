import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  ExternalLink,
  FileCheck2,
  Globe2,
  ShieldCheck,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { usePageSeo } from '../hooks/usePageSeo';
import { HERO_EDITORIAL_IMAGE } from '../data/demoProducts';
import { ProductGrid } from '../components/ProductCard';
import { CategoryCard, CountryCard } from '../components/CatalogCards';
import { AffiliateDisclosure } from '../components/CatalogPrimitives';
import { LoadingSkeleton } from '../components/FeedbackStates';
import { filterAndSortProducts } from '../utils/catalogEngine';
import { t } from '../utils/i18n';

export function HomePage() {
  const { products, countries, categories, loadingCatalog, language } = useStore();
  const copy = t(language);
  const [collectionTab, setCollectionTab] = useState<'featured' | 'trending' | 'recent'>('featured');
  const [showAllCountries, setShowAllCountries] = useState(false);

  const publishedProducts = useMemo(
    () => products.filter((p) => p.status === 'published'),
    [products]
  );

  const featuredDeals = useMemo(
    () => filterAndSortProducts(publishedProducts, { onlyFeatured: true, sort: 'discount' }).slice(0, 6),
    [publishedProducts]
  );

  const trendingProducts = useMemo(
    () => filterAndSortProducts(publishedProducts, { sort: 'popular' }).slice(0, 6),
    [publishedProducts]
  );

  const recentlyAdded = useMemo(
    () => filterAndSortProducts(publishedProducts, { sort: 'newest' }).slice(0, 6),
    [publishedProducts]
  );

  const activeCollection =
    collectionTab === 'featured'
      ? featuredDeals
      : collectionTab === 'trending'
        ? trendingProducts
        : recentlyAdded;

  const activeCountries = useMemo(
    () => countries.filter((c) => c.isActive),
    [countries]
  );

  const displayedCountries = showAllCountries
    ? activeCountries
    : activeCountries.slice(0, 8);

  const visibleCategories = useMemo(
    () => categories.filter((c) => c.isVisible).slice(0, 8),
    [categories]
  );

  const countryCountMap = useMemo(() => {
    const map: Record<string, number> = {};
    for (const p of publishedProducts) {
      map[p.country.slug] = (map[p.country.slug] || 0) + 1;
    }
    return map;
  }, [publishedProducts]);

  const categoryCountMap = useMemo(() => {
    const map: Record<string, number> = {};
    for (const p of publishedProducts) {
      map[p.category.slug] = (map[p.category.slug] || 0) + 1;
    }
    return map;
  }, [publishedProducts]);

  const editorialSpotlight = useMemo(
    () => publishedProducts.filter((p) => p.sourceLanguage !== 'en').slice(0, 3),
    [publishedProducts]
  );

  const homeJsonLd = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'Shop the World',
        url: 'https://shoptheworld.eu',
        potentialAction: {
          '@type': 'SearchAction',
          target: 'https://shoptheworld.eu/search?q={search_term_string}',
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'Shop the World',
        url: 'https://shoptheworld.eu',
      },
    ],
    []
  );

  usePageSeo({
    title: 'Shop the World – Discover Better Deals Across Europe',
    description:
      'Explore carefully selected retail products and transparent offers from external retailers across 19 European markets on Shop the World.',
    canonicalPath: '/',
    ogImage: HERO_EDITORIAL_IMAGE,
    jsonLd: homeJsonLd,
  });

  return (
    <div>
      {/* Editorial Hero Section */}
      <section className="border-b border-[#e1e7ec] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-medium text-[#5a6876]">
                European Editorial Product Discovery · {activeCountries.length} Markets
              </p>
              <h1 className="mt-3 text-4xl font-bold tracking-tight text-[#12304a] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
                {copy.heroTitle}
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5a6876] sm:text-lg">
                {copy.heroSubtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  to="/shop"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[#12304a] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0b2033]"
                >
                  <span>{copy.ctaExploreAll}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href="#explore-by-country"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-[#e1e7ec] bg-white px-6 py-3 text-sm font-semibold text-[#12304a] transition-colors hover:bg-[#f7f9fb]"
                >
                  <span>{copy.ctaBrowseCountry}</span>
                </a>
              </div>

              <p className="mt-6 text-xs leading-relaxed text-[#5a6876]">
                We present product offers from external retailers and marketplaces. Always review
                the merchant’s terms before purchasing.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full overflow-hidden rounded-2xl border border-[#e1e7ec] bg-[#eef2f6]">
                <img
                  src={`${import.meta.env.BASE_URL}${HERO_EDITORIAL_IMAGE.replace(/^\//, '')}`}
                  alt="Curated European retail products arranged on pale travertine beside an architectural outline of Europe"
                  referrerPolicy="no-referrer"
                  className="aspect-[16/9] h-full w-full object-cover lg:aspect-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-20 px-4 py-14 sm:px-6 lg:px-8">
        {/* Curated Collections: Featured Deals / Trending Products / Recently Added */}
        <section aria-labelledby="curated-deals-heading">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 id="curated-deals-heading" className="text-2xl font-bold text-[#17202a] sm:text-3xl">
                {collectionTab === 'featured'
                  ? copy.featuredDeals
                  : collectionTab === 'trending'
                    ? copy.trendingProducts
                    : copy.recentlyAdded}
              </h2>
              <p className="mt-1.5 text-sm text-[#5a6876]">
                Original retailer pricing in local currencies with direct external merchant links.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Homepage product collections"
              className="inline-flex rounded-lg border border-[#e1e7ec] bg-white p-1"
            >
              {(
                [
                  { id: 'featured', label: copy.featuredDeals },
                  { id: 'trending', label: copy.trendingProducts },
                  { id: 'recent', label: copy.recentlyAdded },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={collectionTab === tab.id}
                  onClick={() => setCollectionTab(tab.id)}
                  className={`min-h-[38px] whitespace-nowrap rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    collectionTab === tab.id
                      ? 'bg-[#12304a] text-white'
                      : 'text-[#5a6876] hover:text-[#12304a]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {loadingCatalog ? (
            <LoadingSkeleton count={6} />
          ) : (
            <ProductGrid products={activeCollection} />
          )}

          <div className="mt-8 flex justify-end">
            <Link
              to="/shop"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#12304a] hover:underline"
            >
              <span>Browse full European catalog ({publishedProducts.length} offers)</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* Explore by Country */}
        <section id="explore-by-country" aria-labelledby="countries-heading">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h2 id="countries-heading" className="text-2xl font-bold text-[#17202a] sm:text-3xl">
                {copy.exploreByCountry}
              </h2>
              <p className="mt-1.5 text-sm text-[#5a6876]">
                Every offer belongs to a specific European market with native currency formatting.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowAllCountries((prev) => !prev)}
              className="self-start text-sm font-semibold text-[#12304a] hover:underline sm:self-auto"
            >
              {showAllCountries
                ? 'Show top 8 markets'
                : `View all ${activeCountries.length} European markets`}
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {displayedCountries.map((country) => (
              <CountryCard
                key={country.slug}
                country={country}
                productCount={countryCountMap[country.slug] || 0}
              />
            ))}
          </div>
        </section>

        {/* Shop by Category */}
        <section aria-labelledby="categories-heading">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h2 id="categories-heading" className="text-2xl font-bold text-[#17202a] sm:text-3xl">
                {copy.shopByCategory}
              </h2>
              <p className="mt-1.5 text-sm text-[#5a6876]">
                Structured retail departments managed transparently from our editorial desk.
              </p>
            </div>
            <Link to="/shop" className="text-sm font-semibold text-[#12304a] hover:underline">
              Explore all categories
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {visibleCategories.map((category) => (
              <CategoryCard
                key={category.slug}
                category={category}
                productCount={categoryCountMap[category.slug] || 0}
              />
            ))}
          </div>
        </section>

        {/* Editorial Selection (Original-language guides) */}
        <section
          aria-labelledby="editorial-selection-heading"
          className="rounded-2xl border border-[#e1e7ec] bg-white p-6 sm:p-10"
        >
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#5a6876]">
                Original-Language Editorial Notes · Human Reviewed
              </p>
              <h2
                id="editorial-selection-heading"
                className="mt-2 text-2xl font-bold text-[#17202a] sm:text-3xl"
              >
                {copy.editorialSelection}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#5a6876]">
                When a merchant landing page is published in Italian, German, Polish, Spanish, or
                Portuguese, our extended buying notes stay faithful to the original language while
                keeping navigation clear in English.
              </p>
            </div>
            <Link
              to="/editorial-policy"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#12304a] hover:underline"
            >
              <span>Read our editorial policy</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {editorialSpotlight.map((item) => (
              <Link
                key={item.id}
                to={`/product/${item.slug}`}
                className="group flex flex-col justify-between rounded-xl border border-[#e1e7ec] bg-[#f7f9fb] p-5 transition-colors hover:border-[#12304a]/40 hover:bg-white"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#5a6876]">
                    <span className="font-semibold text-[#12304a]">{item.country.name}</span>
                    <span className="font-mono-tabular uppercase">
                      Editorial copy: {item.sourceLanguage}
                    </span>
                  </div>
                  <h3 className="mt-2 text-base font-semibold leading-snug text-[#17202a] group-hover:text-[#12304a]">
                    {item.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#5a6876]">
                    {item.editorialSections?.shortSummary || item.shortDescription}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#12304a]">
                  <span>Read product guide</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Why Shop the World */}
        <section aria-labelledby="why-heading">
          <div className="mb-8 max-w-2xl">
            <h2 id="why-heading" className="text-2xl font-bold text-[#17202a] sm:text-3xl">
              {copy.whyTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5a6876]">
              We present product offers from external retailers and marketplaces. Always review the
              merchant’s terms before purchasing.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Compass,
                title: 'Curated product discovery',
                body: 'Selected practical items across everyday categories rather than endless unedited feeds.',
              },
              {
                icon: Globe2,
                title: 'Multiple European markets',
                body: 'Organized by country across 19 European markets with original local currency display.',
              },
              {
                icon: FileCheck2,
                title: 'Clear product information',
                body: 'Structured buying considerations, verified specifications, and zero fabricated customer reviews.',
              },
              {
                icon: ExternalLink,
                title: 'Direct access to the retailer',
                body: 'No hidden checkout middlemen—you complete your purchase directly on the external merchant’s site.',
              },
            ].map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-xl border border-[#e1e7ec] bg-white p-6"
                >
                  <Icon className="h-5 w-5 text-[#12304a]" aria-hidden="true" />
                  <h3 className="mt-4 text-base font-semibold text-[#17202a]">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5a6876]">{pillar.body}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-8">
            <AffiliateDisclosure />
          </div>
        </section>

        {/* Final CTA */}
        <section className="rounded-2xl bg-[#12304a] px-6 py-12 text-white sm:px-12">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-xs text-white/75">
                <ShieldCheck className="h-4 w-4 text-[#e9a23b]" aria-hidden="true" />
                <span>Transparent Affiliate Storefront · No Account Required to Browse</span>
              </div>
              <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
                Ready to Compare Offers Across Europe?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-white/80">
                Filter by country, category, discount depth, or original currency to find offers
                from external European merchants.
              </p>
            </div>
            <Link
              to="/shop"
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#e9a23b] px-6 py-3 text-sm font-semibold text-[#0b2033] transition-colors hover:bg-[#f0b050]"
            >
              <span>Explore All Deals</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
