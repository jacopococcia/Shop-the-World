import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore';
import {
  auth,
  BOOTSTRAP_ADMIN_EMAIL,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../lib/firebase';
import {
  AffiliateClickEvent,
  CategoryConfig,
  CookieConsentState,
  CountryConfig,
  Product,
  UiLanguage,
} from '../types/catalog';
import { DEFAULT_COUNTRIES } from '../data/countries';
import { DEFAULT_CATEGORIES } from '../data/categories';
import { DEMO_PRODUCTS } from '../data/demoProducts';
import { validateAffiliateUrl } from '../utils/catalogEngine';

const CONSENT_STORAGE_KEY = 'stw_cookie_consent_v1';
const WISHLIST_STORAGE_KEY = 'stw_wishlist_v1';
const LANG_STORAGE_KEY = 'stw_ui_lang_v1';

interface StoreContextValue {
  products: Product[];
  countries: CountryConfig[];
  categories: CategoryConfig[];
  analyticsEvents: AffiliateClickEvent[];
  loadingCatalog: boolean;
  catalogError: string | null;
  dataSource: 'demo' | 'firestore';

  // Auth & Admin
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  adminSandboxMode: boolean;
  setAdminSandboxMode: (enabled: boolean) => void;
  signInAdmin: () => Promise<void>;
  signOutAdmin: () => Promise<void>;
  authError: string | null;

  // Admin CRUD
  saveProduct: (product: Product, isNew: boolean) => Promise<void>;
  deleteProduct: (productId: string) => Promise<void>;
  saveCountry: (country: CountryConfig) => Promise<void>;
  saveCategory: (category: CategoryConfig) => Promise<void>;
  seedDemoToFirestore: () => Promise<{ count: number }>;
  refreshCatalog: () => Promise<void>;

  // Shopper UI state
  language: UiLanguage;
  setLanguage: (lang: UiLanguage) => void;
  wishlist: string[];
  toggleWishlist: (productId: string) => void;

  // Privacy & Tracking
  consent: CookieConsentState;
  updateConsent: (next: Partial<CookieConsentState>) => void;
  preferencesOpen: boolean;
  setPreferencesOpen: (open: boolean) => void;
  trackAffiliateClick: (product: Product) => Promise<AffiliateClickEvent | null>;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function normalizeTimestamp(val: unknown): string {
  if (!val) return new Date().toISOString();
  if (typeof val === 'string') return val;
  if (typeof val === 'object' && val !== null && 'toDate' in val && typeof (val as { toDate: () => Date }).toDate === 'function') {
    return (val as { toDate: () => Date }).toDate().toISOString();
  }
  return new Date().toISOString();
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>(DEMO_PRODUCTS);
  const [countries, setCountries] = useState<CountryConfig[]>(DEFAULT_COUNTRIES);
  const [categories, setCategories] = useState<CategoryConfig[]>(DEFAULT_CATEGORIES);
  const [analyticsEvents, setAnalyticsEvents] = useState<AffiliateClickEvent[]>([]);
  const [loadingCatalog, setLoadingCatalog] = useState<boolean>(false);
  const [catalogError, setCatalogError] = useState<string | null>(null);
  const [dataSource, setDataSource] = useState<'demo' | 'firestore'>('demo');

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminSandboxMode, setAdminSandboxMode] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [language, setLanguageState] = useState<UiLanguage>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY) as UiLanguage | null;
      if (saved && ['en', 'it', 'de', 'es', 'pl'].includes(saved)) return saved;
    } catch {
      // ignore storage failure
    }
    return 'en';
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(WISHLIST_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [consent, setConsent] = useState<CookieConsentState>(() => {
    try {
      const raw = localStorage.getItem(CONSENT_STORAGE_KEY);
      if (raw) return JSON.parse(raw) as CookieConsentState;
    } catch {
      // ignore
    }
    return {
      necessary: true,
      analytics: false,
      preferences: false,
      decided: false,
    };
  });

  const [preferencesOpen, setPreferencesOpen] = useState(false);

  const setLanguage = useCallback((lang: UiLanguage) => {
    setLanguageState(lang);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore
    }
  }, []);

  const toggleWishlist = useCallback((productId: string) => {
    setWishlist((prev) => {
      const next = prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId];
      try {
        localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const updateConsent = useCallback((partial: Partial<CookieConsentState>) => {
    setConsent((prev) => {
      const next: CookieConsentState = {
        ...prev,
        ...partial,
        necessary: true,
        decided: true,
        updatedAt: new Date().toISOString(),
      };
      try {
        localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  // Auth listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (!nextUser || !nextUser.emailVerified) {
        setIsAdmin(false);
        setAuthReady(true);
        return;
      }
      if (nextUser.email === BOOTSTRAP_ADMIN_EMAIL) {
        setIsAdmin(true);
        setAuthReady(true);
        return;
      }
      try {
        const adminSnap = await getDoc(doc(db, 'admins', nextUser.uid));
        setIsAdmin(adminSnap.exists());
      } catch {
        setIsAdmin(false);
      } finally {
        setAuthReady(true);
      }
    });
    return unsubscribe;
  }, []);

  const refreshCatalog = useCallback(async () => {
    setLoadingCatalog(true);
    setCatalogError(null);
    try {
      const prodQuery = isAdmin
        ? query(collection(db, 'products'), limit(100))
        : query(collection(db, 'products'), where('status', '==', 'published'), limit(100));

      const countryQuery = isAdmin
        ? query(collection(db, 'countries'), limit(50))
        : query(collection(db, 'countries'), where('isActive', '==', true), limit(50));

      const catQuery = isAdmin
        ? query(collection(db, 'categories'), limit(50))
        : query(collection(db, 'categories'), where('isVisible', '==', true), limit(50));

      const [prodSnap, countrySnap, catSnap] = await Promise.all([
        getDocs(prodQuery),
        getDocs(countryQuery),
        getDocs(catQuery),
      ]);

      if (!prodSnap.empty) {
        const loadedProducts: Product[] = prodSnap.docs.map((d) => {
          const data = d.data();
          return {
            ...(data as Product),
            id: d.id,
            createdAt: normalizeTimestamp(data.createdAt),
            updatedAt: normalizeTimestamp(data.updatedAt),
          };
        });
        setProducts(loadedProducts);
        setDataSource('firestore');
      } else {
        setProducts(DEMO_PRODUCTS);
        setDataSource('demo');
      }

      if (!countrySnap.empty) {
        const loadedCountries = countrySnap.docs
          .map((d) => ({ ...(d.data() as CountryConfig), id: d.id }))
          .sort((a, b) => a.displayOrder - b.displayOrder);
        setCountries(loadedCountries);
      } else {
        setCountries(DEFAULT_COUNTRIES);
      }

      if (!catSnap.empty) {
        const loadedCategories = catSnap.docs
          .map((d) => ({ ...(d.data() as CategoryConfig), id: d.id }))
          .sort((a, b) => a.displayOrder - b.displayOrder);
        setCategories(loadedCategories);
      } else {
        setCategories(DEFAULT_CATEGORIES);
      }

      if (isAdmin) {
        try {
          const evSnap = await getDocs(query(collection(db, 'analytics_events'), limit(100)));
          setAnalyticsEvents(
            evSnap.docs.map((d) => {
              const data = d.data();
              return {
                ...(data as AffiliateClickEvent),
                createdAt: normalizeTimestamp(data.createdAt),
              };
            })
          );
        } catch {
          // ignore if empty
        }
      }
    } catch (error) {
      // Keep deterministic demo catalog available if Firestore cannot be reached
      setProducts((prev) => (prev.length > 0 ? prev : DEMO_PRODUCTS));
      setCatalogError(
        error instanceof Error ? error.message : 'Unable to sync catalog from Firestore.'
      );
    } finally {
      setLoadingCatalog(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    if (authReady) {
      void refreshCatalog();
    }
  }, [authReady, refreshCatalog]);

  const signInAdmin = useCallback(async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
      setAdminSandboxMode(false);
    } catch (error) {
      setAuthError(
        error instanceof Error ? error.message : 'Google sign-in could not be completed.'
      );
    }
  }, []);

  const signOutAdmin = useCallback(async () => {
    setAuthError(null);
    await signOut(auth);
  }, []);

  const saveProduct = useCallback(
    async (product: Product, isNew: boolean) => {
      if (isAdmin && !adminSandboxMode) {
        const path = `products/${product.id}`;
        try {
          const payload: Record<string, unknown> = {
            id: product.id,
            slug: product.slug,
            title: product.title,
            sourceLanguage: product.sourceLanguage || 'en',
            country: product.country,
            category: product.category,
            description: product.description || '',
            shortDescription: product.shortDescription || '',
            benefits: product.benefits || [],
            features: product.features || [],
            specifications: product.specifications || {},
            images: product.images || [],
            videos: product.videos || [],
            pricing: product.pricing,
            retailer: product.retailer,
            affiliateUrl: product.affiliateUrl,
            availability: product.availability || '',
            shippingInformation: product.shippingInformation || '',
            returnInformation: product.returnInformation || '',
            tags: product.tags || [],
            isFeatured: Boolean(product.isFeatured),
            isNew: Boolean(product.isNew),
            isDemo: Boolean(product.isDemo),
            priceUpdatedAt: product.priceUpdatedAt || new Date().toISOString(),
            dataSourceNote: product.dataSourceNote || '',
            affiliateDisclosureConfirmed: Boolean(product.affiliateDisclosureConfirmed),
            status: product.status,
            updatedAt: serverTimestamp(),
          };
          if (product.originalTitle) payload.originalTitle = product.originalTitle;
          if (product.subcategory) payload.subcategory = product.subcategory;
          if (product.editorialSections) payload.editorialSections = product.editorialSections;
          if (product.canonicalSourceUrl) payload.canonicalSourceUrl = product.canonicalSourceUrl;
          if (product.rating) payload.rating = product.rating;
          if (product.reviews && product.reviews.length > 0) payload.reviews = product.reviews;
          if (product.seo) payload.seo = product.seo;

          if (isNew) {
            payload.createdAt = serverTimestamp();
            await setDoc(doc(db, 'products', product.id), payload);
          } else {
            const existingSnap = await getDoc(doc(db, 'products', product.id));
            if (existingSnap.exists()) {
              payload.createdAt = existingSnap.data().createdAt;
            } else {
              payload.createdAt = serverTimestamp();
            }
            await setDoc(doc(db, 'products', product.id), payload);
          }
          await refreshCatalog();
          return;
        } catch (error) {
          handleFirestoreError(
            error,
            isNew ? OperationType.CREATE : OperationType.UPDATE,
            path
          );
        }
      }

      // Local Sandbox Preview state (never writes to Firestore)
      const nowIso = new Date().toISOString();
      const updated: Product = {
        ...product,
        createdAt: isNew ? nowIso : product.createdAt || nowIso,
        updatedAt: nowIso,
      };
      setProducts((prev) => {
        const exists = prev.some((p) => p.id === updated.id);
        return exists ? prev.map((p) => (p.id === updated.id ? updated : p)) : [updated, ...prev];
      });
    },
    [isAdmin, adminSandboxMode, refreshCatalog]
  );

  const deleteProduct = useCallback(
    async (productId: string) => {
      if (isAdmin && !adminSandboxMode) {
        const path = `products/${productId}`;
        try {
          await deleteDoc(doc(db, 'products', productId));
          await refreshCatalog();
          return;
        } catch (error) {
          handleFirestoreError(error, OperationType.DELETE, path);
        }
      }
      setProducts((prev) => prev.filter((p) => p.id !== productId));
    },
    [isAdmin, adminSandboxMode, refreshCatalog]
  );

  const saveCountry = useCallback(
    async (country: CountryConfig) => {
      if (isAdmin && !adminSandboxMode) {
        const path = `countries/${country.id}`;
        try {
          const ref = doc(db, 'countries', country.id);
          const snap = await getDoc(ref);
          await setDoc(ref, {
            name: country.name,
            localName: country.localName,
            isoCode: country.isoCode,
            slug: country.slug,
            currency: country.currency,
            introText: country.introText,
            seoTitle: country.seoTitle,
            seoDescription: country.seoDescription,
            isActive: country.isActive,
            displayOrder: country.displayOrder,
            createdAt: snap.exists() ? snap.data().createdAt : serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          await refreshCatalog();
          return;
        } catch (error) {
          handleFirestoreError(error, OperationType.WRITE, path);
        }
      }
      setCountries((prev) => {
        const exists = prev.some((c) => c.id === country.id);
        const next = exists
          ? prev.map((c) => (c.id === country.id ? country : c))
          : [...prev, country];
        return next.sort((a, b) => a.displayOrder - b.displayOrder);
      });
    },
    [isAdmin, adminSandboxMode, refreshCatalog]
  );

  const saveCategory = useCallback(
    async (category: CategoryConfig) => {
      if (isAdmin && !adminSandboxMode) {
        const path = `categories/${category.id}`;
        try {
          const ref = doc(db, 'categories', category.id);
          const snap = await getDoc(ref);
          await setDoc(ref, {
            name: category.name,
            slug: category.slug,
            description: category.description,
            displayOrder: category.displayOrder,
            isVisible: category.isVisible,
            createdAt: snap.exists() ? snap.data().createdAt : serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          await refreshCatalog();
          return;
        } catch (error) {
          handleFirestoreError(error, OperationType.WRITE, path);
        }
      }
      setCategories((prev) => {
        const exists = prev.some((c) => c.id === category.id);
        const next = exists
          ? prev.map((c) => (c.id === category.id ? category : c))
          : [...prev, category];
        return next.sort((a, b) => a.displayOrder - b.displayOrder);
      });
    },
    [isAdmin, adminSandboxMode, refreshCatalog]
  );

  const seedDemoToFirestore = useCallback(async () => {
    if (!isAdmin) {
      throw new Error('Verified admin sign-in is required to seed Firestore.');
    }
    let count = 0;
    for (const p of DEMO_PRODUCTS.slice(0, 10)) {
      await saveProduct(p, true);
      count += 1;
    }
    for (const c of DEFAULT_COUNTRIES.slice(0, 10)) {
      await saveCountry(c);
    }
    for (const cat of DEFAULT_CATEGORIES.slice(0, 10)) {
      await saveCategory(cat);
    }
    await refreshCatalog();
    return { count };
  }, [isAdmin, saveProduct, saveCountry, saveCategory, refreshCatalog]);

  const trackAffiliateClick = useCallback(
    async (product: Product): Promise<AffiliateClickEvent | null> => {
      const check = validateAffiliateUrl(product.affiliateUrl);
      if (!check.valid || !check.destinationDomain) return null;

      const eventPayload: AffiliateClickEvent = {
        event: 'affiliate_click',
        productId: product.id,
        productSlug: product.slug,
        country: product.country.slug,
        category: product.category.slug,
        retailer: product.retailer.name,
        destinationDomain: check.destinationDomain,
        createdAt: new Date().toISOString(),
      };

      // GDPR/ePrivacy: only record analytics events when user has consented to analytics
      if (!consent.analytics) {
        return null;
      }

      setAnalyticsEvents((prev) => [eventPayload, ...prev].slice(0, 100));

      try {
        const eventId = `evt_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
        await setDoc(doc(db, 'analytics_events', eventId), {
          event: eventPayload.event,
          productId: eventPayload.productId,
          productSlug: eventPayload.productSlug,
          country: eventPayload.country,
          category: eventPayload.category,
          retailer: eventPayload.retailer,
          destinationDomain: eventPayload.destinationDomain,
          createdAt: serverTimestamp(),
        });
      } catch {
        // Non-blocking: never prevent outbound navigation if analytics write fails
      }

      return eventPayload;
    },
    [consent.analytics]
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      products,
      countries,
      categories,
      analyticsEvents,
      loadingCatalog,
      catalogError,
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
      refreshCatalog,
      language,
      setLanguage,
      wishlist,
      toggleWishlist,
      consent,
      updateConsent,
      preferencesOpen,
      setPreferencesOpen,
      trackAffiliateClick,
    }),
    [
      products,
      countries,
      categories,
      analyticsEvents,
      loadingCatalog,
      catalogError,
      dataSource,
      user,
      authReady,
      isAdmin,
      adminSandboxMode,
      signInAdmin,
      signOutAdmin,
      authError,
      saveProduct,
      deleteProduct,
      saveCountry,
      saveCategory,
      seedDemoToFirestore,
      refreshCatalog,
      language,
      setLanguage,
      wishlist,
      toggleWishlist,
      consent,
      updateConsent,
      preferencesOpen,
      trackAffiliateClick,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
