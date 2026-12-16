import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ChevronDown,
  Globe,
  Menu,
  Search,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { SearchBar } from './SearchBar';
import { t, UI_LANGUAGES } from '../utils/i18n';
import { UiLanguage } from '../types/catalog';

export function CountrySelector({
  value,
  onChange,
  id = 'country-selector',
}: {
  value: string;
  onChange: (slug: string) => void;
  id?: string;
}) {
  const { countries } = useStore();
  return (
    <select
      id={id}
      aria-label="Filter by European country"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="h-10 w-full rounded-lg border border-[#e1e7ec] bg-white px-3 text-sm text-[#17202a] focus:border-[#12304a]"
    >
      <option value="">All European Countries ({countries.filter((c) => c.isActive).length})</option>
      {countries
        .filter((c) => c.isActive)
        .map((c) => (
          <option key={c.slug} value={c.slug}>
            {c.name} ({c.isoCode} · {c.currency})
          </option>
        ))}
    </select>
  );
}

export function MobileNavigation({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { countries, categories, language, setLanguage } = useStore();
  const copy = t(language);
  const navigate = useNavigate();

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
    >
      <div
        className="fixed inset-0 bg-[#0b2033]/50 backdrop-blur-[1px]"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="fixed inset-y-0 right-0 flex w-full max-w-sm flex-col bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-[#e1e7ec] px-5 py-4">
          <span className="font-display text-base font-bold text-[#12304a]">Shop the World</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="flex h-11 w-11 items-center justify-center rounded-lg text-[#17202a] hover:bg-[#f7f9fb]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5">
          <div className="mb-5">
            <SearchBar compact onAfterNavigate={onClose} />
          </div>

          <nav aria-label="Primary mobile links" className="space-y-1">
            {[
              { label: copy.navShop, to: '/shop' },
              { label: copy.navFeaturedDeals, to: '/shop?featured=1' },
              { label: 'About Shop the World', to: '/about' },
              { label: 'Editorial Policy', to: '/editorial-policy' },
              { label: copy.navAdmin, to: '/admin' },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={onClose}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-[#17202a] hover:bg-[#f7f9fb]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-6 border-t border-[#e1e7ec] pt-5">
            <h3 className="mb-2.5 px-3 text-xs font-semibold text-[#5a6876]">
              {copy.navCountries}
            </h3>
            <div className="grid grid-cols-2 gap-1.5">
              {countries
                .filter((c) => c.isActive)
                .map((c) => (
                  <button
                    key={c.slug}
                    type="button"
                    onClick={() => {
                      navigate(`/country/${c.slug}`);
                      onClose();
                    }}
                    className="flex min-h-[44px] items-center gap-1.5 rounded-lg px-3 text-left text-xs font-medium text-[#17202a] hover:bg-[#f7f9fb]"
                  >
                    <span className="font-mono-tabular text-[#5a6876]">{c.isoCode}</span>
                    <span className="truncate">{c.name}</span>
                  </button>
                ))}
            </div>
          </div>

          <div className="mt-6 border-t border-[#e1e7ec] pt-5">
            <h3 className="mb-2.5 px-3 text-xs font-semibold text-[#5a6876]">
              {copy.navCategories}
            </h3>
            <div className="flex flex-wrap gap-1.5 px-1">
              {categories
                .filter((c) => c.isVisible)
                .map((cat) => (
                  <Link
                    key={cat.slug}
                    to={`/category/${cat.slug}`}
                    onClick={onClose}
                    className="min-h-[40px] rounded-lg border border-[#e1e7ec] px-3 py-2 text-xs font-medium text-[#17202a] hover:bg-[#f7f9fb]"
                  >
                    {cat.name}
                  </Link>
                ))}
            </div>
          </div>

          <div className="mt-6 border-t border-[#e1e7ec] pt-5">
            <label htmlFor="mobile-lang-select" className="mb-2 block px-3 text-xs font-semibold text-[#5a6876]">
              Interface Language
            </label>
            <select
              id="mobile-lang-select"
              value={language}
              onChange={(e) => setLanguage(e.target.value as UiLanguage)}
              className="h-11 w-full rounded-lg border border-[#e1e7ec] bg-[#f7f9fb] px-3 text-sm text-[#17202a]"
            >
              {UI_LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.nativeLabel} ({l.label})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Header() {
  const { countries, categories, language, setLanguage } = useStore();
  const copy = t(language);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<'countries' | 'categories' | null>(null);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#e1e7ec] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
          {/* Zone 1: Clean single-line brand mark */}
          <Link
            to="/"
            className="flex shrink-0 items-center gap-2 whitespace-nowrap font-display text-lg font-bold tracking-tight text-[#12304a]"
          >
            <Globe className="h-5 w-5 text-[#12304a]" strokeWidth={2} aria-hidden="true" />
            <span>Shop the World</span>
          </Link>

          {/* Zone 2: Concise single-line desktop nav */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 text-sm font-medium text-[#5a6876] lg:flex"
          >
            <Link
              to="/shop"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#12304a]"
            >
              {copy.navShop}
            </Link>

            <div
              className="relative"
              onMouseLeave={() => setOpenMenu((m) => (m === 'countries' ? null : m))}
            >
              <button
                type="button"
                aria-expanded={openMenu === 'countries'}
                onClick={() => setOpenMenu((m) => (m === 'countries' ? null : 'countries'))}
                className="flex shrink-0 items-center gap-1 whitespace-nowrap py-2 transition-colors hover:text-[#12304a]"
              >
                <span>{copy.navCountries}</span>
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              {openMenu === 'countries' && (
                <div className="absolute left-0 top-full z-50 w-[440px] rounded-xl border border-[#e1e7ec] bg-white p-4 shadow-lg">
                  <p className="mb-3 text-xs font-medium text-[#5a6876]">
                    Browse curated offers by European market
                  </p>
                  <div className="grid grid-cols-2 gap-1">
                    {countries
                      .filter((c) => c.isActive)
                      .map((c) => (
                        <Link
                          key={c.slug}
                          to={`/country/${c.slug}`}
                          onClick={() => setOpenMenu(null)}
                          className="flex items-center justify-between rounded-lg px-2.5 py-2 text-xs font-medium text-[#17202a] transition-colors hover:bg-[#f7f9fb] hover:text-[#12304a]"
                        >
                          <span className="truncate">{c.name}</span>
                          <span className="font-mono-tabular text-[11px] text-[#5a6876]">
                            {c.isoCode} · {c.currency}
                          </span>
                        </Link>
                      ))}
                  </div>
                </div>
              )}
            </div>

            <div
              className="relative"
              onMouseLeave={() => setOpenMenu((m) => (m === 'categories' ? null : m))}
            >
              <button
                type="button"
                aria-expanded={openMenu === 'categories'}
                onClick={() => setOpenMenu((m) => (m === 'categories' ? null : 'categories'))}
                className="flex shrink-0 items-center gap-1 whitespace-nowrap py-2 transition-colors hover:text-[#12304a]"
              >
                <span>{copy.navCategories}</span>
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              {openMenu === 'categories' && (
                <div className="absolute left-0 top-full z-50 w-[420px] rounded-xl border border-[#e1e7ec] bg-white p-4 shadow-lg">
                  <p className="mb-3 text-xs font-medium text-[#5a6876]">
                    Explore by product category
                  </p>
                  <div className="grid grid-cols-2 gap-1">
                    {categories
                      .filter((c) => c.isVisible)
                      .map((cat) => (
                        <Link
                          key={cat.slug}
                          to={`/category/${cat.slug}`}
                          onClick={() => setOpenMenu(null)}
                          className="truncate rounded-lg px-2.5 py-2 text-xs font-medium text-[#17202a] transition-colors hover:bg-[#f7f9fb] hover:text-[#12304a]"
                        >
                          {cat.name}
                        </Link>
                      ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/about"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#12304a]"
            >
              About
            </Link>
          </nav>

          {/* Zone 3: Search, Language & Primary Action */}
          <div className="hidden items-center gap-3 lg:flex">
            <SearchBar />
            <label htmlFor="desktop-lang-select" className="sr-only">
              Interface language
            </label>
            <select
              id="desktop-lang-select"
              value={language}
              onChange={(e) => setLanguage(e.target.value as UiLanguage)}
              className="h-10 rounded-lg border border-[#e1e7ec] bg-white px-2.5 text-xs font-semibold text-[#12304a] focus:border-[#12304a]"
            >
              {UI_LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.label}
                </option>
              ))}
            </select>
            <Link
              to="/shop?featured=1"
              className="inline-flex h-10 shrink-0 items-center whitespace-nowrap rounded-lg bg-[#12304a] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#0b2033]"
            >
              {copy.navFeaturedDeals}
            </Link>
          </div>

          {/* Mobile compact controls */}
          <div className="flex items-center gap-1 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileSearchOpen((s) => !s)}
              aria-label="Toggle search bar"
              aria-expanded={mobileSearchOpen}
              className="flex h-11 w-11 items-center justify-center rounded-lg text-[#12304a] hover:bg-[#f7f9fb]"
            >
              <Search className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-11 w-11 items-center justify-center rounded-lg text-[#12304a] hover:bg-[#f7f9fb]"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {mobileSearchOpen && (
          <div className="border-t border-[#e1e7ec] bg-white px-4 py-3 lg:hidden">
            <SearchBar compact onAfterNavigate={() => setMobileSearchOpen(false)} />
          </div>
        )}
      </header>

      <MobileNavigation open={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </>
  );
}

export function Footer() {
  const { setPreferencesOpen } = useStore();

  return (
    <footer className="mt-20 border-t border-[#e1e7ec] bg-white text-[#5a6876]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 font-display text-base font-bold text-[#12304a]"
            >
              <Globe className="h-4 w-4" aria-hidden="true" />
              <span>Shop the World</span>
            </Link>
            <p className="text-xs leading-relaxed text-[#5a6876]">
              Shop the World (shoptheworld.eu) is an independent European editorial product discovery
              platform. We present product offers from external retailers and marketplaces. Always
              review the merchant’s terms before purchasing.
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-xs font-semibold text-[#17202a]">Explore</h3>
            <ul className="space-y-2 text-xs">
              <li><Link to="/shop" className="hover:text-[#12304a] hover:underline">Shop All Deals</Link></li>
              <li><Link to="/shop?featured=1" className="hover:text-[#12304a] hover:underline">Featured Deals</Link></li>
              <li><Link to="/country/italy" className="hover:text-[#12304a] hover:underline">Deals from Italy</Link></li>
              <li><Link to="/country/germany" className="hover:text-[#12304a] hover:underline">Deals from Germany</Link></li>
              <li><Link to="/country/poland" className="hover:text-[#12304a] hover:underline">Deals from Poland</Link></li>
              <li><Link to="/country/portugal" className="hover:text-[#12304a] hover:underline">Deals from Portugal</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-xs font-semibold text-[#17202a]">Editorial & Trust</h3>
            <ul className="space-y-2 text-xs">
              <li><Link to="/about" className="hover:text-[#12304a] hover:underline">About Shop the World</Link></li>
              <li><Link to="/editorial-policy" className="hover:text-[#12304a] hover:underline">Editorial Policy</Link></li>
              <li><Link to="/affiliate-disclosure" className="hover:text-[#12304a] hover:underline">Affiliate Disclosure</Link></li>
              <li><Link to="/contact" className="hover:text-[#12304a] hover:underline">Contact</Link></li>
              <li><Link to="/admin" className="hover:text-[#12304a] hover:underline">Editorial CMS Dashboard</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-xs font-semibold text-[#17202a]">Legal & Privacy</h3>
            <ul className="space-y-2 text-xs">
              <li><Link to="/privacy-policy" className="hover:text-[#12304a] hover:underline">Privacy Policy</Link></li>
              <li><Link to="/cookie-policy" className="hover:text-[#12304a] hover:underline">Cookie Policy</Link></li>
              <li><Link to="/terms-of-use" className="hover:text-[#12304a] hover:underline">Terms of Use</Link></li>
              <li>
                <button
                  type="button"
                  onClick={() => setPreferencesOpen(true)}
                  className="text-left hover:text-[#12304a] hover:underline"
                >
                  Cookie Preferences
                </button>
              </li>
              <li>
                <a href="/sitemap.xml" className="hover:text-[#12304a] hover:underline">
                  Sitemap (XML)
                </a>
              </li>
              <li>
                <a href="/rss.xml" className="hover:text-[#12304a] hover:underline">
                  RSS Feed (XML)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-[#e1e7ec] pt-6 text-xs text-[#5a6876] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Shop the World (shoptheworld.eu). Not a direct seller.</p>
          <p>
            Affiliate commissions may apply on qualifying external purchases at no extra cost to you.
          </p>
        </div>
      </div>
    </footer>
  );
}
