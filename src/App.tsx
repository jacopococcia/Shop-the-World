import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import { ErrorBoundary } from './components/FeedbackStates';
import { Footer, Header } from './components/LayoutChrome';
import { CookieBanner, CookiePreferences } from './components/CookieConsent';
import { HomePage } from './pages/HomePage';
import { ShopAllPage } from './pages/ShopAllPage';
import { CountryPage } from './pages/CountryPage';
import { CategoryPage } from './pages/CategoryPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { SearchResultsPage } from './pages/SearchResultsPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import {
  AboutPage,
  AffiliateDisclosurePage,
  ContactPage,
  CookiePolicyPage,
  EditorialPolicyPage,
  NotFoundPage,
  PrivacyPolicyPage,
  TermsOfUsePage,
} from './pages/StaticContentPages';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <ErrorBoundary>
      <StoreProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <ScrollToTop />
          <div className="flex min-h-screen flex-col bg-[#f7f9fb] text-[#17202a]">
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#12304a] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
            >
              Skip to main content
            </a>
            <Header />
            <main id="main-content" className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/shop" element={<ShopAllPage />} />
                <Route path="/country/:slug" element={<CountryPage />} />
                <Route path="/category/:slug" element={<CategoryPage />} />
                <Route path="/product/:slug" element={<ProductDetailPage />} />
                <Route path="/search" element={<SearchResultsPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/editorial-policy" element={<EditorialPolicyPage />} />
                <Route path="/affiliate-disclosure" element={<AffiliateDisclosurePage />} />
                <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                <Route path="/cookie-policy" element={<CookiePolicyPage />} />
                <Route path="/terms-of-use" element={<TermsOfUsePage />} />
                <Route path="/admin" element={<AdminDashboardPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </main>
            <Footer />
            <CookieBanner />
            <CookiePreferences />
          </div>
        </BrowserRouter>
      </StoreProvider>
    </ErrorBoundary>
  );
}
