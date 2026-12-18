import { Product } from '../types/catalog';

const ALOE_LEG_COOLING_IMG = '/src/assets/images/aloe_leg_cooling_botanicals_1797592406322.jpg';
const PLATINUM_ANTIAGE_IMG = '/src/assets/images/platinum_luxury_antiage_cream_1797592401384.jpg';
const GOLD_ROSE_MASK_IMG = '/src/assets/images/gold_peeloff_rose_mask_ritual_1797592404244.jpg';
const NIGHTTIME_ALOE_IMG = '/src/assets/images/nighttime_aloe_herbal_tea_1797592405990.jpg';
const CITRUS_WELLNESS_IMG = '/src/assets/images/citrus_limo_guar_wellness_kit_1797592405287.jpg';
const BODY_SPA_IMG = '/src/assets/images/body_firming_spa_botanicals_1797527923519.jpg';
const FACIAL_SKINCARE_IMG = '/src/assets/images/hyaluronic_skincare_ritual_1797527924344.jpg';
const METABOLIC_TEA_IMG = '/src/assets/images/metabolic_botanical_tea_kit_1797527925098.jpg';

/**
 * Third curated batch of live affiliate offers for Italy (IT).
 * Every affiliateUrl is preserved verbatim with original tracking parameters.
 * No duplicate products from Batch 1 or Batch 2 are included.
 */
