import React from 'react';
import { Globe } from 'lucide-react';
import { Product } from '../../types/catalog';
import { buildProductJsonLd } from '../../utils/catalogEngine';

export function SeoPreview({ product }: { product: Product }) {
  const title =
    product.seo?.metaTitle || `${product.title || 'Untitled Product'} (${product.country.name}) | Shop the World`;
  const description =
    product.seo?.metaDescription ||
    product.shortDescription ||
    'Add a concise 120–160 character meta description summarizing verified product details.';
  const canonical = `https://shoptheworld.eu/product/${product.slug || 'product-slug'}`;

  const { productSchema } = buildProductJsonLd(product);
  const hasRatingSchema = 'aggregateRating' in productSchema;
  const hasOfferSchema = 'offers' in productSchema;

  return (
    <div className="rounded-xl border border-[#e1e7ec] bg-[#f7f9fb] p-5">
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#12304a]">
          <Globe className="h-4 w-4" aria-hidden="true" />
          <span>Search Engine & Structured Data Preview</span>
        </div>
        <span className="font-mono-tabular text-[11px] text-[#5a6876]">
          Title {title.length} ch · Desc {description.length} ch
        </span>
      </div>

      <div className="rounded-lg border border-[#e1e7ec] bg-white p-4">
        <p className="truncate text-xs text-[#2f8f68]">{canonical}</p>
        <p className="mt-1 line-clamp-1 text-base font-semibold text-[#1a0dab]">{title}</p>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#5a6876]">{description}</p>
      </div>

      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-[#5a6876]">
        <span>JSON-LD Product: Active</span>
        <span>·</span>
        <span>Offer Schema: {hasOfferSchema ? 'Included' : 'Omitted (no numeric price)'}</span>
        <span>·</span>
        <span>
          AggregateRating: {hasRatingSchema ? 'Included (source verified)' : 'Omitted (no verified rating)'}
        </span>
      </div>
    </div>
  );
}
