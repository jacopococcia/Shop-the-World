import React from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import { CatalogFilters, SortOption } from '../types/catalog';
import { useStore } from '../context/StoreContext';
import { CountrySelector } from './LayoutChrome';

export function SortDropdown({
  value,
  onChange,
}: {
  value: SortOption;
  onChange: (next: SortOption) => void;
}) {
  return (
    <div className="flex items-center gap-2">
      <label htmlFor="catalog-sort" className="text-xs font-medium text-[#5a6876] whitespace-nowrap">
        Sort by
      </label>
      <select
        id="catalog-sort"
        value={value}
        onChange={(e) => onChange(e.target.value as SortOption)}
        className="h-10 rounded-lg border border-[#e1e7ec] bg-white px-3 text-sm text-[#17202a] focus:border-[#12304a]"
      >
        <option value="recommended">Recommended</option>
        <option value="newest">Newest</option>
        <option value="price_asc">Price: low to high</option>
        <option value="price_desc">Price: high to low</option>
        <option value="discount">Biggest discount</option>
        <option value="popular">Most popular</option>
      </select>
    </div>
  );
}

interface ProductFiltersProps {
  filters: CatalogFilters;
  onChange: (next: CatalogFilters) => void;
  onReset: () => void;
  hideCountry?: boolean;
  hideCategory?: boolean;
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export function ProductFilters({
  filters,
  onChange,
  onReset,
  hideCountry = false,
  hideCategory = false,
  mobileOpen = false,
  onCloseMobile,
}: ProductFiltersProps) {
  const { categories, products } = useStore();

  const availableLanguages = Array.from(
    new Set(products.map((p) => p.sourceLanguage).filter(Boolean))
  ).sort();

  const availableTypes = Array.from(
    new Set(products.map((p) => p.productType).filter(Boolean) as string[])
  ).sort();

  const update = (patch: Partial<CatalogFilters>) => {
    onChange({ ...filters, ...patch, page: 1 });
  };

  const content = (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-[#12304a]" aria-hidden="true" />
          <h2 className="text-sm font-semibold text-[#17202a]">Filters</h2>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="text-xs font-medium text-[#12304a] hover:underline"
        >
          Reset all
        </button>
      </div>

      {!hideCountry && (
        <div>
          <label htmlFor="filter-country" className="mb-1.5 block text-xs font-medium text-[#5a6876]">
            Country
          </label>
          <CountrySelector
            id="filter-country"
            value={filters.country || ''}
            onChange={(slug) => update({ country: slug || undefined })}
          />
        </div>
      )}

      {!hideCategory && (
        <div>
          <label htmlFor="filter-category" className="mb-1.5 block text-xs font-medium text-[#5a6876]">
            Category
          </label>
          <select
            id="filter-category"
            value={filters.category || ''}
            onChange={(e) => update({ category: e.target.value || undefined })}
            className="h-10 w-full rounded-lg border border-[#e1e7ec] bg-white px-3 text-sm text-[#17202a]"
          >
            <option value="">All Categories</option>
            {categories
              .filter((c) => c.isVisible)
              .map((cat) => (
                <option key={cat.slug} value={cat.slug}>
                  {cat.name}
                </option>
              ))}
          </select>
        </div>
      )}

      <div>
        <span className="mb-1.5 block text-xs font-medium text-[#5a6876]">
          Price range (original currency)
        </span>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            min={0}
            aria-label="Minimum price"
            placeholder="Min"
            value={filters.minPrice ?? ''}
            onChange={(e) =>
              update({ minPrice: e.target.value ? Number(e.target.value) : null })
            }
            className="h-10 w-full rounded-lg border border-[#e1e7ec] bg-white px-3 text-sm tabular-nums text-[#17202a]"
          />
          <input
            type="number"
            min={0}
            aria-label="Maximum price"
            placeholder="Max"
            value={filters.maxPrice ?? ''}
            onChange={(e) =>
              update({ maxPrice: e.target.value ? Number(e.target.value) : null })
            }
            className="h-10 w-full rounded-lg border border-[#e1e7ec] bg-white px-3 text-sm tabular-nums text-[#17202a]"
          />
        </div>
      </div>

      <div>
        <label htmlFor="filter-discount" className="mb-1.5 block text-xs font-medium text-[#5a6876]">
          Minimum discount
        </label>
        <select
          id="filter-discount"
          value={filters.minDiscount ?? ''}
          onChange={(e) =>
            update({ minDiscount: e.target.value ? Number(e.target.value) : null })
          }
          className="h-10 w-full rounded-lg border border-[#e1e7ec] bg-white px-3 text-sm text-[#17202a]"
        >
          <option value="">Any discount</option>
          <option value="10">10% or more</option>
          <option value="15">15% or more</option>
          <option value="20">20% or more</option>
          <option value="25">25% or more</option>
        </select>
      </div>

      <div>
        <label htmlFor="filter-type" className="mb-1.5 block text-xs font-medium text-[#5a6876]">
          Product type
        </label>
        <select
          id="filter-type"
          value={filters.productType || ''}
          onChange={(e) => update({ productType: e.target.value || undefined })}
          className="h-10 w-full rounded-lg border border-[#e1e7ec] bg-white px-3 text-sm text-[#17202a]"
        >
          <option value="">All product types</option>
          {availableTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div>
          <label htmlFor="filter-availability" className="mb-1.5 block text-xs font-medium text-[#5a6876]">
            Availability
          </label>
          <select
            id="filter-availability"
            value={filters.availability || ''}
            onChange={(e) => update({ availability: e.target.value || undefined })}
            className="h-10 w-full rounded-lg border border-[#e1e7ec] bg-white px-2.5 text-sm text-[#17202a]"
          >
            <option value="">Any</option>
            <option value="in_stock">In stock</option>
          </select>
        </div>

        <div>
          <label htmlFor="filter-language" className="mb-1.5 block text-xs font-medium text-[#5a6876]">
            Source language
          </label>
          <select
            id="filter-language"
            value={filters.language || ''}
            onChange={(e) => update({ language: e.target.value || undefined })}
            className="h-10 w-full rounded-lg border border-[#e1e7ec] bg-white px-2.5 text-sm text-[#17202a]"
          >
            <option value="">All</option>
            {availableLanguages.map((lang) => (
              <option key={lang} value={lang}>
                {lang.toUpperCase()}
              </option>
            ))}
          </select>
        </div>
      </div>

      <fieldset className="space-y-2.5 border-t border-[#eef2f6] pt-4">
        <legend className="text-xs font-medium text-[#5a6876]">Editorial highlights</legend>
        <label className="flex min-h-[36px] cursor-pointer items-center gap-2.5 text-sm text-[#17202a]">
          <input
            type="checkbox"
            checked={Boolean(filters.onlyFeatured)}
            onChange={(e) => update({ onlyFeatured: e.target.checked })}
            className="h-4 w-4 rounded border-[#cbd5e1] text-[#12304a]"
          />
          <span>Featured selection</span>
        </label>
        <label className="flex min-h-[36px] cursor-pointer items-center gap-2.5 text-sm text-[#17202a]">
          <input
            type="checkbox"
            checked={Boolean(filters.onlyNew)}
            onChange={(e) => update({ onlyNew: e.target.checked })}
            className="h-4 w-4 rounded border-[#cbd5e1] text-[#12304a]"
          />
          <span>Newest arrivals</span>
        </label>
        <label className="flex min-h-[36px] cursor-pointer items-center gap-2.5 text-sm text-[#17202a]">
          <input
            type="checkbox"
            checked={Boolean(filters.onlyBestDeal)}
            onChange={(e) => update({ onlyBestDeal: e.target.checked })}
            className="h-4 w-4 rounded border-[#cbd5e1] text-[#12304a]"
          />
          <span>Best deals (20%+ off)</span>
        </label>
      </fieldset>
    </div>
  );

  return (
    <>
      <aside className="hidden rounded-xl border border-[#e1e7ec] bg-white p-5 lg:block">
        {content}
      </aside>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Filter products"
        >
          <div
            className="fixed inset-0 bg-[#0b2033]/50"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="fixed inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-2xl bg-white p-5 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-[#e1e7ec] pb-3">
              <span className="font-display text-base font-semibold text-[#12304a]">
                Filter offers
              </span>
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close filters"
                className="flex h-11 w-11 items-center justify-center rounded-lg text-[#17202a] hover:bg-[#f7f9fb]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            {content}
            <div className="mt-6 border-t border-[#e1e7ec] pt-4">
              <button
                type="button"
                onClick={onCloseMobile}
                className="min-h-[44px] w-full rounded-lg bg-[#12304a] px-4 py-2.5 text-sm font-semibold text-white"
              >
                Apply filters
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