export const ITALY_AFFILIATE_PRODUCTS_BATCH_3: Product[] = [
  {
    id: 'prod-it-aloven-mH5g5T',
    slug: 'aloven-crema-gambe-aloe-vera-diosmina-ippocastano-100ml-italia',
    title:
      'Aloven – Crema Cosmetica Gambe 100 ml con Aloe Vera, Diosmina, Ippocastano e Mentolo',
    originalTitle: 'Aloven – Vene Varicose',
    sourceLanguage: 'it',
    country: { name: 'Italy', slug: 'italy', isoCode: 'IT' },
    category: { name: 'Beauty & Personal Care', slug: 'beauty-personal-care' },
    subcategory: 'Body & Leg Cosmetics',
    productType: 'Soothing Leg Cream',
    shortDescription:
      '100 ml topical cooling leg cream combining pure aloe vera, diosmin, horse chestnut, centella asiatica, chamomile, and menthol — €49.90 (-42%) with free shipping in Italy.',
    description:
      'Lunghe giornate in piedi, viaggi o caldo estivo possono lasciare caviglie e polpacci appesantiti a fine giornata. Aloven nasce per trasformare il massaggio serale in un momento di sollievo cosmetico immediato grazie a un tubo pratico da 100 ml dalla texture leggera, fresca e a rapido assorbimento che non macchia e non unge.\n\nLa sua formula combina estratto puro di aloe vera, diosmina, ippocastano, centella asiatica, camomilla lenitiva e mentolo rinfrescante: una sinergia studiata per accompagnare il massaggio dal basso verso l’alto donando alla pelle una piacevole sensazione di leggerezza e tonicità. Con l’offerta italiana a €49,90 anziché €85,90 (-42%) hai anche la comodità della spedizione gratuita e del pagamento diretto alla consegna.',
    editorialSections: {
      shortSummary:
        'Crema cosmetica rinfrescante da 100 ml per il massaggio quotidiano di gambe e caviglie con aloe vera, diosmina, ippocastano, centella, camomilla e mentolo a €49,90.',
      howItCanBeUsed:
        'Applicare una noce di crema su pelle pulita e asciutta della zona interessata, massaggiando delicatamente con movimenti circolari dal basso verso l’alto fino a completo assorbimento.',
      whoItIsSuitableFor:
        'Indicata per adulti che avvertono sensazione di pesantezza alle gambe a fine giornata lavorativa o durante i mesi caldi e cercano una formula lenitiva non untuosa.',
      whatMakesOfferInteresting:
        'Offerta promozionale italiana a €49,90 anziché €85,90 (-42%) con spedizione gratuita e pagamento alla consegna.',
      buyingConsiderations:
        'Cosmetico per uso esterno esclusivamente su pelle integra: evitare il contatto con occhi, mucose o cute lesa. Non sostituisce visite flebologiche o trattamenti medici in caso di disturbi vascolari diagnosticati.',
      merchantDeliveryNotes:
        'Ordine diretto tramite modulo del rivenditore con spedizione gratuita in Italia e pagamento alla consegna.',
    },
    benefits: [
      'Formula botanica e rinfrescante con aloe vera, diosmina, ippocastano, centella asiatica, camomilla e mentolo',
      'Texture leggera ad assorbimento rapido senza ungere la pelle o gli abiti',
      'Effetto fresco immediato studiato per il massaggio dal basso verso l’alto',
      'Promozione attiva a €49,90 invece di €85,90 (-42%) con spedizione gratuita',
    ],
    features: [
      'Formato: Tubo cosmetico da 100 ml',
      'Attivi caratterizzanti: Aloe Vera, Diosmina, Ippocastano, Centella Asiatica, Camomilla, Mentolo',
      'Applicazione topica quotidiana su gambe e caviglie',
      'Spedizione gratuita in Italia con pagamento alla consegna',
    ],
    specifications: {
      Format: '100 ml Topical Leg Cream Tube',
      'Key Botanicals & Actives':
        'Aloe Vera, Diosmin, Horse Chestnut (Ippocastano), Centella Asiatica, Chamomile, Menthol',
      Application: 'External massage from ankles upward until absorbed',
      'Offer Price': '€49.90 (vs €85.90, −42%)',
      Shipping: 'Free shipping in Italy (per retailer)',
    },
    images: [
      {
        url: 'https://landings.flamyfox.com/wp-content/uploads/2025/11/20251023094641qoT3j.png',
        alt: 'Aloven – Tubo crema cosmetica gambe 100 ml con estratto di Aloe Vera',
        width: 447,
        height: 559,
        source: 'Retailer landing page',
      },
      {
        url: ALOE_LEG_COOLING_IMG,
        alt: 'Rituale lenitivo gambe con foglie di aloe vera fresca, ippocastano e camomilla su pietra naturale',
        width: 1200,
        height: 896,
        source: 'Shop the World Editorial Studio',
      },
      {
        url: BODY_SPA_IMG,
        alt: 'Composizione spa mediterranea per il massaggio quotidiano e la tonicità della pelle',
        width: 1200,
        height: 896,
        source: 'Shop the World Editorial Studio',
      },
    ],
    videos: [],
    pricing: {
      current: 49.9,
      previous: 85.9,
      currency: 'EUR',
      discountPercentage: 42,
    },
    retailer: {
      name: 'Aloven Italia (Rivenditore Esterno)',
      url: 'https://offerpromo.shop',
    },
    affiliateUrl:
      'https://offerpromo.shop/offer/?offer=mH5g5TUfqhVZR9lSBYJkXp2IZQuO1XQVakvaT4LjWH&pub=RTVeJEqyiNQMXXAz&form=uCNwAZEVp6ANs30Po7nH1Jr8EBoVYP6XfpLROr4cDl721xV47MQ&landing=qVAV97ebwJvn',
    canonicalSourceUrl: 'https://offerpromo.shop/offer/?offer=mH5g5TUfqhVZR9lSBYJkXp2IZQuO1XQVakvaT4LjWH',
    reviews: [],
    availability: 'In stock at retailer (42% discount with free shipping in Italy)',
    shippingInformation:
      'Spedizione gratuita in Italia indicata sul modulo d’ordine del rivenditore esterno.',
    returnInformation:
      'Consultare le condizioni di reso e diritto di recesso sulla pagina del rivenditore prima dell’ordine.',
    tags: ['aloven', 'aloe-vera', 'diosmina', 'ippocastano', 'crema-gambe', 'italia'],
    isFeatured: false,
    isNew: true,
    isDemo: false,
    popularityScore: 88,
    priceUpdatedAt: '2026-12-18T11:00:00Z',
    dataSourceNote:
      'Prezzo €49,90 (-42% su €85,90), formato 100 ml e lista attivi verificati sulla landing del rivenditore il 18 dicembre 2026.',
    affiliateDisclosureConfirmed: true,
    seo: {
      metaTitle: 'Aloven Crema Gambe 100 ml Aloe e Diosmina €49,90 | Shop the World',
      metaDescription:
        'Scopri Aloven crema gambe 100 ml con aloe vera, diosmina, ippocastano, centella e mentolo: offerta €49,90 (-42%) con spedizione gratuita in Italia.',
      keywords: ['aloven crema gambe', 'crema aloe vera ippocastano', 'gambe leggere italia'],
    },
    status: 'published',
    createdAt: '2026-12-18T11:00:00Z',
    updatedAt: '2026-12-18T11:00:00Z',
  },

  {
    id: 'prod-it-varicos-IAnY12',
    slug: 'varicos-naturalbiozen-crema-gambe-ippocastano-centella-2x1-italia',
    title:
      'Varicos (NaturalBioZen) – Crema Lenitiva Gambe con Ippocastano, Centella e Camomilla (2×1)',
    originalTitle: 'Varicos – Promo 2×1',
    sourceLanguage: 'it',
    country: { name: 'Italy', slug: 'italy', isoCode: 'IT' },
    category: { name: 'Beauty & Personal Care', slug: 'beauty-personal-care' },
    subcategory: 'Body & Leg Cosmetics',
    productType: 'Leg Care Cream (2×1 Offer)',
    shortDescription:
      '2-for-1 (2 × 100 ml) Italian cosmetic leg cream formulated with chamomile, horse chestnut, centella asiatica, and aloe vera — €49.90 (-53%) vs €105.00.',
    description:
      'Prendersi cura delle gambe affaticate con costanza fa davvero la differenza per ritrovare comfort e morbidezza cutanea a fine giornata. Varicos (linea NaturalBioZen) è una crema cosmetica in tubo da 100 ml studiata appositamente per il massaggio quotidiano di caviglie e polpacci, con una consistenza vellutata che penetra in pochi istanti senza lasciare aloni.\n\nLa composizione unisce estratti botanici di camomilla, ippocastano, centella asiatica e aloe vera, selezionati per lenire la pelle e sostenere il tono superficiale attraverso un gesto semplice mattina e sera. Grazie alla promozione italiana 2×1 ricevi due tubi completi da 100 ml (200 ml totali) a €49,90 invece di €105,00 (-53%), garantendoti una scorta duratura a metà prezzo.',
    editorialSections: {
      shortSummary:
        'Promozione 2×1 (due tubi da 100 ml) della crema cosmetica Varicos con ippocastano, centella asiatica, camomilla e aloe vera a €49,90.',
      howItCanBeUsed:
        'Massaggiare sulle gambe dal basso verso l’alto una o due volte al giorno fino a completo assorbimento, insistendo su caviglie e polpacci dopo lunghe ore in piedi.',
      whoItIsSuitableFor:
        'Ideale per chi lavora in piedi o seduto a lungo e cerca una scorta doppia in formato 2×1 per un massaggio quotidiano delicato.',
      whatMakesOfferInteresting:
        'Il pacchetto 2×1 fornisce due tubi completi da 100 ml a €49,90 anziché €105,00 (-53%).',
      buyingConsiderations:
        'Prodotto cosmetico per esclusivo uso esterno su cute integra; non applicare su pelle irritata o lesioni aperte. Per condizioni venose cliniche consultare il medico.',
      merchantDeliveryNotes:
        'Offerta 2×1 gestita direttamente tramite il modulo del rivenditore con consegna in Italia.',
    },
    benefits: [
      'Formula vegetale con camomilla, ippocastano, centella asiatica e aloe vera',
      'Offerta doppia 2×1: due tubi da 100 ml al prezzo di €49,90 anziché €105,00 (-53%)',
      'Texture leggera adatta a tutti i tipi di pelle senza residui appiccicosi',
      'Ideale per il massaggio rilassante serale di caviglie e polpacci',
    ],
    features: [
      'Marca / Linea indicata sulla confezione: NaturalBioZen – Varicos',
      'Formato: 2 tubi × 100 ml (200 ml totali)',
      'Attivi vegetali: Camomilla, Ippocastano, Centella Asiatica, Aloe Vera',
      'Prezzo promo 2×1: €49,90 (-53%)',
    ],
    specifications: {
      Brand: 'NaturalBioZen (as printed on packaging)',
      Format: '2 × 100 ml Tubes (Promo 2×1)',
      Ingredients: 'Chamomile, Horse Chestnut (Ippocastano), Centella Asiatica, Aloe Vera',
      'Offer Price': '€49.90 (vs €105.00, −53%)',
      Usage: 'External cosmetic massage on intact skin',
    },
    images: [
      {
        url: 'https://landings.flamyfox.com/wp-content/uploads/2025/06/20220720095436oD3W3.png',
        alt: 'Varicos NaturalBioZen – Offerta 2×1 tubi da 100 ml con camomilla, ippocastano, centella e aloe',
        width: 800,
        height: 800,
        source: 'Retailer landing page',
      },
      {
        url: ALOE_LEG_COOLING_IMG,
        alt: 'Ingredienti botanici per il comfort delle gambe con aloe vera, ippocastano e fiori di camomilla',
        width: 1200,
        height: 896,
        source: 'Shop the World Editorial Studio',
      },
    ],
    videos: [],
    pricing: {
      current: 49.9,
      previous: 105.0,
      currency: 'EUR',
      discountPercentage: 53,
    },
    retailer: {
      name: 'Varicos Italia (Rivenditore Esterno)',
      url: 'https://offernow.me',
    },
    affiliateUrl:
      'https://offernow.me/offer/?offer=IAnY120uYcp9UbdZ6ghN2jJuuSOrOUVi8shySYvsls&pub=RTVeJEqyiNQMXXAz&form=KgfNvDnctS8FcWNPX3c77ukDihMkUz2d162mcpsSp1djOv9AELD&landing=19PSya9pmFuh',
    canonicalSourceUrl: 'https://offernow.me/offer/?offer=IAnY120uYcp9UbdZ6ghN2jJuuSOrOUVi8shySYvsls',
    reviews: [],
    availability: 'In stock at retailer (2×1 promo in Italy)',
    shippingInformation:
      'Spedizione in Italia gestita dal rivenditore esterno; verificare tempi di consegna sul modulo d’ordine.',
    returnInformation:
      'Consultare i termini di reso e recesso sul sito del rivenditore prima dell’invio dell’ordine.',
    tags: ['varicos', 'naturalbiozen', '2x1', 'ippocastano', 'centella', 'crema-gambe', 'italia'],
    isFeatured: false,
    isNew: true,
    isDemo: false,
    popularityScore: 87,
    priceUpdatedAt: '2026-12-18T11:00:00Z',
    dataSourceNote:
      'Offerta 2×1 a €49,90 (-53% su €105,00), formato 2×100 ml ed estratti verificati sulla landing del rivenditore il 18 dicembre 2026.',
    affiliateDisclosureConfirmed: true,
    seo: {
      metaTitle: 'Varicos NaturalBioZen 2×1 (2×100 ml) €49,90 | Shop the World',
      metaDescription:
        'Scopri Varicos in offerta 2×1 a €49,90 (-53%): due tubi da 100 ml con ippocastano, centella asiatica, camomilla e aloe vera.',
      keywords: ['varicos crema 2x1', 'naturalbiozen varicos', 'crema gambe ippocastano'],
    },
    status: 'published',
    createdAt: '2026-12-18T11:00:00Z',
    updatedAt: '2026-12-18T11:00:00Z',
  },

  {
    id: 'prod-it-sugar-block-GgTghN',
    slug: 'sugar-block-integratore-polvere-semi-guar-lino-curcuma-2x1-italia',
    title:
      'Sugar Block – Integratore in Polvere Solubile con Semi di Guar, Lino, Curcuma, Ananas e Betulla (2×1)',
    originalTitle: 'Sugar Block 2×1',
    sourceLanguage: 'it',
    country: { name: 'Italy', slug: 'italy', isoCode: 'IT' },
    category: { name: 'Health & Wellness', slug: 'health-wellness' },
    subcategory: 'Metabolic & Digestive Supplements',
    productType: 'Soluble Dietary Supplement (2×1)',
    shortDescription:
      '2-for-1 soluble botanical powder supplement formulated with guar seed fiber, flaxseed, turmeric, beetroot, pineapple, and birch — €49.90 (-50%) vs €99.80.',
    description:
      'Gestire gli attacchi di fame tra un pasto e l’altro e mantenere regolare la digestione è spesso la sfida principale di chi segue un percorso alimentare controllato. Sugar Block nasce proprio come supporto quotidiano pratico in polvere solubile: si scioglie rapidamente in un bicchiere d’acqua prima dei pasti principali per accompagnare il senso di sazietà senza rinunce complicate.\n\nCome riportato sull’etichetta del barattolo, la miscela associa fibre solubili da semi di guar e semi di lino a estratti di curcuma, radice di barbabietola, ananas e betulla, favorendo comfort digestivo, regolarità intestinale e drenaggio dei liquidi. Con la formula italiana 2×1 ricevi due barattoli completi a €49,90 invece di €99,80 (-50%), raddoppiando la tua scorta mensile al prezzo di uno.',
    editorialSections: {
      shortSummary:
        'Offerta 2×1 su Sugar Block, integratore in polvere solubile con semi di guar, lino, curcuma, barbabietola, ananas e betulla a €49,90 (-50%).',
      howItCanBeUsed:
        'Sciogliere la dose giornaliera indicata sulla confezione in un bicchiere d’acqua o bevanda e assumere prima dei pasti principali nell’ambito di una dieta variata ed equilibrata.',
      whoItIsSuitableFor:
        'Indicato per adulti che cercano un integratore pratico in polvere a base di fibre vegetali ed estratti botanici a supporto del senso di sazietà e della regolarità.',
      whatMakesOfferInteresting:
        'La promozione 2×1 dimezza il prezzo da €99,80 a €49,90 (-50%), includendo due barattoli completi.',
      buyingConsiderations:
        'Gli integratori ricchi di fibre come i semi di guar vanno assunti con adeguata quantità d’acqua e distanziati da eventuali farmaci orali. In presenza di diabete, terapia ipoglicemizzante, gravidanza o patologie epatiche/biliari consultare sempre il medico.',
      merchantDeliveryNotes:
        'Ordine diretto 2×1 tramite il modulo del rivenditore esterno con consegna in Italia.',
    },
    benefits: [
      'Combinazione vegetale di semi di guar, semi di lino, curcuma, radice di barbabietola, ananas e betulla',
      'Polvere solubile pratica da sciogliere in acqua prima dei pasti',
      'Supporto naturale a regolarità intestinale, digestione e senso di sazietà in dieta ipocalorica',
      'Promozione 2×1 a €49,90 invece di €99,80 (-50%)',
    ],
    features: [
      'Formato: Polvere solubile in barattolo (Offerta 2×1)',
      'Ingredienti in etichetta: Semi di guar, Lino, Curcuma, Radice di Barbabietola, Ananas, Betulla',
      'Assunzione quotidiana in acqua prima dei pasti',
      'Prezzo promo 2×1: €49,90 (-50%)',
    ],
    specifications: {
      Format: 'Soluble Botanical Powder (2×1 Pack)',
      'Label Ingredients': 'Guar Seeds, Flaxseed (Lino), Turmeric (Curcuma), Beetroot, Pineapple, Birch',
      'Offer Price': '€49.90 (vs €99.80, −50%)',
      Preparation: 'Dissolve recommended scoop in a glass of water',
    },
    images: [
      {
        url: 'https://landings.flamyfox.com/wp-content/uploads/2025/06/20241123070120eQOPn.png',
        alt: 'Sugar Block 2×1 – Barattolo integratore in polvere con semi di guar, lino, curcuma, barbabietola, ananas e betulla',
        width: 447,
        height: 559,
        source: 'Retailer landing page',
      },
      {
        url: CITRUS_WELLNESS_IMG,
        alt: 'Bicchiere d’acqua mattutina con agrumi, semi di lino e polvere di curcuma per la routine metabolica',
        width: 1200,
        height: 896,
        source: 'Shop the World Editorial Studio',
      },
      {
        url: METABOLIC_TEA_IMG,
        alt: 'Preparazione quotidiana di integratori botanici e fibre naturali su tavolo in legno',
        width: 1200,
        height: 896,
        source: 'Shop the World Editorial Studio',
      },
    ],
    videos: [],
    pricing: {
      current: 49.9,
      previous: 99.8,
      currency: 'EUR',
      discountPercentage: 50,
    },
    retailer: {
      name: 'Sugar Block Italia (Rivenditore Esterno)',
      url: 'https://promopromo.xyz',
    },
    affiliateUrl:
      'https://promopromo.xyz/offer/?offer=GgTghN1kJxjLTuYivjdH5F5RhBL1DQpH0lsbNMlZ2F&pub=RTVeJEqyiNQMXXAz&form=y1fz9hHiAPx7FAQBb2hMDDz8MO5LXbXXArBo69T0FIRYjmvUXwg&landing=YqwEWlTuU7J0',
    canonicalSourceUrl: 'https://promopromo.xyz/offer/?offer=GgTghN1kJxjLTuYivjdH5F5RhBL1DQpH0lsbNMlZ2F',
    reviews: [],
    availability: 'In stock at retailer (2×1 promo in Italy)',
    shippingInformation:
      'Spedizione sul territorio italiano secondo i termini indicati dal rivenditore sul modulo d’ordine.',
    returnInformation:
      'Verificare le condizioni di reso e recesso sul sito del rivenditore prima dell’invio.',
    tags: ['sugar-block', 'semi-di-guar', 'curcuma', 'lino', 'barbabietola', 'integratore', '2x1'],
    isFeatured: false,
    isNew: true,
    isDemo: false,
    popularityScore: 87,
    priceUpdatedAt: '2026-12-18T11:00:00Z',
    dataSourceNote:
      'Offerta 2×1 a €49,90 (-50% su €99,80) e composizione dall’etichetta verificati il 18 dicembre 2026.',
    affiliateDisclosureConfirmed: true,
    seo: {
      metaTitle: 'Sugar Block 2×1 Polvere con Semi di Guar e Curcuma €49,90 | Shop the World',
      metaDescription:
        'Scopri Sugar Block in promozione 2×1 a €49,90 (-50%): integratore in polvere con semi di guar, lino, curcuma, barbabietola, ananas e betulla.',
      keywords: ['sugar block 2x1', 'integratore semi di guar lino', 'curcuma barbabietola italia'],
    },
    status: 'published',
    createdAt: '2026-12-18T11:00:00Z',
    updatedAt: '2026-12-18T11:00:00Z',
  },

  {
    id: 'prod-it-platinumskin-CydSRJ',
    slug: 'platinum-skin-monarch-crema-viso-anti-age-hyalufiller-karite-2x1-italia',
    title:
      'Platinum Skin (Monarch) – Crema Viso Anti-Age con Hyalufiller, Karitè e Mandorle Dolci (2×1)',
    originalTitle: 'PlatinumSkin 2×1',
    sourceLanguage: 'it',
    country: { name: 'Italy', slug: 'italy', isoCode: 'IT' },
    category: { name: 'Beauty & Personal Care', slug: 'beauty-personal-care' },
    subcategory: 'Facial Skincare & Anti-Aging',
    productType: 'Anti-Aging Face Cream (2×1)',
    shortDescription:
      '2-for-1 anti-aging facial cream formulated with XSO Hyalufiller, shea butter, coconut oil, sweet almond oil, and witch hazel — €49.90 (-53%) vs €105.00.',
    description:
      'Stress, sbalzi di temperatura e ritmi frenetici possono far perdere rapidamente luminosità, compattezza e morbidezza alla pelle del viso. Platinum Skin (linea Monarch) è una crema viso anti-age dalla texture avvolgente, studiata per nutrire in profondità l’epidermide e donare un aspetto più disteso e uniforme fin dalle prime applicazioni della routine mattina e sera.\n\nLa formulazione abbina la tecnologia cosmetica XSO Hyalufiller (Drone Cosmetico® Hyalufiller) a un ricco complesso di emollienti naturali — burro di karitè, olio di cocco, olio di mandorle dolci e acqua di amamelide — per proteggere la barriera cutanea e migliorare elasticità e setosità al tatto. L’offerta italiana 2×1 raddoppia il vantaggio: due vasetti completi a €49,90 invece di €105,00 (-53%).',
    editorialSections: {
      shortSummary:
        'Offerta 2×1 su Platinum Skin Monarch, crema viso anti-age con XSO Hyalufiller, burro di karitè, olio di cocco, mandorle dolci e amamelide a €49,90.',
      howItCanBeUsed:
        'Dopo la detersione del viso e del collo, applicare una piccola quantità di crema sulla pelle asciutta mattina e sera massaggiando dal centro verso l’esterno.',
      whoItIsSuitableFor:
        'Indicata per pelli secche, normali o mature che cercano nutrimento lipidico vegetale ed effetto levigante cosmetico contro linee sottili e perdita di tono.',
      whatMakesOfferInteresting:
        'La promozione 2×1 consente di ricevere due vasetti completi a €49,90 anziché €105,00 (-53%).',
      buyingConsiderations:
        'Contiene derivati di mandorle dolci e oli vegetali: eseguire un patch test sull’avambraccio in caso di pelle molto reattiva e verificare la lista INCI completa sulla confezione.',
      merchantDeliveryNotes:
        'Offerta promozionale 2×1 gestita direttamente tramite il modulo d’ordine del rivenditore in Italia.',
    },
    benefits: [
      'Formula nutriente con XSO Hyalufiller, burro di karitè, olio di cocco, mandorle dolci e amamelide',
      'Aiuta a mantenere la pelle del viso morbida, idratata ed elastica tutto il giorno',
      'Offerta 2×1: due vasetti al prezzo di €49,90 anziché €105,00 (-53%)',
      'Texture avvolgente adatta alla routine giorno e notte',
    ],
    features: [
      'Linea sulla confezione: Monarch – PlatinumSkin Anti-Age',
      'Complesso indicato: Drone Cosmetico® XSO Hyalufiller',
      'Emollienti vegetali: Burro di Karitè, Olio di Cocco, Olio di Mandorle Dolci, Amamelide',
      'Offerta 2×1 a €49,90 (-53%)',
    ],
    specifications: {
      Product: 'Monarch PlatinumSkin Anti-Age Face Cream',
      Offer: '2×1 (Two Jars)',
      'Key Actives': 'XSO Hyalufiller, Shea Butter, Coconut Oil, Sweet Almond Oil, Witch Hazel',
      'Offer Price': '€49.90 (vs €105.00, −53%)',
      Routine: 'Morning & evening facial skincare',
    },
    images: [
      {
        url: 'https://landings.flamyfox.com/wp-content/uploads/2025/06/20220322045238VhWqw.jpg',
        alt: 'Monarch PlatinumSkin Anti-Age – Vasetto crema viso con Drone Cosmetico Hyalufiller',
        width: 1200,
        height: 881,
        source: 'Retailer landing page',
      },
      {
        url: PLATINUM_ANTIAGE_IMG,
        alt: 'Vasetto crema viso scuro con tappo satinato, burro di karitè e mandorle dolci su pietra chiara',
        width: 1200,
        height: 896,
        source: 'Shop the World Editorial Studio',
      },
      {
        url: FACIAL_SKINCARE_IMG,
        alt: 'Rituale quotidiano di idratazione viso in bagno luminoso europeo',
        width: 1200,
        height: 896,
        source: 'Shop the World Editorial Studio',
      },
    ],
    videos: [],
    pricing: {
      current: 49.9,
      previous: 105.0,
      currency: 'EUR',
      discountPercentage: 53,
    },
    retailer: {
      name: 'Platinum Skin Italia (Rivenditore Esterno)',
      url: 'https://offernow.info',
    },
    affiliateUrl:
      'https://offernow.info/offer/?offer=CydSRJN0ja670HpteCTywNAYyR6fCY4JsD9xBzGLui&pub=RTVeJEqyiNQMXXAz&form=ZxuOHPdbCL5DqIjSx3Gtyehx5SYWMaNEgQdjGOkR3m8JVHZTnAO&landing=EmsKvf8MqPYw',
    canonicalSourceUrl: 'https://offernow.info/offer/?offer=CydSRJN0ja670HpteCTywNAYyR6fCY4JsD9xBzGLui',
    reviews: [],
    availability: 'In stock at retailer (2×1 promo in Italy)',
    shippingInformation:
      'Spedizione gestita in Italia dal rivenditore esterno secondo le modalità indicate al checkout.',
    returnInformation:
      'Verificare i termini di reso e recesso sul sito del rivenditore prima dell’ordine.',
    tags: ['platinum-skin', 'monarch', 'crema-viso', 'anti-age', 'hyalufiller', 'karite', '2x1'],
    isFeatured: false,
    isNew: true,
    isDemo: false,
    popularityScore: 89,
    priceUpdatedAt: '2026-12-18T11:00:00Z',
    dataSourceNote:
      'Offerta 2×1 a €49,90 (-53% su €105,00) e lista ingredienti verificati sulla landing del rivenditore il 18 dicembre 2026.',
    affiliateDisclosureConfirmed: true,
    seo: {
      metaTitle: 'Platinum Skin Monarch Crema Anti-Age 2×1 €49,90 | Shop the World',
      metaDescription:
        'Scopri Platinum Skin 2×1 a €49,90 (-53%): crema viso anti-age con XSO Hyalufiller, burro di karitè, olio di cocco, mandorle dolci e amamelide.',
      keywords: ['platinum skin 2x1', 'crema viso hyalufiller', 'monarch platinum skin'],
    },
    status: 'published',
    createdAt: '2026-12-18T11:00:00Z',
    updatedAt: '2026-12-18T11:00:00Z',
  },

  {
    id: 'prod-it-aloe-premium-notte-3WrXIL',
    slug: 'aloe-premium-notte-integratore-aloe-malva-rabarbaro-4-confezioni-italia',
    title:
      'Aloe+ Premium Notte – Integratore Serale con Aloe, Malva e Rabarbaro (Offerta 2+2 Gratis)',
    originalTitle: 'AloePremium NOTTE',
    sourceLanguage: 'it',
    country: { name: 'Italy', slug: 'italy', isoCode: 'IT' },
    category: { name: 'Health & Wellness', slug: 'health-wellness' },
    subcategory: 'Nighttime Digestive & Metabolic Supplements',
    productType: 'Dietary Supplement (4-Pack Offer)',
    shortDescription:
      'Nighttime botanical tablet supplement (4 × 30 tablets — Buy 2 Get 2 Free) with aloe, mallow, rhubarb, psyllium, and red clover — €49.90 with 24/48h COD shipping in Italy.',
    description:
      'Svegliarsi con una sensazione di leggerezza intestinale e pancia meno tesa inizia dalle buone abitudini serali. Aloe+ Premium Notte è un integratore alimentare Made in Italy in pratiche compresse (30 compresse per barattolo), formulato appositamente per agire in armonia con il riposo notturno sostenendo la fisiologica regolarità digestiva e l’equilibrio metabolico.\n\nLa formula associa estratti di aloe, malva emolliente e rabarbaro — chiaramente evidenziati sul flacone — insieme a fibra di psillio e trifoglio rosso indicati dal rivenditore per favorire il transito e il comfort addominale. Uno dei punti di forza più apprezzati dell’offerta italiana è il pacchetto scorta 2+2 Gratis: quattro confezioni complete (120 compresse totali) a €49,90 anziché €69,90, con consegna veloce in 24/48 ore e pagamento direttamente al corriere.',
    editorialSections: {
      shortSummary:
        'Promozione 2+2 Gratis (4 barattoli da 30 compresse, 120 compresse totali) su Aloe+ Premium Notte Made in Italy con aloe, malva, rabarbaro, psillio e trifoglio rosso a €49,90.',
      howItCanBeUsed:
        'Assumere la dose serale raccomandata sull’etichetta della confezione con abbondante acqua prima di coricarsi, abbinando sempre una dieta equilibrata e regolare attività fisica.',
      whoItIsSuitableFor:
        'Indicato per adulti che cercano un integratore botanico serale Made in Italy per accompagnare la funzione digestiva e la regolarità intestinale nell’ambito di uno stile di vita sano.',
      whatMakesOfferInteresting:
        'La formula 2+2 Gratis consente di ottenere 4 barattoli completi (120 compresse) a €49,90 invece di €69,90 (-29%), con spedizione 24/48 ore e pagamento al corriere.',
      buyingConsiderations:
        'Gli integratori contenenti rabarbaro e aloe vanno usati rispettando scrupolosamente le dosi indicate e per periodi limitati; non assumere in gravidanza, allattamento o in caso di patologie intestinali senza parere medico.',
      merchantDeliveryNotes:
        'Spedizione veloce in 24/48 ore in tutta Italia con pagamento diretto in contanti alla consegna.',
    },
    benefits: [
      'Estratti botanici serali: Aloe, Malva, Rabarbaro, Psillio e Trifoglio Rosso',
      'Offerta scorta 2+2 Gratis: 4 confezioni da 30 compresse (120 compresse totali) a €49,90',
      'Prodotto Made in Italy in compresse pratiche da deglutire',
      'Spedizione rapida in 24/48 ore e pagamento alla consegna senza carta',
    ],
    features: [
      'Formato: 4 barattoli × 30 compresse (Offerta 2+2 Gratis)',
      'Etichetta flacone: Aloe+ Premium Notte – Aloe · Malva · Rabarbaro',
      'Componenti descritti dal rivenditore: Aloe Vera, Malva, Rabarbaro, Psillio, Trifoglio Rosso',
      'Origine: Made in Italy · Spedizione 24/48h · Pagamento alla consegna',
    ],
    specifications: {
      Format: '4 Bottles × 30 Tablets (120 Tablets Total — 2+2 Free)',
      'Label Ingredients': 'Aloe, Mallow (Malva), Rhubarb (Rabarbaro) + Psyllium & Red Clover',
      Origin: 'Made in Italy',
      'Offer Price': '€49.90 (vs €69.90, −29%)',
      Delivery: '24/48h dispatch in Italy, Cash on Delivery',
    },
    images: [
      {
        url: 'https://landings.flamyfox.com/wp-content/uploads/2022/12/ALOE-PREMIUM-1024x1024.png',
        alt: 'Aloe+ Premium Notte – Flacone da 30 compresse con Aloe, Malva e Rabarbaro',
        width: 1024,
        height: 1024,
        source: 'Retailer landing page',
      },
      {
        url: NIGHTTIME_ALOE_IMG,
        alt: 'Rituale serale su vassoio in legno con foglia di aloe vera, fiori di malva e tisana della buonanotte',
        width: 1200,
        height: 896,
        source: 'Shop the World Editorial Studio',
      },
    ],
    videos: [],
    pricing: {
      current: 49.9,
      previous: 69.9,
      currency: 'EUR',
      discountPercentage: 29,
    },
    retailer: {
      name: 'Aloe+ Premium Italia (Rivenditore Esterno)',
      url: 'https://newpromo.xyz',
    },
    affiliateUrl:
      'https://newpromo.xyz/offer/?offer=3WrXILEkpQp35Dpl2ukqjiga6vmdC8WjrgRcFj5hsm&pub=RTVeJEqyiNQMXXAz&form=I74YDyVnfOF0ikM6RoGxWQwnlgJDGGsy0g2yrvOiemm07IwQYcy&landing=wBVJV5oqi3Ei',
    canonicalSourceUrl: 'https://newpromo.xyz/offer/?offer=3WrXILEkpQp35Dpl2ukqjiga6vmdC8WjrgRcFj5hsm',
    reviews: [],
    availability: 'In stock at retailer (2+2 Free 4-pack promo in Italy)',
    shippingInformation:
      'Spedizione veloce in 24/48 ore sul territorio italiano con pagamento alla consegna.',
    returnInformation:
      'Verificare i termini di reso e recesso direttamente sulla pagina del rivenditore prima dell’ordine.',
    tags: ['aloe-premium-notte', 'aloe', 'malva', 'rabarbaro', 'psillio', '2-piu-2', 'italia'],
    isFeatured: false,
    isNew: true,
    isDemo: false,
    popularityScore: 88,
    priceUpdatedAt: '2026-12-18T11:00:00Z',
    dataSourceNote:
      'Offerta 2 confezioni a €49,90 + 2 gratis (vs €69,90) e dicitura flacone verificati il 18 dicembre 2026.',
    affiliateDisclosureConfirmed: true,
    seo: {
      metaTitle: 'Aloe+ Premium Notte 2+2 Gratis (4×30 cpr) €49,90 | Shop the World',
      metaDescription:
        'Scopri Aloe+ Premium Notte Made in Italy in offerta 2+2 Gratis a €49,90: 4 flaconi da 30 compresse con aloe, malva e rabarbaro.',
      keywords: ['aloe premium notte', 'aloe malva rabarbaro', 'integratore serale italia'],
    },
    status: 'published',
    createdAt: '2026-12-18T11:00:00Z',
    updatedAt: '2026-12-18T11:00:00Z',
  },

  {
    id: 'prod-it-elixir-mask-qlGL5q',
    slug: 'elixir-mask-maschera-viso-peel-off-oro-rosa-damascena-q10-2x1-italia',
    title:
      'Elixir Mask – Maschera Viso Peel-Off 50 ml con Sodio Ialuronato, Coenzima Q10 e Rosa Damascena (2×1)',
    originalTitle: 'Elixir Mask 2×1 – Anti Aging',
    sourceLanguage: 'it',
    country: { name: 'Italy', slug: 'italy', isoCode: 'IT' },
    category: { name: 'Beauty & Personal Care', slug: 'beauty-personal-care' },
    subcategory: 'Facial Masks & Exfoliation',
    productType: 'Peel-Off Facial Mask (2×1)',
    shortDescription:
      '2-for-1 (2 × 50 ml) golden peel-off facial mask formulated with sodium hyaluronate, coenzyme Q10, and Damask rose water to purify pores and brighten skin — €49.99 (-54%).',
    description:
      'Quando il viso appare spento o segnato da impurità e pori dilatati, un trattamento settimanale mirato può ridare subito freschezza all’incarnato senza dover ricorrere a sedute estetiche costose. Elixir Mask è una maschera viso peel-off dorata da 50 ml studiata per unire in un solo gesto pulizia profonda dei pori e nutrimento cosmetico ad effetto levigante.\n\nCome riportato sul vasetto e nella scheda prodotto, la composizione associa sodio ialuronato idratante, coenzima Q10 antiossidante e acqua di rosa damascena lenitiva per rimuovere sebo in eccesso e cellule morte lasciando la pelle luminosa, morbida e compatta al tatto. Con la promozione italiana 2×1 ricevi due vasetti completi da 50 ml (100 ml totali) a €49,99 invece di €109,00 (-54%).',
    editorialSections: {
      shortSummary:
        'Offerta 2×1 (due vasetti da 50 ml) sulla maschera viso peel-off Elixir Mask con sodio ialuronato, coenzima Q10 e acqua di rosa damascena a €49,99 (-54%).',
      howItCanBeUsed:
        'Stendere uno strato uniforme sulla pelle del viso pulita e asciutta evitando contorno occhi e sopracciglia; lasciare asciugare completamente secondo i tempi indicati sulla confezione e rimuovere delicatamente la pellicola.',
      whoItIsSuitableFor:
        'Ideale per chi desidera purificare la zona T, ridurre l’aspetto di sebo in eccesso e opacità e illuminare il viso con un rituale settimanale peel-off.',
      whatMakesOfferInteresting:
        'La promozione 2×1 propone due vasetti da 50 ml a €49,99 invece di €109,00 (-54%).',
      buyingConsiderations:
        'Sulle pelli molto sensibili o con couperose, evitare lo strappo intenso delle maschere peel-off e testare prima su una piccola zona.',
      merchantDeliveryNotes:
        'Promozione 2×1 ordinabile tramite il modulo del rivenditore con spedizione in Italia.',
    },
    benefits: [
      'Azione purificante e illuminante con acqua di rosa damascena, sodio ialuronato e coenzima Q10',
      'Formula peel-off dorata pratica da applicare e rimuovere in un solo gesto',
      'Offerta 2×1: due vasetti da 50 ml (100 ml totali) a €49,99 anziché €109,00 (-54%)',
      'Aiuta a rimuovere impurità superficiali e sebo in eccesso senza seccare',
    ],
    features: [
      'Formato: 2 vasetti × 50 ml (Offerta 2×1)',
      'Attivi in etichetta: Sodio Ialuronato, Coenzima Q10 + Acqua di Rosa Damascena',
      'Tipologia: Maschera viso peel-off purificante e anti-aging',
      'Prezzo promo 2×1: €49,99 (-54%)',
    ],
    specifications: {
      Format: '2 × 50 ml Jars (100 ml Total — Promo 2×1)',
      Type: 'Golden Peel-Off Facial Mask',
      'Key Actives': 'Sodium Hyaluronate, Coenzyme Q10, Damask Rose Water',
      'Offer Price': '€49.99 (vs €109.00, −54%)',
    },
    images: [
      {
        url: 'https://landings.flamyfox.com/wp-content/uploads/2025/06/20240703110233Po30x.png',
        alt: 'Elixir Mask 50 ml – Maschera viso peel-off dorata con Sodio Ialuronato e Coenzima Q10',
        width: 1440,
        height: 1440,
        source: 'Retailer landing page',
      },
      {
        url: GOLD_ROSE_MASK_IMG,
        alt: 'Vasetto verde smeraldo con maschera viso dorata, petali di rosa damascena e pennello cosmetico su marmo',
        width: 1200,
        height: 896,
        source: 'Shop the World Editorial Studio',
      },
      {
        url: FACIAL_SKINCARE_IMG,
        alt: 'Rituale settimanale di bellezza viso e idratazione cutanea',
        width: 1200,
        height: 896,
        source: 'Shop the World Editorial Studio',
      },
    ],
    videos: [],
    pricing: {
      current: 49.99,
      previous: 109.0,
      currency: 'EUR',
      discountPercentage: 54,
    },
    retailer: {
      name: 'Elixir Mask Italia (Rivenditore Esterno)',
      url: 'https://promopromo.xyz',
    },
    affiliateUrl:
      'https://promopromo.xyz/offer/?offer=qlGL5qgPgAHcHRrbRPd78dlYO2ImenKS3b514RTx3m&pub=RTVeJEqyiNQMXXAz&form=vG8IKpoeFUX9123YEV4rEGTkv5szpPs88A6hdHEQ1WelYsdc15r&landing=immhVART8tLl',
    canonicalSourceUrl: 'https://promopromo.xyz/offer/?offer=qlGL5qgPgAHcHRrbRPd78dlYO2ImenKS3b514RTx3m',
    reviews: [],
    availability: 'In stock at retailer (2×1 promo in Italy)',
    shippingInformation:
      'Spedizione gestita in Italia dal rivenditore esterno; tempi e dettagli visibili sul modulo d’ordine.',
    returnInformation:
      'Verificare i termini di reso e recesso sul sito del rivenditore prima della conferma.',
    tags: ['elixir-mask', 'maschera-viso', 'peel-off', 'q10', 'rosa-damascena', '2x1', 'italia'],
    isFeatured: false,
    isNew: true,
    isDemo: false,
    popularityScore: 89,
    priceUpdatedAt: '2026-12-18T11:00:00Z',
    dataSourceNote:
      'Offerta 2×1 a €49,99 (-54% su €109,00), formato 50 ml e ingredienti verificati il 18 dicembre 2026.',
    affiliateDisclosureConfirmed: true,
    seo: {
      metaTitle: 'Elixir Mask Peel-Off 2×1 (50 ml) Rosa e Q10 €49,99 | Shop the World',
      metaDescription:
        'Scopri Elixir Mask 2×1 a €49,99 (-54%): maschera viso peel-off dorata con sodio ialuronato, coenzima Q10 e acqua di rosa damascena.',
      keywords: ['elixir mask 2x1', 'maschera viso peel off oro', 'maschera sodio ialuronato q10'],
    },
    status: 'published',
    createdAt: '2026-12-18T11:00:00Z',
    updatedAt: '2026-12-18T11:00:00Z',
  },

  {
    id: 'prod-it-limo-slim-gOAVt6',
    slug: 'limo-slim-compresse-masticabili-garcinia-limone-rabarbaro-4x1-italia',
    title:
      'Limo Slim – Integratore in Compresse Masticabili con Limone, Rabarbaro, Mango, Garcinia e Pompelmo (4×1)',
    originalTitle: 'Limo Slim 4×1',
    sourceLanguage: 'it',
    country: { name: 'Italy', slug: 'italy', isoCode: 'IT' },
    category: { name: 'Health & Wellness', slug: 'health-wellness' },
    subcategory: 'Metabolic & Digestive Supplements',
    productType: 'Chewable Botanical Supplement (4×1)',
    shortDescription:
      '4-for-1 (4 × 30 chewable tablets) metabolic and digestive food supplement combining lemon, rhubarb, mango, garcinia cambogia, grapefruit, and papaya — €49.90 (-44%) with free shipping.',
    description:
      'Mantenere la costanza nell’integrazione quotidiana diventa molto più semplice quando non serve preparare polveri o sciogliere bustine fuori casa. Limo Slim è un integratore alimentare in pratiche compresse masticabili (30 compresse da 500 mg per barattolo) dal gusto agrumato fresco, studiato per essere portato sempre con sé in borsa o in ufficio e assunto senz’acqua.\n\nLa formulazione abbina estratti di limone, mango e rabarbaro — evidenziati sull’etichetta — insieme a garcinia cambogia, pompelmo e papaya per sostenere la digestione post-prandiale e il fisiologico equilibrio metabolico nell’ambito di una dieta bilanciata. L’offerta italiana 4×1 si distingue per convenienza: quattro barattoli completi (120 compresse totali) a €49,90 invece di €89,11 (-44%), inclusa spedizione gratuita.',
    editorialSections: {
      shortSummary:
        'Offerta 4×1 (quattro barattoli da 30 compresse masticabili ciascuno, 120 compresse totali) su Limo Slim con limone, rabarbaro, mango, garcinia, pompelmo e papaya a €49,90.',
      howItCanBeUsed:
        'Assumere le compresse masticabili ogni giorno rispettando le indicazioni riportate sull’etichetta del flacone, nell’ambito di una dieta ipocalorica equilibrata e di movimento quotidiano.',
      whoItIsSuitableFor:
        'Adatto a chi desidera un integratore masticabile pratico da portare in borsa o in ufficio a supporto della funzione digestiva ed epatica e dell’equilibrio metabolico.',
      whatMakesOfferInteresting:
        'La promozione 4×1 comprende 4 barattoli completi (120 compresse totali) a €49,90 anziché €89,11 (-44%) con spedizione gratuita in Italia.',
      buyingConsiderations:
        'Contiene garcinia cambogia, agrumi e rabarbaro: attenersi alle dosi consigliate e consultare il medico in caso di terapia farmacologica, gravidanza, allattamento o disturbi epatici/intestinali.',
      merchantDeliveryNotes:
        'Offerta 4×1 ordinabile online tramite il modulo del rivenditore con spedizione gratuita in Italia.',
    },
    benefits: [
      'Pratiche compresse masticabili tascabili senza necessità di preparazione in acqua',
      'Sinergia di estratti naturali: limone, mango, rabarbaro, garcinia cambogia, pompelmo e papaya',
      'Promozione scorta 4×1: quattro confezioni da 30 compresse (120 totali) a €49,90 (-44%)',
      'Spedizione gratuita in Italia indicata sulla pagina del rivenditore',
    ],
    features: [
      'Formato: 4 barattoli × 30 compresse masticabili da 500 mg (120 compresse totali)',
      'Ingredienti in etichetta e scheda: Mango, Rabarbaro, Limone, Garcinia Cambogia, Pompelmo, Papaya',
      'Supporto quotidiano a digestione ed equilibrio metabolico',
      'Prezzo promo 4×1: €49,90 invece di €89,11 (-44%) + spedizione gratuita',
    ],
    specifications: {
      Format: '4 Jars × 30 Chewable Tablets (500 mg each — Promo 4×1)',
      'Key Botanicals': 'Lemon, Rhubarb (Rabarbaro), Mango, Garcinia Cambogia, Grapefruit, Papaya',
      'Offer Price': '€49.90 (vs €89.11, −44%)',
      Shipping: 'Free shipping in Italy (per retailer)',
    },
    images: [
      {
        url: 'https://landings.flamyfox.com/wp-content/uploads/2025/12/20251203045503ZXXH5.png',
        alt: 'Limo Slim 4×1 – Quattro flaconi da 30 compresse masticabili con Mango, Rabarbaro e Limone',
        width: 500,
        height: 500,
        source: 'Retailer landing page',
      },
      {
        url: CITRUS_WELLNESS_IMG,
        alt: 'Agrumi freschi di limone e pompelmo con papaya ed estratti naturali per il benessere metabolico mattutino',
        width: 1200,
        height: 896,
        source: 'Shop the World Editorial Studio',
      },
    ],
    videos: [],
    pricing: {
      current: 49.9,
      previous: 89.11,
      currency: 'EUR',
      discountPercentage: 44,
    },
    retailer: {
      name: 'Limo Slim Italia (Rivenditore Esterno)',
      url: 'https://offernow.me',
    },
    affiliateUrl:
      'https://offernow.me/offer/?offer=gOAVt6G1GA9btncoLR8aCDyJI3eNUcLYTuPGbOUlx2&pub=RTVeJEqyiNQMXXAz&form=Ey8eevwOzk8Y8XUCyfAFLQyEa8yw6PLAylSNNhmvfAmNjPG8wWM&landing=U20MYWFYqv0f',
    canonicalSourceUrl: 'https://offernow.me/offer/?offer=gOAVt6G1GA9btncoLR8aCDyJI3eNUcLYTuPGbOUlx2',
    reviews: [],
    availability: 'In stock at retailer (4×1 promo with free shipping in Italy)',
    shippingInformation:
      'Spedizione gratuita rapida in Italia indicata sulla pagina promozionale del rivenditore.',
    returnInformation:
      'Verificare i termini di reso e recesso sul sito del rivenditore prima dell’invio dell’ordine.',
    tags: ['limo-slim', '4x1', 'limone', 'garcinia', 'rabarbaro', 'compresse-masticabili', 'italia'],
    isFeatured: false,
    isNew: true,
    isDemo: false,
    popularityScore: 88,
    priceUpdatedAt: '2026-12-18T11:00:00Z',
    dataSourceNote:
      'Offerta 4×1 a €49,90 (-44% su €89,11), formato 30 compresse e composizione verificati il 18 dicembre 2026.',
    affiliateDisclosureConfirmed: true,
    seo: {
      metaTitle: 'Limo Slim 4×1 Compresse Masticabili Agrumi e Garcinia €49,90 | Shop the World',
      metaDescription:
        'Scopri Limo Slim in offerta 4×1 a €49,90 (-44%): 4 flaconi di compresse masticabili con limone, mango, rabarbaro, garcinia cambogia, pompelmo e papaya.',
      keywords: ['limo slim 4x1', 'integratore limone rabarbaro mango', 'compresse masticabili italia'],
    },
    status: 'published',
    createdAt: '2026-12-18T11:00:00Z',
    updatedAt: '2026-12-18T11:00:00Z',
  },
];
