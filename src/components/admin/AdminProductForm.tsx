import React, { useState } from 'react';
import { Sparkles, X } from 'lucide-react';
import {
  CategoryConfig,
  CountryConfig,
  Product,
  ProductStatus,
  SupportedCurrency,
} from '../../types/catalog';
import {
  calculateDiscountPercentage,
  evaluateEditorialCompliance,
  slugify,
} from '../../utils/catalogEngine';
import { SeoPreview } from './SeoPreview';
import { PublishControls } from './PublishControls';

const CURRENCIES: SupportedCurrency[] = [
  'EUR',
  'PLN',
  'CZK',
  'HUF',
  'RON',
  'BGN',
  'RSD',
  'ALL',
  'BAM',
  'GBP',
];

interface AdminProductFormProps {
  initialProduct: Product;
  isNew: boolean;
  countries: CountryConfig[];
  categories: CategoryConfig[];
  existingProducts: Product[];
  onSave: (product: Product, isNew: boolean) => Promise<void>;
  onCancel: () => void;
}

export function AdminProductForm({
  initialProduct,
  isNew,
  countries,
  categories,
  existingProducts,
  onSave,
  onCancel,
}: AdminProductFormProps) {
  const [product, setProduct] = useState<Product>(initialProduct);
  const [benefitsText, setBenefitsText] = useState((initialProduct.benefits || []).join('\n'));
  const [featuresText, setFeaturesText] = useState((initialProduct.features || []).join('\n'));
  const [tagsText, setTagsText] = useState((initialProduct.tags || []).join(', '));
  const [specsText, setSpecsText] = useState(
    Object.entries(initialProduct.specifications || {})
      .map(([k, v]) => `${k}: ${v}`)
      .join('\n')
  );
  const [primaryImageUrl, setPrimaryImageUrl] = useState(initialProduct.images[0]?.url || '');
  const [primaryImageAlt, setPrimaryImageAlt] = useState(initialProduct.images[0]?.alt || '');
  const [videoUrl, setVideoUrl] = useState(initialProduct.videos?.[0]?.url || '');
  const [videoTitle, setVideoTitle] = useState(initialProduct.videos?.[0]?.title || '');
  const [sourceNotesForAi, setSourceNotesForAi] = useState(initialProduct.description || '');

  const [aiLoading, setAiLoading] = useState(false);
  const [aiMessage, setAiMessage] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const buildCompleteProduct = (overrideStatus?: ProductStatus): Product => {
    const specs: Record<string, string> = {};
    for (const line of specsText.split('\n')) {
      const idx = line.indexOf(':');
      if (idx > 0) {
        const k = line.slice(0, idx).trim();
        const v = line.slice(idx + 1).trim();
        if (k && v) specs[k] = v;
      }
    }

    const discount = calculateDiscountPercentage(
      product.pricing.current,
      product.pricing.previous
    );

    const status = overrideStatus || product.status;

    return {
      ...product,
      slug: product.slug.trim() || slugify(product.title || product.id),
      benefits: benefitsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      features: featuresText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      tags: tagsText
        .split(',')
        .map((s) => s.trim().toLowerCase())
        .filter(Boolean),
      specifications: specs,
      images: primaryImageUrl.trim()
        ? [
            {
              url: primaryImageUrl.trim(),
              alt: primaryImageAlt.trim() || product.title || 'Product photo',
              width: 1200,
              height: 900,
            },
          ]
        : [],
      videos: videoUrl.trim()
        ? [
            {
              url: videoUrl.trim(),
              poster: primaryImageUrl.trim() || undefined,
              title: videoTitle.trim() || 'Product video overview',
            },
          ]
        : [],
      pricing: {
        ...product.pricing,
        discountPercentage: discount,
        priceLabel:
          product.pricing.current === null ? 'Price unavailable' : undefined,
      },
      status,
      updatedAt: new Date().toISOString(),
    };
  };

  const handleGenerateAiDraft = async () => {
    setAiMessage(null);
    const sourceText = sourceNotesForAi.trim() || product.description.trim() || product.shortDescription.trim();
    if (!product.title.trim() || sourceText.length < 10) {
      setAiMessage(
        'Enter a product title and at least 10 characters of original retailer notes before generating an AI draft.'
      );
      return;
    }

    setAiLoading(true);
    try {
      const response = await fetch('/api/ai/generate-description', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: product.title,
          countryName: product.country.name,
          categoryName: product.category.name,
          sourceLanguage: product.sourceLanguage || 'en',
          retailerName: product.retailer.name || 'External Retailer',
          originalDescription: sourceText,
          priceSummary:
            product.pricing.current !== null
              ? `${product.pricing.current} ${product.pricing.currency}`
              : 'Price unavailable',
          features: featuresText
            .split('\n')
            .map((f) => f.trim())
            .filter(Boolean),
        }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        setAiMessage(data.error || 'Could not generate AI editorial draft.');
        return;
      }

      const d = data.draft;
      setProduct((prev) => ({
        ...prev,
        shortDescription: d.shortDescription || prev.shortDescription,
        description: d.description || prev.description,
        editorialSections: {
          ...prev.editorialSections,
          shortSummary: d.shortSummary,
          howItCanBeUsed: d.howItCanBeUsed,
          whoItIsSuitableFor: d.whoItIsSuitableFor,
          whatMakesOfferInteresting: d.whatMakesOfferInteresting,
          buyingConsiderations: d.buyingConsiderations,
        },
        seo: {
          ...prev.seo,
          metaTitle: d.seoMetaTitle || prev.seo?.metaTitle,
          metaDescription: d.seoMetaDescription || prev.seo?.metaDescription,
        },
        // Never auto-publish AI output; enforce human review workflow
        status: 'needs_review',
      }));
      if (Array.isArray(d.benefits)) setBenefitsText(d.benefits.join('\n'));
      if (Array.isArray(d.features)) setFeaturesText(d.features.join('\n'));
      setAiMessage(
        `Draft generated in "${product.sourceLanguage.toUpperCase()}" and placed in Needs Review. Review every fact before approving.`
      );
    } catch {
      setAiMessage('Unable to reach server AI drafting route. You can continue editing manually.');
    } finally {
      setAiLoading(false);
    }
  };

  const handleSave = async (targetStatus?: ProductStatus) => {
    setSaveError(null);
    const finalized = buildCompleteProduct(targetStatus);
    if (finalized.status === 'published') {
      const compliance = evaluateEditorialCompliance(
        { ...finalized, status: 'approved' },
        existingProducts
      );
      if (!compliance.canPublish) {
        setSaveError(compliance.blockingErrors[0] || 'Product failed editorial publish checks.');
        return;
      }
    }

    setSaving(true);
    try {
      await onSave(finalized, isNew);
    } catch (error) {
      setSaveError(error instanceof Error ? error.message : 'Unable to save product.');
    } finally {
      setSaving(false);
    }
  };

  const livePreviewProduct = buildCompleteProduct();

  return (
    <div className="space-y-6 rounded-2xl border border-[#e1e7ec] bg-[#f7f9fb] p-5 sm:p-7">
      <div className="flex items-center justify-between border-b border-[#e1e7ec] pb-4">
        <div>
          <h2 className="text-xl font-bold text-[#12304a]">
            {isNew ? 'Create Editorial Product Listing' : `Edit: ${product.title}`}
          </h2>
          <p className="text-xs text-[#5a6876]">
            ID: <code className="font-mono-tabular">{product.id}</code>
          </p>
        </div>
        <button
          type="button"
          onClick={onCancel}
          aria-label="Close product editor"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#e1e7ec] bg-white text-[#17202a] hover:bg-[#eef2f6]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {saveError && (
        <div role="alert" className="rounded-lg border border-[#d96c4f]/40 bg-[#fff5f2] p-3.5 text-xs text-[#9c3b23]">
          {saveError}
        </div>
      )}

      {/* Core Identification & Geography */}
      <div className="grid grid-cols-1 gap-4 rounded-xl border border-[#e1e7ec] bg-white p-5 md:grid-cols-2">
        <div className="md:col-span-2">
          <label htmlFor="prod-title" className="mb-1 block text-xs font-medium text-[#5a6876]">
            Product Title *
          </label>
          <input
            id="prod-title"
            type="text"
            value={product.title}
            onChange={(e) => {
              const title = e.target.value;
              setProduct((prev) => ({
                ...prev,
                title,
                slug: isNew ? slugify(title) : prev.slug,
              }));
            }}
            className="h-11 w-full rounded-lg border border-[#e1e7ec] px-3 text-sm"
          />
        </div>

        <div>
          <label htmlFor="prod-slug" className="mb-1 block text-xs font-medium text-[#5a6876]">
            URL Slug *
          </label>
          <input
            id="prod-slug"
            type="text"
            value={product.slug}
            onChange={(e) => setProduct((p) => ({ ...p, slug: slugify(e.target.value) }))}
            className="h-11 w-full rounded-lg border border-[#e1e7ec] px-3 font-mono-tabular text-xs"
          />
        </div>

        <div>
          <label htmlFor="prod-lang" className="mb-1 block text-xs font-medium text-[#5a6876]">
            Original Product Language *
          </label>
          <select
            id="prod-lang"
            value={product.sourceLanguage}
            onChange={(e) => setProduct((p) => ({ ...p, sourceLanguage: e.target.value }))}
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

        <div>
          <label htmlFor="prod-country" className="mb-1 block text-xs font-medium text-[#5a6876]">
            Country *
          </label>
          <select
            id="prod-country"
            value={product.country.slug}
            onChange={(e) => {
              const found = countries.find((c) => c.slug === e.target.value);
              if (found) {
                setProduct((p) => ({
                  ...p,
                  country: { name: found.name, slug: found.slug, isoCode: found.isoCode },
                  pricing: { ...p.pricing, currency: found.currency },
                }));
              }
            }}
            className="h-11 w-full rounded-lg border border-[#e1e7ec] bg-white px-3 text-sm"
          >
            {countries.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name} ({c.isoCode} · {c.currency})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="prod-category" className="mb-1 block text-xs font-medium text-[#5a6876]">
            Category *
          </label>
          <select
            id="prod-category"
            value={product.category.slug}
            onChange={(e) => {
              const found = categories.find((c) => c.slug === e.target.value);
              if (found) {
                setProduct((p) => ({
                  ...p,
                  category: { name: found.name, slug: found.slug },
                }));
              }
            }}
            className="h-11 w-full rounded-lg border border-[#e1e7ec] bg-white px-3 text-sm"
          >
            {categories.map((cat) => (
              <option key={cat.slug} value={cat.slug}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Pricing, Merchant & Affiliate URL */}
      <div className="grid grid-cols-1 gap-4 rounded-xl border border-[#e1e7ec] bg-white p-5 md:grid-cols-3">
        <div>
          <label htmlFor="prod-price" className="mb-1 block text-xs font-medium text-[#5a6876]">
            Current Price (leave blank if unavailable)
          </label>
          <input
            id="prod-price"
            type="number"
            step="0.01"
            value={product.pricing.current ?? ''}
            onChange={(e) =>
              setProduct((p) => ({
                ...p,
                pricing: {
                  ...p.pricing,
                  current: e.target.value === '' ? null : Number(e.target.value),
                },
                priceUpdatedAt: new Date().toISOString(),
              }))
            }
            className="h-11 w-full rounded-lg border border-[#e1e7ec] px-3 text-sm tabular-nums"
          />
        </div>

        <div>
          <label htmlFor="prod-prev-price" className="mb-1 block text-xs font-medium text-[#5a6876]">
            Previous Price (optional)
          </label>
          <input
            id="prod-prev-price"
            type="number"
            step="0.01"
            value={product.pricing.previous ?? ''}
            onChange={(e) =>
              setProduct((p) => ({
                ...p,
                pricing: {
                  ...p.pricing,
                  previous: e.target.value === '' ? null : Number(e.target.value),
                },
              }))
            }
            className="h-11 w-full rounded-lg border border-[#e1e7ec] px-3 text-sm tabular-nums"
          />
        </div>

        <div>
          <label htmlFor="prod-currency" className="mb-1 block text-xs font-medium text-[#5a6876]">
            Original Currency *
          </label>
          <select
            id="prod-currency"
            value={product.pricing.currency}
            onChange={(e) =>
              setProduct((p) => ({
                ...p,
                pricing: { ...p.pricing, currency: e.target.value as SupportedCurrency },
              }))
            }
            className="h-11 w-full rounded-lg border border-[#e1e7ec] bg-white px-3 text-sm"
          >
            {CURRENCIES.map((cur) => (
              <option key={cur} value={cur}>
                {cur}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="prod-merchant" className="mb-1 block text-xs font-medium text-[#5a6876]">
            Merchant / Retailer Name *
          </label>
          <input
            id="prod-merchant"
            type="text"
            value={product.retailer.name}
            onChange={(e) =>
              setProduct((p) => ({ ...p, retailer: { ...p.retailer, name: e.target.value } }))
            }
            className="h-11 w-full rounded-lg border border-[#e1e7ec] px-3 text-sm"
          />
        </div>

        <div className="md:col-span-2">
          <label htmlFor="prod-aff-url" className="mb-1 block text-xs font-medium text-[#5a6876]">
            Affiliate URL (UTMs preserved) *
          </label>
          <input
            id="prod-aff-url"
            type="url"
            value={product.affiliateUrl}
            onChange={(e) => setProduct((p) => ({ ...p, affiliateUrl: e.target.value }))}
            className="h-11 w-full rounded-lg border border-[#e1e7ec] px-3 text-sm"
          />
        </div>

        <div>
          <label htmlFor="prod-avail" className="mb-1 block text-xs font-medium text-[#5a6876]">
            Availability (verified at retailer)
          </label>
          <input
            id="prod-avail"
            type="text"
            placeholder="In stock at retailer"
            value={product.availability || ''}
            onChange={(e) => setProduct((p) => ({ ...p, availability: e.target.value }))}
            className="h-11 w-full rounded-lg border border-[#e1e7ec] px-3 text-sm"
          />
        </div>

        <div className="flex flex-wrap items-center gap-5 pt-5 md:col-span-2">
          <label className="flex items-center gap-2 text-xs font-medium text-[#17202a]">
            <input
              type="checkbox"
              checked={product.isFeatured}
              onChange={(e) => setProduct((p) => ({ ...p, isFeatured: e.target.checked }))}
            />
            <span>Featured</span>
          </label>
          <label className="flex items-center gap-2 text-xs font-medium text-[#17202a]">
            <input
              type="checkbox"
              checked={product.isNew}
              onChange={(e) => setProduct((p) => ({ ...p, isNew: e.target.checked }))}
            />
            <span>New Arrival</span>
          </label>
          <label className="flex items-center gap-2 text-xs font-medium text-[#17202a]">
            <input
              type="checkbox"
              checked={Boolean(product.isDemo)}
              onChange={(e) => setProduct((p) => ({ ...p, isDemo: e.target.checked }))}
            />
            <span>Mark as Demo Listing</span>
          </label>
        </div>
      </div>

      {/* Media: Primary Image & Optional Video */}
      <div className="grid grid-cols-1 gap-4 rounded-xl border border-[#e1e7ec] bg-white p-5 md:grid-cols-2">
        <div>
          <label htmlFor="prod-img-url" className="mb-1 block text-xs font-medium text-[#5a6876]">
            Primary Image URL (https:// or studio preset://) *
          </label>
          <input
            id="prod-img-url"
            type="text"
            value={primaryImageUrl}
            onChange={(e) => setPrimaryImageUrl(e.target.value)}
            placeholder="https://... or preset://office-lamp"
            className="h-11 w-full rounded-lg border border-[#e1e7ec] px-3 text-sm"
          />
        </div>
        <div>
          <label htmlFor="prod-img-alt" className="mb-1 block text-xs font-medium text-[#5a6876]">
            Descriptive Image Alt Text *
          </label>
          <input
            id="prod-img-alt"
            type="text"
            value={primaryImageAlt}
            onChange={(e) => setPrimaryImageAlt(e.target.value)}
            className="h-11 w-full rounded-lg border border-[#e1e7ec] px-3 text-sm"
          />
        </div>
        <div>
          <label htmlFor="prod-video-url" className="mb-1 block text-xs font-medium text-[#5a6876]">
            Product Video URL (optional MP4/WebM)
          </label>
          <input
            id="prod-video-url"
            type="text"
            value={videoUrl}
            onChange={(e) => setVideoUrl(e.target.value)}
            className="h-11 w-full rounded-lg border border-[#e1e7ec] px-3 text-sm"
          />
        </div>
        <div>
          <label htmlFor="prod-video-title" className="mb-1 block text-xs font-medium text-[#5a6876]">
            Video Caption / Title
          </label>
          <input
            id="prod-video-title"
            type="text"
            value={videoTitle}
            onChange={(e) => setVideoTitle(e.target.value)}
            className="h-11 w-full rounded-lg border border-[#e1e7ec] px-3 text-sm"
          />
        </div>
      </div>

      {/* Server-Side AI Editorial Description Drafter */}
      <div className="space-y-4 rounded-xl border border-[#e1e7ec] bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#eef2f6] pb-3">
          <div>
            <h3 className="text-sm font-semibold text-[#12304a]">
              AI-Assisted Editorial Drafter (Human Review Required)
            </h3>
            <p className="text-xs text-[#5a6876]">
              Paste verified retailer notes below to draft structured copy in the product’s original
              language ({product.sourceLanguage.toUpperCase()}). Output is set to Needs Review.
            </p>
          </div>
          <button
            type="button"
            disabled={aiLoading}
            onClick={handleGenerateAiDraft}
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-[#12304a] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0b2033] disabled:opacity-60"
          >
            <Sparkles className="h-4 w-4 text-[#e9a23b]" aria-hidden="true" />
            <span>{aiLoading ? 'Generating editorial draft…' : 'Draft Editorial Copy'}</span>
          </button>
        </div>

        <div>
          <label htmlFor="ai-source-notes" className="mb-1 block text-xs font-medium text-[#5a6876]">
            Original Retailer Source Notes (Ground Truth)
          </label>
          <textarea
            id="ai-source-notes"
            rows={3}
            value={sourceNotesForAi}
            onChange={(e) => setSourceNotesForAi(e.target.value)}
            placeholder="Paste factual retailer product description and specifications here..."
            className="w-full rounded-lg border border-[#e1e7ec] p-3 text-sm"
          />
        </div>

        {aiMessage && (
          <p role="status" className="rounded-lg bg-[#f7f9fb] px-3.5 py-2.5 text-xs text-[#12304a]">
            {aiMessage}
          </p>
        )}

        <div>
          <label htmlFor="prod-short-desc" className="mb-1 block text-xs font-medium text-[#5a6876]">
            Short Summary (Card & Meta Excerpt) *
          </label>
          <textarea
            id="prod-short-desc"
            rows={2}
            value={product.shortDescription}
            onChange={(e) => setProduct((p) => ({ ...p, shortDescription: e.target.value }))}
            className="w-full rounded-lg border border-[#e1e7ec] p-3 text-sm"
          />
        </div>

        <div>
          <label htmlFor="prod-desc" className="mb-1 block text-xs font-medium text-[#5a6876]">
            Extended Editorial Description (Original Language: {product.sourceLanguage.toUpperCase()}) *
          </label>
          <textarea
            id="prod-desc"
            rows={6}
            value={product.description}
            onChange={(e) => setProduct((p) => ({ ...p, description: e.target.value }))}
            className="w-full rounded-lg border border-[#e1e7ec] p-3 text-sm leading-relaxed"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label htmlFor="prod-benefits" className="mb-1 block text-xs font-medium text-[#5a6876]">
              Main Benefits (one per line)
            </label>
            <textarea
              id="prod-benefits"
              rows={4}
              value={benefitsText}
              onChange={(e) => setBenefitsText(e.target.value)}
              className="w-full rounded-lg border border-[#e1e7ec] p-3 text-xs"
            />
          </div>
          <div>
            <label htmlFor="prod-features" className="mb-1 block text-xs font-medium text-[#5a6876]">
              Key Features (one per line)
            </label>
            <textarea
              id="prod-features"
              rows={4}
              value={featuresText}
              onChange={(e) => setFeaturesText(e.target.value)}
              className="w-full rounded-lg border border-[#e1e7ec] p-3 text-xs"
            />
          </div>
          <div>
            <label htmlFor="prod-specs" className="mb-1 block text-xs font-medium text-[#5a6876]">
              Technical Specifications (Key: Value per line)
            </label>
            <textarea
              id="prod-specs"
              rows={4}
              value={specsText}
              onChange={(e) => setSpecsText(e.target.value)}
              className="w-full rounded-lg border border-[#e1e7ec] p-3 font-mono-tabular text-xs"
            />
          </div>
          <div>
            <label htmlFor="prod-tags" className="mb-1 block text-xs font-medium text-[#5a6876]">
              Tags (comma-separated)
            </label>
            <input
              id="prod-tags"
              type="text"
              value={tagsText}
              onChange={(e) => setTagsText(e.target.value)}
              className="h-11 w-full rounded-lg border border-[#e1e7ec] px-3 text-sm"
            />
            <label htmlFor="prod-seo-title" className="mb-1 mt-3 block text-xs font-medium text-[#5a6876]">
              Custom SEO Title (optional)
            </label>
            <input
              id="prod-seo-title"
              type="text"
              value={product.seo?.metaTitle || ''}
              onChange={(e) =>
                setProduct((p) => ({ ...p, seo: { ...p.seo, metaTitle: e.target.value } }))
              }
              className="h-10 w-full rounded-lg border border-[#e1e7ec] px-3 text-xs"
            />
          </div>
        </div>
      </div>

      <SeoPreview product={livePreviewProduct} />

      <PublishControls
        product={livePreviewProduct}
        existingProducts={existingProducts}
        onStatusChange={(status) => setProduct((p) => ({ ...p, status }))}
        onDisclosureToggle={(checked) =>
          setProduct((p) => ({ ...p, affiliateDisclosureConfirmed: checked }))
        }
        onSave={handleSave}
        saving={saving}
      />
    </div>
  );
}
