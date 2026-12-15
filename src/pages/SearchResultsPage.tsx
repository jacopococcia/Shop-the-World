import React, { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { usePageSeo } from '../hooks/usePageSeo';
import { filterAndSortProducts } from '../utils/catalogEngine';
import { SortOption } from '../types/catalog';
import { Breadcrumbs } from '../components/CatalogPrimitives';
import { SearchBar } from '../components/SearchBar';
import { ProductGrid } from '../components/ProductCard';
import { SortDropdown } from '../components/ProductFilters';
import { EmptyState } from '../components/FeedbackStates';

export function SearchResultsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { products } = useStore();
  const query = searchParams.get('q') || '';
  const sort = (searchParams.get('sort') as SortOption) || 'recommended';

  const results = useMemo(
    () => filterAndSortProducts(products, { query, sort }),
    [products, query, sort]
  );

  usePageSeo({
    title: query
      ? `Search results for “${query}” | Shop the World`
      : 'Search European Offers | Shop the World',
    description:
      'Search curated European retail products across 19 countries, categories, and external merchants on Shop the World.',
    canonicalPath: '/search',
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Search Results' }]} />

      <div className="mb-8 rounded-2xl border border-[#e1e7ec] bg-white p-6">
        <h1 className="text-2xl font-bold text-[#12304a] sm:text-3xl">
          {query ? `Search results for “${query}”` : 'Search the European Catalog'}
        </h1>
        <p className="mt-1.5 text-sm text-[#5a6876]">
          Matches product titles, descriptions, countries, categories, merchants, tags, and
          features—including minor spelling variations.
        </p>

        <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="w-full sm:max-w-md">
            <SearchBar initialQuery={query} compact />
          </div>
          <SortDropdown
            value={sort}
            onChange={(nextSort) => {
              const next = new URLSearchParams(searchParams);
              if (nextSort === 'recommended') next.delete('sort');
              else next.set('sort', nextSort);
              setSearchParams(next);
            }}
          />
        </div>
      </div>

      <p className="mb-5 text-sm tabular-nums text-[#5a6876]">
        {results.length === 1 ? '1 product found' : `${results.length} products found`}
      </p>

      {results.length === 0 ? (
        <EmptyState
          title="No products matched your search."
          description="Try a different keyword, country or category."
          actionLabel="Clear search query"
          onAction={() => setSearchParams(new URLSearchParams())}
        />
      ) : (
        <ProductGrid products={results} />
      )}
    </div>
  );
}
