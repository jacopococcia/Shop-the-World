import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CategoryConfig, CountryConfig } from '../types/catalog';

export function CountryCard({
  country,
  productCount,
}: {
  country: CountryConfig;
  productCount: number;
}) {
  return (
    <Link
      to={`/country/${country.slug}`}
      className="group flex flex-col justify-between rounded-xl border border-[#e1e7ec] bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#12304a]/40 hover:shadow-sm"
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <span className="font-mono-tabular text-xs font-semibold tracking-wider text-[#5a6876]">
            {country.isoCode} · {country.currency}
          </span>
          <h3 className="mt-1 text-base font-semibold text-[#17202a] group-hover:text-[#12304a]">
            {country.name}
          </h3>
          <p className="text-xs text-[#5a6876]">{country.localName}</p>
        </div>
        <ArrowRight
          className="h-4 w-4 shrink-0 text-[#9aa7b4] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#12304a]"
          aria-hidden="true"
        />
      </div>
      <div className="mt-4 border-t border-[#eef2f6] pt-3 text-xs tabular-nums text-[#5a6876]">
        {productCount === 1 ? '1 active offer' : `${productCount} active offers`}
      </div>
    </Link>
  );
}

export function CategoryCard({
  category,
  productCount,
}: {
  category: CategoryConfig;
  productCount: number;
}) {
  return (
    <Link
      to={`/category/${category.slug}`}
      className="group flex flex-col justify-between rounded-xl border border-[#e1e7ec] bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#12304a]/40 hover:shadow-sm"
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-base font-semibold text-[#17202a] group-hover:text-[#12304a]">
            {category.name}
          </h3>
          <ArrowRight
            className="h-4 w-4 shrink-0 text-[#9aa7b4] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#12304a]"
            aria-hidden="true"
          />
        </div>
        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#5a6876]">
          {category.description}
        </p>
      </div>
      <div className="mt-4 border-t border-[#eef2f6] pt-3 text-xs tabular-nums text-[#5a6876]">
        {productCount === 1 ? '1 listing' : `${productCount} listings`}
      </div>
    </Link>
  );
}
