import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Mail } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { usePageSeo } from '../hooks/usePageSeo';
import { Breadcrumbs } from '../components/CatalogPrimitives';
import { SearchBar } from '../components/SearchBar';

function EditorialPageShell({
  title,
  kicker,
  breadcrumbLabel,
  canonicalPath,
  metaDescription,
  children,
}: {
  title: string;
  kicker: string;
  breadcrumbLabel: string;
  canonicalPath: string;
  metaDescription: string;
  children: React.ReactNode;
}) {
  usePageSeo({
    title: `${title} | Shop the World`,
    description: metaDescription,
    canonicalPath,
  });

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: breadcrumbLabel }]} />
      <article className="rounded-2xl border border-[#e1e7ec] bg-white p-6 sm:p-10">
        <p className="text-xs font-medium text-[#5a6876]">{kicker}</p>
        <h1 className="mt-2 text-3xl font-bold text-[#12304a]">{title}</h1>
        <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#17202a]">{children}</div>
      </article>
    </div>
  );
}

export function AboutPage() {
  return (
    <EditorialPageShell
      title="About Shop the World"
      kicker="European Editorial Storefront · shoptheworld.eu"
      breadcrumbLabel="About"
      canonicalPath="/about"
      metaDescription="Learn how Shop the World curates retail offers from external European merchants with transparent pricing and affiliate disclosure."
    >
      <p>
        Shop the World (shoptheworld.eu) is an editorial retail discovery platform built for
        shoppers across Europe. We highlight practical, well-documented products offered by
        external retailers across 19 European countries.
      </p>
      <h2 className="pt-2 text-lg font-semibold text-[#12304a]">How Our Platform Works</h2>
      <p>
        Shop the World is not a direct seller. We do not process payments, ship orders, or manage
        returns. When you select a product, we provide an editorial overview, technical details from
        the merchant source, and a direct affiliate link to the external retailer where you complete
        your purchase under that merchant’s own terms.
      </p>
      <h2 className="pt-2 text-lg font-semibold text-[#12304a]">Selection Methodology</h2>
      <ul className="list-disc space-y-2 pl-5 text-[#5a6876]">
        <li>Every listing is classified under a specific European market and native currency.</li>
        <li>
          Product copy preserves original-language landing page accuracy without adding unverified
          specifications or exaggerated promises.
        </li>
        <li>
          Ratings and customer reviews are only displayed when sourced from verifiable, authorized
          retailer data.
        </li>
      </ul>
    </EditorialPageShell>
  );
}

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Broken link or outdated price');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@') || message.trim().length < 10) {
      setError('Please enter your name, a valid email address, and a message of at least 10 characters.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <EditorialPageShell
      title="Contact Shop the World"
      kicker="Editorial Desk & Compliance Inquiries"
      breadcrumbLabel="Contact"
      canonicalPath="/contact"
      metaDescription="Contact the Shop the World editorial team to report outdated prices, broken links, or merchant corrections."
    >
      <p>
        For broken affiliate links, price corrections, privacy inquiries, or merchant removal
        requests, contact our editorial desk below. For order support, shipping, or returns, please
        contact the external retailer where you completed your purchase.
      </p>

      <div className="rounded-xl border border-[#e1e7ec] bg-[#f7f9fb] p-4 text-xs text-[#5a6876]">
        <div className="flex items-center gap-2 font-semibold text-[#12304a]">
          <Mail className="h-4 w-4" aria-hidden="true" />
          <span>Editorial & Privacy Contact</span>
        </div>
        <p className="mt-1">editorial@shoptheworld.eu · Response target: 2 business days.</p>
      </div>

      {submitted ? (
        <div className="rounded-xl border border-[#2f8f68]/30 bg-[#f2fbf7] p-5 text-[#1f5c43]">
          <div className="flex items-center gap-2 font-semibold">
            <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
            <span>Message prepared for our editorial desk</span>
          </div>
          <p className="mt-1 text-xs">
            Thank you, {name}. Your inquiry regarding “{topic}” has been recorded in this preview
            session. Connect a transactional email provider in production to route form submissions
            directly to editorial@shoptheworld.eu.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 pt-2" noValidate>
          {error && (
            <p role="alert" className="rounded-lg bg-[#fff5f2] px-4 py-2.5 text-xs text-[#9c3b23]">
              {error}
            </p>
          )}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="mb-1 block text-xs font-medium text-[#5a6876]">
                Full name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-11 w-full rounded-lg border border-[#e1e7ec] px-3 text-sm"
              />
            </div>
            <div>
              <label htmlFor="contact-email" className="mb-1 block text-xs font-medium text-[#5a6876]">
                Email address
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11 w-full rounded-lg border border-[#e1e7ec] px-3 text-sm"
              />
            </div>
          </div>
          <div>
            <label htmlFor="contact-topic" className="mb-1 block text-xs font-medium text-[#5a6876]">
              Subject
            </label>
            <select
              id="contact-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="h-11 w-full rounded-lg border border-[#e1e7ec] bg-white px-3 text-sm"
            >
              <option>Broken link or outdated price</option>
              <option>Merchant correction or removal</option>
              <option>GDPR / Privacy request</option>
              <option>General editorial feedback</option>
            </select>
          </div>
          <div>
            <label htmlFor="contact-message" className="mb-1 block text-xs font-medium text-[#5a6876]">
              Message
            </label>
            <textarea
              id="contact-message"
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full rounded-lg border border-[#e1e7ec] p-3 text-sm"
            />
          </div>
          <button
            type="submit"
            className="min-h-[44px] rounded-lg bg-[#12304a] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#0b2033]"
          >
            Send message
          </button>
        </form>
      )}
    </EditorialPageShell>
  );
}

export function EditorialPolicyPage() {
  return (
    <EditorialPageShell
      title="Editorial Policy"
      kicker="Standards, Verification & AI-Assisted Drafting"
      breadcrumbLabel="Editorial Policy"
      canonicalPath="/editorial-policy"
      metaDescription="How Shop the World researches, drafts, reviews, and maintains European affiliate product listings."
    >
      <p>
        Every product listing on Shop the World follows a strict editorial workflow (Draft → Needs
        Review → Approved → Published) designed to prioritize accuracy over promotional hype.
      </p>
      <h2 className="pt-2 text-lg font-semibold text-[#12304a]">1. Source Fidelity & Languages</h2>
      <p>
        Extended product descriptions are written in the original language of the merchant’s landing
        page whenever possible, grounded strictly in verifiable details published by the retailer.
        We prohibit fabricated specifications, unverified medical or financial claims, and artificial
        urgency timers.
      </p>
      <h2 className="pt-2 text-lg font-semibold text-[#12304a]">2. Human Review of AI Drafts</h2>
      <p>
        Editors may use AI-assisted drafting tools to structure source specifications into readable
        guides. Automated drafts always enter a <strong>Needs Review</strong> state and cannot be
        published until a human editor verifies facts, pricing timestamps, and affiliate disclosure.
      </p>
      <h2 className="pt-2 text-lg font-semibold text-[#12304a]">3. Reviews & Social Proof</h2>
      <p>
        We never invent customer reviews. Reviews appear only when explicitly imported from
        authorized retailer data with attribution and date. Otherwise, we present factual product
        highlights derived directly from the retailer’s listing.
      </p>
    </EditorialPageShell>
  );
}

export function AffiliateDisclosurePage() {
  return (
    <EditorialPageShell
      title="Affiliate Disclosure"
      kicker="Commercial Transparency · EU Consumer Compliance"
      breadcrumbLabel="Affiliate Disclosure"
      canonicalPath="/affiliate-disclosure"
      metaDescription="Read how affiliate commissions work on Shop the World and how external merchant links are labeled."
    >
      <p className="rounded-xl border border-[#e1e7ec] bg-[#f7f9fb] p-4 font-medium text-[#12304a]">
        Shop the World may earn a commission when you click certain links and complete a purchase on
        an external retailer’s website. This does not increase the price you pay. Product prices,
        availability, delivery conditions and retailer policies may change. Please check the
        retailer’s website before purchasing.
      </p>
      <p>
        All outbound affiliate links are marked with <code>rel=&quot;sponsored noopener noreferrer&quot;</code>{' '}
        and accompanied by an explicit notice stating that you are leaving shoptheworld.eu to visit
        an external merchant.
      </p>
      <p>
        Commission structures do not alter how we present product specifications, buying
        considerations, or currency labels. This disclosure may be adapted to comply with national
        advertising regulations and individual affiliate network guidelines across Europe.
      </p>
    </EditorialPageShell>
  );
}

export function PrivacyPolicyPage() {
  return (
    <EditorialPageShell
      title="Privacy Policy"
      kicker="Data Minimization & GDPR Rights"
      breadcrumbLabel="Privacy Policy"
      canonicalPath="/privacy-policy"
      metaDescription="Shop the World privacy policy detailing minimal data processing, GDPR rights, and external merchant redirects."
    >
      <p>
        Shop the World is designed for privacy-first browsing. No user account or registration is
        required to browse deals, search products, or visit external merchants.
      </p>
      <h2 className="pt-2 text-lg font-semibold text-[#12304a]">Data We Collect</h2>
      <ul className="list-disc space-y-2 pl-5 text-[#5a6876]">
        <li>
          <strong>Anonymized Affiliate Clicks (Consent Only):</strong> Only if you grant analytics
          consent do we log non-personal outbound click metadata (product ID, country, category,
          merchant domain, timestamp). We do not store IP addresses, names, or personal profiles in
          analytics events.
        </li>
        <li>
          <strong>Browser Storage:</strong> Your cookie consent choice, UI language, and saved
          shortlist remain locally in your browser.
        </li>
        <li>
          <strong>Admin Authentication:</strong> Authorized editors sign in via Google
          authentication strictly to manage the editorial catalog.
        </li>
      </ul>
      <h2 className="pt-2 text-lg font-semibold text-[#12304a]">External Websites</h2>
      <p>
        When you click an outbound offer link, you enter an external retailer’s website governed by
        their own privacy and cookie policies.
      </p>
    </EditorialPageShell>
  );
}

export function CookiePolicyPage() {
  const { setPreferencesOpen } = useStore();
  return (
    <EditorialPageShell
      title="Cookie Policy"
      kicker="EU ePrivacy & Consent Controls"
      breadcrumbLabel="Cookie Policy"
      canonicalPath="/cookie-policy"
      metaDescription="Understand strictly necessary storage and optional privacy-safe analytics cookies on Shop the World."
    >
      <p>
        In accordance with European ePrivacy rules, Shop the World does not activate non-essential
        analytics tracking before receiving your explicit consent.
      </p>
      <ul className="list-disc space-y-2 pl-5 text-[#5a6876]">
        <li>
          <strong>Strictly Necessary Storage:</strong> Stores your consent decision and enables
          essential site functionality.
        </li>
        <li>
          <strong>Optional Analytics:</strong> Measures aggregate outbound retailer clicks without
          personally identifiable data. Disabled by default.
        </li>
        <li>
          <strong>Optional Preferences:</strong> Remembers your chosen interface language and saved
          shortlist.
        </li>
      </ul>
      <div className="pt-2">
        <button
          type="button"
          onClick={() => setPreferencesOpen(true)}
          className="min-h-[44px] rounded-lg bg-[#12304a] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0b2033]"
        >
          Manage Cookie Preferences
        </button>
      </div>
    </EditorialPageShell>
  );
}

export function TermsOfUsePage() {
  return (
    <EditorialPageShell
      title="Terms of Use"
      kicker="Platform Scope & External Merchant Terms"
      breadcrumbLabel="Terms of Use"
      canonicalPath="/terms-of-use"
      metaDescription="Terms governing the use of Shop the World as an independent European affiliate product discovery platform."
    >
      <p>
        By accessing shoptheworld.eu, you acknowledge that Shop the World acts solely as an
        informational and editorial product discovery platform.
      </p>
      <h2 className="pt-2 text-lg font-semibold text-[#12304a]">No Direct Sales Contract</h2>
      <p>
        Any purchase you make after following an outbound link creates a contract exclusively
        between you and the external merchant. Shop the World is not responsible for order
        fulfillment, shipping times, statutory warranties, or returns handled by third-party
        retailers.
      </p>
      <h2 className="pt-2 text-lg font-semibold text-[#12304a]">Pricing Accuracy</h2>
      <p>
        Retail prices, discounts, and stock availability can change rapidly. Displayed prices carry
        an update timestamp and must always be verified directly on the merchant’s checkout page.
      </p>
    </EditorialPageShell>
  );
}

export function NotFoundPage() {
  usePageSeo({
    title: 'Page Not Found (404) | Shop the World',
    description: 'The page or product offer you requested could not be found on Shop the World.',
  });

  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
      <p className="font-mono-tabular text-sm font-semibold text-[#5a6876]">404</p>
      <h1 className="mt-2 text-3xl font-bold text-[#12304a]">
        We couldn’t find that page or offer
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-[#5a6876]">
        The product may have been archived or moved to an updated URL. Search our current European
        catalog below or explore by country.
      </p>
      <div className="mx-auto mt-6 max-w-md text-left">
        <SearchBar compact />
      </div>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="min-h-[44px] rounded-lg bg-[#12304a] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0b2033]"
        >
          Return Home
        </Link>
        <Link
          to="/shop"
          className="min-h-[44px] rounded-lg border border-[#e1e7ec] bg-white px-5 py-2.5 text-sm font-semibold text-[#12304a] hover:bg-[#f7f9fb]"
        >
          Browse All Deals
        </Link>
      </div>
    </div>
  );
}
