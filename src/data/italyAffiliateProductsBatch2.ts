import { Product } from '../types/catalog';

const METABOLIC_LIFESTYLE_IMG =
  '/src/assets/images/metabolic_botanical_tea_kit_1797527925098.jpg';
const FACIAL_SKINCARE_IMG =
  '/src/assets/images/hyaluronic_skincare_ritual_1797527924344.jpg';
const BODY_SPA_IMG =
  '/src/assets/images/body_firming_spa_botanicals_1797527923519.jpg';
const ARNICA_RECOVERY_IMG =
  '/src/assets/images/arnica_joint_massage_balm_1797527925499.jpg';
const POSTURE_WELLNESS_IMG =
  '/src/assets/images/ergonomic_posture_stretching_1797527925024.jpg';
const ADAPTOGEN_HERBS_IMG =
  '/src/assets/images/vitality_adaptogen_herbs_1797527926732.jpg';

/**
 * Second curated batch of live affiliate offers for Italy (IT).
 * Every affiliateUrl is preserved verbatim with original tracking parameters.
 * No duplicate products from Batch 1 are included.
 */
export const ITALY_AFFILIATE_PRODUCTS_BATCH_2: Product[] = [
  {
    id: 'prod-it-ultrametabolismo-9622',
    slug: 'ultrametabolismo-integratore-cardo-mariano-caffe-verde-curcuma-italia',
    title:
      'Ultrametabolismo – Integratore Vegetale con Cardo Mariano, Caffè Verde, Ananas e Curcuma',
    originalTitle: 'Ultrametabolismo® Integratore Naturale',
    sourceLanguage: 'it',
    country: { name: 'Italy', slug: 'italy', isoCode: 'IT' },
    category: { name: 'Health & Wellness', slug: 'health-wellness' },
    subcategory: 'Metabolic & Drainage Supplements',
    productType: 'Dietary Supplement',
    shortDescription:
      'Botanical food supplement combining milk thistle, green coffee, pineapple bromelain, bitter orange, phyllanthus, and turmeric — €49.99 in Italy with cash on delivery.',
    description:
      'Affrontare gonfiore addominale e ritenzione dei liquidi richiede un approccio regolare che unisca alimentazione equilibrata, movimento e un supporto mirato. Ultrametabolismo è un integratore alimentare a base di sei estratti botanici tradizionalmente impiegati per la funzione digestiva, il drenaggio e il metabolismo dei lipidi.\n\nLa formula associa cardo mariano, caffè verde ricco di metilxantine, bromelina da gambo d’ananas, arancio amaro, fillanto e curcuma. Proposto per il mercato italiano a €49,99 a confezione (rispetto al prezzo di riferimento indicato di €89,99), prevede ordine telefonico con pagamento diretto alla consegna.',
    editorialSections: {
      shortSummary:
        'Integratore alimentare multi-estratto con cardo mariano, caffè verde, bromelina da ananas, arancio amaro, fillanto e curcuma in offerta a €49,99 in Italia.',
      howItCanBeUsed:
        'Assumere regolarmente con un bicchiere d’acqua seguendo con precisione la posologia indicata sull’etichetta della confezione ricevuta, nell’ambito di una dieta variata.',
      whoItIsSuitableFor:
        'Indicato per adulti che cercano un integratore vegetale completo a supporto di digestione, drenaggio dei liquidi ed equilibrio metabolico senza pagare in anticipo online.',
      whatMakesOfferInteresting:
        'La promozione italiana propone una confezione a €49,99 invece di €89,99 (-44%) con compilazione rapida del modulo e pagamento in contanti al corriere.',
      buyingConsiderations:
        'Contiene caffeina da caffè verde e sinefrina da arancio amaro: sconsigliato in gravidanza, allattamento, età pediatrica o in presenza di disturbi cardiovascolari. Per la presenza di curcuma, consultare il medico in caso di alterazioni epatiche o biliari.',
      merchantDeliveryNotes:
        'Conferma telefonica a cura del rivenditore e pagamento alla consegna sul territorio italiano.',
    },
    benefits: [
      'Sinergia di 6 estratti vegetali: cardo mariano, caffè verde, ananas, arancio amaro, fillanto e curcuma',
      'Supporta il drenaggio dei liquidi e la normale funzionalità digestiva ed epatica',
      'Offerta a €49,99 invece di €89,99 (-44%) per il mercato italiano',
      'Pagamento alla consegna senza necessità di carta di credito',
    ],
    features: [
      'Ingredienti botanici chiave: Cardo Mariano, Caffè Verde, Bromelina, Arancio Amaro, Fillanto, Curcuma',
      'Formato: 1 confezione in offerta promozionale',
      'Consegna tramite corriere con contrassegno in Italia',
    ],
    specifications: {
      Format: 'Botanical Dietary Supplement',
      'Key Botanicals':
        'Milk Thistle (Cardo Mariano), Green Coffee, Pineapple Bromelain, Bitter Orange, Phyllanthus, Turmeric',
      'Offer Price': '€49.99 (Reference: €89.99)',
      'Payment Method': 'Cash on delivery (Pagamento alla consegna)',
    },
    images: [
      {
        url: 'https://offerte2019.site/landing/htf/ultrametabolismo/3/wp-content/uploads/2021/06/slim-1-1024x1024.png',
        alt: 'Ultrametabolismo – Confezione integratore alimentare naturale',
        source: 'Retailer landing page',
      },
      {
        url: METABOLIC_LIFESTYLE_IMG,
        alt: 'Ingredienti botanici naturali per metabolismo e infusione quotidiana (caffè verde, curcuma, zenzero)',
        source: 'Shop the World Editorial Studio Visual',
      },
      {
        url: 'https://offerte2019.site/landing/htf/ultrametabolismo/3/wp-content/uploads/2021/06/slim22.png',
        alt: 'Dettaglio confezione Ultrametabolismo integratore',
        source: 'Retailer landing page',
      },
      {
        url: 'https://offerte2019.site/landing/htf/ultrametabolismo/3/wp-content/uploads/2021/06/curcuma.png',
        alt: 'Estratto di curcuma tra i componenti botanici di Ultrametabolismo',
        source: 'Retailer landing page',
      },
    ],
    videos: [],
    pricing: {
      current: 49.99,
      previous: 89.99,
      currency: 'EUR',
      discountPercentage: 44,
    },
    retailer: {
      name: 'Ultrametabolismo Italia (Rivenditore Esterno)',
      url: 'https://offerte2019.site',
    },
    affiliateUrl:
      'https://offerte2019.site/affiliateproject/tracker/click/?pub_id=162d18156abe&land_id=9622',
    canonicalSourceUrl:
      'https://offerte2019.site/landing/htf/ultrametabolismo/3/?ref=162d18156abe',
    reviews: [],
    availability: 'In stock at retailer (Cash on delivery in Italy)',
    shippingInformation: 'Spedizione in Italia con conferma dell’ordine e pagamento alla consegna.',
    returnInformation:
      'Verificare i termini di recesso e le condizioni d’acquisto sulla pagina del rivenditore.',
    tags: ['ultrametabolismo', 'cardo-mariano', 'caffe-verde', 'curcuma', 'drenante', 'italia'],
    isFeatured: true,
    isNew: true,
    isDemo: false,
    popularityScore: 94,
    priceUpdatedAt: '2026-12-17T09:15:00Z',
    dataSourceNote:
      'Prezzo €49,99 e lista ingredienti verificati sulla landing page del rivenditore il 17 dicembre 2026.',
    affiliateDisclosureConfirmed: true,
    seo: {
      metaTitle: 'Ultrametabolismo Integratore con Cardo Mariano e Curcuma €49,99 | Shop the World',
      metaDescription:
        'Scopri Ultrametabolismo con cardo mariano, caffè verde, ananas e curcuma: offerta Italia a €49,99 (-44%) con pagamento alla consegna.',
      keywords: ['ultrametabolismo', 'integratore cardo mariano caffe verde', 'ultrametabolismo prezzo'],
    },
    status: 'published',
    createdAt: '2026-12-17T09:15:00Z',
    updatedAt: '2026-12-17T09:15:00Z',
  },

  {
    id: 'prod-it-hyaluronic-face-3654',
    slug: 'hyaluronic-face-siero-viso-acido-ialuronico-30ml-made-in-italy',
    title: 'Hyaluronic Face – Siero Viso all’Acido Ialuronico 30 ml (Made in Italy)',
    originalTitle: 'HYALURONIC FACE – Siero all’Acido Ialuronico 30 ml',
    sourceLanguage: 'it',
    country: { name: 'Italy', slug: 'italy', isoCode: 'IT' },
    category: { name: 'Beauty & Personal Care', slug: 'beauty-personal-care' },
    subcategory: 'Facial Skincare & Serums',
    productType: 'Facial Anti-Age Serum',
    shortDescription:
      'Fast-absorbing Made in Italy 30 ml hyaluronic acid facial serum supporting skin elasticity and smoother texture — €49.00 with free shipping and cash on delivery.',
    description:
      'La perdita progressiva di idratazione ed elasticità cutanea rende i segni d’espressione sul viso più evidenti nel tempo. Hyaluronic Face è un siero cosmetico viso da 30 ml prodotto in Italia a base di acido ialuronico, pensato per integrare la skincare quotidiana con una texture leggera a rapido assorbimento che non lascia sensazione di unto.\n\nSi applica in tre semplici passaggi su pelle detersa con sapone neutro. La promozione italiana propone il flacone con contagocce da 30 ml a €49,00 anziché €82,00 (-40%), con opzioni multipack fino a 5 flaconi (€129,00), spedizione gratuita e pagamento al corriere.',
    editorialSections: {
      shortSummary:
        'Siero viso cosmetico Made in Italy all’acido ialuronico (30 ml) ad assorbimento rapido, in offerta a €49,00 (-40%) con spedizione gratuita e pagamento alla consegna.',
      howItCanBeUsed:
        'Detergere il viso con un detergente delicato, applicare alcune gocce di siero sui polpastrelli e massaggiare delicatamente fino al completo assorbimento in pochi secondi.',
      whoItIsSuitableFor:
        'Ideale per chi desidera un siero viso idratante ed elasticizzante facile da inserire prima della crema giorno o notte, adatto alle pelli che mostrano prime rughe o disidratazione.',
      whatMakesOfferInteresting:
        'Oltre allo sconto del 40% sul flacone singolo (€49,00 invece di €82,00) con spedizione gratuita, il modulo offre scaglioni multipack (2 a €69, 3 a €89, 4 a €109, 5 a €129) e pagamento alla consegna.',
      buyingConsiderations:
        'Prodotto cosmetico per uso esterno sul viso: la risposta cutanea varia in base al tipo di pelle e alla regolarità di utilizzo. Controllare sempre l’elenco completo degli ingredienti sull’astuccio ricevuto.',
      merchantDeliveryNotes:
        'Spedizione gratuita in Italia e pagamento direttamente alla consegna senza carta di credito.',
    },
    benefits: [
      'Siero viso Made in Italy all’acido ialuronico in flacone contagocce da 30 ml',
      'Texture leggera ad assorbimento rapido senza effetto appiccicoso',
      'Sconto del 40%: €49,00 invece di €82,00 con scaglioni multipack fino a 5 pezzi',
      'Spedizione gratuita in Italia e pagamento alla consegna',
    ],
    features: [
      'Formato: flacone contagocce da 30 ml (1 fl oz)',
      'Origine: Made in Italy',
      'Opzioni multipack: 1 (€49) · 2 (€69) · 3 (€89) · 4 (€109) · 5 (€129)',
      'Spedizione gratuita e contrassegno',
    ],
    specifications: {
      Volume: '30 ml / 1 fl oz dropper bottle',
      Origin: 'Made in Italy',
      'Key Active': 'Hyaluronic Acid (Acido Ialuronico)',
      'Multipack Tiers': '1× €49 · 2× €69 · 3× €89 · 4× €109 · 5× €129',
      'Payment & Shipping': 'Free shipping in Italy, Cash on delivery',
    },
    images: [
      {
        url: 'https://offerte2019.site/landing/htf/hyaluronicface/4/assets/images/head-phone.png',
        alt: 'Hyaluronic Face – Flacone contagocce siero all’acido ialuronico 30 ml Made in Italy',
        source: 'Retailer landing page',
      },
      {
        url: FACIAL_SKINCARE_IMG,
        alt: 'Rituale quotidiano di applicazione siero viso idratante su travertino naturale',
        source: 'Shop the World Editorial Studio Visual',
      },
      {
        url: 'https://offerte2019.site/landing/htf/hyaluronicface/4/assets/images/analisi.png',
        alt: 'Dettaglio cura delle linee di espressione del viso con Hyaluronic Face',
        source: 'Retailer landing page',
      },
    ],
    videos: [],
    pricing: {
      current: 49.0,
      previous: 82.0,
      currency: 'EUR',
      discountPercentage: 40,
    },
    retailer: {
      name: 'Hyaluronic Face Italia (Rivenditore Esterno)',
      url: 'https://offerte2019.site',
    },
    affiliateUrl:
      'https://offerte2019.site/affiliateproject/tracker/click/?pub_id=162d18156abe&land_id=3654',
    canonicalSourceUrl:
      'https://offerte2019.site/landing/htf/hyaluronicface/4/?ref=162d18156abe',
    reviews: [],
    availability: 'In stock at retailer (Free shipping & cash on delivery)',
    shippingInformation: 'Spedizione gratuita in Italia con pagamento diretto alla consegna.',
    returnInformation:
      'Verificare le condizioni di reso e recesso direttamente sulla pagina del rivenditore.',
    tags: ['hyaluronic-face', 'acido-ialuronico', 'siero-viso', 'made-in-italy', 'antirughe', 'italia'],
    isFeatured: true,
    isNew: true,
    isDemo: false,
    popularityScore: 95,
    priceUpdatedAt: '2026-12-17T09:15:00Z',
    dataSourceNote:
      'Formato 30 ml Made in Italy, prezzo €49 e scaglioni multipack verificati il 17 dicembre 2026.',
    affiliateDisclosureConfirmed: true,
    seo: {
      metaTitle: 'Hyaluronic Face Siero Viso Acido Ialuronico 30 ml €49 | Shop the World',
      metaDescription:
        'Scopri Hyaluronic Face, siero viso all’acido ialuronico Made in Italy da 30 ml in offerta a €49 con spedizione gratuita e pagamento alla consegna.',
      keywords: ['hyaluronic face siero', 'siero acido ialuronico made in italy', 'siero viso 49 euro'],
    },
    status: 'published',
    createdAt: '2026-12-17T09:15:00Z',
    updatedAt: '2026-12-17T09:15:00Z',
  },

  {
    id: 'prod-it-blue-bull-5232',
    slug: 'blue-bull-integratore-energia-uomo-arginina-maca-2-confezioni-italia',
    title: 'Blue Bull – Integratore Maschile con Arginina e Maca (Offerta 2 Confezioni)',
    originalTitle: 'Blue Bull – Integratore Energia e Vigore',
    sourceLanguage: 'it',
    country: { name: 'Italy', slug: 'italy', isoCode: 'IT' },
    category: { name: 'Health & Wellness', slug: 'health-wellness' },
    subcategory: 'Men’s Vitality & Energy',
    productType: 'Dietary Supplement',
    shortDescription:
      'Italian-made men’s energy and vitality supplement pairing arginine and maca extract — 2-pack offer at €59.99 (-38% off €96.00) with free shipping and cash on delivery.',
    description:
      'Periodi di forte stanchezza fisica e pressione quotidiana possono ridurre tono ed energia maschile. Blue Bull è una formula prodotta in Italia a base di estratti naturali con arginina e radice di maca, concepita per sostenere la vitalità quotidiana senza ricorrere a composti di sintesi aggressivi.\n\nProposto per il mercato italiano nella promozione doppia da 2 confezioni a €59,99 invece di €96,00 (-38%), include spedizione gratuita e pagamento direttamente al corriere in contrassegno, senza necessità di carta di credito.',
    editorialSections: {
      shortSummary:
        'Formula italiana per l’energia e la vitalità maschile con arginina e maca, proposta in offerta doppia 2 confezioni a €59,99 con spedizione gratuita e pagamento alla consegna.',
      howItCanBeUsed:
        'Seguire con attenzione la modalità di assunzione o applicazione indicata sull’etichetta originale della confezione ricevuta, senza superare le dosi raccomandate.',
      whoItIsSuitableFor:
        'Pensato per uomini adulti che cercano un integratore di origine naturale a base di arginina e maca per accompagnare energia fisica e vitalità nei periodi più impegnativi.',
      whatMakesOfferInteresting:
        'La promozione abbina due confezioni a €59,99 invece di €96,00 (-38%) con spedizione gratuita in Italia e pagamento in contanti alla consegna.',
      buyingConsiderations:
        'I risultati variano da persona a persona e il prodotto non sostituisce uno stile di vita equilibrato né una valutazione medica. In caso di ipertensione o terapie farmacologiche in corso, consultare il medico prima dell’uso.',
      merchantDeliveryNotes:
        'Spedizione gratuita in Italia e pagamento alla consegna senza carta anticipata.',
    },
    benefits: [
      'Formula italiana con arginina e maca per energia e vitalità maschile',
      'Promozione 2 confezioni a €59,99 rispetto a €96,00 (-38%)',
      'Spedizione gratuita sul territorio italiano',
      'Pagamento in contrassegno alla consegna senza carta di credito',
    ],
    features: [
      'Principi attivi chiave: Arginina e Maca',
      'Offerta bundle: 2 confezioni a €59,99',
      'Prodotto formulato per il mercato italiano',
      'Spedizione gratuita + pagamento al corriere',
    ],
    specifications: {
      'Pack Offer': '2 confezioni for €59.99 (Ref. €96.00)',
      'Key Ingredients': 'L-Arginine, Maca Root Extract',
      Origin: 'Formulated for Italy (EUR)',
      'Payment & Shipping': 'Free shipping & Cash on delivery',
    },
    images: [
      {
        url: 'https://offerte2019.site/landing/htf/bluebull_2x1/5/img/prodotto.png',
        alt: 'Blue Bull – Integratore per energia e vitalità maschile (offerta 2 confezioni)',
        source: 'Retailer landing page',
      },
      {
        url: ADAPTOGEN_HERBS_IMG,
        alt: 'Radici adattogene e nutrienti naturali (maca e ginseng) su legno naturale',
        source: 'Shop the World Editorial Studio Visual',
      },
      {
        url: 'https://offerte2019.site/landing/htf/bluebull_2x1/5/img/tutto-meglio-natura-prodotto.png',
        alt: 'Ingredienti naturali Blue Bull con arginina e maca',
        source: 'Retailer landing page',
      },
    ],
    videos: [],
    pricing: {
      current: 59.99,
      previous: 96.0,
      currency: 'EUR',
      discountPercentage: 38,
    },
    retailer: {
      name: 'Blue Bull Italia (Rivenditore Esterno)',
      url: 'https://offerte2019.site',
    },
    affiliateUrl:
      'https://offerte2019.site/affiliateproject/tracker/click/?pub_id=162d18156abe&land_id=5232',
    canonicalSourceUrl: 'https://offerte2019.site/landing/htf/bluebull_2x1/5/?ref=162d18156abe',
    reviews: [],
    availability: 'In stock at retailer (2-pack promo, cash on delivery)',
    shippingInformation: 'Spedizione gratuita in Italia con pagamento alla consegna.',
    returnInformation:
      'Consultare termini di recesso e condizioni di vendita sulla pagina del rivenditore.',
    tags: ['blue-bull', 'arginina', 'maca', 'vitalita-uomo', 'energia', '2x1', 'italia'],
    isFeatured: false,
    isNew: true,
    isDemo: false,
    popularityScore: 87,
    priceUpdatedAt: '2026-12-17T09:15:00Z',
    dataSourceNote:
      'Offerta 2 confezioni a €59,99 (-38%) verificata il 17 dicembre 2026 sulla landing page del rivenditore.',
    affiliateDisclosureConfirmed: true,
    seo: {
      metaTitle: 'Blue Bull Integratore Uomo Arginina e Maca 2×€59,99 | Shop the World',
      metaDescription:
        'Scopri Blue Bull con arginina e maca per energia e vigore maschile: 2 confezioni a €59,99 con spedizione gratuita e pagamento alla consegna.',
      keywords: ['blue bull integratore', 'blue bull 2 confezioni', 'integratore arginina maca'],
    },
    status: 'published',
    createdAt: '2026-12-17T09:15:00Z',
    updatedAt: '2026-12-17T09:15:00Z',
  },

  {
    id: 'prod-it-burn-slim-7298',
    slug: 'burn-slim-integratore-caffe-verde-forskolina-gelso-griffonia-2-confezioni-italia',
    title: 'Burn Slim – Integratore con Caffè Verde, Forskolina, Gelso Bianco e Griffonia (2×)',
    originalTitle: 'Burn Slim (Burn PRO) – Integratore Naturale',
    sourceLanguage: 'it',
    country: { name: 'Italy', slug: 'italy', isoCode: 'IT' },
    category: { name: 'Health & Wellness', slug: 'health-wellness' },
    subcategory: 'Metabolic & Fitness Supplements',
    productType: 'Dietary Supplement',
    shortDescription:
      'Botanical fitness supplement combining green coffee, Coleus forskohlii, white mulberry, and griffonia — 2-pack Italian promotion at €49.99 with free shipping.',
    description:
      'Chi abbina l’allenamento in palestra o un percorso alimentare controllato cerca spesso un supporto botanico completo per il metabolismo energetico e la gestione dell’appetito. Burn Slim riunisce quattro estratti selezionati: caffè verde (fonte naturale di acido clorogenico e caffeina), forskolina da *Coleus forskohlii*, gelso bianco e griffonia.\n\nL’offerta dedicata all’Italia comprende 2 confezioni al prezzo promozionale di €49,99 con spedizione gratuita e pagamento alla consegna senza carta di credito anticipata.',
    editorialSections: {
      shortSummary:
        'Integratore metabolico con caffè verde, forskolina, gelso bianco e griffonia in offerta doppia da 2 confezioni a €49,99 con spedizione gratuita e contrassegno.',
      howItCanBeUsed:
        'Assumere secondo la posologia riportata sulla confezione, accompagnando con acqua e associando attività fisica regolare e un’alimentazione bilanciata.',
      whoItIsSuitableFor:
        'Pensato per adulti attivi o sportivi che seguono un programma di definizione e controllo calorico e cercano un mix con forskolina, caffè verde e griffonia.',
      whatMakesOfferInteresting:
        'Il pacchetto include 2 confezioni complete a €49,99 (circa €25 l’una) con spedizione gratuita in Italia e pagamento al corriere.',
      buyingConsiderations:
        'Contiene caffeina da caffè verde e 5-HTP da griffonia: evitare l’uso in caso di assunzione di farmaci antidepressivi, gravidanza, allattamento o sensibilità alla caffeina, consultando il medico.',
      merchantDeliveryNotes:
        'Spedizione gratuita in Italia con conferma d’ordine e pagamento in contanti al corriere.',
    },
    benefits: [
      'Formula a 4 attivi: caffè verde, forskolina (Coleus forskohlii), gelso bianco e griffonia',
      'Pensato per accompagnare allenamento fisico e regimi ipocalorici',
      'Offerta doppia: 2 confezioni a €49,99 complessivi',
      'Spedizione gratuita e pagamento alla consegna in Italia',
    ],
    features: [
      'Ingredienti chiave: Caffè Verde, Forskolina, Gelso Bianco, Griffonia',
      'Promozione: 2 confezioni a €49,99',
      'Spedizione gratuita inclusa',
      'Pagamento alla consegna (nessuna carta richiesta)',
    ],
    specifications: {
      'Pack Offer': '2 confezioni for €49.99',
      'Key Botanicals': 'Green Coffee, Coleus forskohlii, White Mulberry, Griffonia',
      Shipping: 'Free shipping in Italy (as stated by retailer)',
      'Payment Method': 'Cash on delivery (Pagamento alla consegna)',
    },
    images: [
      {
        url: 'https://offerte2019.store/landing/htf/burnslim/4/img/prodotto.png',
        alt: 'Burn Slim – Integratore alimentare con caffè verde, forskolina, gelso bianco e griffonia',
        source: 'Retailer landing page',
      },
      {
        url: 'https://offerte2019.store/landing/htf/burnslim/4/img/tutto-meglio-natura-prodotto.png',
        alt: 'Formula botanica Burn Slim a 4 estratti vegetali',
        source: 'Retailer landing page',
      },
      {
        url: METABOLIC_LIFESTYLE_IMG,
        alt: 'Chicchi di caffè verde ed estratti botanici naturali per la routine quotidiana',
        source: 'Shop the World Editorial Studio Visual',
      },
    ],
    videos: [],
    pricing: {
      current: 49.99,
      previous: null,
      currency: 'EUR',
    },
    retailer: {
      name: 'Burn Slim Italia (Rivenditore Esterno)',
      url: 'https://offerte2019.store',
    },
    affiliateUrl:
      'https://offerte2019.store/affiliateproject/tracker/click/?pub_id=162d18156abe&land_id=7298',
    canonicalSourceUrl: 'https://offerte2019.store/landing/htf/burnslim/4/?ref=162d18156abe',
    reviews: [],
    availability: 'In stock at retailer (2-pack promo, free shipping)',
    shippingInformation: 'Spedizione gratuita in Italia con pagamento al corriere.',
    returnInformation:
      'Consultare termini di recesso e reso direttamente sulla pagina del rivenditore.',
    tags: ['burn-slim', 'forskolina', 'caffe-verde', 'griffonia', 'gelso-bianco', 'fitness', 'italia'],
    isFeatured: false,
    isNew: true,
    isDemo: false,
    popularityScore: 86,
    priceUpdatedAt: '2026-12-17T09:15:00Z',
    dataSourceNote:
      'Offerta 2 confezioni a €49,99 e ingredienti verificati il 17 dicembre 2026.',
    affiliateDisclosureConfirmed: true,
    seo: {
      metaTitle: 'Burn Slim Caffè Verde e Forskolina – 2 Confezioni €49,99 | Shop the World',
      metaDescription:
        'Scopri Burn Slim con caffè verde, forskolina, gelso bianco e griffonia: 2 confezioni a €49,99 con spedizione gratuita e pagamento alla consegna.',
      keywords: ['burn slim', 'integratore forskolina caffe verde', 'burn slim 2 confezioni'],
    },
    status: 'published',
    createdAt: '2026-12-17T09:15:00Z',
    updatedAt: '2026-12-17T09:15:00Z',
  },

  {
    id: 'prod-it-piu-forma-8924',
    slug: 'piu-forma-integratore-barbabietola-wakame-moringa-caffe-verde-2x1-italia',
    title: '+Forma – Integratore Vegetale con Barbabietola, Alga Wakame, Moringa e Caffè Verde (2×)',
    originalTitle: '+Forma - Integratore Naturale',
    sourceLanguage: 'it',
    country: { name: 'Italy', slug: 'italy', isoCode: 'IT' },
    category: { name: 'Health & Wellness', slug: 'health-wellness' },
    subcategory: 'Metabolic & Detox Supplements',
    productType: 'Dietary Supplement',
    shortDescription:
      'Combined plant supplement with beetroot, wakame seaweed, moringa, and green coffee — 2-pack Italian offer at €49.00 with free shipping and cash on delivery.',
    description:
      '+Forma combina quattro ingredienti vegetali complementari per chi segue un regime alimentare volto all’equilibrio del peso corporeo: estratto di barbabietola ricco di antiossidanti, alga wakame di supporto al metabolismo, foglie di moringa e caffè verde.\n\nProposto per il mercato italiano in promozione doppia da 2 confezioni a €49,00, l’acquisto avviene senza pagamenti anticipati: un operatore conferma l’ordine entro 24 ore con spedizione gratuita e pagamento alla consegna.',
    editorialSections: {
      shortSummary:
        'Integratore combinato con barbabietola, alga wakame, moringa e caffè verde in promozione 2 confezioni a €49,00 con spedizione gratuita e contrassegno.',
      howItCanBeUsed:
        'Assumere con acqua attenendosi alle indicazioni riportate sull’etichetta della confezione, in abbinamento a un regime dietetico equilibrato e adeguata idratazione.',
      whoItIsSuitableFor:
        'Adatto a chi desidera un integratore vegetale combinato a base di superfood e alghe marine per accompagnare il controllo del peso e la sensazione di leggerezza.',
      whatMakesOfferInteresting:
        'La promozione (indicata al 50% di sconto dal rivenditore) include 2 confezioni a €49,00 totali con spedizione gratuita e conferma telefonica entro 24 ore.',
      buyingConsiderations:
        'Contiene alga wakame (naturalmente fonte di iodio) e caffè verde: in caso di patologie tiroidee, ipertensione o terapie farmacologiche, consultare il medico prima dell’assunzione.',
      merchantDeliveryNotes:
        'Conferma telefonica entro 24 ore, spedizione gratuita in Italia e pagamento alla consegna.',
    },
    benefits: [
      'Miscela di 4 ingredienti naturali: barbabietola, alga wakame, moringa e caffè verde',
      'Promozione doppia 2 confezioni a €49,00 totali',
      'Spedizione gratuita sul territorio italiano',
      'Conferma telefonica e pagamento alla consegna senza carta',
    ],
    features: [
      'Ingredienti chiave: Barbabietola, Alga Wakame, Moringa, Caffè Verde',
      'Offerta 2 confezioni a €49,00',
      'Spedizione gratuita + contrassegno',
    ],
    specifications: {
      'Pack Offer': '2 confezioni for €49.00',
      'Key Botanicals': 'Beetroot (Barbabietola), Wakame Seaweed, Moringa, Green Coffee',
      Shipping: 'Free shipping in Italy (per retailer)',
      'Payment Method': 'Cash on delivery after phone confirmation',
    },
    images: [
      {
        url: 'https://offerte2019.info/landing/htf/piuforma/2/img/prodotto.png',
        alt: '+Forma – Integratore vegetale con barbabietola, alga wakame, moringa e caffè verde',
        source: 'Retailer landing page',
      },
      {
        url: 'https://offerte2019.info/landing/htf/piuforma/2/img/tutto-meglio-natura-prodotto.png',
        alt: 'I 4 ingredienti naturali principali di +Forma',
        source: 'Retailer landing page',
      },
      {
        url: METABOLIC_LIFESTYLE_IMG,
        alt: 'Ingredienti botanici e infusione quotidiana per la routine di benessere',
        source: 'Shop the World Editorial Studio Visual',
      },
    ],
    videos: [],
    pricing: {
      current: 49.0,
      previous: null,
      currency: 'EUR',
    },
    retailer: {
      name: '+Forma Italia (Rivenditore Esterno)',
      url: 'https://offerte2019.info',
    },
    affiliateUrl:
      'https://offerte2019.info/affiliateproject/tracker/click/?pub_id=162d18156abe&land_id=8924',
    canonicalSourceUrl: 'https://offerte2019.info/landing/htf/piuforma/2/?ref=162d18156abe',
    reviews: [],
    availability: 'In stock at retailer (2-pack promo, free shipping)',
    shippingInformation: 'Spedizione gratuita in Italia con pagamento alla consegna.',
    returnInformation:
      'Consultare termini e condizioni di recesso direttamente sulla pagina del rivenditore.',
    tags: ['piu-forma', 'moringa', 'alga-wakame', 'barbabietola', 'caffe-verde', '2x1', 'italia'],
    isFeatured: false,
    isNew: true,
    isDemo: false,
    popularityScore: 85,
    priceUpdatedAt: '2026-12-17T09:15:00Z',
    dataSourceNote:
      'Offerta 2 confezioni a €49 e composizione verificati il 17 dicembre 2026.',
    affiliateDisclosureConfirmed: true,
    seo: {
      metaTitle: '+Forma Integratore Wakame, Moringa e Barbabietola 2×€49 | Shop the World',
      metaDescription:
        'Scopri +Forma con barbabietola, alga wakame, moringa e caffè verde: 2 confezioni a €49 con spedizione gratuita e pagamento alla consegna.',
      keywords: ['piu forma integratore', 'alga wakame moringa', 'piu forma 2 confezioni 49'],
    },
    status: 'published',
    createdAt: '2026-12-17T09:15:00Z',
    updatedAt: '2026-12-17T09:15:00Z',
  },

  {
    id: 'prod-it-superbreast-gel-7877',
    slug: 'superbreast-gel-cosmetico-rassodante-seno-olio-germe-grano-2x1-italia',
    title: 'SuperBreast Gel – Gel Cosmetico Elasticizzante Seno con Germe di Grano e Liquirizia (2×1)',
    originalTitle: 'SuperBreast Gel',
    sourceLanguage: 'it',
    country: { name: 'Italy', slug: 'italy', isoCode: 'IT' },
    category: { name: 'Beauty & Personal Care', slug: 'beauty-personal-care' },
    subcategory: 'Body & Bust Care',
    productType: 'Cosmetic Firming Gel',
    shortDescription:
      'Botanical cosmetic bust firming gel with wheat germ oil and licorice extract — 2-for-1 Italian promo at €49.99 (-50% off €99.98) with express shipping and cash on delivery.',
    description:
      'La pelle del décolleté e del seno è particolarmente delicata e risente nel tempo di oscillazioni di peso, gravidanza e normale perdita di tonicità. SuperBreast Gel è un trattamento cosmetico topico studiato per idratare, nutrire ed elasticizzare la cute di questa zona grazie all’olio di germe di grano e all’estratto naturale di liquirizia.\n\nLa texture in gel si massaggia facilmente a casa in pochi minuti al giorno. L’offerta italiana 2×1 propone due flaconi a €49,99 anziché €99,98 (-50%), con spedizione espressa e pagamento diretto al corriere alla consegna.',
    editorialSections: {
      shortSummary:
        'Gel cosmetico topico per tono ed elasticità della pelle del seno con olio di germe di grano ed estratto di liquirizia, in offerta 2×1 a €49,99 (-50%).',
      howItCanBeUsed:
        'Applicare una piccola quantità di gel sulla pelle pulita e asciutta di seno e décolleté, massaggiando delicatamente con movimenti circolari fino a completo assorbimento.',
      whoItIsSuitableFor:
        'Pensato per donne adulte che desiderano migliorare morbidezza, idratazione ed elasticità cutanea del décolleté attraverso una routine cosmetica regolare a domicilio.',
      whatMakesOfferInteresting:
        'La formula promozionale 2×1 consente di ricevere due confezioni a €49,99 invece di €99,98 (-50%) con spedizione espressa e pagamento in contanti al corriere.',
      buyingConsiderations:
        'Prodotto cosmetico ad azione elasticizzante e tonificante superficiale: non modifica i volumi anatomici né sostituisce procedure mediche. Evitare l’applicazione su cute irritata o durante l’allattamento senza parere medico.',
      merchantDeliveryNotes:
        'Spedizione espressa in Italia con pagamento alla consegna senza carta di credito.',
    },
    benefits: [
      'Arricchito con olio di germe di grano elasticizzante ed estratto di liquirizia',
      'Texture in gel leggera di rapida applicazione domestica',
      'Offerta 2×1: due confezioni a €49,99 invece di €99,98 (-50%)',
      'Spedizione espressa e pagamento alla consegna in Italia',
    ],
    features: [
      'Ingredienti chiave: Olio di Germe di Grano, Estratto naturale di Liquirizia',
      'Formato: gel cosmetico per uso esterno',
      'Promozione 2×1 a €49,99',
      'Spedizione espressa + contrassegno',
    ],
    specifications: {
      Format: 'Cosmetic Firming Gel',
      'Key Actives': 'Wheat Germ Oil (Olio di Germe di Grano), Licorice Extract',
      'Pack Offer': '2 × 1 (€49.99 total, Ref. €99.98)',
      'Payment & Shipping': 'Express shipping in Italy, Cash on delivery',
    },
    images: [
      {
        url: 'https://offerte2019.store/landing/htf/superbreast_2x49/6/img/le-glance-prodotto2.png',
        alt: 'SuperBreast Gel – Flacone gel cosmetico elasticizzante corpo',
        source: 'Retailer landing page',
      },
      {
        url: BODY_SPA_IMG,
        alt: 'Trattamento corpo botanico in crema e spazzola naturale su pietra chiara',
        source: 'Shop the World Editorial Studio Visual',
      },
      {
        url: 'https://offerte2019.store/landing/htf/superbreast_2x49/6/img/product-image-1.png',
        alt: 'Confezione SuperBreast Gel offerta 2x1',
        source: 'Retailer landing page',
      },
    ],
    videos: [],
    pricing: {
      current: 49.99,
      previous: 99.98,
      currency: 'EUR',
      discountPercentage: 50,
    },
    retailer: {
      name: 'SuperBreast Gel Italia (Rivenditore Esterno)',
      url: 'https://offerte2019.store',
    },
    affiliateUrl:
      'https://offerte2019.store/affiliateproject/tracker/click/?pub_id=162d18156abe&land_id=7877',
    canonicalSourceUrl:
      'https://offerte2019.store/landing/htf/superbreast_2x49/6/?ref=162d18156abe',
    reviews: [],
    availability: 'In stock at retailer (2×1 offer, express shipping)',
    shippingInformation: 'Spedizione espressa in Italia con pagamento al corriere.',
    returnInformation:
      'Consultare termini e condizioni di recesso direttamente sulla pagina del rivenditore.',
    tags: ['superbreast', 'gel-seno', 'germe-di-grano', 'elasticizzante', '2x1', 'italia'],
    isFeatured: false,
    isNew: true,
    isDemo: false,
    popularityScore: 84,
    priceUpdatedAt: '2026-12-17T09:15:00Z',
    dataSourceNote:
      'Prezzo 2×1 €49,99 e ingredienti verificati il 17 dicembre 2026 sulla landing page del rivenditore.',
    affiliateDisclosureConfirmed: true,
    seo: {
      metaTitle: 'SuperBreast Gel Elasticizzante Décolleté 2×1 €49,99 | Shop the World',
      metaDescription:
        'Scopri SuperBreast Gel con olio di germe di grano ed estratto di liquirizia: promozione 2×1 a €49,99 con spedizione espressa e pagamento alla consegna.',
      keywords: ['superbreast gel', 'gel elasticizzante seno 2x1', 'germe di grano liquirizia'],
    },
    status: 'published',
    createdAt: '2026-12-17T09:15:00Z',
    updatedAt: '2026-12-17T09:15:00Z',
  },

  {
    id: 'prod-it-caliburn-spray-8584',
    slug: 'caliburn-spray-cosmetico-corpo-caffeina-ananas-arancio-amaro-italia',
    title: 'Caliburn Spray – Spray Cosmetico Corpo Tonificante con Caffeina, Ananas e Arancio Amaro',
    originalTitle: 'Caliburn Spray',
    sourceLanguage: 'it',
    country: { name: 'Italy', slug: 'italy', isoCode: 'IT' },
    category: { name: 'Beauty & Personal Care', slug: 'beauty-personal-care' },
    subcategory: 'Body Care & Toning Sprays',
    productType: 'Cosmetic Body Spray',
    shortDescription:
      'Fast-absorbing botanical body toning spray combining bitter orange synephrine, caffeine, and pineapple bromelain — €49.99 (-49% off €98.00) in Italy.',
    description:
      'Per contrastare gli inestetismi cutanei di pancia, fianchi e cosce legati a ritenzione e perdita di tono, molte persone preferiscono uno spray corpo leggero alle creme tradizionali più dense. Caliburn Spray abbina tre attivi cosmetici noti per la cura delle zone critiche: estratto di scorza d’arancio amaro, caffeina e bromelina estratta dal gambo d’ananas.\n\nSi vaporizza subito dopo la doccia e si assorbe rapidamente senza ungere o macchiare gli abiti. La promozione attiva in Italia propone il prodotto a €49,99 invece di €98,00 (-49%).',
    editorialSections: {
      shortSummary:
        'Spray cosmetico corpo a rapido assorbimento con arancio amaro, caffeina e bromelina dell’ananas per pancia e fianchi, in offerta a €49,99 invece di €98,00.',
      howItCanBeUsed:
        'Vaporizzare sulle zone desiderate (pancia, fianchi, cosce) preferibilmente dopo la doccia su pelle pulita e massaggiare brevemente fino al completo assorbimento.',
      whoItIsSuitableFor:
        'Indicato per chi desidera migliorare l’aspetto e la compattezza cutanea delle aree soggette a pelle a buccia d’arancia con un formato spray rapido che non macchia i vestiti.',
      whatMakesOfferInteresting:
        'Lo sconto applicato sulla pagina del rivenditore porta il prezzo da €98,00 a €49,99 (-49%), con attivazione rapida direttamente dal modulo online.',
      buyingConsiderations:
        'Prodotto cosmetico per uso esterno su cute integra: i risultati estetici sulla tonicità della pelle richiedono costanza, alimentazione equilibrata e movimento. Non sostituisce trattamenti medici.',
      merchantDeliveryNotes:
        'Ordine compilabile sul sito del rivenditore; verificare modalità di pagamento alla consegna e spese di spedizione prima della conferma finale.',
    },
    benefits: [
      'Combo cosmetica tonificante e drenante con arancio amaro, caffeina e bromelina da ananas',
      'Formula spray a rapido assorbimento che non unge e non macchia gli abiti',
      'Ideale subito dopo la doccia per la routine corpo quotidiana',
      'Prezzo promozionale di €49,99 invece di €98,00 (-49%)',
    ],
    features: [
      'Attivi chiave: Arancio Amaro, Caffeina, Bromelina dell’Ananas',
      'Formato: spray corpo ad assorbimento rapido',
      'Prezzo promo: €49,99 (anziché €98,00)',
    ],
    specifications: {
      Format: 'Topical Cosmetic Body Spray',
      'Key Actives': 'Bitter Orange Peel, Caffeine, Pineapple Bromelain',
      'Promo Price': '€49.99 (Reference: €98.00)',
      Usage: 'External body application after shower',
    },
    images: [
      {
        url: 'https://offerte2019.network/landing/ntm/caliburnspray/3/images/pack.png',
        alt: 'Caliburn Spray – Flacone spray cosmetico tonificante corpo',
        source: 'Retailer landing page',
      },
      {
        url: BODY_SPA_IMG,
        alt: 'Ingredienti botanici freschi (ananas, agrumi amari e aloe) per la cura del corpo',
        source: 'Shop the World Editorial Studio Visual',
      },
      {
        url: 'https://offerte2019.network/landing/ntm/caliburnspray/3/images/750x500x1.png',
        alt: 'Caliburn Spray trattamento estetico quotidiano corpo',
        source: 'Retailer landing page',
      },
    ],
    videos: [],
    pricing: {
      current: 49.99,
      previous: 98.0,
      currency: 'EUR',
      discountPercentage: 49,
    },
    retailer: {
      name: 'Caliburn Spray Italia (Rivenditore Esterno)',
      url: 'https://offerte2019.network',
    },
    affiliateUrl:
      'https://offerte2019.network/affiliateproject/tracker/click/?pub_id=162d18156abe&land_id=8584',
    canonicalSourceUrl:
      'https://offerte2019.network/landing/ntm/caliburnspray/3/?ref=162d18156abe',
    reviews: [],
    availability: 'In stock at retailer (49% promo in Italy)',
    shippingInformation: 'Spedizione in Italia gestita dal rivenditore esterno.',
    returnInformation:
      'Verificare le condizioni di recesso direttamente sulla pagina del rivenditore.',
    tags: ['caliburn-spray', 'spray-corpo', 'caffeina', 'ananas', 'arancio-amaro', 'tonificante', 'italia'],
    isFeatured: false,
    isNew: true,
    isDemo: false,
    popularityScore: 88,
    priceUpdatedAt: '2026-12-17T09:15:00Z',
    dataSourceNote:
      'Prezzo €49,99 (-49%) e ingredienti verificati il 17 dicembre 2026 sulla landing page del rivenditore.',
    affiliateDisclosureConfirmed: true,
    seo: {
      metaTitle: 'Caliburn Spray Corpo Caffeina e Ananas €49,99 (-49%) | Shop the World',
      metaDescription:
        'Scopri Caliburn Spray: spray cosmetico corpo a rapido assorbimento con arancio amaro, caffeina e bromelina d’ananas in offerta a €49,99.',
      keywords: ['caliburn spray', 'spray corpo caffeina ananas', 'caliburn spray offerta'],
    },
    status: 'published',
    createdAt: '2026-12-17T09:15:00Z',
    updatedAt: '2026-12-17T09:15:00Z',
  },

  {
    id: 'prod-it-natural-lover-11394',
    slug: 'natural-lover-integratore-ginseng-tribulus-schisandra-arginina-italia',
    title: 'Natural Lover – Integratore Tonico con Ginseng, Tribulus, Schisandra, Vitamina C e Arginina',
    originalTitle: 'Natural Lover',
    sourceLanguage: 'it',
    country: { name: 'Italy', slug: 'italy', isoCode: 'IT' },
    category: { name: 'Health & Wellness', slug: 'health-wellness' },
    subcategory: 'Vitality & Adaptogen Supplements',
    productType: 'Dietary Supplement',
    shortDescription:
      'Adaptogenic tablet supplement with ginseng, tribulus, schisandra, vitamin C, and arginine to support physical and mental energy — €49.99 (-39%) with cash on delivery.',
    description:
      'Ritmi di lavoro serrati e stress quotidiano incidono spesso sulla vitalità fisica e mentale. Natural Lover è un integratore alimentare in compresse che associa estratti tonico-adattogeni tradizionali — ginseng, tribulus terrestris e schisandra — insieme a vitamina C e arginina.\n\nLa vitamina C contribuisce al normale metabolismo energetico e alla riduzione di stanchezza e affaticamento, mentre gli estratti vegetali supportano il tono generale nella quotidianità con due compresse al giorno. In Italia è disponibile a €49,99 invece di €82,00 (-39%) con spedizione garantita e pagamento alla consegna.',
    editorialSections: {
      shortSummary:
        'Integratore in compresse con ginseng, tribulus, schisandra, vitamina C e arginina contro la stanchezza fisica e mentale, in offerta a €49,99 con pagamento alla consegna.',
      howItCanBeUsed:
        'Secondo le indicazioni del rivenditore, assumere due compresse al giorno accompagnate da abbondante acqua, preferibilmente alla stessa ora ogni giorno.',
      whoItIsSuitableFor:
        'Adatto ad adulti che attraversano periodi di affaticamento e cercano un complesso tonico-adattogeno completo con ginseng, schisandra e arginina.',
      whatMakesOfferInteresting:
        'Riduzione di prezzo da €82,00 a €49,99 (-39%) con opzione di pagamento direttamente alla consegna in Italia.',
      buyingConsiderations:
        'Gli integratori alimentari non sostituiscono una dieta varia né terapie mediche. Consultare il medico prima dell’uso in caso di ipertensione, patologie cardiovascolari o assunzione di farmaci.',
      merchantDeliveryNotes:
        'Spedizione in Italia con pagamento alla consegna secondo i termini del rivenditore esterno.',
    },
    benefits: [
      'Complesso bilanciato di Ginseng, Tribulus, Schisandra, Vitamina C e Arginina',
      'Comodo dosaggio in compresse (2 compresse al giorno con acqua)',
      'Offerta a €49,99 rispetto a €82,00 (-39%)',
      'Pagamento alla consegna sul territorio italiano',
    ],
    features: [
      'Ingredienti chiave: Ginseng, Tribulus, Schisandra, Vitamina C, Arginina',
      'Posologia indicata: 2 compresse al giorno',
      'Prezzo promozionale: €49,99 (anziché €82,00)',
      'Pagamento alla consegna',
    ],
    specifications: {
      Format: 'Tablets (2 tablets daily with water)',
      'Key Ingredients': 'Ginseng, Tribulus, Schisandra, Vitamin C, Arginine',
      'Promo Price': '€49.99 (Starting price: €82.00)',
      'Payment Method': 'Cash on delivery in Italy',
    },
    images: [
      {
        url: 'https://link.offerte2019.store/landing/ntm/naturallovel/3/wp-content/uploads/2024/03/img-header-2.png',
        alt: 'Natural Lover – Integratore tonico-adattogeno con ginseng, schisandra e arginina',
        source: 'Retailer landing page',
      },
      {
        url: ADAPTOGEN_HERBS_IMG,
        alt: 'Radici di ginseng, bacche di schisandra e polvere di maca su legno di noce',
        source: 'Shop the World Editorial Studio Visual',
      },
      {
        url: 'https://link.offerte2019.store/landing/ntm/naturallovel/3/wp-content/uploads/2024/03/Progetto-senza-titolo-4.png',
        alt: 'Formula e componenti principali di Natural Lover',
        source: 'Retailer landing page',
      },
    ],
    videos: [],
    pricing: {
      current: 49.99,
      previous: 82.0,
      currency: 'EUR',
      discountPercentage: 39,
    },
    retailer: {
      name: 'Natural Lover Italia (Rivenditore Esterno)',
      url: 'https://link.offerte2019.store',
    },
    affiliateUrl:
      'https://link.offerte2019.store/affiliateproject/tracker/click/?pub_id=162d18156abe&land_id=11394',
    canonicalSourceUrl:
      'https://link.offerte2019.store/landing/ntm/naturallovel/3/?ref=162d18156abe',
    reviews: [],
    availability: 'In stock at retailer (Cash on delivery in Italy)',
    shippingInformation: 'Spedizione garantita in Italia con pagamento alla consegna.',
    returnInformation:
      'Verificare i termini di reso e rimborso presso il venditore ufficiale prima dell’ordine.',
    tags: ['natural-lover', 'ginseng', 'schisandra', 'tribulus', 'arginina', 'energia', 'italia'],
    isFeatured: false,
    isNew: true,
    isDemo: false,
    popularityScore: 86,
    priceUpdatedAt: '2026-12-17T09:15:00Z',
    dataSourceNote:
      'Prezzo €49,99 (-39%), ingredienti e posologia verificati il 17 dicembre 2026.',
    affiliateDisclosureConfirmed: true,
    seo: {
      metaTitle: 'Natural Lover Ginseng, Schisandra e Arginina €49,99 | Shop the World',
      metaDescription:
        'Scopri Natural Lover con ginseng, tribulus, schisandra, vitamina C e arginina per combattere stanchezza fisica e mentale: €49,99 con pagamento alla consegna.',
      keywords: ['natural lover integratore', 'ginseng schisandra arginina', 'natural lover prezzo'],
    },
    status: 'published',
    createdAt: '2026-12-17T09:15:00Z',
    updatedAt: '2026-12-17T09:15:00Z',
  },

  {
    id: 'prod-it-slimdren-plus-13026',
    slug: 'slimdren-plus-integratore-cannella-guarana-betulla-glucomannano-2x1-italia',
    title:
      'Slimdren Plus – Integratore con Cannella, Gynostemma, Guaranà, Betulla e Glucomannano (2×1)',
    originalTitle: 'Slimdren Plus',
    sourceLanguage: 'it',
    country: { name: 'Italy', slug: 'italy', isoCode: 'IT' },
    category: { name: 'Health & Wellness', slug: 'health-wellness' },
    subcategory: 'Botanical & Drainage Supplements',
    productType: 'Dietary Supplement',
    shortDescription:
      'Botanical weight & fluid-balance supplement pairing cinnamon, gynostemma, guarana, birch, and glucomannan — 2-for-1 Italy offer at €49.00 with free 24/48h shipping.',
    description:
      'Slimdren Plus unisce cinque estratti vegetali apprezzati per il drenaggio dei liquidi e il supporto metabolico: cannella, gynostemma, guaranà, betulla e fibra naturale di glucomannano. La formula accompagna un’alimentazione ipocalorica favorendo il senso di leggerezza e la regolarità del transito.\n\nL’offerta dedicata ai lettori italiani propone il pacchetto promozionale 2×1 (1+1) a €49,00 anziché €130,00 (-62%), con spedizione gratuita in 24/48 ore, pagamento alla consegna e assistenza dedicata.',
    editorialSections: {
      shortSummary:
        'Integratore vegetale con cannella, gynostemma, guaranà, betulla e glucomannano in promozione 2×1 (1+1) a €49,00 con spedizione gratuita 24/48h in Italia.',
      howItCanBeUsed:
        'Assumere con un abbondante bicchiere d’acqua prima dei pasti principali secondo le indicazioni riportate sull’etichetta (importante in presenza di fibra glucomannano).',
      whoItIsSuitableFor:
        'Indicato per adulti che seguono una dieta bilanciata e desiderano un supporto botanico drenante e saziante a base di betulla e glucomannano.',
      whatMakesOfferInteresting:
        'La formula 1+1 consente di ricevere 2 confezioni a €49,00 invece di €130,00 (-62%) con spedizione gratuita in 24/48 ore e pagamento al corriere.',
      buyingConsiderations:
        'Il guaranà contiene caffeina naturale e il glucomannano richiede un’abbondante assunzione di liquidi per evitare rischi di soffocamento in chi ha difficoltà di deglutizione. Consultare il medico in caso di terapie o sensibilità specifica.',
      merchantDeliveryNotes:
        'Spedizione gratuita 24/48 ore in Italia e pagamento alla consegna con assistenza clienti dedicata.',
    },
    benefits: [
      'Cinque estratti botanici sinergici: cannella, gynostemma, guaranà, betulla e glucomannano',
      'Supporta il drenaggio dei liquidi e il senso di sazietà in una dieta ipocalorica',
      'Offerta 2×1 (1+1): due confezioni a €49,00 invece di €130,00 (-62%)',
      'Spedizione gratuita 24/48 ore e pagamento alla consegna',
    ],
    features: [
      'Ingredienti chiave: Cannella, Gynostemma, Guaranà, Betulla, Glucomannano',
      'Promozione 1+1 (2 confezioni) a €49,00',
      'Spedizione gratuita 24/48 ore in Italia',
    ],
    specifications: {
      'Pack Offer': '2 × 1 (1+1 promo) — €49.00',
      'Key Botanicals': 'Cinnamon, Gynostemma, Guarana, Birch (Betulla), Glucomannan',
      Shipping: 'Free 24/48h shipping in Italy',
      'Payment Method': 'Cash on delivery (Pagamento alla consegna)',
    },
    images: [
      {
        url: 'https://link.offerte2019.info/landing/ntm/slimdrenplus_2x47/1/wp-content/uploads/2023/03/img-1.webp',
        alt: 'Slimdren Plus – Confezione integratore drenante con betulla e glucomannano',
        source: 'Retailer landing page',
      },
      {
        url: METABOLIC_LIFESTYLE_IMG,
        alt: 'Spezie ed estratti naturali tra cui cannella e infuso botanico su pietra',
        source: 'Shop the World Editorial Studio Visual',
      },
      {
        url: 'https://link.offerte2019.info/landing/ntm/slimdrenplus_2x47/1/wp-content/uploads/elementor/thumbs/2318_wTch8VW6at.jpg',
        alt: 'Routine quotidiana di benessere con Slimdren Plus',
        source: 'Retailer landing page',
      },
    ],
    videos: [],
    pricing: {
      current: 49.0,
      previous: 130.0,
      currency: 'EUR',
      discountPercentage: 62,
    },
    retailer: {
      name: 'Slimdren Plus Italia (Rivenditore Esterno)',
      url: 'https://link.offerte2019.info',
    },
    affiliateUrl:
      'https://link.offerte2019.info/affiliateproject/tracker/click/?pub_id=162d18156abe&land_id=13026',
    canonicalSourceUrl:
      'https://link.offerte2019.info/landing/ntm/slimdrenplus_2x47/1/?ref=162d18156abe',
    reviews: [],
    availability: 'In stock at retailer (2×1 offer, free 24/48h shipping)',
    shippingInformation: 'Spedizione gratuita 24/48 ore in Italia con pagamento alla consegna.',
    returnInformation:
      'Consultare i termini contrattuali e il diritto di recesso sulla pagina del rivenditore.',
    tags: ['slimdren-plus', 'betulla', 'glucomannano', 'guarana', 'drenante', '2x1', 'italia'],
    isFeatured: false,
    isNew: true,
    isDemo: false,
    popularityScore: 89,
    priceUpdatedAt: '2026-12-17T09:15:00Z',
    dataSourceNote:
      'Offerta 1+1 a €49 (vs €130) e composizione verificati il 17 dicembre 2026.',
    affiliateDisclosureConfirmed: true,
    seo: {
      metaTitle: 'Slimdren Plus Betulla e Glucomannano 2×1 €49,00 | Shop the World',
      metaDescription:
        'Scopri Slimdren Plus con cannella, gynostemma, guaranà, betulla e glucomannano: offerta 2×1 a €49 con spedizione gratuita 24/48 ore.',
      keywords: ['slimdren plus', 'integratore betulla glucomannano', 'slimdren plus 2x1'],
    },
    status: 'published',
    createdAt: '2026-12-17T09:15:00Z',
    updatedAt: '2026-12-17T09:15:00Z',
  },

  {
    id: 'prod-it-back-relax-system-3770',
    slug: 'back-relax-system-kit-posturale-schiena-spalle-plantari-italia',
    title:
      'Back Relax System – Kit Posturale Completo in 3 Step (OK-Shoulders, Back Relax e Foot Relax)',
    originalTitle: 'Back Relax System (Dorso Relax Formula)',
    sourceLanguage: 'it',
    country: { name: 'Italy', slug: 'italy', isoCode: 'IT' },
    category: { name: 'Health & Wellness', slug: 'health-wellness' },
    subcategory: 'Posture & Back Support',
    productType: 'Posture & Stretching Kit',
    shortDescription:
      'Complete 3-piece passive posture and back-relief kit combining OK-Shoulders brace, 3-level Back Relax lumbar stretcher, and Foot Relax insoles — €79.90 (value €177.00).',
    description:
      'Lavoro alla scrivania, postura scorretta e lunghe giornate in piedi affaticano spesso spalle, zona lombare e piante dei piedi. Back Relax System propone un kit meccanico passivo completo in tre elementi coordinati, pensato per favorire l’allineamento posturale e il rilassamento muscolare senza sforzo.\n\nIl pacchetto comprende: OK-Shoulders, fascia elastica regolabile leggera da indossare anche sotto gli abiti; Back Relax, arco posturale regolabile su 3 livelli di stretching (principiante, medio, avanzato) con punti di pressione per 5 minuti al giorno; e Foot Relax, solette plantari anatomiche ammortizzanti. Il kit completo è proposto a €79,90 invece di €177,00 (valore cumulato dei singoli componenti: €59 + €69 + €49).',
    editorialSections: {
      shortSummary:
        'Kit ergonomico completo in 3 componenti (correttore spalle OK-Shoulders, stretcher lombare Back Relax a 3 livelli e solette Foot Relax) a €79,90 invece di €177,00 (-55%).',
      howItCanBeUsed:
        'Indossare OK-Shoulders durante le attività quotidiane, dedicare circa 5 minuti al giorno all’arco Back Relax partendo dal livello principiante, e inserire le solette Foot Relax nelle scarpe di tutti i giorni.',
      whoItIsSuitableFor:
        'Ideale per chi lavora molte ore seduto al computer, guida a lungo o desidera un set completo per distendere la schiena e migliorare la consapevolezza posturale a casa e in ufficio.',
      whatMakesOfferInteresting:
        'L’offerta Tutto Incluso riduce il prezzo complessivo dei tre dispositivi da €177,00 a €79,90 (-55%), risparmiando quasi €100 rispetto all’acquisto separato.',
      buyingConsiderations:
        'Dispositivi posturali di supporto meccanico non medici: iniziare sempre dal livello minimo sull’arco lombare e sospendere in caso di fastidio. In presenza di ernie, sciatalgie acute o patologie vertebrali diagnosticate, consultare prima un fisioterapista o medico.',
      merchantDeliveryNotes:
        'Ordine del pacchetto completo tramite il modulo del rivenditore con spedizione in Italia.',
    },
    benefits: [
      'Kit completo 3-in-1: supporto spalle OK-Shoulders + arco Back Relax + solette Foot Relax',
      'Arco Back Relax regolabile su 3 livelli di inclinazione (principiante, medio, avanzato)',
      'Materiali leggeri e compatti utilizzabili a casa, in ufficio o sotto gli abiti',
      'Risparmio del 55%: €79,90 per tutti e 3 i dispositivi anziché €177,00 separatamente',
    ],
    features: [
      'Step 1 — OK-Shoulders (valore singolo €59): fascia regolabile per spalle e schiena',
      'Step 2 — Back Relax (valore singolo €69): 3 livelli di stretching con punti di pressione',
      'Step 3 — Foot Relax (valore singolo €49): solette plantari anatomiche anti-vibrazione',
      'Offerta Speciale Tutto Incluso: €79,90',
    ],
    specifications: {
      'Included Items': 'OK-Shoulders Brace + Back Relax 3-Level Arch + Foot Relax Insoles',
      'Individual Values': '€59 (OK-Shoulders) + €69 (Back Relax) + €49 (Foot Relax) = €177',
      'Bundle Price': '€79.90 (55% savings)',
      'Stretching Levels': '3 adjustable levels (Beginner, Medium, Advanced)',
    },
    images: [
      {
        url: 'https://offerte2019.store/landing/nst/backrelaxsystem/1/assets/images/montaggio-25p.00-00-43-15.immagine009-872x491.png',
        alt: 'Back Relax System – Arco posturale lombare regolabile a 3 livelli',
        source: 'Retailer landing page',
      },
      {
        url: POSTURE_WELLNESS_IMG,
        alt: 'Angolo domestico luminoso per stretching lombare e postura quotidiana',
        source: 'Shop the World Editorial Studio Visual',
      },
      {
        url: 'https://offerte2019.store/landing/nst/backrelaxsystem/1/assets/images/montaggio-25p.00-00-57-17.immagine012-872x491.png',
        alt: 'OK-Shoulders supporto posturale regolabile per spalle e schiena',
        source: 'Retailer landing page',
      },
      {
        url: 'https://offerte2019.store/landing/nst/backrelaxsystem/1/assets/images/foot-relax-872x491.png',
        alt: 'Foot Relax solette plantari anatomiche ammortizzanti incluse nel kit',
        source: 'Retailer landing page',
      },
    ],
    videos: [],
    pricing: {
      current: 79.9,
      previous: 177.0,
      currency: 'EUR',
      discountPercentage: 55,
    },
    retailer: {
      name: 'Back Relax System Italia (Rivenditore Esterno)',
      url: 'https://offerte2019.store',
    },
    affiliateUrl:
      'https://offerte2019.store/affiliateproject/tracker/click/?pub_id=162d18156abe&land_id=3770',
    canonicalSourceUrl:
      'https://offerte2019.store/landing/nst/backrelaxsystem/1/?ref=162d18156abe',
    reviews: [],
    availability: 'In stock at retailer (3-piece bundle in Italy)',
    shippingInformation: 'Spedizione in Italia gestita dal rivenditore del kit completo.',
    returnInformation:
      'Verificare i termini di reso e assistenza sulla pagina dell’offerta prima di confermare.',
    tags: [
      'back-relax-system',
      'postura',
      'mal-di-schiena',
      'correttore-posturale',
      'solette',
      'kit-3-in-1',
      'italia',
    ],
    isFeatured: true,
    isNew: true,
    isDemo: false,
    popularityScore: 93,
    priceUpdatedAt: '2026-12-17T09:15:00Z',
    dataSourceNote:
      'Prezzo bundle €79,90 (vs €177) e composizione in 3 pezzi verificati il 17 dicembre 2026.',
    affiliateDisclosureConfirmed: true,
    seo: {
      metaTitle: 'Back Relax System Kit Posturale 3 in 1 €79,90 (-55%) | Shop the World',
      metaDescription:
        'Scopri Back Relax System: kit completo con supporto spalle OK-Shoulders, arco lombare Back Relax a 3 livelli e solette Foot Relax a €79,90 anziché €177.',
      keywords: ['back relax system', 'correttore posturale kit', 'arco lombare stretching'],
    },
    status: 'published',
    createdAt: '2026-12-17T09:15:00Z',
    updatedAt: '2026-12-17T09:15:00Z',
  },

  {
    id: 'prod-it-menopause-energy-4082',
    slug: 'menopause-energy-integratore-soia-trifoglio-salvia-magnesio-2x1-italia',
    title:
      'Menopause Energy – Integratore Donna con Soia, Trifoglio Rosso, Salvia e Magnesio (2×1)',
    originalTitle: 'Menopause Energy',
    sourceLanguage: 'it',
    country: { name: 'Italy', slug: 'italy', isoCode: 'IT' },
    category: { name: 'Health & Wellness', slug: 'health-wellness' },
    subcategory: 'Women’s Wellness & Menopause Support',
    productType: 'Dietary Supplement',
    shortDescription:
      'Botanical and mineral daily tablet supplement for women with soy, red clover, sage, alfalfa, magnesium, and vitamin C — 2 packs for €49.00 (-50% off €98.00) with cash on delivery.',
    description:
      'La fase della menopausa porta con sé cambiamenti fisiologici che possono manifestarsi con vampate di calore, sbalzi d’umore e maggiore affaticamento. Menopause Energy è un integratore alimentare pensato per le esigenze femminili di questa fase, formulato con estratti vegetali di soia, trifoglio rosso, salvia ed erba medica insieme a magnesio e vitamina C.\n\nCon un’assunzione pratica di 2 compresse al giorno, il prodotto offre un supporto nutrizionale quotidiano senza ricorrere a ormoni di sintesi. L’offerta italiana 2×1 propone 2 confezioni a €49,00 anziché €98,00 (-50%), con pagamento direttamente alla consegna.',
    editorialSections: {
      shortSummary:
        'Integratore in compresse per il benessere femminile in menopausa a base di soia, trifoglio rosso, salvia, erba medica, magnesio e vitamina C — 2 confezioni a €49,00.',
      howItCanBeUsed:
        'Assumere 2 compresse al giorno con acqua seguendo scrupolosamente le indicazioni sull’etichetta della confezione ricevuta.',
      whoItIsSuitableFor:
        'Indicato per donne adulte in pre-menopausa o menopausa che cercano un integratore vegetale con isoflavoni, salvia e magnesio per accompagnare l’equilibrio quotidiano.',
      whatMakesOfferInteresting:
        'La formula promozionale 2×€49 consente di ricevere due confezioni al prezzo di una (€49,00 anziché €98,00, -50%) con pagamento al corriere alla consegna.',
      buyingConsiderations:
        'Contiene fitoestrogeni (soia e trifoglio rosso): in caso di storia personale o familiare di patologie ormono-sensibili, patologie tiroidee o terapie farmacologiche, consultare il proprio ginecologo o medico prima dell’uso.',
      merchantDeliveryNotes:
        'Pagamento alla consegna sul territorio italiano senza addebito anticipato con carta.',
    },
    benefits: [
      'Formula naturale con Soia, Trifoglio Rosso, Salvia, Erba Medica, Magnesio e Vitamina C',
      'Vitamina C e Magnesio contribuiscono a metabolismo energetico, tono psicologico e ossa normali',
      'Dosaggio semplice: 2 compresse al giorno',
      'Offerta doppia: 2 confezioni a €49,00 invece di €98,00 (-50%) con pagamento alla consegna',
    ],
    features: [
      'Ingredienti chiave: Soia, Erba Medica, Salvia, Trifoglio Rosso, Magnesio, Vitamina C',
      'Posologia: 2 compresse al giorno',
      'Offerta 2 confezioni a €49,00',
      'Pagamento al corriere alla consegna',
    ],
    specifications: {
      Format: 'Tablets (2 tablets per day)',
      'Key Ingredients': 'Soy (Soia), Red Clover, Sage (Salvia), Alfalfa, Magnesium, Vitamin C',
      'Pack Offer': '2 packs for €49.00 (Ref. €98.00)',
      'Payment Method': 'Cash on delivery (Paga al corriere)',
    },
    images: [
      {
        url: 'https://link.offerte2019.info/landing/htf/menopauseenergy/4/htf_image_2c6775633497ef367e98bf5747f66ff2/piperina-prodotto2.png',
        alt: 'Menopause Energy – Integratore alimentare per il benessere in menopausa',
        source: 'Retailer landing page',
      },
      {
        url: ADAPTOGEN_HERBS_IMG,
        alt: 'Fiori di trifoglio rosso ed estratti botanici naturali per l’equilibrio femminile',
        source: 'Shop the World Editorial Studio Visual',
      },
      {
        url: 'https://link.offerte2019.info/landing/htf/menopauseenergy/4/htf_image_2c6775633497ef367e98bf5747f66ff2/piperina-woman.png',
        alt: 'Benessere quotidiano femminile con Menopause Energy',
        source: 'Retailer landing page',
      },
    ],
    videos: [],
    pricing: {
      current: 49.0,
      previous: 98.0,
      currency: 'EUR',
      discountPercentage: 50,
    },
    retailer: {
      name: 'Menopause Energy Italia (Rivenditore Esterno)',
      url: 'https://link.offerte2019.info',
    },
    affiliateUrl:
      'https://link.offerte2019.info/affiliateproject/tracker/click/?pub_id=162d18156abe&land_id=4082',
    canonicalSourceUrl:
      'https://link.offerte2019.info/landing/htf/menopauseenergy/4/?ref=162d18156abe',
    reviews: [],
    availability: 'In stock at retailer (2-pack promo, cash on delivery)',
    shippingInformation: 'Spedizione in Italia con pagamento al corriere alla ricezione della merce.',
    returnInformation:
      'Verificare i termini di reso direttamente sulla pagina del rivenditore.',
    tags: ['menopause-energy', 'menopausa', 'trifoglio-rosso', 'soia', 'magnesio', '2x1', 'italia'],
    isFeatured: false,
    isNew: true,
    isDemo: false,
    popularityScore: 86,
    priceUpdatedAt: '2026-12-17T09:15:00Z',
    dataSourceNote:
      'Prezzo 2×€49 (-50%) e lista ingredienti verificati il 17 dicembre 2026.',
    affiliateDisclosureConfirmed: true,
    seo: {
      metaTitle: 'Menopause Energy Trifoglio Rosso e Magnesio 2×€49 | Shop the World',
      metaDescription:
        'Scopri Menopause Energy con soia, trifoglio rosso, salvia, magnesio e vitamina C: offerta 2 confezioni a €49 con pagamento alla consegna.',
      keywords: ['menopause energy', 'integratore menopausa trifoglio rosso', 'menopause energy 2x49'],
    },
    status: 'published',
    createdAt: '2026-12-17T09:15:00Z',
    updatedAt: '2026-12-17T09:15:00Z',
  },

  {
    id: 'prod-it-glutei-fit-8215',
    slug: 'glutei-fit-crema-cosmetica-rassodante-elastina-ananas-2x1-italia',
    title: 'Glutei Fit – Crema Cosmetica Rassodante Cosce e Glutei con Elastina e Ananas (2×1)',
    originalTitle: 'Glutei Fit - Crema Rassodante Rimodellante',
    sourceLanguage: 'it',
    country: { name: 'Italy', slug: 'italy', isoCode: 'IT' },
    category: { name: 'Beauty & Personal Care', slug: 'beauty-personal-care' },
    subcategory: 'Body Care & Firming Creams',
    productType: 'Cosmetic Body Cream',
    shortDescription:
      'Cruelty-free firming and smoothing body cream for thighs and glutes with elastin, phosphatidylcholine, and pineapple extract — 2-for-1 at €49.00 with cash on delivery.',
    description:
      'Mantenere tonica ed elastica la pelle di cosce e glutei richiede idratazione costante e massaggi mirati, soprattutto in caso di sedentarietà o ritenzione. Glutei Fit è una crema cosmetica ad uso topico formulata con elastina, fosfatidilcolina ed estratto d’ananas per nutrire e levigare le zone critiche.\n\nSi applica una noce di crema con movimenti circolari fino a completo assorbimento. Dichiarata non testata sugli animali, viene proposta in Italia in offerta 2×1 a €49,00 complessivi con pagamento diretto alla consegna.',
    editorialSections: {
      shortSummary:
        'Crema cosmetica corpo non testata sugli animali per cosce e glutei con elastina, fosfatidilcolina ed estratto d’ananas — offerta 2×1 a €49,00 con pagamento alla consegna.',
      howItCanBeUsed:
        'Applicare quotidianamente una noce di crema su cosce e glutei puliti, massaggiando con movimenti circolari dal basso verso l’alto fino a completo assorbimento.',
      whoItIsSuitableFor:
        'Indicata per chi desidera migliorare l’elasticità, la morbidezza e l’aspetto levigato della pelle su cosce e glutei abbinando il massaggio cosmetico a movimento e idratazione.',
      whatMakesOfferInteresting:
        'L’offerta 2×1 include due confezioni al prezzo complessivo di €49,00 (meno di €25 a confezione) con pagamento alla consegna in Italia.',
      buyingConsiderations:
        'Prodotto cosmetico ad azione elasticizzante e levigante esterna: i risultati variano individualmente e sono supportati da attività fisica regolare e dieta equilibrata.',
      merchantDeliveryNotes:
        'Pagamento alla consegna sul territorio italiano senza obbligo all’invio del modulo.',
    },
    benefits: [
      'Con Elastina, Fosfatidilcolina ed estratto drenante di Ananas',
      'Formula cosmetica dichiarata non testata sugli animali',
      'Texture massaggiabile ad assorbimento rapido per cosce e glutei',
      'Offerta 2×1 a €49,00 con pagamento alla consegna in Italia',
    ],
    features: [
      'Ingredienti chiave: Elastina, Fosfatidilcolina, Ananas',
      'Cruelty-free (non testato sugli animali)',
      'Promozione 2×1 a €49,00',
      'Pagamento alla consegna',
    ],
    specifications: {
      Format: 'Topical Cosmetic Firming Cream',
      'Key Actives': 'Elastin, Phosphatidylcholine, Pineapple Extract',
      'Pack Offer': '2 × 1 (€49.00 total)',
      'Animal Testing': 'Cruelty-free (as stated by retailer)',
    },
    images: [
      {
        url: 'https://offerte2019.store/landing/htf/gluteifit2x49/6/wp-content/uploads/2022/08/glutei-fit.png',
        alt: 'Glutei Fit – Crema cosmetica rassodante cosce e glutei con elastina e ananas',
        source: 'Retailer landing page',
      },
      {
        url: BODY_SPA_IMG,
        alt: 'Crema cosmetica corpo con estratto fresco di ananas e spazzola da massaggio',
        source: 'Shop the World Editorial Studio Visual',
      },
      {
        url: 'https://offerte2019.store/landing/htf/gluteifit2x49/6/wp-content/uploads/2022/08/Aggiungi-unintestazione-4.png',
        alt: 'Applicazione massaggiante quotidiana Glutei Fit',
        source: 'Retailer landing page',
      },
    ],
    videos: [],
    pricing: {
      current: 49.0,
      previous: null,
      currency: 'EUR',
    },
    retailer: {
      name: 'Glutei Fit Italia (Rivenditore Esterno)',
      url: 'https://offerte2019.store',
    },
    affiliateUrl:
      'https://offerte2019.store/affiliateproject/tracker/click/?pub_id=162d18156abe&land_id=8215',
    canonicalSourceUrl:
      'https://offerte2019.store/landing/htf/gluteifit2x49/6/?ref=162d18156abe',
    reviews: [],
    availability: 'In stock at retailer (2×1 offer, cash on delivery)',
    shippingInformation: 'Spedizione in Italia con pagamento alla consegna.',
    returnInformation:
      'Consultare termini di reso e recesso direttamente sulla pagina del rivenditore.',
    tags: ['glutei-fit', 'crema-corpo', 'elastina', 'ananas', 'rassodante', '2x1', 'italia'],
    isFeatured: false,
    isNew: true,
    isDemo: false,
    popularityScore: 87,
    priceUpdatedAt: '2026-12-17T09:15:00Z',
    dataSourceNote:
      'Offerta 2×1 a €49 ed ingredienti verificati il 17 dicembre 2026 sulla landing page del rivenditore.',
    affiliateDisclosureConfirmed: true,
    seo: {
      metaTitle: 'Glutei Fit Crema Rassodante Cosce e Glutei 2×1 €49 | Shop the World',
      metaDescription:
        'Scopri Glutei Fit, crema cosmetica con elastina, fosfatidilcolina e ananas: promozione 2×1 a €49 con pagamento alla consegna in Italia.',
      keywords: ['glutei fit crema', 'crema rassodante elastina ananas', 'glutei fit 2x49'],
    },
    status: 'published',
    createdAt: '2026-12-17T09:15:00Z',
    updatedAt: '2026-12-17T09:15:00Z',
  },

  {
    id: 'prod-it-varicolift-8321',
    slug: 'varicolift-crema-cosmetica-gambe-leggere-vene-2x1-italia',
    title: 'VaricoLift – Crema Cosmetica Naturale per il Benessere delle Gambe (Offerta 2×1)',
    originalTitle: 'VaricoLift',
    sourceLanguage: 'it',
    country: { name: 'Italy', slug: 'italy', isoCode: 'IT' },
    category: { name: 'Beauty & Personal Care', slug: 'beauty-personal-care' },
    subcategory: 'Leg & Body Skincare',
    productType: 'Cosmetic Leg Cream',
    shortDescription:
      'Botanical soothing leg cream designed for everyday leg comfort and skincare care — Italian 2-pack offer at €49.99 (-49% off €98.00) with express shipping and cash on delivery.',
    description:
      'Trascorrere molte ore in piedi o seduti alla scrivania provoca spesso pesantezza e affaticamento alle gambe, oltre a inestetismi cutanei superficiali. VaricoLift è una crema cosmetica ad uso esterno formulata con ingredienti di origine naturale per massaggiare e rinfrescare le gambe a fine giornata.\n\nProposta per il mercato italiano nella promozione doppia da 2 confezioni a €49,99 invece di €98,00 (-49%), include spedizione espressa e pagamento direttamente al corriere alla consegna, senza carta di credito.',
    editorialSections: {
      shortSummary:
        'Crema cosmetica naturale ad uso topico per il sollievo e il benessere cutaneo delle gambe affaticate — offerta doppia 2 confezioni a €49,99 (-49%).',
      howItCanBeUsed:
        'Applicare una piccola quantità sulla pelle pulita e asciutta delle gambe, massaggiando delicatamente dalle caviglie verso l’alto fino a completo assorbimento.',
      whoItIsSuitableFor:
        'Indicata per chi lavora molte ore in piedi o avverte senso di pesantezza agli arti inferiori e desidera un massaggio cosmetico quotidiano lenitivo e idratante.',
      whatMakesOfferInteresting:
        'L’offerta italiana prevede 2 confezioni a €49,99 invece di €98,00 (-49%) con spedizione espressa e pagamento in contrassegno al corriere.',
      buyingConsiderations:
        'Prodotto cosmetico per uso esterno su cute integra: può dare sollievo cosmetico superficiale e idratazione, ma non cura patologie venose né sostituisce il parere di un medico angiologo o calze elastiche terapeutiche.',
      merchantDeliveryNotes:
        'Conferma telefonica entro 24 ore, spedizione espressa e pagamento alla consegna in Italia.',
    },
    benefits: [
      'Formula cosmetica con ingredienti naturali per il massaggio quotidiano delle gambe',
      'Applicazione rapida su caviglie e polpacci per una sensazione di leggerezza',
      'Promozione doppia: 2 confezioni a €49,99 invece di €98,00 (-49%)',
      'Spedizione espressa e pagamento al corriere senza carta anticipata',
    ],
    features: [
      'Uso: applicazione topica cosmetica sulle gambe',
      'Offerta 2 confezioni a €49,99 (anziché €98,00)',
      'Spedizione espressa e contrassegno',
    ],
    specifications: {
      Format: 'Cosmetic Leg Massage Cream',
      'Pack Offer': '2 packs for €49.99 (Ref. €98.00)',
      Shipping: 'Express shipping in Italy (per retailer)',
      'Payment Method': 'Cash on delivery (Pagamento alla consegna)',
    },
    images: [
      {
        url: 'https://link.offerte2019.site/landing/htf/varicolift_2x49/2/htf_image_62885be48f90435c37f21ab94727d326/piperina-prodotto2.png',
        alt: 'VaricoLift – Crema cosmetica naturale per il benessere delle gambe (offerta 2 confezioni)',
        source: 'Retailer landing page',
      },
      {
        url: BODY_SPA_IMG,
        alt: 'Rituale cosmetico botanico per la cura e il massaggio quotidiano di pelle e gambe',
        source: 'Shop the World Editorial Studio Visual',
      },
      {
        url: 'https://link.offerte2019.site/landing/htf/varicolift_2x49/2/htf_image_62885be48f90435c37f21ab94727d326/piperina-woman.png',
        alt: 'Applicazione VaricoLift crema cosmetica gambe',
        source: 'Retailer landing page',
      },
    ],
    videos: [],
    pricing: {
      current: 49.99,
      previous: 98.0,
      currency: 'EUR',
      discountPercentage: 49,
    },
    retailer: {
      name: 'VaricoLift Italia (Rivenditore Esterno)',
      url: 'https://link.offerte2019.site',
    },
    affiliateUrl:
      'https://link.offerte2019.site/affiliateproject/tracker/click/?pub_id=162d18156abe&land_id=8321',
    canonicalSourceUrl:
      'https://link.offerte2019.site/landing/htf/varicolift_2x49/2/?ref=162d18156abe',
    reviews: [],
    availability: 'In stock at retailer (2-pack promo, express shipping)',
    shippingInformation: 'Spedizione espressa in Italia con pagamento alla consegna.',
    returnInformation:
      'Verificare i termini di reso e recesso direttamente sulla pagina del rivenditore.',
    tags: ['varicolift', 'crema-gambe', 'gambe-leggere', 'cosmetico-naturale', '2x1', 'italia'],
    isFeatured: false,
    isNew: true,
    isDemo: false,
    popularityScore: 84,
    priceUpdatedAt: '2026-12-17T09:15:00Z',
    dataSourceNote:
      'Prezzo 2×€49,99 (-49%) verificato il 17 dicembre 2026 sulla landing page del rivenditore.',
    affiliateDisclosureConfirmed: true,
    seo: {
      metaTitle: 'VaricoLift Crema Gambe Naturale 2×€49,99 (-49%) | Shop the World',
      metaDescription:
        'Scopri VaricoLift crema cosmetica per il benessere delle gambe: offerta 2 confezioni a €49,99 con spedizione espressa e pagamento alla consegna.',
      keywords: ['varicolift crema', 'crema gambe 2x49', 'varicolift italia'],
    },
    status: 'published',
    createdAt: '2026-12-17T09:15:00Z',
    updatedAt: '2026-12-17T09:15:00Z',
  },

  {
    id: 'prod-it-cerviless-pro-8549',
    slug: 'cerviless-pro-emulgel-massaggio-arnica-montana-2-flaconi-italia',
    title: 'Cerviless Pro – Emulgel Massaggiante con Arnica Montana per Zona Cervicale (2 Flaconi)',
    originalTitle: 'Cerviless Pro - Emulgel Naturale',
    sourceLanguage: 'it',
    country: { name: 'Italy', slug: 'italy', isoCode: 'IT' },
    category: { name: 'Health & Wellness', slug: 'health-wellness' },
    subcategory: 'Muscle & Neck Recovery Gels',
    productType: 'Soothing Massage Emulgel',
    shortDescription:
      'Cruelty-free massage emulgel formulated with alpine Arnica montana for neck and shoulder comfort — 2 bottles for €49.99 in Italy with cash on delivery.',
    description:
      'Rigidità al collo e tensioni nella zona cervicale dopo ore alla scrivania o sbalzi termici traggono beneficio da un massaggio locale mirato. Cerviless Pro è un emulgel massaggiante formulato con estratto di *Arnica montana*, pianta alpina tradizionalmente impiegata nei preparati lenitivi per muscoli e articolazioni.\n\nLa texture in emulgel si applica direttamente su collo e spalle, si assorbe rapidamente senza ungere e lascia una piacevole sensazione di comfort. L’offerta italiana comprende 2 flaconi a €49,99 con pagamento alla consegna e formula dichiarata non testata sugli animali.',
    editorialSections: {
      shortSummary:
        'Emulgel massaggiante all’Arnica montana per il sollievo cosmetico di collo e zona cervicale, senza effetto unto — offerta 2 flaconi a €49,99 con pagamento alla consegna.',
      howItCanBeUsed:
        'Applicare una piccola quantità di emulgel direttamente sulla zona cervicale o su spalle e schiena e massaggiare a fondo fino a completo assorbimento. Lavare le mani dopo l’uso.',
      whoItIsSuitableFor:
        'Indicato per chi accusa rigidità cervicale da postura, lavoro al computer o attività sportiva e preferisce un emulgel leggero all’arnica rispetto alle pomate untuose.',
      whatMakesOfferInteresting:
        'La promozione include 2 flaconi di Cerviless Pro a €49,99 complessivi (circa €25 a flacone), senza obbligo di acquisto alla compilazione del modulo e con pagamento al corriere.',
      buyingConsiderations:
        'Emulgel cosmetico per uso esterno esclusivamente su cute integra: evitare occhi, mucose e ferite aperte. In caso di dolore cervicale persistente, trauma o formicolio agli arti, consultare un medico.',
      merchantDeliveryNotes:
        'Conferma telefonica e pagamento alla consegna in Italia.',
    },
    benefits: [
      'Formulato con Arnica montana di montagna per massaggi lenitivi su collo e spalle',
      'Texture in emulgel a rapido assorbimento, nessuna sensazione di unto',
      'Dichiarato non testato sugli animali dal rivenditore',
      'Offerta doppia: 2 flaconi a €49,99 con pagamento alla consegna',
    ],
    features: [
      'Principio attivo botanico: Arnica Montana',
      'Formato: emulgel massaggiante ad assorbimento rapido',
      'Promozione: 2 flaconi a €49,99',
      'Pagamento alla consegna',
    ],
    specifications: {
      Format: 'Massage Emulgel (Emulgel massaggiante)',
      'Key Botanical': 'Arnica montana',
      'Pack Offer': '2 bottles for €49.99',
      'Animal Testing': 'Not tested on animals (per retailer)',
    },
    images: [
      {
        url: 'https://offerte2019.store/landing/ntm/cervilesspro/4/wp-content/uploads/2022/09/ketobrucia-1.png',
        alt: 'Cerviless Pro – Flacone emulgel massaggiante all’Arnica montana (offerta 2×1)',
        source: 'Retailer landing page',
      },
      {
        url: ARNICA_RECOVERY_IMG,
        alt: 'Fiori gialli alpini di Arnica montana e balsamo lenitivo da massaggio su ardesia',
        source: 'Shop the World Editorial Studio Visual',
      },
      {
        url: 'https://offerte2019.store/landing/ntm/cervilesspro/4/wp-content/uploads/2022/09/PRODUCT.png',
        alt: 'Confezione Cerviless Pro offerta 2 flaconi',
        source: 'Retailer landing page',
      },
    ],
    videos: [],
    pricing: {
      current: 49.99,
      previous: null,
      currency: 'EUR',
    },
    retailer: {
      name: 'Cerviless Pro Italia (Rivenditore Esterno)',
      url: 'https://offerte2019.store',
    },
    affiliateUrl:
      'https://offerte2019.store/affiliateproject/tracker/click/?pub_id=162d18156abe&land_id=8549',
    canonicalSourceUrl: 'https://offerte2019.store/landing/ntm/cervilesspro/4/?ref=162d18156abe',
    reviews: [],
    availability: 'In stock at retailer (2-bottle offer, cash on delivery)',
    shippingInformation: 'Spedizione in Italia con pagamento alla consegna.',
    returnInformation:
      'Verificare i termini di recesso direttamente sulla pagina del rivenditore.',
    tags: ['cerviless-pro', 'arnica-montana', 'cervicale', 'emulgel', 'massaggio', '2x1', 'italia'],
    isFeatured: true,
    isNew: true,
    isDemo: false,
    popularityScore: 90,
    priceUpdatedAt: '2026-12-17T09:15:00Z',
    dataSourceNote:
      'Prezzo 2 flaconi €49,99 e componente Arnica montana verificati il 17 dicembre 2026.',
    affiliateDisclosureConfirmed: true,
    seo: {
      metaTitle: 'Cerviless Pro Emulgel Arnica Montana 2 Flaconi €49,99 | Shop the World',
      metaDescription:
        'Scopri Cerviless Pro, emulgel massaggiante con Arnica montana per collo e zona cervicale: 2 flaconi a €49,99 con pagamento alla consegna.',
      keywords: ['cerviless pro', 'emulgel arnica montana cervicale', 'cerviless pro 2 flaconi'],
    },
    status: 'published',
    createdAt: '2026-12-17T09:15:00Z',
    updatedAt: '2026-12-17T09:15:00Z',
  },

  {
    id: 'prod-it-caldelixir-11431',
    slug: 'caldelixir-crema-riscaldante-arnica-artiglio-diavolo-articolazioni-2x1-italia',
    title:
      'Caldelixir – Crema Riscaldante con Arnica Montana e Harpagophytum (Artiglio del Diavolo) 2×1',
    originalTitle: 'Caldelixir',
    sourceLanguage: 'it',
    country: { name: 'Italy', slug: 'italy', isoCode: 'IT' },
    category: { name: 'Health & Wellness', slug: 'health-wellness' },
    subcategory: 'Joint & Muscle Warming Creams',
    productType: 'Warming Massage Cream',
    shortDescription:
      'Warming botanical massage cream with Harpagophytum procumbens (devil’s claw) and Arnica montana flower water for joint comfort — 2-for-1 at €49.00 with free 24/48h shipping.',
    description:
      'La rigidità mattutina di articolazioni e muscoli beneficia spesso di un massaggio che unisca calore dolce ed estratti botanici lenitivi. Caldelixir è una crema topica a effetto riscaldante che combina estratto di radice di *Harpagophytum procumbens* (Artiglio del Diavolo) e acqua di fiori di *Arnica montana*.\n\nProposta in Italia con offerta speciale 2×1 a €49,00 anziché €130,00 (-62%), include spedizione gratuita 24/48 ore, pagamento al corriere alla consegna e assistenza clienti 7 giorni su 7.',
    editorialSections: {
      shortSummary:
        'Crema da massaggio ad effetto riscaldante con Artiglio del Diavolo e Arnica montana per articolazioni e muscoli — offerta 2×1 a €49,00 con spedizione gratuita 24/48h.',
      howItCanBeUsed:
        'Applicare sulle articolazioni o fasce muscolari interessate e massaggiare delicatamente fino ad assorbimento per favorire una piacevole sensazione riscaldante locale.',
      whoItIsSuitableFor:
        'Pensata per adulti e anziani che avvertono rigidità articolare o muscolare e cercano una crema riscaldante botanica facile da massaggiare ogni giorno.',
      whatMakesOfferInteresting:
        'La promozione 2×1 permette di ricevere due confezioni a €49,00 invece di €130,00 (-62%) con spedizione gratuita in 24/48 ore e pagamento alla consegna.',
      buyingConsiderations:
        'Crema cosmetica riscaldante per uso esterno esclusivamente su pelle integra: lavare le mani dopo l’applicazione ed evitare il contatto con occhi e mucose. Non sostituisce cure mediche o fisioterapiche.',
      merchantDeliveryNotes:
        'Spedizione gratuita 24/48 ore in Italia, pagamento alla consegna e supporto post-vendita 7 giorni su 7.',
    },
    benefits: [
      'Sinergia di Artiglio del Diavolo (Harpagophytum) e acqua di fiori di Arnica montana',
      'Piacevole effetto riscaldante ideale per massaggi su articolazioni e muscoli',
      'Offerta 2×1: due confezioni a €49,00 invece di €130,00 (-62%)',
      'Spedizione gratuita 24/48h e pagamento alla consegna in Italia',
    ],
    features: [
      'Ingredienti chiave: Harpagophytum procumbens e Arnica montana',
      'Effetto riscaldante locale per massaggio articolare',
      'Promozione 2 al prezzo di 1 (€49,00)',
      'Spedizione gratuita 24/48h + assistenza 7 giorni su 7',
    ],
    specifications: {
      Format: 'Warming Massage Cream',
      'Key Botanicals': 'Harpagophytum procumbens (Devil’s Claw), Arnica montana Flower Water',
      'Pack Offer': '2 × 1 (€49.00 total)',
      Shipping: 'Free 24/48h shipping in Italy',
    },
    images: [
      {
        url: 'https://offerte2019.club/landing/ntm/caldelixir/5/wp-content/uploads/2023/03/img-1.png',
        alt: 'Caldelixir – Crema riscaldante con Arnica montana e Artiglio del Diavolo',
        source: 'Retailer landing page',
      },
      {
        url: ARNICA_RECOVERY_IMG,
        alt: 'Fiori alpini di Arnica montana con balsamo naturale e asciugamano caldo',
        source: 'Shop the World Editorial Studio Visual',
      },
      {
        url: 'https://offerte2019.club/landing/ntm/caldelixir/5/wp-content/uploads/2023/03/img-2.png',
        alt: 'Formula botanica riscaldante Caldelixir',
        source: 'Retailer landing page',
      },
      {
        url: 'https://offerte2019.club/landing/ntm/caldelixir/5/wp-content/uploads/elementor/thumbs/applicare.png',
        alt: 'Applicazione locale Caldelixir con massaggio delicato',
        source: 'Retailer landing page',
      },
    ],
    videos: [],
    pricing: {
      current: 49.0,
      previous: 130.0,
      currency: 'EUR',
      discountPercentage: 62,
    },
    retailer: {
      name: 'Caldelixir Italia (Rivenditore Esterno)',
      url: 'https://offerte2019.club',
    },
    affiliateUrl:
      'https://offerte2019.club/affiliateproject/tracker/click/?pub_id=162d18156abe&land_id=11431',
    canonicalSourceUrl: 'https://offerte2019.club/landing/ntm/caldelixir/5/?ref=162d18156abe',
    reviews: [],
    availability: 'In stock at retailer (2×1 offer, free 24/48h shipping)',
    shippingInformation: 'Spedizione gratuita 24/48 ore in Italia con pagamento alla consegna.',
    returnInformation:
      'Consultare i termini contrattuali sulla pagina esterna del rivenditore.',
    tags: ['caldelixir', 'crema-riscaldante', 'artiglio-del-diavolo', 'arnica', 'articolazioni', '2x1', 'italia'],
    isFeatured: false,
    isNew: true,
    isDemo: false,
    popularityScore: 89,
    priceUpdatedAt: '2026-12-17T09:15:00Z',
    dataSourceNote:
      'Offerta 2×1 a €49 (vs €130) e ingredienti verificati il 17 dicembre 2026.',
    affiliateDisclosureConfirmed: true,
    seo: {
      metaTitle: 'Caldelixir Crema Riscaldante Arnica e Artiglio del Diavolo 2×1 €49 | Shop the World',
      metaDescription:
        'Scopri Caldelixir crema riscaldante con Harpagophytum procumbens e Arnica montana: offerta 2×1 a €49 con spedizione gratuita 24/48 ore.',
      keywords: ['caldelixir', 'crema riscaldante arnica artiglio del diavolo', 'caldelixir 2x1'],
    },
    status: 'published',
    createdAt: '2026-12-17T09:15:00Z',
    updatedAt: '2026-12-17T09:15:00Z',
  },

  {
    id: 'prod-it-brufocare-11428',
    slug: 'brufocare-crema-viso-pelli-impure-acido-azelaico-salicilico-caolino-2x1-italia',
    title:
      'Brufocare – Crema Viso Purificante con Acido Azelaico, Acido Salicilico, Caolino e Vitamine A/B3 (2×1)',
    originalTitle: 'Brufocare',
    sourceLanguage: 'it',
    country: { name: 'Italy', slug: 'italy', isoCode: 'IT' },
    category: { name: 'Beauty & Personal Care', slug: 'beauty-personal-care' },
    subcategory: 'Facial Skincare & Blemish Care',
    productType: 'Purifying Facial Cream',
    shortDescription:
      'Matte-finish purifying facial cream with vitamins A & B3, azelaic acid, salicylic acid, and kaolin clay for blemish-prone skin — 2-for-1 at €49.00 with free 24/48h shipping.',
    description:
      'Eccesso di sebo, pori dilatati e imperfezioni cutanee richiedono una crema viso leggera capace di purificare senza appesantire o lucidare la pelle. Brufocare associa cinque attivi mirati per la skincare delle pelli miste e a tendenza acneica: acido azelaico, acido salicilico esfoliante delicato, argilla bianca (caolino) assorbente, vitamina A e vitamina B3 (niacinamide).\n\nLa consistenza fresca e non untuosa aiuta a opacizzare e mantenere i pori puliti ogni giorno. In Italia è proposta nella promozione 2×1 a €49,00 invece di €130,00 (-62%), con spedizione gratuita 24/48 ore e pagamento alla consegna.',
    editorialSections: {
      shortSummary:
        'Crema viso cosmetica sebo-normalizzante con acido azelaico, acido salicilico, caolino, vitamina A e B3 — offerta 2×1 a €49,00 con spedizione gratuita 24/48h.',
      howItCanBeUsed:
        'Applicare una quantità moderata sulla pelle del viso pulita e asciutta, evitando il contorno occhi, e massaggiare fino a completo assorbimento.',
      whoItIsSuitableFor:
        'Adatta ad adolescenti e adulti con pelle mista, lucida o soggetta a punti neri e imperfezioni che cercano una crema opacizzante a rapido assorbimento.',
      whatMakesOfferInteresting:
        'Include 2 confezioni al prezzo di 1 (€49,00 invece di €130,00, -62%) con spedizione gratuita in 24/48 ore e assistenza 7 giorni su 7.',
      buyingConsiderations:
        'Prodotto cosmetico ad uso esterno contenente acido salicilico e vitamina A: applicare protezione solare di giorno durante l’uso ed evitare su cute lesa o in gravidanza senza consiglio medico. Per acne severa rivolgersi al dermatologo.',
      merchantDeliveryNotes:
        'Spedizione gratuita 24/48 ore in Italia con pagamento alla consegna e assistenza dedicata.',
    },
    benefits: [
      '5 attivi cosmetici mirati: Vitamina A, Vitamina B3, Acido Azelaico, Acido Salicilico e Caolino',
      'Aiuta a purificare i pori, assorbire il sebo in eccesso e ridurre l’effetto lucido',
      'Texture leggera e fresca che si assorbe rapidamente senza ungere',
      'Offerta 2×1 a €49,00 con spedizione gratuita 24/48 ore e contrassegno',
    ],
    features: [
      'Attivi principali: Acido Azelaico, Acido Salicilico, Caolino, Vitamina A, Vitamina B3',
      'Effetto purificante e opacizzante per pelli impure',
      'Promozione 2 al prezzo di 1 (€49,00)',
      'Spedizione gratuita 24/48h in Italia',
    ],
    specifications: {
      Format: 'Purifying Facial Cream (Non-greasy matte finish)',
      'Key Actives': 'Azelaic Acid, Salicylic Acid, Kaolin, Vitamin A, Vitamin B3',
      'Pack Offer': '2 × 1 (€49.00 total)',
      Shipping: 'Free 24/48h shipping in Italy',
    },
    images: [
      {
        url: 'https://link.offerte2019.store/landing/htf/brufocare_2x49/6/wp-content/uploads/2023/03/img-1.png',
        alt: 'Brufocare – Crema viso purificante con acido azelaico, salicilico e caolino',
        source: 'Retailer landing page',
      },
      {
        url: FACIAL_SKINCARE_IMG,
        alt: 'Routine skincare viso quotidiana su superficie in pietra naturale chiara',
        source: 'Shop the World Editorial Studio Visual',
      },
      {
        url: 'https://link.offerte2019.store/landing/htf/brufocare_2x49/6/wp-content/uploads/2023/03/img-2.png',
        alt: 'Confezione crema Brufocare offerta 2x1',
        source: 'Retailer landing page',
      },
    ],
    videos: [],
    pricing: {
      current: 49.0,
      previous: 130.0,
      currency: 'EUR',
      discountPercentage: 62,
    },
    retailer: {
      name: 'Brufocare Italia (Rivenditore Esterno)',
      url: 'https://link.offerte2019.store',
    },
    affiliateUrl:
      'https://link.offerte2019.store/affiliateproject/tracker/click/?pub_id=162d18156abe&land_id=11428',
    canonicalSourceUrl:
      'https://link.offerte2019.store/landing/htf/brufocare_2x49/6/?ref=162d18156abe',
    reviews: [],
    availability: 'In stock at retailer (2×1 offer, free 24/48h shipping)',
    shippingInformation: 'Spedizione gratuita 24/48 ore in Italia con pagamento alla consegna.',
    returnInformation:
      'Consultare termini e condizioni di vendita sulla pagina del rivenditore.',
    tags: ['brufocare', 'crema-viso', 'acido-salicilico', 'acido-azelaico', 'caolino', '2x1', 'italia'],
    isFeatured: false,
    isNew: true,
    isDemo: false,
    popularityScore: 88,
    priceUpdatedAt: '2026-12-17T09:15:00Z',
    dataSourceNote:
      'Offerta 2×1 a €49 (vs €130) e lista attivi verificati il 17 dicembre 2026.',
    affiliateDisclosureConfirmed: true,
    seo: {
      metaTitle: 'Brufocare Crema Viso Purificante Azelaico e Salicilico 2×1 €49 | Shop the World',
      metaDescription:
        'Scopri Brufocare crema viso con acido azelaico, acido salicilico, caolino e vitamine A/B3: offerta 2×1 a €49 con spedizione gratuita 24/48 ore.',
      keywords: ['brufocare crema', 'crema acido azelaico salicilico', 'brufocare 2x1'],
    },
    status: 'published',
    createdAt: '2026-12-17T09:15:00Z',
    updatedAt: '2026-12-17T09:15:00Z',
  },

  {
    id: 'prod-it-camoactive-11425',
    slug: 'camoactive-emulgel-lenitivo-idratante-pelle-secca-ananas-agrumi-2x1-italia',
    title:
      'Camoactive – Emulgel Cosmetico Lenitivo e Idratante con Ananas, Agrumi Amari e Caffeina (2×1)',
    originalTitle: 'Camoactive',
    sourceLanguage: 'it',
    country: { name: 'Italy', slug: 'italy', isoCode: 'IT' },
    category: { name: 'Beauty & Personal Care', slug: 'beauty-personal-care' },
    subcategory: 'Soothing Body & Skin Emulgels',
    productType: 'Soothing Body Emulgel',
    shortDescription:
      'Light, fast-absorbing soothing and moisturizing body emulgel formulated with pineapple extract, bitter citrus extract, and caffeine for dry, flaky skin — 2-for-1 at €49.00.',
    description:
      'Pelle molto secca, arrossata o soggetta a desquamazione richiede un supporto idratante frequente dalla consistenza leggera che non lasci residui sui tessuti. Camoactive è un emulgel cosmetico lenitivo che combina estratti di ananas e agrumi amari con caffeina, studiato per idratare, ammorbidire e migliorare la texture della pelle sensibilizzata.\n\nSi assorbe rapidamente senza ungere ed è indicato per l’applicazione quotidiana. La promozione italiana 2×1 propone due confezioni a €49,00 invece di €130,00 (-62%), con spedizione gratuita 24/48 ore e pagamento alla consegna.',
    editorialSections: {
      shortSummary:
        'Emulgel cosmetico fresco e idratante con estratto di ananas, agrumi amari e caffeina per pelli secche o soggette a desquamazione — 2 confezioni a €49,00 con spedizione gratis.',
      howItCanBeUsed:
        'Applicare sulle zone cutanee interessate da secchezza o desquamazione e massaggiare delicatamente fino al completo assorbimento, senza risciacquare.',
      whoItIsSuitableFor:
        'Pensato per adulti che cercano un emulgel cosmetico quotidiano idratante e rinfrescante per ammorbidire la pelle secca e proteggere la barriera cutanea.',
      whatMakesOfferInteresting:
        'L’offerta 2×1 comprende due confezioni al prezzo di una (€49,00 invece di €130,00, -62%) con spedizione gratuita in 24/48 ore e pagamento alla consegna.',
      buyingConsiderations:
        'Emulgel cosmetico ad azione idratante e lenitiva superficiale: non è un farmaco dermatologico e non sostituisce le terapie prescritte dal medico per psoriasi o dermatiti croniche. Evitare l’uso su cute aperta o infetta.',
      merchantDeliveryNotes:
        'Spedizione gratuita 24/48 ore in Italia, pagamento alla consegna e assistenza 7 giorni su 7.',
    },
    benefits: [
      'Emulgel lenitivo e idratante con estratto di ananas, agrumi amari e caffeina',
      'Consistenza fresca e leggera che non lascia residui untuosi sugli abiti',
      'Aiuta a ridurre la sensazione di secchezza e ammorbidire la superficie cutanea',
      'Offerta 2×1 a €49,00 con spedizione gratuita 24/48 ore e contrassegno',
    ],
    features: [
      'Ingredienti chiave: Estratto di Ananas, Agrumi Amari, Caffeina',
      'Texture emulgel ad assorbimento rapido',
      'Promozione 2 al prezzo di 1 (€49,00)',
      'Spedizione gratuita 24/48h in Italia',
    ],
    specifications: {
      Format: 'Moisturizing & Soothing Emulgel',
      'Key Actives': 'Pineapple Extract, Bitter Citrus Extract, Caffeine',
      'Pack Offer': '2 × 1 (€49.00 total)',
      Shipping: 'Free 24/48h shipping in Italy',
    },
    images: [
      {
        url: 'https://link.offerte2019.network/landing/ntm/camoactive/4/wp-content/uploads/2023/03/img-1.png',
        alt: 'Camoactive – Emulgel cosmetico lenitivo e idratante con estratti naturali',
        source: 'Retailer landing page',
      },
      {
        url: BODY_SPA_IMG,
        alt: 'Emulsione lenitiva ed estratti freschi di agrumi amari e ananas su pietra naturale',
        source: 'Shop the World Editorial Studio Visual',
      },
      {
        url: 'https://link.offerte2019.network/landing/ntm/camoactive/4/wp-content/uploads/2023/03/img-2.png',
        alt: 'Confezione emulgel Camoactive offerta 2x1',
        source: 'Retailer landing page',
      },
    ],
    videos: [],
    pricing: {
      current: 49.0,
      previous: 130.0,
      currency: 'EUR',
      discountPercentage: 62,
    },
    retailer: {
      name: 'Camoactive Italia (Rivenditore Esterno)',
      url: 'https://link.offerte2019.network',
    },
    affiliateUrl:
      'https://link.offerte2019.network/affiliateproject/tracker/click/?pub_id=162d18156abe&land_id=11425',
    canonicalSourceUrl:
      'https://link.offerte2019.network/landing/ntm/camoactive/4/?ref=162d18156abe',
    reviews: [],
    availability: 'In stock at retailer (2×1 offer, free 24/48h shipping)',
    shippingInformation: 'Spedizione gratuita 24/48 ore in Italia con pagamento alla consegna.',
    returnInformation:
      'Consultare termini e condizioni di vendita sulla pagina del rivenditore.',
    tags: ['camoactive', 'emulgel', 'idratante', 'lenitivo', 'pelle-secca', '2x1', 'italia'],
    isFeatured: false,
    isNew: true,
    isDemo: false,
    popularityScore: 86,
    priceUpdatedAt: '2026-12-17T09:15:00Z',
    dataSourceNote:
      'Offerta 2×1 a €49 (vs €130) e ingredienti verificati il 17 dicembre 2026.',
    affiliateDisclosureConfirmed: true,
    seo: {
      metaTitle: 'Camoactive Emulgel Lenitivo e Idratante 2×1 €49 | Shop the World',
      metaDescription:
        'Scopri Camoactive emulgel lenitivo con estratto di ananas, agrumi amari e caffeina per pelli secche: offerta 2×1 a €49 con spedizione gratuita 24/48 ore.',
      keywords: ['camoactive emulgel', 'emulgel idratante pelle secca', 'camoactive 2x1'],
    },
    status: 'published',
    createdAt: '2026-12-17T09:15:00Z',
    updatedAt: '2026-12-17T09:15:00Z',
  },
];
