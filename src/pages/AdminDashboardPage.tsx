import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  Archive,
  CheckCircle2,
  Copy,
  Database,
  ExternalLink,
  LogIn,
  LogOut,
  Plus,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { usePageSeo } from '../hooks/usePageSeo';
import {
  CategoryConfig,
  CountryConfig,
  Product,
  ProductStatus,
  SupportedCurrency,
} from '../types/catalog';
import {
  formatOriginalPrice,
  slugify,
  validateAffiliateUrl,
} from '../utils/catalogEngine';
import { ProductImportPanel } from '../components/admin/ProductImportPanel';
import { AdminProductForm } from '../components/admin/AdminProductForm';

type AdminTab = 'catalog' | 'import' | 'countries' | 'categories' | 'compliance';

function createBlankProduct(countries: CountryConfig[], categories: CategoryConfig[]): Product {
  const defaultCountry = countries[0] || {
    name: 'Italy',
    slug: 'italy',
    isoCode: 'IT',
    currency: 'EUR' as SupportedCurrency,
  };
  const defaultCat = categories[0] || { name: 'Home & Living', slug: 'home-living' };
  const now = new Date().toISOString();
  return {
    id: `prod-${Date.now()}`,
    slug: '',
    title: '',
    sourceLanguage: 'en',
    country: {
      name: defaultCountry.name,
      slug: defaultCountry.slug,
      isoCode: defaultCountry.isoCode,
    },
    category: {
      name: defaultCat.name,
      slug: defaultCat.slug,
    },
    description: '',
    shortDescription: '',
    benefits: [],
    features: [],
    specifications: {},
    images: [],
    videos: [],
    pricing: {
      current: null,
      previous: null,
      currency: defaultCountry.currency,
      discountPercentage: null,
      priceLabel: 'Price unavailable',
    },
    retailer: { name: '', url: 'https://example.com' },
    affiliateUrl: '',
    rating: null,
    reviews: [],
    availability: 'Check availability at retailer',
    tags: [],
    isFeatured: false,
    isNew: true,
    isDemo: false,
    priceUpdatedAt: now,
    affiliateDisclosureConfirmed: false,
    status: 'draft',
    createdAt: now,
    updatedAt: now,
  };
}

