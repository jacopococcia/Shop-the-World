import React from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, ExternalLink } from 'lucide-react';
import { Product } from '../types/catalog';
import { useStore } from '../context/StoreContext';
import { ProductMediaVisual } from './ProductMediaVisual';
import {
  CountryBadge,
  PriceDisplay,
  RatingDisplay,
} from './CatalogPrimitives';
import { calculateDiscountPercentage, getPrimaryCtaLabel } from '../utils/catalogEngine';

export function ProductCard({
  product,
  layout = 'grid',
}: {
  product: Product;
  layout?: 'grid' | 'list';
}) {
  const { wishlist, toggleWishlist } = useStore();
  const isSaved = wishlist.includes(product.id);
  const primaryImage = product.images[0];
  const discount =
    product.pricing.discountPercentage ??
    calculateDiscountPercentage(product.pricing.current, product.pricing.previous);

  const kickerLabel = product.isFeatured
    ? 'Featured'
    : product.isNew
      ? 'New'
      : discount && discount >= 15
        ? 'Deal'
        : null;

  if (layout === 'list') {
    return (
      <article className="group flex flex-col overflow-hidden rounded-xl border border-[#e1e7ec] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md sm:flex-row">
        <Link
          to={`/product/${product.slug}`}
          className="block w-full shrink-0 sm:w-64"
          aria-label={`View editorial details for ${product.title}`}
        >
          <ProductMediaVisual
            src={primaryImage?.url}
            alt={primaryImage?.alt || product.title}
            visualPreset={primaryImage?.visualPreset}
            countryCode={product.country.isoCode}
            categoryName={product.category.name}
            className="h-full"
          />
        </Link>
        <div className="flex flex-1 flex-col justify-between p-5">
          <div>
            <div className="flex items-center justify-between gap-2 text-xs text-[#5a6876]">
              <div className="flex flex-wrap items-center gap-1.5">
                <CountryBadge name={product.country.name} isoCode={product.country.isoCode} />
                <span aria-hidden="true">·</span>
                <span>{product.category.name}</span>
                {kickerLabel && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-[#b84a2f]">{kickerLabel}</span>
                  </>
                )}
              </div>
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={isSaved ? `Remove ${product.title} from saved` : `Save ${product.title}`}
                aria-pressed={isSaved}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#5a6876] hover:bg-[#f7f9fb] hover:text-[#12304a]"
              >
                <Bookmark
                  className={`h-4 w-4 ${isSaved ? 'fill-[#12304a] text-[#12304a]' : ''}`}
                  aria-hidden="true"
                />
              </button>
            </div>
            <Link to={`/product/${product.slug}`} className="mt-2 block">
              <h3 className="text-base font-semibold leading-snug text-[#17202a] transition-colors group-hover:text-[#12304a]">
                {product.title}
              </h3>
            </Link>
            <p className="mt-1.5 line-clamp-2 text-sm text-[#5a6876]">{product.shortDescription}</p>
            <div className="mt-2.5 flex flex-wrap items-center gap-3">
              <RatingDisplay rating={product.rating} />
              <span className="inline-flex items-center gap-1 text-xs text-[#5a6876]">
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
                External retailer: {product.retailer.name}
              </span>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[#eef2f6] pt-4">
            <PriceDisplay pricing={product.pricing} size="md" />
            <Link
              to={`/product/${product.slug}`}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-[#12304a] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#0b2033]"
            >
              <span>{getPrimaryCtaLabel(product)}</span>
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#e1e7ec] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative">
        <Link
          to={`/product/${product.slug}`}
          className="block"
          aria-label={`View details for ${product.title}`}
        >
          <ProductMediaVisual
            src={primaryImage?.url}
            alt={primaryImage?.alt || product.title}
            visualPreset={primaryImage?.visualPreset}
            countryCode={product.country.isoCode}
            categoryName={product.category.name}
          />
        </Link>
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={isSaved ? `Remove ${product.title} from saved` : `Save ${product.title}`}
          aria-pressed={isSaved}
          className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-lg bg-white/90 text-[#12304a] shadow-sm backdrop-blur-xs transition-colors hover:bg-white"
        >
          <Bookmark
            className={`h-4 w-4 ${isSaved ? 'fill-[#12304a] text-[#12304a]' : ''}`}
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5">
        {/* Clean unboxed metadata kicker — zero pill sandwiches */}
        <div className="flex items-center justify-between gap-2 text-xs text-[#5a6876]">
          <CountryBadge name={product.country.name} isoCode={product.country.isoCode} />
          {kickerLabel && (
            <span className="font-semibold text-[#b84a2f]">{kickerLabel}</span>
          )}
        </div>

        <Link to={`/product/${product.slug}`} className="mt-2 block">
          <h3 className="line-clamp-2 text-base font-semibold leading-snug text-[#17202a] transition-colors group-hover:text-[#12304a]">
            {product.title}
          </h3>
        </Link>

        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#5a6876]">
          {product.shortDescription}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#5a6876]">
          <span className="truncate">{product.retailer.name}</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
            External retailer
          </span>
        </div>

        {product.rating && (
          <div className="mt-2">
            <RatingDisplay rating={product.rating} />
          </div>
        )}

        <div className="mt-auto flex items-end justify-between gap-3 border-t border-[#eef2f6] pt-4">
          <PriceDisplay pricing={product.pricing} size="md" />
          <Link
            to={`/product/${product.slug}`}
            className="inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap rounded-lg bg-[#12304a] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0b2033]"
          >
            {getPrimaryCtaLabel(product)}
          </Link>
        </div>
      </div>
    </article>
  );
}

export function ProductGrid({
  products,
  layout = 'grid',
}: {
  products: Product[];
  layout?: 'grid' | 'list';
}) {
  if (layout === 'list') {
    return (
      <div className="space-y-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} layout="list" />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} layout="grid" />
      ))}
    </div>
  );
}
