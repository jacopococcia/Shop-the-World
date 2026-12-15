import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { LayoutGrid, List, SlidersHorizontal, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { usePageSeo } from '../hooks/usePageSeo';
import {
  filterAndSortProducts,
  parseFiltersFromSearchParams,
  serializeFiltersToSearchParams,
} from '../utils/catalogEngine';
import { CatalogFilters } from '../types/catalog';
import { Breadcrumbs, AffiliateDisclosure } from '../components/CatalogPrimitives';
import { ProductGrid } from '../components/ProductCard';
import { ProductFilters, SortDropdown } from '../components/ProductFilters';
import { EmptyState, ErrorState, LoadingSkeleton } from '../components/FeedbackStates';

const PAGE_SIZE = 9;

export function ShopAllPage() {
  const { products, countries, categories, loadingCatalog, catalogError, refreshCatalog } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const [layout, setLayout] = useState<'grid' | 'list'>('grid');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filters = useMemo(() => parseFiltersFromSearchParams(searchParams), [searchParams]);

  const applyFilters = (next: CatalogFilters) => {
    setSearchParams(serializeFiltersToSearchParams(next));
  };

  const resetFilters = () => {
    setSearchParams(new URLSearchParams());
  };

  const filtered = useMemo(
    () => filterAndSortProducts(products, filters),
    [products, filters]
  );

  const currentPage = filters.page || 1;
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pagedProducts = filtered.slice(0, currentPage * PAGE_SIZE);

  const activeCountryName = filters.country
    ? countries.find((c) => c.slug === filters.country)?.name || filters.country
    : null;
  const activeCategoryName = filters.category
    ? categories.find((c) => c.slug === filters.category)?.name || filters.category
    : null;

  usePageSeo({
    title: [
      activeCategoryName || 'Shop All Deals',
      activeCountryName ? `in ${activeCountryName}` : 'Across Europe',
      '| Shop the World',
    ].join(' '),
    description:
      'Browse and filter curated European retail offers by country, category, discount, and original currency on Shop the World.',
    canonicalPath: '/shop',
  });

  const activeFilterTags: { label: string; onClear: () => void }[] = [];
  if (activeCountryName) {
    activeFilterTags.push({
      label: `Country: ${activeCountryName}`,
      onClear: () => applyFilters({ ...filters, country: undefined, page: 1 }),
    });
  }
  if (activeCategoryName) {
    activeFilterTags.push({
      label: `Category: ${activeCategoryName}`,
      onClear: () => applyFilters({ ...filters, category: undefined, page: 1 }),
    });
  }
  if (filters.minDiscount) {
    activeFilterTags.push({
      label: `Discount >= ${filters.minDiscount}%`,
      onClear: () => applyFilters({ ...filters, minDiscount: null, page: 1 }),
    });
  }
  if (filters.onlyFeatured) {
    activeFilterTags.push({
      label: 'Featured',
      onClear: () => applyFilters({ ...filters, onlyFeatured: false, page: 1 }),
    });
  }
  if (filters.onlyNew) {
    activeFilterTags.push({
      label: 'New arrivals',
      onClear: () => applyFilters({ ...filters, onlyNew: false, page: 1 }),
    });
  }
  if (filters.onlyBestDeal) {
    activeFilterTags.push({
      label: 'Best deals (20%+)',
      onClear: () => applyFilters({ ...filters, onlyBestDeal: false, page: 1 }),
    });
  }
  if (filters.language) {
    activeFilterTags.push({
      label: `Language: ${filters.language.toUpperCase()}`,
      onClear: () => applyFilters({ ...filters, language: undefined, page: 1 }),
    });
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Shop All Deals' }]} />

      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#e1e7ec] pb-6 md:flex-row md:items-end">
        <div>
          <h1 className="text-3xl font-bold text-[#12304a]">Shop All European Offers</h1>
          <p className="mt-1.5 text-sm text-[#5a6876]">
            Filter offers by market, department, discount, and source language. Shareable URL
            parameters update automatically.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <SortDropdown
            value={filters.sort || 'recommended'}
            onChange={(sort) => applyFilters({ ...filters, sort })}
          />
          <div className="hidden items-center rounded-lg border border-[#e1e7ec] bg-white p-1 sm:flex">
            <button
              type="button"
              onClick={() => setLayout('grid')}
              aria-label="Grid view"
              aria-pressed={layout === 'grid'}
              className={`flex h-8 w-8 items-center justify-center rounded ${
                layout === 'grid' ? 'bg-[#12304a] text-white' : 'text-[#5a6876]'
              }`}
            >
              <LayoutGrid className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setLayout('list')}
              aria-label="List view"
              aria-pressed={layout === 'list'}
              className={`flex h-8 w-8 items-center justify-center rounded ${
                layout === 'list' ? 'bg-[#12304a] text-white' : 'text-[#5a6876]'
              }`}
            >
              <List className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile sticky filter trigger */}
      <div className="sticky top-16 z-30 -mx-4 mb-5 flex items-center justify-between border-b border-[#e1e7ec] bg-[#f7f9fb]/95 px-4 py-2.5 backdrop-blur-xs lg:hidden">
        <span className="text-xs font-medium tabular-nums text-[#5a6876]">
          {filtered.length} {filtered.length === 1 ? 'offer' : 'offers'}
        </span>
        <button
          type="button"
          onClick={() => setMobileFiltersOpen(true)}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#e1e7ec] bg-white px-3.5 text-xs font-semibold text-[#12304a]"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Filters {activeFilterTags.length > 0 ? `(${activeFilterTags.length})` : ''}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <ProductFilters
            filters={filters}
            onChange={applyFilters}
            onReset={resetFilters}
            mobileOpen={mobileFiltersOpen}
            onCloseMobile={() => setMobileFiltersOpen(false)}
          />
        </div>

        <div className="space-y-6 lg:col-span-9">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm tabular-nums text-[#5a6876]">
              Showing <strong className="text-[#17202a]">{pagedProducts.length}</strong> of{' '}
              <strong className="text-[#17202a]">{filtered.length}</strong> offers
            </p>
            {activeFilterTags.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                {activeFilterTags.map((tag) => (
                  <button
                    key={tag.label}
                    type="button"
                    onClick={tag.onClear}
                    className="inline-flex items-center gap-1 rounded-md border border-[#e1e7ec] bg-white px-2.5 py-1 text-xs text-[#12304a] hover:bg-[#f7f9fb]"
                  >
                    <span>{tag.label}</span>
                    <X className="h-3 w-3" aria-hidden="true" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {catalogError && (
            <ErrorState message={catalogError} onRetry={() => void refreshCatalog()} />
          )}

          {loadingCatalog ? (
            <LoadingSkeleton count={6} />
          ) : pagedProducts.length === 0 ? (
            <EmptyState
              title="No products matched these filters."
              description="Try clearing a filter, widening your price range, or exploring another European country."
              actionLabel="Reset all filters"
              onAction={resetFilters}
            />
          ) : (
            <>
              <ProductGrid products={pagedProducts} layout={layout} />

              {currentPage < totalPages && (
                <div className="flex justify-center pt-4">
                  <button
                    type="button"
                    onClick={() => applyFilters({ ...filters, page: currentPage + 1 })}
                    className="min-h-[44px] rounded-lg border border-[#e1e7ec] bg-white px-6 py-2.5 text-sm font-semibold text-[#12304a] hover:bg-[#f7f9fb]"
                  >
                    Load more offers ({filtered.length - pagedProducts.length} remaining)
                  </button>
                </div>
              )}
            </>
          )}

          <div className="pt-4">
            <AffiliateDisclosure compact />
          </div>
        </div>
      </div>
    </div>
  );
}
