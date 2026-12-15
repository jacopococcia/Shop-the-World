import { UiLanguage } from '../types/catalog';

export const UI_LANGUAGES: { code: UiLanguage; label: string; nativeLabel: string }[] = [
  { code: 'en', label: 'EN', nativeLabel: 'English' },
  { code: 'it', label: 'IT', nativeLabel: 'Italiano' },
  { code: 'de', label: 'DE', nativeLabel: 'Deutsch' },
  { code: 'es', label: 'ES', nativeLabel: 'Español' },
  { code: 'pl', label: 'PL', nativeLabel: 'Polski' },
];

type TranslationKeys = {
  navShop: string;
  navCountries: string;
  navCategories: string;
  navFeaturedDeals: string;
  navAdmin: string;
  searchPlaceholder: string;
  heroTitle: string;
  heroSubtitle: string;
  ctaExploreAll: string;
  ctaBrowseCountry: string;
  featuredDeals: string;
  trendingProducts: string;
  exploreByCountry: string;
  shopByCategory: string;
  recentlyAdded: string;
  whyTitle: string;
  editorialSelection: string;
  externalNotice: string;
  affiliateBannerShort: string;
  priceDisclaimer: string;
  savedItems: string;
};

const DICTIONARY: Record<UiLanguage, TranslationKeys> = {
  en: {
    navShop: 'Shop',
    navCountries: 'Countries',
    navCategories: 'Categories',
    navFeaturedDeals: 'Featured Deals',
    navAdmin: 'Editorial CMS',
    searchPlaceholder: 'Search products or countries…',
    heroTitle: 'Discover Better Deals Across Europe',
    heroSubtitle:
      'Explore carefully selected products and special offers from external retailers across 19 European markets.',
    ctaExploreAll: 'Explore All Deals',
    ctaBrowseCountry: 'Browse by Country',
    featuredDeals: 'Featured Deals',
    trendingProducts: 'Trending Products',
    exploreByCountry: 'Explore by Country',
    shopByCategory: 'Shop by Category',
    recentlyAdded: 'Recently Added',
    whyTitle: 'Why Shop the World',
    editorialSelection: 'Editorial Selection',
    externalNotice: 'You will be redirected to the retailer’s website to complete your purchase.',
    affiliateBannerShort:
      'This page may contain affiliate links. We may earn a commission if you make a purchase, at no additional cost to you.',
    priceDisclaimer:
      'Price and availability may change. Check the retailer’s website for the latest information.',
    savedItems: 'Saved',
  },
  it: {
    navShop: 'Catalogo',
    navCountries: 'Paesi',
    navCategories: 'Categorie',
    navFeaturedDeals: 'Offerte in Evidenza',
    navAdmin: 'CMS Editoriale',
    searchPlaceholder: 'Cerca prodotti o Paesi…',
    heroTitle: 'Discover Better Deals Across Europe',
    heroSubtitle:
      'Esplora prodotti selezionati e offerte da rivenditori esterni in 19 mercati europei, con prezzi trasparenti.',
    ctaExploreAll: 'Esplora tutte le offerte',
    ctaBrowseCountry: 'Sfoglia per Paese',
    featuredDeals: 'Offerte in Evidenza',
    trendingProducts: 'Prodotti di Tendenza',
    exploreByCountry: 'Esplora per Paese',
    shopByCategory: 'Esplora per Categoria',
    recentlyAdded: 'Aggiunti di Recente',
    whyTitle: 'Perché Shop the World',
    editorialSelection: 'Selezione Editoriale',
    externalNotice: 'Verrai reindirizzato al sito esterno del rivenditore per completare l’acquisto.',
    affiliateBannerShort:
      'Questa pagina può contenere link affiliati. Potremmo ricevere una commissione senza costi aggiuntivi per te.',
    priceDisclaimer:
      'Prezzi e disponibilità possono variare. Verifica sempre le condizioni aggiornate sul sito del rivenditore.',
    savedItems: 'Salvati',
  },
  de: {
    navShop: 'Angebote',
    navCountries: 'Länder',
    navCategories: 'Kategorien',
    navFeaturedDeals: 'Top-Angebote',
    navAdmin: 'Redaktion',
    searchPlaceholder: 'Produkte oder Länder suchen…',
    heroTitle: 'Discover Better Deals Across Europe',
    heroSubtitle:
      'Entdecken Sie sorgfältig ausgewählte Produkte und Angebote externer Händler aus 19 europäischen Märkten.',
    ctaExploreAll: 'Alle Angebote entdecken',
    ctaBrowseCountry: 'Nach Land stöbern',
    featuredDeals: 'Ausgewählte Angebote',
    trendingProducts: 'Beliebte Produkte',
    exploreByCountry: 'Nach Land entdecken',
    shopByCategory: 'Nach Kategorie',
    recentlyAdded: 'Neu hinzugefügt',
    whyTitle: 'Warum Shop the World',
    editorialSelection: 'Redaktionelle Auswahl',
    externalNotice: 'Sie werden zur Website des externen Händlers weitergeleitet, um den Kauf abzuschließen.',
    affiliateBannerShort:
      'Diese Seite kann Affiliate-Links enthalten. Bei einem Kauf erhalten wir ggf. eine Provision ohne Mehrkosten für Sie.',
    priceDisclaimer:
      'Preise und Verfügbarkeit können sich ändern. Prüfen Sie die aktuellen Angaben direkt beim Händler.',
    savedItems: 'Gemerkt',
  },
  es: {
    navShop: 'Catálogo',
    navCountries: 'Países',
    navCategories: 'Categorías',
    navFeaturedDeals: 'Ofertas Destacadas',
    navAdmin: 'Panel Editorial',
    searchPlaceholder: 'Buscar productos o países…',
    heroTitle: 'Discover Better Deals Across Europe',
    heroSubtitle:
      'Explora productos seleccionados y promociones de comercios externos en 19 mercados europeos.',
    ctaExploreAll: 'Explorar ofertas',
    ctaBrowseCountry: 'Explorar por país',
    featuredDeals: 'Ofertas Destacadas',
    trendingProducts: 'Productos Populares',
    exploreByCountry: 'Explorar por País',
    shopByCategory: 'Comprar por Categoría',
    recentlyAdded: 'Recién Añadidos',
    whyTitle: 'Por qué Shop the World',
    editorialSelection: 'Selección Editorial',
    externalNotice: 'Serás redirigido al sitio web externo del comercio para completar tu compra.',
    affiliateBannerShort:
      'Esta página puede contener enlaces de afiliado. Podemos recibir una comisión sin coste adicional para ti.',
    priceDisclaimer:
      'El precio y la disponibilidad pueden cambiar. Comprueba siempre los datos actualizados en la tienda.',
    savedItems: 'Guardados',
  },
  pl: {
    navShop: 'Katalog',
    navCountries: 'Kraje',
    navCategories: 'Kategorie',
    navFeaturedDeals: 'Polecane Oferty',
    navAdmin: 'Panel CMS',
    searchPlaceholder: 'Szukaj produktów lub krajów…',
    heroTitle: 'Discover Better Deals Across Europe',
    heroSubtitle:
      'Odkrywaj wyselekcjonowane produkty i promocje z zewnętrznych sklepów w 19 krajach Europy.',
    ctaExploreAll: 'Zobacz wszystkie oferty',
    ctaBrowseCountry: 'Przeglądaj wg kraju',
    featuredDeals: 'Polecane Oferty',
    trendingProducts: 'Popularne Produkty',
    exploreByCountry: 'Odkrywaj wg kraju',
    shopByCategory: 'Kategorie',
    recentlyAdded: 'Ostatnio Dodane',
    whyTitle: 'Dlaczego Shop the World',
    editorialSelection: 'Wybór Redakcji',
    externalNotice: 'Zostaniesz przekierowany na stronę zewnętrznego sprzedawcy, aby dokończyć zakup.',
    affiliateBannerShort:
      'Ta strona może zawierać linki afiliacyjne. Możemy otrzymać prowizję bez dodatkowych kosztów dla Ciebie.',
    priceDisclaimer:
      'Ceny i dostępność mogą ulec zmianie. Sprawdź aktualne warunki bezpośrednio w sklepie sprzedawcy.',
    savedItems: 'Zapisane',
  },
};

export function t(lang: UiLanguage): TranslationKeys {
  return DICTIONARY[lang] || DICTIONARY.en;
}
