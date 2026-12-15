import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { filterAndSortProducts, formatOriginalPrice } from '../utils/catalogEngine';
import { t } from '../utils/i18n';

export function SearchBar({
  initialQuery = '',
  compact = false,
  onAfterNavigate,
}: {
  initialQuery?: string;
  compact?: boolean;
  onAfterNavigate?: () => void;
}) {
  const { products, language } = useStore();
  const copy = t(language);
  const navigate = useNavigate();
  const [query, setQuery] = useState(initialQuery);
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const suggestions = useMemo(() => {
    if (query.trim().length < 2) return [];
    return filterAndSortProducts(products, { query }).slice(0, 5);
  }, [products, query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    setOpen(false);
    navigate(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : '/shop');
    onAfterNavigate?.();
  };

  return (
    <div ref={containerRef} className={`relative ${compact ? 'w-full' : 'w-60 xl:w-72'}`}>
      <form onSubmit={handleSubmit} role="search" aria-label="Search European products">
        <label htmlFor={compact ? 'mobile-search-input' : 'header-search-input'} className="sr-only">
          Search products, countries, or merchants
        </label>
        <div className="relative flex items-center">
          <Search
            className="pointer-events-none absolute left-3 h-4 w-4 text-[#5a6876]"
            aria-hidden="true"
          />
          <input
            id={compact ? 'mobile-search-input' : 'header-search-input'}
            type="search"
            value={query}
            onFocus={() => setOpen(true)}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
            }}
            placeholder={copy.searchPlaceholder}
            className="h-10 w-full rounded-lg border border-[#e1e7ec] bg-[#f7f9fb] pl-9 pr-9 text-sm text-[#17202a] placeholder:text-[#687684] transition-colors focus:border-[#12304a] focus:bg-white focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search query"
              className="absolute right-2 flex h-7 w-7 items-center justify-center rounded-md text-[#5a6876] hover:bg-[#e8eef3] hover:text-[#17202a]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </form>

      {open && query.trim().length >= 2 && (
        <div
          role="listbox"
          aria-label="Search suggestions"
          className="absolute left-0 right-0 top-12 z-50 overflow-hidden rounded-xl border border-[#e1e7ec] bg-white shadow-lg"
        >
          {suggestions.length > 0 ? (
            <ul className="divide-y divide-[#eef2f6]">
              {suggestions.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      navigate(`/product/${item.slug}`);
                      onAfterNavigate?.();
                    }}
                    className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-[#f7f9fb]"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-[#17202a]">{item.title}</p>
                      <p className="text-xs text-[#5a6876]">
                        {item.country.name} · {item.category.name}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono-tabular text-xs font-semibold text-[#12304a]">
                      {formatOriginalPrice(item.pricing.current, item.pricing.currency)}
                    </span>
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="w-full bg-[#f7f9fb] px-4 py-2.5 text-left text-xs font-medium text-[#12304a] hover:bg-[#eef2f6]"
                >
                  See all results for “{query.trim()}”
                </button>
              </li>
            </ul>
          ) : (
            <div className="px-4 py-4 text-xs text-[#5a6876]">
              No quick matches for “{query.trim()}”. Press Enter for full search.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
