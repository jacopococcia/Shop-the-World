import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, Download, ShieldCheck } from 'lucide-react';
import { CountryConfig, Product, SupportedCurrency } from '../../types/catalog';
import { slugify, validateAffiliateUrl } from '../../utils/catalogEngine';

interface ProductImportPanelProps {
  countries: CountryConfig[];
  onDraftReady: (draft: Partial<Product>, sourceDescription: string) => void;
}

export function ProductImportPanel({ countries, onDraftReady }: ProductImportPanelProps) {
  const [affiliateUrl, setAffiliateUrl] = useState('');
  const [countrySlug, setCountrySlug] = useState(countries[0]?.slug || 'italy');
  const [sourceLanguage, setSourceLanguage] = useState('it');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [complianceNote, setComplianceNote] = useState<string | null>(null);

  const handleExtract = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setComplianceNote(null);

    const check = validateAffiliateUrl(affiliateUrl);
    if (!check.valid) {
      setError(check.reason || 'Please enter a valid external http(s) affiliate URL.');
      return;
    }

    const selectedCountry = countries.find((c) => c.slug === countrySlug) || countries[0];
    setLoading(true);
    try {
      const response = await fetch('/api/import/extract', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          affiliateUrl: check.normalizedUrl,
          country: selectedCountry?.name || 'Italy',
          sourceLanguage,
        }),
      });
      const data = await response.json();

      if (!data.ok) {
        setError(
          data.error ||
            'Automatic metadata extraction was not permitted or unreachable. Switch to manual entry below.'
        );
        // Still allow creating a manual draft pre-populated with URL & country
        onDraftReady(
          {
            affiliateUrl: check.normalizedUrl,
            sourceLanguage,
            country: selectedCountry
              ? {
                  name: selectedCountry.name,
                  slug: selectedCountry.slug,
                  isoCode: selectedCountry.isoCode,
                }
              : { name: 'Italy', slug: 'italy', isoCode: 'IT' },
            pricing: {
              current: null,
              currency: (selectedCountry?.currency || 'EUR') as SupportedCurrency,
              priceLabel: 'Price unavailable',
            },
            retailer: {
              name: check.destinationDomain || '',
              url: `https://${check.destinationDomain || 'example.com'}`,
            },
            status: 'draft',
          },
          ''
        );
        return;
      }

      setComplianceNote(data.complianceNote || 'Metadata extracted safely on the server.');
      const ex = data.extracted || {};
      const title = ex.title || '';
      onDraftReady(
        {
          title,
          originalTitle: title,
          slug: title ? slugify(title) : '',
          affiliateUrl: check.normalizedUrl,
          canonicalSourceUrl: ex.canonicalSourceUrl || check.normalizedUrl,
          sourceLanguage,
          country: selectedCountry
            ? {
                name: selectedCountry.name,
                slug: selectedCountry.slug,
                isoCode: selectedCountry.isoCode,
              }
            : { name: 'Italy', slug: 'italy', isoCode: 'IT' },
          retailer: {
            name: ex.retailerName || check.destinationDomain || '',
            url: ex.retailerUrl || `https://${check.destinationDomain || 'example.com'}`,
          },
          pricing: {
            current: typeof ex.price === 'number' ? ex.price : null,
            previous: typeof ex.previousPrice === 'number' ? ex.previousPrice : null,
            currency: (ex.currency || selectedCountry?.currency || 'EUR') as SupportedCurrency,
            priceLabel: typeof ex.price === 'number' ? undefined : 'Price unavailable',
          },
          images: Array.isArray(ex.images) ? ex.images : [],
          availability: ex.availability || '',
          shortDescription: (ex.originalDescription || '').slice(0, 260),
          description: ex.originalDescription || '',
          status: 'draft',
          isDemo: false,
        },
        ex.originalDescription || ''
      );
    } catch {
      setError('Server extraction endpoint could not be reached. Please fill in product fields manually.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="rounded-2xl border border-[#e1e7ec] bg-white p-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#eef2f6] pb-4">
        <div>
          <h2 className="text-lg font-semibold text-[#12304a]">
            Authorized Server-Side Product Import
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-[#5a6876]">
            Paste an external affiliate link and target country. Our backend validates the host,
            checks <code>robots.txt</code>, and reads only public OpenGraph metadata—never bypassing
            anti-bot controls or authentication.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2f8f68]">
          <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          <span>robots.txt & SSRF Guard Active</span>
        </span>
      </div>

      <form onSubmit={handleExtract} className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-12">
        <div className="md:col-span-6">
          <label htmlFor="import-url" className="mb-1.5 block text-xs font-medium text-[#5a6876]">
            Affiliate Landing Page URL *
          </label>
          <input
            id="import-url"
            type="url"
            required
            placeholder="https://merchant.eu/product/example?utm_source=shoptheworld"
            value={affiliateUrl}
            onChange={(e) => setAffiliateUrl(e.target.value)}
            className="h-11 w-full rounded-lg border border-[#e1e7ec] px-3 text-sm"
          />
        </div>

        <div className="md:col-span-3">
          <label htmlFor="import-country" className="mb-1.5 block text-xs font-medium text-[#5a6876]">
            Offer Country *
          </label>
          <select
            id="import-country"
            value={countrySlug}
            onChange={(e) => setCountrySlug(e.target.value)}
            className="h-11 w-full rounded-lg border border-[#e1e7ec] bg-white px-3 text-sm"
          >
            {countries.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name} ({c.currency})
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-3">
          <label htmlFor="import-lang" className="mb-1.5 block text-xs font-medium text-[#5a6876]">
            Source Language *
          </label>
          <select
            id="import-lang"
            value={sourceLanguage}
            onChange={(e) => setSourceLanguage(e.target.value)}
            className="h-11 w-full rounded-lg border border-[#e1e7ec] bg-white px-3 text-sm"
          >
            <option value="en">English (en)</option>
            <option value="it">Italian (it)</option>
            <option value="de">German (de)</option>
            <option value="pl">Polish (pl)</option>
            <option value="es">Spanish (es)</option>
            <option value="pt">Portuguese (pt)</option>
            <option value="el">Greek (el)</option>
            <option value="cs">Czech (cs)</option>
            <option value="hu">Hungarian (hu)</option>
            <option value="ro">Romanian (ro)</option>
            <option value="hr">Croatian (hr)</option>
            <option value="sr">Serbian (sr)</option>
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-3 md:col-span-12">
          <button
            type="submit"
            disabled={loading}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#12304a] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0b2033] disabled:opacity-60"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>{loading ? 'Checking robots.txt & extracting…' : 'Import Metadata to Draft'}</span>
          </button>
          <span className="text-xs text-[#5a6876]">
            UTM parameters are preserved untouched. Manual entry is always available below.
          </span>
        </div>
      </form>

      {complianceNote && (
        <div className="mt-4 flex items-start gap-2 rounded-lg border border-[#2f8f68]/30 bg-[#f2fbf7] px-4 py-3 text-xs text-[#1f5c43]">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{complianceNote}</span>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2 rounded-lg border border-[#d96c4f]/40 bg-[#fff5f2] px-4 py-3 text-xs text-[#9c3b23]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}
    </section>
  );
}
