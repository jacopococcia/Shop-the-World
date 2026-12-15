import React, { useMemo } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { usePageSeo } from '../hooks/usePageSeo';
import { filterAndSortProducts } from '../utils/catalogEngine';
import { SortOption } from '../types/catalog';
import { AffiliateDisclosure, Breadcrumbs } from '../components/CatalogPrimitives';
import { ProductGrid } from '../components/ProductCard';
import { SortDropdown } from '../components/ProductFilters';
import { EmptyState } from '../components/FeedbackStates';
import { NotFoundPage } from './StaticContentPages';

export function CountryPage() {
  const { slug } = useParams<{ slug: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const { countries, categories, products } = useStore();

  const country = countries.find((c) => c.slug === slug);

  const selectedCategory = searchParams.get('category') || '';
  const selectedSort = (searchParams.get('sort') as SortOption) || 'recommended';

  const countryProducts = useMemo(() => {
    if (!country) return [];
    return filterAndSortProducts(products, {
      country: country.slug,
      category: selectedCategory || undefined,
      sort: selectedSort,
    });
  }, [country, products, selectedCategory, selectedSort]);

  const jsonLd = useMemo(() => {
    if (!country) return [];
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: country.seoTitle || `Best Deals from ${country.name} | Shop the World`,
        description: country.seoDescription || country.introText,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://shoptheworld.eu/' },
          {
            '@type': 'ListItem',
            position: 2,
            name: country.name,
            item: `https://shoptheworld.eu/country/${country.slug}`,
          },
        ],
      },
    ];
  }, [country]);

  usePageSeo({
    title: country
      ? country.seoTitle || `Best Deals from ${country.name} | Shop the World`
      : 'Country Not Found | Shop the World',
    description: country
      ? country.seoDescription || country.introText
      : 'This country directory page could not be found on Shop the World.',
    canonicalPath: country ? `/country/${country.slug}` : '/shop',
    jsonLd,
  });

  if (!country) {
    return <NotFoundPage />;
  }

  const otherCountries = countries
    .filter((c) => c.isActive && c.slug !== country.slug)
    .slice(0, 8);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Countries', to: '/shop' },
          { label: country.name },
        ]}
      />

      <header className="mb-8 rounded-2xl border border-[#e1e7ec] bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#5a6876]">
          <span className="font-mono-tabular font-semibold text-[#12304a]">
            ISO {country.isoCode}
          </span>
          <span aria-hidden="true">·</span>
          <span>Local name: {country.localName}</span>
          <span aria-hidden="true">·</span>
          <span>Primary currency: {country.currency}</span>
        </div>
        <h1 className="mt-2 text-3xl font-bold text-[#12304a] sm:text-4xl">
          Best Deals from {country.name}
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#5a6876] sm:text-base">
          {country.introText}
        </p>
      </header>

      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-2">
          <label htmlFor="country-cat-filter" className="text-xs font-medium text-[#5a6876]">
            Category
          </label>
          <select
            id="country-cat-filter"
            value={selectedCategory}
            onChange={(e) => {
              const next = new URLSearchParams(searchParams);
              if (e.target.value) next.set('category', e.target.value);
              else next.delete('category');
              setSearchParams(next);
            }}
            className="h-10 rounded-lg border border-[#e1e7ec] bg-white px-3 text-sm text-[#17202a]"
          >
            <option value="">All categories in {country.name}</option>
            {categories
              .filter((c) => c.isVisible)
              .map((cat) => (
                <option key={cat.slug} value={cat.slug}>
                  {cat.name}
                </option>
              ))}
          </select>
        </div>

        <SortDropdown
          value={selectedSort}
          onChange={(sort) => {
            const next = new URLSearchParams(searchParams);
            if (sort === 'recommended') next.delete('sort');
            else next.set('sort', sort);
            setSearchParams(next);
          }}
        />
      </div>

      {countryProducts.length === 0 ? (
        <EmptyState
          title={`No active offers currently listed for ${country.name}${
            selectedCategory ? ' in this category' : ''
          }.`}
          description="Our editorial desk regularly adds offers from external retailers across Europe. Explore all European offers or clear the category filter."
          actionLabel={selectedCategory ? 'Clear category filter' : 'Browse all European deals'}
          onAction={() => {
            if (selectedCategory) {
              setSearchParams(new URLSearchParams());
            } else {
              window.history.pushState({}, '', '/shop');
              window.dispatchEvent(new PopStateEvent('popstate'));
            }
          }}
        />
      ) : (
        <ProductGrid products={countryProducts} />
      )}

      <div className="mt-10">
        <AffiliateDisclosure compact />
      </div>

      {/* Internal linking for European SEO */}
      <section className="mt-12 border-t border-[#e1e7ec] pt-8">
        <h2 className="text-base font-semibold text-[#17202a]">
          Explore Offers in Other European Markets
        </h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {otherCountries.map((other) => (
            <Link
              key={other.slug}
              to={`/country/${other.slug}`}
              className="rounded-lg border border-[#e1e7ec] bg-white px-3.5 py-2 text-xs font-medium text-[#12304a] transition-colors hover:border-[#12304a]/40 hover:bg-[#f7f9fb]"
            >
              {other.name} ({other.currency})
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