export function AdminDashboardPage() {
  const {
    products,
    countries,
    categories,
    analyticsEvents,
    dataSource,
    user,
    authReady,
    isAdmin,
    adminSandboxMode,
    setAdminSandboxMode,
    signInAdmin,
    signOutAdmin,
    authError,
    saveProduct,
    deleteProduct,
    saveCountry,
    saveCategory,
    seedDemoToFirestore,
  } = useStore();

  const [tab, setTab] = useState<AdminTab>('catalog');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<ProductStatus | 'all'>('all');
  const [editingProduct, setEditingProduct] = useState<{ product: Product; isNew: boolean } | null>(
    null
  );
  const [actionBanner, setActionBanner] = useState<string | null>(null);
  const [seeding, setSeeding] = useState(false);

  // Quick add category state
  const [newCatName, setNewCatName] = useState('');
  const [newCatDesc, setNewCatDesc] = useState('');

  usePageSeo({
    title: 'Editorial CMS Dashboard | Shop the World',
    description:
      'Protected editorial catalog management, authorized link importer, country/category manager, and compliance controls for Shop the World.',
    canonicalPath: '/admin',
  });

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      if (statusFilter !== 'all' && p.status !== statusFilter) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.country.name.toLowerCase().includes(q) ||
        p.category.name.toLowerCase().includes(q) ||
        p.retailer.name.toLowerCase().includes(q)
      );
    });
  }, [products, searchQuery, statusFilter]);

  const demoCount = useMemo(
    () => products.filter((p) => p.isDemo || p.affiliateUrl.includes('example.com')).length,
    [products]
  );

  const brokenLinksCount = useMemo(
    () => products.filter((p) => !validateAffiliateUrl(p.affiliateUrl).valid).length,
    [products]
  );

  const canAccessDashboard = isAdmin || adminSandboxMode;

  if (!authReady) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center text-sm text-[#5a6876]">
        Checking editorial admin session…
      </div>
    );
  }

  if (!canAccessDashboard) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16">
        <div className="rounded-2xl border border-[#e1e7ec] bg-white p-8 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#12304a]">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>Protected Editorial Administration</span>
          </div>
          <h1 className="mt-2 text-2xl font-bold text-[#12304a]">
            Shop the World Editorial CMS
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#5a6876]">
            Sign in with an authorized Google administrator account to publish products, manage
            European markets, and save live changes to Firebase Firestore.
          </p>

          {user && !isAdmin && (
            <div
              role="alert"
              className="mt-4 rounded-lg border border-[#d96c4f]/40 bg-[#fff5f2] p-3.5 text-xs text-[#9c3b23]"
            >
              Signed in as <strong>{user.email}</strong>, which does not currently hold editorial
              admin privileges. Contact the site administrator or sign out.
            </div>
          )}

          {authError && (
            <div
              role="alert"
              className="mt-4 rounded-lg border border-[#d96c4f]/40 bg-[#fff5f2] p-3.5 text-xs text-[#9c3b23]"
            >
              {authError}
            </div>
          )}

          <div className="mt-6 space-y-3">
            <button
              type="button"
              onClick={() => void signInAdmin()}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#12304a] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0b2033]"
            >
              <LogIn className="h-4 w-4" aria-hidden="true" />
              <span>Sign in with Google (Live Firestore)</span>
            </button>

            {user && (
              <button
                type="button"
                onClick={() => void signOutAdmin()}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#e1e7ec] px-4 py-2.5 text-xs font-semibold text-[#17202a] hover:bg-[#f7f9fb]"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                <span>Sign out ({user.email})</span>
              </button>
            )}

            <div className="border-t border-[#eef2f6] pt-4 text-center">
              <p className="mb-2 text-xs text-[#5a6876]">
                Evaluating the CMS workflow without modifying cloud records?
              </p>
              <button
                type="button"
                onClick={() => setAdminSandboxMode(true)}
                className="min-h-[42px] w-full rounded-xl border border-[#e1e7ec] bg-[#f7f9fb] px-4 py-2 text-xs font-semibold text-[#12304a] hover:bg-[#eef2f6]"
              >
                Open Local Sandbox Preview (No Cloud Writes)
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Top Admin Bar */}
      <div className="mb-6 flex flex-col justify-between gap-4 border-b border-[#e1e7ec] pb-6 md:flex-row md:items-center">
        <div>
          <p className="text-xs font-medium text-[#5a6876]">
            {isAdmin && !adminSandboxMode
              ? `Live Firestore Admin · Signed in as ${user?.email}`
              : 'Local Sandbox Preview · Changes stay in browser memory only'}
          </p>
          <h1 className="mt-1 text-3xl font-bold text-[#12304a]">Editorial CMS Dashboard</h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              setEditingProduct({
                product: createBlankProduct(countries, categories),
                isNew: true,
              });
              setTab('catalog');
            }}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-[#12304a] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0b2033]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>New Product</span>
          </button>

          {isAdmin && !adminSandboxMode && dataSource === 'demo' && (
            <button
              type="button"
              disabled={seeding}
              onClick={async () => {
                setSeeding(true);
                try {
                  const res = await seedDemoToFirestore();
                  setActionBanner(`Seeded ${res.count} demo records into Firestore for editing.`);
                } catch (err) {
                  setActionBanner(err instanceof Error ? err.message : 'Seeding failed.');
                } finally {
                  setSeeding(false);
                }
              }}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#e1e7ec] bg-white px-4 py-2 text-xs font-semibold text-[#12304a] hover:bg-[#f7f9fb]"
            >
              <Database className="h-4 w-4" aria-hidden="true" />
              <span>{seeding ? 'Seeding…' : 'Seed Demo Catalog to Firestore'}</span>
            </button>
          )}

          {adminSandboxMode ? (
            <button
              type="button"
              onClick={() => setAdminSandboxMode(false)}
              className="min-h-[44px] rounded-lg border border-[#e1e7ec] bg-white px-4 py-2 text-xs font-semibold text-[#17202a] hover:bg-[#f7f9fb]"
            >
              Exit Sandbox
            </button>
          ) : (
            <button
              type="button"
              onClick={() => void signOutAdmin()}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#e1e7ec] bg-white px-4 py-2 text-xs font-semibold text-[#17202a] hover:bg-[#f7f9fb]"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span>Sign out</span>
            </button>
          )}
        </div>
      </div>

      {/* Explicit Demo Replacement Notice */}
      {demoCount > 0 && (
        <div className="mb-6 flex items-start gap-3 rounded-xl border border-[#e9a23b]/50 bg-[#fdf8ef] p-4 text-xs text-[#694813]">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#b6791b]" aria-hidden="true" />
          <div>
            <strong className="font-semibold">
              {demoCount} demo catalog entries currently use placeholder affiliate URLs (example.com).
            </strong>{' '}
            Replace all demo items with authorized European merchant offers before launching
            shoptheworld.eu to the public.
          </div>
        </div>
      )}

      {actionBanner && (
        <div
          role="status"
          className="mb-6 flex items-center justify-between gap-2 rounded-xl border border-[#2f8f68]/30 bg-[#f2fbf7] px-4 py-3 text-xs text-[#1f5c43]"
        >
          <span>{actionBanner}</span>
          <button
            type="button"
            onClick={() => setActionBanner(null)}
            className="font-semibold underline"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* KPI Overview Strip */}
      <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-[#e1e7ec] bg-white p-4">
          <p className="text-xs text-[#5a6876]">Total Products</p>
          <p className="mt-1 font-mono-tabular text-2xl font-bold text-[#12304a]">
            {products.length}
          </p>
        </div>
        <div className="rounded-xl border border-[#e1e7ec] bg-white p-4">
          <p className="text-xs text-[#5a6876]">Published Offers</p>
          <p className="mt-1 font-mono-tabular text-2xl font-bold text-[#2f8f68]">
            {products.filter((p) => p.status === 'published').length}
          </p>
        </div>
        <div className="rounded-xl border border-[#e1e7ec] bg-white p-4">
          <p className="text-xs text-[#5a6876]">Active Markets</p>
          <p className="mt-1 font-mono-tabular text-2xl font-bold text-[#12304a]">
            {countries.filter((c) => c.isActive).length}
          </p>
        </div>
        <div className="rounded-xl border border-[#e1e7ec] bg-white p-4">
          <p className="text-xs text-[#5a6876]">Invalid / Broken Links</p>
          <p className="mt-1 font-mono-tabular text-2xl font-bold text-[#b84a2f]">
            {brokenLinksCount}
          </p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div
        role="tablist"
        aria-label="Editorial CMS sections"
        className="mb-6 flex flex-wrap gap-1 rounded-xl border border-[#e1e7ec] bg-white p-1.5"
      >
        {(
          [
            { id: 'catalog', label: 'Products & Queue' },
            { id: 'import', label: 'Import from Link' },
            { id: 'countries', label: `Countries (${countries.length})` },
            { id: 'categories', label: `Categories (${categories.length})` },
            { id: 'compliance', label: 'Clicks & Compliance' },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            role="tab"
            type="button"
            aria-selected={tab === item.id}
            onClick={() => setTab(item.id)}
            className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
              tab === item.id
                ? 'bg-[#12304a] text-white'
                : 'text-[#5a6876] hover:bg-[#f7f9fb] hover:text-[#12304a]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Active Editor Drawer / Panel */}
      {editingProduct && (
        <div className="mb-8">
          <AdminProductForm
            initialProduct={editingProduct.product}
            isNew={editingProduct.isNew}
            countries={countries}
            categories={categories}
            existingProducts={products}
            onCancel={() => setEditingProduct(null)}
            onSave={async (saved, isNewFlag) => {
              await saveProduct(saved, isNewFlag);
              setEditingProduct(null);
              setActionBanner(`Saved "${saved.title}" (${saved.status}).`);
            }}
          />
        </div>
      )}

      {/* TAB 1: Catalog & Editorial Queue */}
      {tab === 'catalog' && (
        <div className="space-y-4">
          <div className="flex flex-col gap-3 rounded-xl border border-[#e1e7ec] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
            <input
              type="search"
              aria-label="Search admin catalog"
              placeholder="Filter catalog by title, country, category, or retailer…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-10 w-full rounded-lg border border-[#e1e7ec] px-3 text-sm sm:max-w-md"
            />
            <select
              aria-label="Filter by editorial status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as ProductStatus | 'all')}
              className="h-10 rounded-lg border border-[#e1e7ec] bg-white px-3 text-sm"
            >
              <option value="all">All statuses</option>
              <option value="draft">Draft</option>
              <option value="needs_review">Needs review</option>
              <option value="approved">Approved</option>
              <option value="published">Published</option>
              <option value="archived">Archived</option>
            </select>
          </div>

          <div className="overflow-x-auto rounded-xl border border-[#e1e7ec] bg-white">
            <table className="w-full min-w-[780px] text-left text-xs">
              <thead className="border-b border-[#e1e7ec] bg-[#f7f9fb] text-[#5a6876]">
                <tr>
                  <th className="px-4 py-3 font-semibold">Product</th>
                  <th className="px-4 py-3 font-semibold">Country</th>
                  <th className="px-4 py-3 font-semibold">Price</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">Affiliate Link</th>
                  <th className="px-4 py-3 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eef2f6]">
                {filteredProducts.map((p) => {
                  const linkCheck = validateAffiliateUrl(p.affiliateUrl);
                  return (
                    <tr key={p.id} className="hover:bg-[#f7f9fb]/60">
                      <td className="px-4 py-3">
                        <p className="font-semibold text-[#17202a]">{p.title}</p>
                        <p className="text-[11px] text-[#5a6876]">
                          {p.category.name} · {p.retailer.name}
                          {p.isDemo ? ' · Demo' : ''}
                        </p>
                      </td>
                      <td className="px-4 py-3 font-mono-tabular text-[#17202a]">
                        {p.country.isoCode} · {p.country.name}
                      </td>
                      <td className="px-4 py-3 font-mono-tabular text-[#12304a]">
                        {formatOriginalPrice(p.pricing.current, p.pricing.currency)}
                      </td>
                      <td className="px-4 py-3 font-medium capitalize text-[#12304a]">
                        {p.status.replace('_', ' ')}
                      </td>
                      <td className="px-4 py-3">
                        {linkCheck.valid ? (
                          <span className="text-[#2f8f68]">{linkCheck.destinationDomain}</span>
                        ) : (
                          <span className="font-semibold text-[#b84a2f]">Invalid URL</span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-1.5">
                          <Link
                            to={`/product/${p.slug}`}
                            aria-label={`Preview ${p.title}`}
                            className="inline-flex h-8 items-center gap-1 rounded border border-[#e1e7ec] px-2 text-[#12304a] hover:bg-white"
                          >
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>View</span>
                          </Link>
                          <button
                            type="button"
                            onClick={() => setEditingProduct({ product: p, isNew: false })}
                            className="h-8 rounded border border-[#e1e7ec] px-2.5 font-medium text-[#12304a] hover:bg-white"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            aria-label={`Duplicate ${p.title}`}
                            onClick={() => {
                              const copyProd: Product = {
                                ...p,
                                id: `prod-${Date.now()}`,
                                slug: `${p.slug}-copy`,
                                title: `${p.title} (Copy)`,
                                status: 'draft',
                              };
                              setEditingProduct({ product: copyProd, isNew: true });
                            }}
                            className="flex h-8 w-8 items-center justify-center rounded border border-[#e1e7ec] text-[#5a6876] hover:text-[#12304a]"
                          >
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            aria-label={`Archive ${p.title}`}
                            onClick={() =>
                              void saveProduct({ ...p, status: 'archived' }, false).then(() =>
                                setActionBanner(`Archived "${p.title}".`)
                              )
                            }
                            className="flex h-8 w-8 items-center justify-center rounded border border-[#e1e7ec] text-[#5a6876] hover:text-[#12304a]"
                          >
                            <Archive className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            aria-label={`Delete ${p.title}`}
                            onClick={() =>
                              void deleteProduct(p.id).then(() =>
                                setActionBanner(`Removed "${p.title}".`)
                              )
                            }
                            className="flex h-8 w-8 items-center justify-center rounded border border-[#e1e7ec] text-[#b84a2f] hover:bg-[#fff5f2]"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: Authorized Link Importer */}
      {tab === 'import' && (
        <ProductImportPanel
          countries={countries}
          onDraftReady={(partial) => {
            const base = createBlankProduct(countries, categories);
            setEditingProduct({
              product: { ...base, ...partial, id: base.id },
              isNew: true,
            });
            setTab('catalog');
            setActionBanner(
              'Draft populated from link importer. Review fields, optionally draft editorial copy, and approve before publishing.'
            );
          }}
        />
      )}

      {/* TAB 3: Countries Management */}
      {tab === 'countries' && (
        <div className="overflow-x-auto rounded-xl border border-[#e1e7ec] bg-white">
          <table className="w-full min-w-[700px] text-left text-xs">
            <thead className="border-b border-[#e1e7ec] bg-[#f7f9fb] text-[#5a6876]">
              <tr>
                <th className="px-4 py-3 font-semibold">Country</th>
                <th className="px-4 py-3 font-semibold">Local Name</th>
                <th className="px-4 py-3 font-semibold">ISO / Currency</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 text-right font-semibold">Toggle Visibility</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eef2f6]">
              {countries.map((c) => (
                <tr key={c.slug}>
                  <td className="px-4 py-3 font-semibold text-[#17202a]">
                    <Link to={`/country/${c.slug}`} className="hover:underline">
                      {c.name}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-[#5a6876]">{c.localName}</td>
                  <td className="px-4 py-3 font-mono-tabular text-[#12304a]">
                    {c.isoCode} · {c.currency}
                  </td>
                  <td className="px-4 py-3">
                    {c.isActive ? (
                      <span className="text-[#2f8f68]">Active</span>
                    ) : (
                      <span className="text-[#5a6876]">Hidden</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() =>
                        void saveCountry({ ...c, isActive: !c.isActive }).then(() =>
                          setActionBanner(
                            `${c.name} marked as ${!c.isActive ? 'active' : 'hidden'}.`
                          )
                        )
                      }
                      className="rounded border border-[#e1e7ec] px-3 py-1.5 font-medium text-[#12304a] hover:bg-[#f7f9fb]"
                    >
                      {c.isActive ? 'Hide Market' : 'Activate Market'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* TAB 4: Categories Management */}
      {tab === 'categories' && (
        <div className="space-y-6">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (!newCatName.trim()) return;
              const slug = slugify(newCatName);
              const nextCat: CategoryConfig = {
                id: slug,
                name: newCatName.trim(),
                slug,
                description:
                  newCatDesc.trim() || `Curated European offers in ${newCatName.trim()}.`,
                displayOrder: categories.length + 1,
                isVisible: true,
              };
              await saveCategory(nextCat);
              setNewCatName('');
              setNewCatDesc('');
              setActionBanner(`Added category "${nextCat.name}".`);
            }}
            className="grid grid-cols-1 gap-3 rounded-xl border border-[#e1e7ec] bg-white p-5 md:grid-cols-12"
          >
            <div className="md:col-span-4">
              <label htmlFor="new-cat-name" className="mb-1 block text-xs font-medium text-[#5a6876]">
                New Category Name
              </label>
              <input
                id="new-cat-name"
                type="text"
                value={newCatName}
                onChange={(e) => setNewCatName(e.target.value)}
                placeholder="e.g. Audio & Hi-Fi"
                className="h-10 w-full rounded-lg border border-[#e1e7ec] px-3 text-sm"
              />
            </div>
            <div className="md:col-span-6">
              <label htmlFor="new-cat-desc" className="mb-1 block text-xs font-medium text-[#5a6876]">
                SEO Description
              </label>
              <input
                id="new-cat-desc"
                type="text"
                value={newCatDesc}
                onChange={(e) => setNewCatDesc(e.target.value)}
                placeholder="Concise editorial description for this department"
                className="h-10 w-full rounded-lg border border-[#e1e7ec] px-3 text-sm"
              />
            </div>
            <div className="flex items-end md:col-span-2">
              <button
                type="submit"
                className="h-10 w-full rounded-lg bg-[#12304a] px-4 text-xs font-semibold text-white hover:bg-[#0b2033]"
              >
                Add Category
              </button>
            </div>
          </form>

          <div className="overflow-x-auto rounded-xl border border-[#e1e7ec] bg-white">
            <table className="w-full min-w-[680px] text-left text-xs">
              <thead className="border-b border-[#e1e7ec] bg-[#f7f9fb] text-[#5a6876]">
                <tr>
                  <th className="px-4 py-3 font-semibold">Order</th>
                  <th className="px-4 py-3 font-semibold">Category Name</th>
                  <th className="px-4 py-3 font-semibold">Slug</th>
                  <th className="px-4 py-3 font-semibold">Visibility</th>
                  <th className="px-4 py-3 text-right font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eef2f6]">
                {categories.map((cat) => (
                  <tr key={cat.slug}>
                    <td className="px-4 py-3 font-mono-tabular text-[#5a6876]">{cat.displayOrder}</td>
                    <td className="px-4 py-3 font-semibold text-[#17202a]">{cat.name}</td>
                    <td className="px-4 py-3 font-mono-tabular text-[#5a6876]">/category/{cat.slug}</td>
                    <td className="px-4 py-3">
                      {cat.isVisible ? (
                        <span className="text-[#2f8f68]">Visible</span>
                      ) : (
                        <span className="text-[#5a6876]">Hidden</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        type="button"
                        onClick={() =>
                          void saveCategory({ ...cat, isVisible: !cat.isVisible }).then(() =>
                            setActionBanner(
                              `${cat.name} is now ${!cat.isVisible ? 'visible' : 'hidden'}.`
                            )
                          )
                        }
                        className="rounded border border-[#e1e7ec] px-3 py-1.5 font-medium text-[#12304a] hover:bg-[#f7f9fb]"
                      >
                        {cat.isVisible ? 'Hide' : 'Show'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 5: Outbound Clicks & Security/Compliance Checklist */}
      {tab === 'compliance' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <section className="rounded-xl border border-[#e1e7ec] bg-white p-6">
            <h2 className="text-base font-semibold text-[#12304a]">
              Recent Outbound Affiliate Clicks (Consent-Gated, Zero PII)
            </h2>
            <p className="mt-1 text-xs text-[#5a6876]">
              Only recorded when a visitor accepts optional analytics in the cookie banner.
            </p>
            {analyticsEvents.length === 0 ? (
              <p className="mt-6 text-xs text-[#5a6876]">
                No outbound affiliate click events recorded yet.
              </p>
            ) : (
              <ul className="mt-4 divide-y divide-[#eef2f6] text-xs">
                {analyticsEvents.slice(0, 12).map((ev, i) => (
                  <li key={i} className="flex items-center justify-between gap-2 py-2.5">
                    <div>
                      <p className="font-medium text-[#17202a]">{ev.productSlug}</p>
                      <p className="text-[11px] text-[#5a6876]">
                        {ev.country} · {ev.retailer} → {ev.destinationDomain}
                      </p>
                    </div>
                    <span className="font-mono-tabular text-[11px] text-[#5a6876]">
                      {ev.createdAt ? new Date(ev.createdAt).toLocaleTimeString() : 'now'}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="rounded-xl border border-[#e1e7ec] bg-white p-6">
            <h2 className="text-base font-semibold text-[#12304a]">
              Pre-Launch Security & Compliance Checklist
            </h2>
            <ul className="mt-4 space-y-2.5 text-xs text-[#17202a]">
              {[
                'Replace all demo products containing example.com affiliate URLs with authorized merchant network links.',
                'Verify GEMINI_API_KEY and APP_URL are configured strictly in server-side environment secrets.',
                'Review and harden Firestore security rules before adding additional editorial administrators.',
                'Confirm every external link preserves UTM parameters and opens with rel="sponsored noopener noreferrer".',
                'Check national affiliate disclosure phrasing for each target EU market before running paid traffic.',
                'Connect an authorized affiliate feed API or merchant partner feed for automated price refresh timestamps.',
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2f8f68]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      )}
    </div>
  );
}
