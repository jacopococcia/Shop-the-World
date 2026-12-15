import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ExternalLink, Info, ShieldCheck, Star } from 'lucide-react';
import { ProductPricing, ProductRating } from '../types/catalog';
import { calculateDiscountPercentage, formatOriginalPrice } from '../utils/catalogEngine';
import { CountryFlag } from './CountryFlag';

export function CountryBadge({
  name,
  isoCode,
  className = '',
}: {
  name: string;
  isoCode: string;
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs text-[#5a6876] ${className}`}>
      <CountryFlag isoCode={isoCode} />
      <span className="font-mono-tabular font-semibold tracking-wider text-[#12304a]">
        {isoCode}
      </span>
      <span className="font-medium text-[#17202a]">{name}</span>
    </span>
  );
}

export function DiscountBadge({
  percentage,
  label,
}: {
  percentage?: number | null;
  label?: string;
}) {
  if (!percentage && !label) return null;
  return (
    <span className="inline-flex items-center font-mono-tabular text-xs font-semibold text-[#b84a2f]">
      {percentage ? `−${percentage}%` : label}
    </span>
  );
}

export function PriceDisplay({
  pricing,
  size = 'md',
}: {
  pricing: ProductPricing;
  size?: 'sm' | 'md' | 'lg';
}) {
  const discount =
    pricing.discountPercentage ??
    calculateDiscountPercentage(pricing.current, pricing.previous);

  if (pricing.current === null || pricing.current === undefined) {
    return (
      <div className="flex flex-col">
        <span
          className={`font-medium text-[#5a6876] ${
            size === 'lg' ? 'text-xl' : size === 'sm' ? 'text-sm' : 'text-base'
          }`}
        >
          {pricing.priceLabel || 'Price unavailable'}
        </span>
        <span className="text-xs text-[#5a6876]">
          Check external retailer ({pricing.currency})
        </span>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 tabular-nums">
      <span
        className={`font-semibold tracking-tight text-[#12304a] ${
          size === 'lg' ? 'text-3xl' : size === 'sm' ? 'text-base' : 'text-lg'
        }`}
      >
        {formatOriginalPrice(pricing.current, pricing.currency)}
      </span>
      {pricing.previous && pricing.previous > pricing.current && (
        <span
          className={`text-[#5a6876] line-through ${
            size === 'lg' ? 'text-base' : 'text-xs'
          }`}
        >
          {formatOriginalPrice(pricing.previous, pricing.currency)}
        </span>
      )}
      {discount && <DiscountBadge percentage={discount} />}
    </div>
  );
}

export function RatingDisplay({
  rating,
  showSource = false,
}: {
  rating?: ProductRating | null;
  showSource?: boolean;
}) {
  if (!rating || !rating.value || !rating.source) return null;
  return (
    <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#5a6876]">
      <Star className="h-3.5 w-3.5 fill-[#e9a23b] text-[#e9a23b]" aria-hidden="true" />
      <span className="font-mono-tabular font-semibold text-[#17202a]">
        {rating.value.toFixed(1)}
      </span>
      {rating.count !== undefined && (
        <span className="tabular-nums">({rating.count} retailer reviews)</span>
      )}
      {showSource && (
        <>
          <span aria-hidden="true">·</span>
          <span>Source: {rating.source}</span>
        </>
      )}
    </div>
  );
}

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-5">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs text-[#5a6876]">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="flex items-center gap-1.5">
              {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-[#9aa7b4]" aria-hidden="true" />}
              {item.to && !isLast ? (
                <Link
                  to={item.to}
                  className="transition-colors hover:text-[#12304a] hover:underline"
                >
                  {item.label}
                </Link>
              ) : (
                <span className="font-medium text-[#17202a]" aria-current={isLast ? 'page' : undefined}>
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function AffiliateDisclosure({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <p className="flex items-start gap-2 rounded-lg border border-[#e1e7ec] bg-[#f7f9fb] px-3.5 py-2.5 text-xs leading-relaxed text-[#5a6876]">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#12304a]" aria-hidden="true" />
        <span>
          This page may contain affiliate links. We may earn a commission if you make a purchase, at
          no additional cost to you.{' '}
          <Link to="/affiliate-disclosure" className="font-medium text-[#12304a] underline">
            Learn more
          </Link>
        </span>
      </p>
    );
  }

  return (
    <aside
      aria-label="Affiliate disclosure"
      className="rounded-lg border border-[#e1e7ec] bg-white p-4 text-xs leading-relaxed text-[#5a6876]"
    >
      <div className="mb-1.5 flex items-center gap-2 font-medium text-[#12304a]">
        <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Affiliate & External Retailer Disclosure</span>
      </div>
      <p>
        Shop the World may earn a commission when you click certain links and complete a purchase on
        an external retailer’s website. This does not increase the price you pay. Product prices,
        availability, delivery conditions and retailer policies may change. Please check the
        retailer’s website before purchasing.
      </p>
    </aside>
  );
}

export function ExternalLinkNotice({ retailerName }: { retailerName: string }) {
  return (
    <p className="flex items-center gap-1.5 text-xs text-[#5a6876]">
      <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#12304a]" aria-hidden="true" />
      <span>
        You will be redirected to <strong className="font-medium text-[#17202a]">{retailerName}</strong> to
        complete your purchase.
      </span>
    </p>
  );
}
