import React, { useMemo } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { usePageSeo } from '../hooks/usePageSeo';
import { filterAndSortProducts } from '../utils/catalogEngine';
import { SortOption } from '../types/catalog';
import { AffiliateDisclosure, Breadcrumbs } from '../components/CatalogPrimitives';
import { ProductGrid } from '../components/ProductCard';
import { SortDropdown } from '../components/ProductFilters';
import { CountrySelector } from '../components/LayoutChrome';
import { EmptyState } from '../components/FeedbackStates';
import { NotFoundPage } from './StaticContentPages';

export function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const { categories, products } = useStore();

  const category = categories.find((c) => c.slug === slug);
  const selectedCountry = searchParams.get('country') || '';
  const selectedSort = (searchParams.get('sort') as SortOption) || 'recommended';

  const categoryProducts = useMemo(() => {
    if (!category) return [];
    return filterAndSortProducts(products, {
      category: category.slug,
      country: selectedCountry || undefined,
      sort: selectedSort,
    });
  }, [category, products, selectedCountry, selectedSort]);

  usePageSeo({
    title: category
      ? `${category.name} Deals Across Europe | Shop the World`
      : 'Category Not Found | Shop the World',
    description: category
      ? category.description
      : 'This category page was not found on Shop the World.',
    canonicalPath: category ? `/category/${category.slug}` : '/shop',
  });

  if (!category) {
    return <NotFoundPage />;
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Categories', to: '/shop' },
          { label: category.name },
        ]}
      />

      <header className="mb-8 rounded-2xl border border-[#e1e7ec] bg-white p-6 sm:p-8">
        <p className="text-xs font-medium text-[#5a6876]">European Retail Department</p>
        <h1 className="mt-2 text-3xl font-bold text-[#12304a] sm:text-4xl">{category.name}</h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#5a6876] sm:text-base">
          {category.description}
        </p>
      </header>

      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="w-full sm:max-w-xs">
          <CountrySelector
            id="category-country-filter"
            value={selectedCountry}
            onChange={(countrySlug) => {
              const next = new URLSearchParams(searchParams);
              if (countrySlug) next.set('country', countrySlug);
              else next.delete('country');
              setSearchParams(next);
            }}
          />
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

      {categoryProducts.length === 0 ? (
        <EmptyState
          title={`No offers currently listed in ${category.name}${
            selectedCountry ? ' for the selected country' : ''
          }.`}
          description="Try selecting all European countries or browse another category."
          actionLabel="Clear country filter"
          onAction={() => setSearchParams(new URLSearchParams())}
        />
      ) : (
        <ProductGrid products={categoryProducts} />
      )}

      <div className="mt-10">
        <AffiliateDisclosure compact />
      </div>

      <section className="mt-12 border-t border-[#e1e7ec] pt-8">
        <h2 className="text-base font-semibold text-[#17202a]">Browse Other Categories</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {categories
            .filter((c) => c.isVisible && c.slug !== category.slug)
            .map((cat) => (
              <Link
                key={cat.slug}
                to={`/category/${cat.slug}`}
                className="rounded-lg border border-[#e1e7ec] bg-white px-3.5 py-2 text-xs font-medium text-[#12304a] transition-colors hover:border-[#12304a]/40 hover:bg-[#f7f9fb]"
              >
                {cat.name}
              </Link>
            ))}
        </div>
      </section>
    </div>
  );
}
