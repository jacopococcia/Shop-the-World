import { Product } from '../types/catalog';

const ORAL_MINT_IMG = '/src/assets/images/oral_mint_eucalyptus_spray_1797612423941.jpg';
const DIGESTIVE_ALOE_IMG = '/src/assets/images/digestive_aloe_mallow_botanicals_1797612419416.jpg';
const HAWTHORN_CALM_IMG = '/src/assets/images/hawthorn_ashwagandha_calm_ritual_1797612421809.jpg';
const HIMALAYAN_WRAP_IMG = '/src/assets/images/himalayan_salt_leg_wrap_spa_1797612420618.jpg';
const LIFTING_VANITY_IMG = '/src/assets/images/lifting_serum_collagen_vanity_1797612423012.jpg';
const THYME_FRESH_IMG = '/src/assets/images/thyme_fresh_deodorant_care_1797612422333.jpg';

const HYALURONIC_RITUAL_IMG = '/src/assets/images/hyaluronic_skincare_ritual_1797527924344.jpg';
const PLATINUM_CREAM_IMG = '/src/assets/images/platinum_luxury_antiage_cream_1797592401384.jpg';
const GOLD_MASK_IMG = '/src/assets/images/gold_peeloff_rose_mask_ritual_1797592404244.jpg';
const BODY_SPA_IMG = '/src/assets/images/body_firming_spa_botanicals_1797527923519.jpg';
const HIMALAYAN_SPA_IMG = '/src/assets/images/himalayan_foot_spa_ritual_1797528702850.jpg';
const MINT_FRESH_IMG = '/src/assets/images/mint_ginger_fresh_ritual_1797528701210.jpg';
const METABOLIC_TEA_IMG = '/src/assets/images/metabolic_botanical_tea_kit_1797527925098.jpg';
const CITRUS_WELLNESS_IMG = '/src/assets/images/citrus_limo_guar_wellness_kit_1797592405287.jpg';

/**
 * Fourth curated batch of live affiliate offers for Italy (IT).
 * Every affiliateUrl is preserved verbatim with original tracking parameters.
 * No duplicate products from Batch 1, Batch 2, or Batch 3 are included.
 */
export const ITALY_AFFILIATE_PRODUCTS_BATCH_4: Product[] = [
  {
    id: 'prod-it-mentalip-alito-8631',
    slug: 'mentalip-alito-spray-orale-tea-tree-menta-eucalipto-limone-2x1-italia',
    title: 'Mentalip Alito – Spray Orale Freschezza con Tea Tree Oil, Menta, Eucalipto e Limone (2×1)',
    originalTitle: 'Mentalip Alito',
    sourceLanguage: 'it',
    country: { name: 'Italy', slug: 'italy', isoCode: 'IT' },
    category: { name: 'Beauty & Personal Care', slug: 'beauty-personal-care' },
    subcategory: 'Oral Care & Freshness',
    productType: 'Oral Breath Spray',
    shortDescription:
      'Pocket botanical oral breath spray formulated with tea tree essential oil, peppermint, eucalyptus, and lemon extract — Italian 2-for-1 promo at €49.99 (-44%).',
    description:
      'Sentirsi a proprio agio da vicino dopo un pranzo fuori, un caffè al volo o una lunga giornata di lavoro fa la differenza nelle relazioni quotidiane. Mentalip Alito è uno spray orale tascabile studiato per donare in 2 o 3 spruzzi una sensazione immediata e prolungata di alito fresco, senza dover ricorrere a caramelle o gomme zuccherate.\n\nLa formula botanica unisce olio essenziale di Tea Tree (Melaleuca), menta piperita, eucalipto ed estratto di limone, noti per le loro proprietà purificanti, balsamiche e deodoranti sul cavo orale. Grazie alla promozione italiana 2×1 puoi avere due flaconi pratici da tenere uno in borsa e uno sulla scrivania a €49,99 invece di €89,00 (-44%), con possibilità di pagare direttamente alla consegna.',
    editorialSections: {
      shortSummary:
        'Spray orale tascabile con Tea Tree Oil, eucalipto, menta e limone in promozione 2×1 a €49,99 anziché €89,00 (-44%).',
      howItCanBeUsed:
        'Effettuare 2 o 3 spruzzi nel cavo orale al bisogno durante la giornata, in particolare dopo i pasti o prima di incontri ravvicinati.',
      whoItIsSuitableFor:
        'Indicato per adulti che cercano una soluzione pratica da portare in tasca o in borsa per rinfrescare rapidamente l’alito con estratti balsamici naturali.',
      whatMakesOfferInteresting:
        'L’offerta promozionale 2×1 consente di ricevere due flaconi spray a €49,99 rispetto al prezzo di listino indicato di €89,00 (-44%).',
      buyingConsiderations:
        'Verificare eventuali sensibilità individuali agli oli essenziali di menta, eucalipto o Tea Tree prima dell’utilizzo. Uso esclusivamente orale esterno al cavo orale senza superare le dosi consigliate.',
      merchantDeliveryNotes:
        'Ordine diretto sul sito del rivenditore esterno con possibilità di pagamento alla consegna in Italia.',
    },
    benefits: [
      'Con olio essenziale di Tea Tree, menta piperita, eucalipto ed estratto di limone',
      'Formato spray compatto ideale da tenere in borsa, auto o ufficio',
      'Azione rinfrescante immediata in 2–3 erogazioni al bisogno',
      'Promozione 2×1 a €49,99 invece di €89,00 (-44%)',
    ],
    features: [
      'Tipologia: Spray orale tascabile rinfrescante',
      'Estratti principali: Tea Tree Oil, Eucalipto, Menta, Limone',
      'Offerta bundle: 2 flaconi (2×1) a €49,99',
      'Pagamento alla consegna disponibile sul modulo del rivenditore',
    ],
    specifications: {
      Format: '2 × Pocket Oral Spray Bottles (2×1 Offer)',
      'Key Botanicals': 'Tea Tree Essential Oil, Eucalyptus, Mint, Lemon Extract',
      Usage: '2–3 sprays directly in the mouth as needed',
      'Offer Price': '€49.99 (vs €89.00, −44%)',
      Payment: 'Cash on delivery option (per retailer)',
    },
    images: [
      {
        url: 'https://link.offerte2019.site/landing/ntm/mentalip/3/img/packshot.png',
        alt: 'Mentalip Alito – Flacone spray orale rinfrescante a base di menta, eucalipto e Tea Tree',
        width: 600,
        height: 600,
        source: 'Retailer landing page',
      },
      {
        url: ORAL_MINT_IMG,
        alt: 'Flacone spray orale su pietra chiara con foglie di menta fresca, eucalipto e fette di limone',
        width: 1200,
        height: 896,
        source: 'Shop the World Editorial Studio',
      },
      {
        url: 'https://link.offerte2019.site/landing/ntm/mentalip/3/img/4.png',
        alt: 'Mentalip Alito – Spray tascabile in ambientazione naturale',
        width: 600,
        height: 500,
        source: 'Retailer landing page',
      },
      {
        url: MINT_FRESH_IMG,
        alt: 'Foglie di menta fresca e agrumi per il benessere orale quotidiano',
        width: 1200,
        height: 896,
        source: 'Shop the World Editorial Studio',
      },
    ],
    videos: [],
    pricing: {
      current: 49.99,
      previous: 89.0,
      currency: 'EUR',
      discountPercentage: 44,
    },
    retailer: {
      name: 'Mentalip Alito Italia (Rivenditore Esterno)',
      url: 'https://link.offerte2019.site',
    },
    affiliateUrl:
      'https://link.offerte2019.site/affiliateproject/tracker/click/?pub_id=162d18156abe&land_id=8631',
    canonicalSourceUrl: 'https://link.offerte2019.site/landing/ntm/mentalip/3/',
    reviews: [],
    availability: 'In stock at retailer (2×1 promo in Italy)',
    shippingInformation:
      'Spedizione in Italia gestita dal rivenditore esterno con pagamento alla consegna.',
    returnInformation:
      'Consultare i termini di reso e recesso sul modulo del rivenditore prima della conferma.',
    tags: ['mentalip-alito', 'spray-orale', 'tea-tree', 'menta', 'eucalipto', 'italia'],
    isFeatured: false,
    isNew: true,
    isDemo: false,
    popularityScore: 86,
    priceUpdatedAt: '2026-12-18T16:40:00Z',
    dataSourceNote:
      'Prezzo 2×1 €49,99 (-44% su €89,00) e lista ingredienti verificati sulla landing del rivenditore il 18 dicembre 2026.',
    affiliateDisclosureConfirmed: true,
    seo: {
      metaTitle: 'Mentalip Alito Spray Orale Tea Tree & Menta 2×1 €49,99 | Shop the World',
      metaDescription:
        'Mentalip Alito spray orale tascabile con Tea Tree Oil, eucalipto, menta e limone in offerta 2×1 a €49,99 (-44%) in Italia.',
      keywords: ['mentalip alito', 'spray alito fresco', 'tea tree menta spray orale'],
    },
    status: 'published',
    createdAt: '2026-12-18T16:40:00Z',
    updatedAt: '2026-12-18T16:40:00Z',
  },
  {
    id: 'prod-it-lumaxine-11389',
    slug: 'lumaxine-emulgel-viso-contorno-occhi-bava-lumaca-karite-2x1-italia',
    title: 'Lumaxine – Emulgel Viso e Contorno Occhi con Bava di Lumaca, Karitè e Vitamina E (2×1)',
    originalTitle: 'Lumaxine',
    sourceLanguage: 'it',
    country: { name: 'Italy', slug: 'italy', isoCode: 'IT' },
    category: { name: 'Beauty & Personal Care', slug: 'beauty-personal-care' },
    subcategory: 'Facial Skincare',
    productType: 'Facial & Eye Emulgel',
    shortDescription:
      'Hydrating and smoothing facial and eye-contour emulgel formulated with snail mucin extract, shea butter, and vitamin E — 2-for-1 Italian offer at €49.99.',
    description:
      'Il contorno occhi e la zona delle labbra sono i primi punti del viso a mostrare segni di stanchezza, notti brevi e disidratazione, dove molte creme tradizionali risultano troppo pesanti o poco incisive. Lumaxine è un emulgel cosmetico a rapido assorbimento formulato specificamente per donare freschezza immediata e un aspetto più disteso e riposato allo sguardo.\n\nLa formula combina estratto di bava di lumaca ad effetto filmogeno e levigante cosmetico con burro di karitè nutriente e vitamina E antiossidante, aiutando a mantenere la pelle morbida, elastica e luminosa tutto il giorno. L’offerta italiana 2×1 include due flaconi completi a €49,99 (-50%), permettendoti di seguire con continuità la routine mattina e sera.',
    editorialSections: {
      shortSummary:
        'Emulgel viso e contorno occhi con estratti di bava di lumaca, burro di karitè e vitamina E in offerta 2×1 a €49,99.',
      howItCanBeUsed:
        'Applicare una piccola quantità di emulgel sulla pelle detersa di viso, contorno occhi e contorno labbra, picchiettando delicatamente fino a completo assorbimento.',
      whoItIsSuitableFor:
        'Indicato per chi desidera una texture leggera ma nutriente per idratare il contorno occhi e migliorare l’aspetto di segni di stanchezza e linee sottili.',
      whatMakesOfferInteresting:
        'L’offerta promozionale italiana prevede due flaconi (formato 2×1) a €49,99 con spedizione dedicata tramite il sito ufficiale del rivenditore.',
      buyingConsiderations:
        'Prodotto cosmetico per uso esterno: evitare il contatto diretto con la superficie oculare e consultare l’elenco INCI completo riportato sulla confezione in caso di pelle sensibile.',
      merchantDeliveryNotes:
        'Ordine diretto tramite modulo online sul portale del rivenditore esterno per l’Italia.',
    },
    benefits: [
      'Con estratto di bava di lumaca ad effetto levigante cosmetico',
      'Arricchito con burro di karitè emolliente e vitamina E antiossidante',
      'Texture emulgel fresca adatta a contorno occhi, labbra e viso',
      'Promozione 2×1 a €49,99 (-50%)',
    ],
    features: [
      'Tipologia: Emulgel cosmetico viso e contorno occhi',
      'Attivi principali: Bava di lumaca, Burro di Karitè, Vitamina E',
      'Offerta bundle: 2 flaconi a €49,99',
      'Applicazione mattina e sera su pelle asciutta',
    ],
    specifications: {
      Format: '2 × Facial & Eye Emulgel Bottles (2×1 Offer)',
      'Key Actives': 'Snail Mucin Extract, Shea Butter (Karitè), Vitamin E',
      Area: 'Face, eye contour, and lip perimeter',
      'Offer Price': '€49.99 (vs €99.98, −50%)',
      Routine: 'Daily morning and evening facial application',
    },
    images: [
      {
        url: 'https://link.offerte2019.network/landing/ntm/lumaxine/4/immagini/2377_beKU0SC42I.png',
        alt: 'Lumaxine – Doppia confezione emulgel viso con bava di lumaca in offerta 2×1 a €49,99',
        width: 720,
        height: 480,
        source: 'Retailer landing page',
      },
      {
        url: LIFTING_VANITY_IMG,
        alt: 'Flacone siero e vasetto crema su marmo chiaro per la routine viso levigante quotidiana',
        width: 1200,
        height: 896,
        source: 'Shop the World Editorial Studio',
      },
      {
        url: HYALURONIC_RITUAL_IMG,
        alt: 'Rituale idratante viso in bagno europeo luminoso con siero e crema',
        width: 1200,
        height: 896,
        source: 'Shop the World Editorial Studio',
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
      name: 'Lumaxine Italia (Rivenditore Esterno)',
      url: 'https://link.offerte2019.network',
    },
    affiliateUrl:
      'https://link.offerte2019.network/affiliateproject/tracker/click/?pub_id=162d18156abe&land_id=11389',
    canonicalSourceUrl: 'https://link.offerte2019.network/landing/ntm/lumaxine/4/',
    reviews: [],
    availability: 'In stock at retailer (2×1 promo in Italy)',
    shippingInformation:
      'Spedizione in Italia secondo le modalità indicate nella pagina d’ordine del rivenditore.',
    returnInformation:
      'Verificare le condizioni di reso e garanzia sul sito del rivenditore esterno.',
    tags: ['lumaxine', 'bava-di-lumaca', 'contorno-occhi', 'emulgel-viso', 'italia'],
    isFeatured: true,
    isNew: true,
    isDemo: false,
    popularityScore: 89,
    priceUpdatedAt: '2026-12-18T16:40:00Z',
    dataSourceNote:
      'Offerta 2×1 €49,99 e ingredienti (bava di lumaca, karitè, vitamina E) verificati sulla landing il 18 dicembre 2026.',
    affiliateDisclosureConfirmed: true,
    seo: {
      metaTitle: 'Lumaxine Emulgel Viso Bava di Lumaca 2×1 €49,99 | Shop the World',
      metaDescription:
        'Lumaxine emulgel viso e contorno occhi con estratto di bava di lumaca, burro di karitè e vitamina E in offerta 2×1 a €49,99 in Italia.',
      keywords: ['lumaxine', 'emulgel bava di lumaca', 'crema contorno occhi lumaxine'],
    },
    status: 'published',
    createdAt: '2026-12-18T16:40:00Z',
    updatedAt: '2026-12-18T16:40:00Z',
  },
  {
    id: 'prod-it-relanatur-8872',
    slug: 'relanatur-spray-orale-biancospino-ashwagandha-rilassamento-2x1-italia',
    title: 'Relanatur – Integratore Spray con Biancospino, Ashwagandha e Vitamina B2 (2×1)',
    originalTitle: 'Relanatur',
    sourceLanguage: 'it',
    country: { name: 'Italy', slug: 'italy', isoCode: 'IT' },
    category: { name: 'Health & Wellness', slug: 'health-wellness' },
    subcategory: 'Relaxation & Calm Support',
    productType: 'Botanical Relaxation Spray',
    shortDescription:
      'Plant-based oral relaxation spray formulated with hawthorn (biancospino), ashwagandha, and vitamin B2 — 2-bottle Italian bundle at €49.99.',
    description:
      'Ritmi serrati, impegni familiari e pressione lavorativa possono mettere a dura prova la serenità mentale, rendendo difficile staccare la spina e mantenere lucidità nei momenti più intensi della giornata. Relanatur nasce come integratore alimentare in spray orale pratico e discreto, pensato per accompagnarti ovunque senza bisogno d’acqua quando senti il bisogno di ritrovare calma ed equilibrio.\n\nLa composizione botanica unisce estratti di Biancospino e Ashwagandha con Vitamina B2, piante tradizionalmente apprezzate per favorire il fisiologico rilassamento e il benessere psicofisico (fino a 9 erogazioni al giorno secondo necessità). La promozione italiana propone due confezioni complete a €49,99, ideali per avere una scorta sia a casa sia fuori.',
    editorialSections: {
      shortSummary:
        'Integratore in spray orale con biancospino, ashwagandha e vitamina B2 per supportare calma e benessere quotidiano: due confezioni a €49,99.',
      howItCanBeUsed:
        'Assumere tramite erogazione orale secondo le indicazioni riportate sull’etichetta del flacone, fino a un massimo di 9 spruzzi giornalieri nei momenti di maggiore tensione.',
      whoItIsSuitableFor:
        'Indicato per adulti sottoposti a ritmi lavorativi o familiari impegnativi che cercano un supporto botanico pratico senza acqua.',
      whatMakesOfferInteresting:
        'L’offerta promozionale include due confezioni spray di Relanatur a €49,99 con acquisto diretto sul portale del rivenditore.',
      buyingConsiderations:
        'Gli integratori alimentari non vanno intesi come sostituti di una dieta varia e di uno stile di vita sano. Consultare il medico in gravidanza, allattamento o in caso di terapie farmacologiche concomitanti.',
      merchantDeliveryNotes:
        'Ordine online sul sito del rivenditore esterno con assistenza dedicata in Italia.',
    },
    benefits: [
      'Formula botanica con estratti di Biancospino, Ashwagandha e Vitamina B2',
      'Formato spray orale sublinguale pratico da assumere ovunque senza acqua',
      'Utilizzo flessibile fino a 9 erogazioni al giorno secondo necessità',
      'Promozione attiva con due confezioni a €49,99',
    ],
    features: [
      'Tipologia: Integratore alimentare in spray orale',
      'Attivi principali: Biancospino, Ashwagandha, Vitamina B2',
      'Bundle promozionale: 2 confezioni a €49,99',
      'Formato tascabile pronto all’uso',
    ],
    specifications: {
      Format: '2 × Oral Spray Bottles (2-Pack Promo)',
      'Key Botanicals & Vitamins': 'Hawthorn (Biancospino), Ashwagandha, Vitamin B2',
      Usage: 'Up to 9 sprays daily per product label',
      'Offer Price': '€49.99',
      Distribution: 'Direct external retailer order in Italy',
    },
    images: [
      {
        url: 'https://link.offerte2019.info/landing/htf/relanatur_2x49/3/images/beauty/spa.png',
        alt: 'Relanatur – Due flaconi spray con biancospino e ashwagandha a €49,99',
        width: 720,
        height: 480,
        source: 'Retailer landing page',
      },
      {
        url: HAWTHORN_CALM_IMG,
        alt: 'Flacone spray blu satinato con bacche di biancospino, radice di ashwagandha e tisana alla camomilla',
        width: 1200,
        height: 896,
        source: 'Shop the World Editorial Studio',
      },
      {
        url: 'https://link.offerte2019.info/landing/htf/relanatur_2x49/3/images/beauty/banner.png',
        alt: 'Relanatur – Dettaglio flacone integratore spray rilassante',
        width: 600,
        height: 480,
        source: 'Retailer landing page',
      },
    ],
    videos: [],
    pricing: {
      current: 49.99,
      previous: null,
      currency: 'EUR',
      discountPercentage: null,
    },
    retailer: {
      name: 'Relanatur Italia (Rivenditore Esterno)',
      url: 'https://link.offerte2019.info',
    },
    affiliateUrl:
      'https://link.offerte2019.info/affiliateproject/tracker/click/?pub_id=162d18156abe&land_id=8872',
    canonicalSourceUrl: 'https://link.offerte2019.info/landing/htf/relanatur_2x49/3/',
    reviews: [],
    availability: 'In stock at retailer (2-pack promo in Italy)',
    shippingInformation:
      'Spedizione in Italia gestita dal rivenditore secondo i termini indicati al checkout.',
    returnInformation:
      'Consultare i termini di reso e assistenza sul sito del rivenditore prima dell’ordine.',
    tags: ['relanatur', 'biancospino', 'ashwagandha', 'spray-relax', 'benessere', 'italia'],
    isFeatured: false,
    isNew: true,
    isDemo: false,
    popularityScore: 84,
    priceUpdatedAt: '2026-12-18T16:40:00Z',
    dataSourceNote:
      'Promozione 2 confezioni a €49,99 e componenti (biancospino, ashwagandha, vitamina B2) verificati sulla landing il 18 dicembre 2026.',
    affiliateDisclosureConfirmed: true,
    seo: {
      metaTitle: 'Relanatur Spray Biancospino & Ashwagandha 2 Confezioni €49,99 | Shop the World',
      metaDescription:
        'Scopri Relanatur: integratore in spray orale con biancospino, ashwagandha e vitamina B2 per il rilassamento quotidiano in offerta 2× €49,99.',
      keywords: ['relanatur', 'integratore spray biancospino ashwagandha', 'relanatur italia'],
    },
    status: 'published',
    createdAt: '2026-12-18T16:40:00Z',
    updatedAt: '2026-12-18T16:40:00Z',
  },
  {
    id: 'prod-it-gastroref-stop-11426',
    slug: 'gastroref-stop-integratore-digestivo-altea-malva-aloe-2x1-italia',
    title: 'GastroRef Stop – Integratore Emolliente con Radice di Altea, Malva e Gel di Aloe (2×1)',
    originalTitle: 'GastroRef Stop',
    sourceLanguage: 'it',
    country: { name: 'Italy', slug: 'italy', isoCode: 'IT' },
    category: { name: 'Health & Wellness', slug: 'health-wellness' },
    subcategory: 'Digestive Comfort',
    productType: 'Digestive Herbal Supplement',
    shortDescription:
      'Soothing herbal digestive supplement combining marshmallow root (altea), mallow leaf (malva), and aloe gel — Italian 2-for-1 promo at €49.99.',
    description:
      'Tornare a godersi i pasti e le cene in compagnia senza quella fastidiosa sensazione di bruciore o pesantezza post-prandiale migliora sensibilmente la qualità della giornata. GastroRef Stop è un integratore alimentare formulato appositamente per accompagnare il fisiologico benessere gastrico e favorire una digestione più confortevole e regolare attraverso estratti vegetali ad azione emolliente.\n\nLa sua formula associa estratto di radice di Altea, foglie di Malva e gel di Aloe vera, ingredienti tradizionalmente selezionati per lenire e proteggere la funzionalità delle mucose dell’apparato digerente. Con l’offerta italiana 2×1 ricevi due barattoli completi a €49,99 (-50%), con la comodità del pagamento alla consegna e dell’assistenza dedicata.',
    editorialSections: {
      shortSummary:
        'Integratore in compresse a base di radice di altea, foglie di malva e gel di aloe vera per il benessere digestivo quotidiano: 2 barattoli a €49,99.',
      howItCanBeUsed:
        'Assumere con un bicchiere d’acqua seguendo la posologia giornaliera indicata sulla confezione, preferibilmente dopo i pasti principali.',
      whoItIsSuitableFor:
        'Indicato per adulti che cercano un supporto vegetale delicato per favorire il comfort digestivo e ridurre la sensazione di pesantezza post-prandiale.',
      whatMakesOfferInteresting:
        'La promozione 2×1 mette a disposizione due barattoli di GastroRef Stop a €49,99 (-50% rispetto al valore di due unità) con pagamento alla consegna.',
      buyingConsiderations:
        'Non sostituisce terapie mediche per reflusso gastroesofageo o patologie gastriche croniche: consultare il proprio medico o farmacista in caso di sintomi persistenti o terapie in corso.',
      merchantDeliveryNotes:
        'Ordine diretto tramite modulo del rivenditore in Italia con pagamento alla consegna disponibile.',
    },
    benefits: [
      'Azione sinergica emolliente di Altea, foglie di Malva e gel di Aloe vera',
      'Aiuta a sostenere il comfort gastrico e una digestione regolare',
      'Formato pratico in compresse per la routine post-pasto',
      'Promozione 2×1 a €49,99 (-50%) con pagamento alla consegna',
    ],
    features: [
      'Tipologia: Integratore alimentare vegetale in barattolo',
      'Estratti chiave: Radice di Altea, Foglie di Malva, Gel di Aloe',
      'Offerta bundle: 2 confezioni a €49,99',
      'Senza ricetta, gestito tramite rivenditore esterno',
    ],
    specifications: {
      Format: '2 × Supplement Jars (2×1 Offer)',
      'Key Botanicals': 'Marshmallow Root (Altea), Mallow Leaf (Malva), Aloe Gel',
      Purpose: 'Emollient digestive and mucosal comfort support',
      'Offer Price': '€49.99 (vs €99.98, −50%)',
      Payment: 'Cash on delivery option (per retailer)',
    },
    images: [
      {
        url: 'https://offerte2019.network/landing/ntm/gastrorefstop_1x49/5/wp-content/uploads/2023/03/img-1.png',
        alt: 'GastroRef Stop – Doppia confezione integratore digestivo con offerta 2×1 €49,99',
        width: 720,
        height: 480,
        source: 'Retailer landing page',
      },
      {
        url: DIGESTIVE_ALOE_IMG,
        alt: 'Foglie fresche di aloe vera, fiori di malva e radici essiccate di altea con tisana digestiva',
        width: 1200,
        height: 896,
        source: 'Shop the World Editorial Studio',
      },
      {
        url: 'https://offerte2019.network/landing/ntm/gastrorefstop_1x49/5/wp-content/uploads/2023/03/img-3.png',
        alt: 'GastroRef Stop – Supporto quotidiano per il benessere digestivo',
        width: 720,
        height: 480,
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
      name: 'GastroRef Stop Italia (Rivenditore Esterno)',
      url: 'https://offerte2019.network',
    },
    affiliateUrl:
      'https://offerte2019.network/affiliateproject/tracker/click/?pub_id=162d18156abe&land_id=11426',
    canonicalSourceUrl: 'https://offerte2019.network/landing/ntm/gastrorefstop_1x49/5/',
    reviews: [],
    availability: 'In stock at retailer (2×1 promo in Italy)',
    shippingInformation:
      'Spedizione in Italia gestita dal rivenditore esterno con possibilità di pagamento alla consegna.',
    returnInformation:
      'Verificare le condizioni di reso e diritto di recesso sul modulo del rivenditore prima dell’ordine.',
    tags: ['gastroref-stop', 'digestione', 'altea', 'malva', 'aloe', 'italia'],
    isFeatured: false,
    isNew: true,
    isDemo: false,
    popularityScore: 87,
    priceUpdatedAt: '2026-12-18T16:40:00Z',
    dataSourceNote:
      'Offerta 2×1 €49,99 e ingredienti vegetali (altea, malva, aloe) verificati sulla landing del rivenditore il 18 dicembre 2026.',
    affiliateDisclosureConfirmed: true,
    seo: {
      metaTitle: 'GastroRef Stop Integratore Altea, Malva & Aloe 2×1 €49,99 | Shop the World',
      metaDescription:
        'GastroRef Stop integratore digestivo con estratto di radice di altea, foglie di malva e gel di aloe vera in offerta 2×1 a €49,99 in Italia.',
      keywords: ['gastroref stop', 'integratore altea malva aloe', 'benessere digestivo'],
    },
    status: 'published',
    createdAt: '2026-12-18T16:40:00Z',
    updatedAt: '2026-12-18T16:40:00Z',
  },
  {
    id: 'prod-it-saldetox-himalaya-10668',
    slug: 'saldetox-himalaya-bendaggi-gambe-sale-rosa-escina-2x1-italia',
    title: 'Saldetox Himalaya – Bendaggi Cosmetici Gambe con Sale Rosa dell’Himalaya ed Escina (2×1)',
    originalTitle: 'Saldetox Himalaya',
    sourceLanguage: 'it',
    country: { name: 'Italy', slug: 'italy', isoCode: 'IT' },
    category: { name: 'Beauty & Personal Care', slug: 'beauty-personal-care' },
    subcategory: 'Body & Leg Cosmetics',
    productType: 'Botanical Leg Wraps',
    shortDescription:
      '20–30 minute home spa cosmetic leg wraps infused with Himalayan pink salt minerals and horse chestnut escin — 2-for-1 Italian promo at €54.99.',
    description:
      'Concedersi un trattamento corpo professionale di tipo spa senza uscire di casa è uno dei modi più efficaci per ritrovare gambe più leggere, sgonfie e toniche alla fine di una settimana impegnativa. Saldetox Himalaya propone un rituale domiciliare pratico in bende cosmetiche pronte all’uso, studiate per avvolgere l’arto dalla caviglia fino alla coscia in soli 20–30 minuti di posa.\n\nLa lozione imbibente associa cristalli di Sale Rosa dell’Himalaya ricchi di minerali ed Escina da ippocastano, ingrediente molto apprezzato nella cosmesi drenante per donare freschezza, comfort superficiale e un aspetto cutaneo più compatto. La promozione italiana 2×1 include due confezioni complete al prezzo speciale di €54,99.',
    editorialSections: {
      shortSummary:
        'Trattamento in bende imbibite al Sale Rosa dell’Himalaya ed Escina per gambe leggere e toniche, in offerta 2×1 a €54,99.',
      howItCanBeUsed:
        'Aprire la busta e avvolgere il bendaggio partendo dalla caviglia fino alla coscia, lasciando in posa per 20–30 minuti prima di rimuovere e massaggiare il residuo.',
      whoItIsSuitableFor:
        'Indicato per adulti che desiderano un impacco cosmetico casalingo di tipo spa per attenuare la sensazione di pesantezza alle gambe e migliorare l’aspetto cutaneo.',
      whatMakesOfferInteresting:
        'La promozione 2×1 fornisce due kit completi al prezzo di €54,99 per prolungare il ciclo di applicazioni settimanali.',
      buyingConsiderations:
        'Cosmetico per uso esterno su pelle integra: contiene Glycerin, PEG-40 hydrogenated castor oil e Parfum (lista INCI riportata sul sito). Evitare l’uso su ferite aperte o irritazioni cutanee.',
      merchantDeliveryNotes:
        'Spedizione e gestione dell’ordine curate dal rivenditore esterno in Italia.',
    },
    benefits: [
      'Formula cosmetica con Sale Rosa dell’Himalaya ed Escina da ippocastano',
      'Trattamento in bende pronte all’uso con tempo di posa di 20–30 minuti',
      'Dona sensazione di freschezza, leggerezza e pelle più compatta',
      'Offerta 2×1: due confezioni a €54,99',
    ],
    features: [
      'Tipologia: Bendaggi cosmetici pronti all’uso per gambe',
      'Attivi caratterizzanti: Sale Rosa dell’Himalaya ed Escina',
      'Zona di applicazione: Dalla caviglia alla coscia (20–30 min)',
      'Promozione 2×1 a €54,99',
    ],
    specifications: {
      Format: '2 × Cosmetic Leg Wrap Packs (2×1 Offer)',
      'Key Actives': 'Himalayan Pink Salt & Horse Chestnut Escin',
      'Pose Time': '20–30 minutes from ankle to thigh',
      'Offer Price': '€54.99',
      Application: 'External home spa body wrap treatment',
    },
    images: [
      {
        url: 'https://offerte2019.store/landing/ntm/saldetoxhimalaya_2x54/4/images/4x1.png',
        alt: 'Saldetox Himalaya – Confezione bendaggi cosmetici gambe al Sale dell’Himalaya',
        width: 720,
        height: 480,
        source: 'Retailer landing page',
      },
      {
        url: HIMALAYAN_WRAP_IMG,
        alt: 'Bende di cotone arrotolate con sale rosa dell’Himalaya e castagne di ippocastano su pietra chiara',
        width: 1200,
        height: 896,
        source: 'Shop the World Editorial Studio',
      },
      {
        url: 'https://offerte2019.store/landing/ntm/saldetoxhimalaya_2x54/4/images/750x500x1.jpg',
        alt: 'Cristalli naturali di Sale Rosa dell’Himalaya ricchi di minerali',
        width: 750,
        height: 500,
        source: 'Retailer landing page',
      },
      {
        url: HIMALAYAN_SPA_IMG,
        alt: 'Rituale spa domestico con sali minerali dell’Himalaya su legno chiaro',
        width: 1200,
        height: 896,
        source: 'Shop the World Editorial Studio',
      },
    ],
    videos: [],
    pricing: {
      current: 54.99,
      previous: null,
      currency: 'EUR',
      discountPercentage: null,
    },
    retailer: {
      name: 'Saldetox Himalaya Italia (Rivenditore Esterno)',
      url: 'https://offerte2019.store',
    },
    affiliateUrl:
      'https://offerte2019.store/affiliateproject/tracker/click/?pub_id=162d18156abe&land_id=10668',
    canonicalSourceUrl: 'https://offerte2019.store/landing/ntm/saldetoxhimalaya_2x54/4/',
    reviews: [],
    availability: 'In stock at retailer (2×1 promo in Italy)',
    shippingInformation:
      'Spedizione in Italia gestita dal rivenditore esterno secondo le condizioni di checkout.',
    returnInformation:
      'Verificare i termini di reso e recesso sul sito del rivenditore prima dell’ordine.',
    tags: ['saldetox-himalaya', 'bendaggi-gambe', 'sale-himalaya', 'escina', 'italia'],
    isFeatured: false,
    isNew: true,
    isDemo: false,
    popularityScore: 86,
    priceUpdatedAt: '2026-12-18T16:40:00Z',
    dataSourceNote:
      'Prezzo 2×1 €54,99, modalità di posa (20–30 min) e ingredienti INCI verificati sulla landing il 18 dicembre 2026.',
    affiliateDisclosureConfirmed: true,
    seo: {
      metaTitle: 'Saldetox Himalaya Bendaggi Gambe 2×1 €54,99 | Shop the World',
      metaDescription:
        'Saldetox Himalaya bendaggi cosmetici per gambe con Sale Rosa dell’Himalaya ed Escina in offerta 2×1 a €54,99 in Italia.',
      keywords: ['saldetox himalaya', 'bendaggi sale himalaya escina', 'bende gambe saldetox'],
    },
    status: 'published',
    createdAt: '2026-12-18T16:40:00Z',
    updatedAt: '2026-12-18T16:40:00Z',
  },
  {
    id: 'prod-it-slim-legs-bendaggi-10667',
    slug: 'slim-legs-bendaggi-cosmetici-te-verde-ananas-bromelina-2x1-italia',
    title: 'Slim Legs Bendaggi – Bende Cosmetiche Gambe con Tè Verde e Bromelina di Ananas (2×1)',
    originalTitle: 'Slim Legs Bendaggi',
    sourceLanguage: 'it',
    country: { name: 'Italy', slug: 'italy', isoCode: 'IT' },
    category: { name: 'Beauty & Personal Care', slug: 'beauty-personal-care' },
    subcategory: 'Body & Leg Cosmetics',
    productType: 'Botanical Leg Wraps',
    shortDescription:
      'Botanical cosmetic leg wraps enriched with antioxidant green tea extract and pineapple bromelain for a 20–30 minute soothing wrap — 2-for-1 at €54.99.',
    description:
      'Ritenzione idrica e sensazione di pesantezza sugli arti inferiori si combattono al meglio combinando movimento costante e rituali cosmetici mirati. Slim Legs Bendaggi porta a casa tua la praticità dei bendaggi estetici imbibiti monouso con buste dotate di invito allo strappo, studiate per un’applicazione rapida dalla caviglia fino alla coscia con soli 20–30 minuti di posa.\n\nLa formulazione cosmetica abbina estratto di Tè Verde ricco di polifenoli antiossidanti e Bromelina naturale da Ananas, due attivi botanici scelti per favorire la sensazione di leggerezza e lasciare la pelle delle gambe visibilmente più tonica, fresca e levigata. Con l’offerta italiana 2×1 ottieni due confezioni complete al prezzo di una a €54,99.',
    editorialSections: {
      shortSummary:
        'Bende cosmetiche gambe con Tè Verde e Bromelina di Ananas da applicare dalla caviglia alla coscia per 20–30 minuti: 2 confezioni a €54,99.',
      howItCanBeUsed:
        'Aprire la busta tramite gli inviti allo strappo e avvolgere il bendaggio partendo dalla caviglia fino alla coscia; tenere in posa 20–30 minuti prima di rimuovere.',
      whoItIsSuitableFor:
        'Adatto ad adulti che cercano un trattamento cosmetico drenante e tonificante in bende pratiche per gambe e profilo degli arti inferiori.',
      whatMakesOfferInteresting:
        'Con la promozione 2×1 si ricevono due confezioni di Slim Legs Bendaggi a €54,99 totali.',
      buyingConsiderations:
        'Cosmetico per uso esterno esclusivamente su pelle integra; verificare la lista INCI completa (contiene Glycerin, PEG-40 hydrogenated castor oil, Parfum) ed evitare l’uso in caso di sensibilità cutanea.',
      merchantDeliveryNotes:
        'Ordine diretto tramite il portale esterno del rivenditore con consegna in Italia.',
    },
    benefits: [
      'Estratti botanici di Tè Verde antiossidante e Bromelina naturale da Ananas',
      'Bende pronte all’uso con pratici inviti allo strappo',
      'Tempo di posa rapido di 20–30 minuti dalla caviglia alla coscia',
      'Promozione 2×1 a €54,99',
    ],
    features: [
      'Tipologia: Bende cosmetiche imbibite per gambe',
      'Estratti caratterizzanti: Tè Verde e Ananas (Bromelina)',
      'Posa consigliata: 20–30 minuti',
      'Bundle promozionale: 2 confezioni a €54,99',
    ],
    specifications: {
      Format: '2 × Pre-Soaked Leg Wrap Packs (2×1 Offer)',
      'Key Botanicals': 'Green Tea Extract & Pineapple Bromelain',
      'Application Zone': 'Ankles to thighs (20–30 min pose)',
      'Offer Price': '€54.99',
      Category: 'Home Spa Leg Cosmetics',
    },
    images: [
      {
        url: 'https://link.offerte2019.space/landing/ntm/slimlegsbendaggi_2x54/4/images/4x1.png',
        alt: 'Slim Legs Bendaggi – Buste verdi bendaggi cosmetici gambe al Tè Verde e Ananas',
        width: 720,
        height: 480,
        source: 'Retailer landing page',
      },
      {
        url: HIMALAYAN_WRAP_IMG,
        alt: 'Bendaggi cosmetici arrotolati con foglie di tè verde e fette di ananas su pietra naturale',
        width: 1200,
        height: 896,
        source: 'Shop the World Editorial Studio',
      },
      {
        url: 'https://link.offerte2019.space/landing/ntm/slimlegsbendaggi_2x54/4/images/the-verde.jpg',
        alt: 'Foglie fresche di tè verde utilizzate negli estratti botanici',
        width: 720,
        height: 480,
        source: 'Retailer landing page',
      },
      {
        url: BODY_SPA_IMG,
        alt: 'Rituale spa domestico con ingredienti botanici mediterranei per la pelle del corpo',
        width: 1200,
        height: 896,
        source: 'Shop the World Editorial Studio',
      },
    ],
    videos: [],
    pricing: {
      current: 54.99,
      previous: null,
      currency: 'EUR',
      discountPercentage: null,
    },
    retailer: {
      name: 'Slim Legs Bendaggi Italia (Rivenditore Esterno)',
      url: 'https://link.offerte2019.space',
    },
    affiliateUrl:
      'https://link.offerte2019.space/affiliateproject/tracker/click/?pub_id=162d18156abe&land_id=10667',
    canonicalSourceUrl: 'https://link.offerte2019.space/landing/ntm/slimlegsbendaggi_2x54/4/',
    reviews: [],
    availability: 'In stock at retailer (2×1 promo in Italy)',
    shippingInformation:
      'Consegna in Italia gestita direttamente dal rivenditore esterno.',
    returnInformation:
      'Consultare i termini di reso e recesso sul sito del rivenditore prima dell’ordine.',
    tags: ['slim-legs', 'bendaggi-gambe', 'te-verde', 'ananas', 'bromelina', 'italia'],
    isFeatured: false,
    isNew: true,
    isDemo: false,
    popularityScore: 85,
    priceUpdatedAt: '2026-12-18T16:40:00Z',
    dataSourceNote:
      'Prezzo 2×1 €54,99, posa 20–30 min e formulazione tè verde/ananas verificati sulla landing il 18 dicembre 2026.',
    affiliateDisclosureConfirmed: true,
    seo: {
      metaTitle: 'Slim Legs Bendaggi Gambe Tè Verde & Ananas 2×1 €54,99 | Shop the World',
      metaDescription:
        'Slim Legs Bendaggi: bende cosmetiche per gambe con Tè Verde e Bromelina di Ananas in offerta 2×1 a €54,99 in Italia.',
      keywords: ['slim legs bendaggi', 'bende gambe te verde ananas', 'bendaggi cosmetici'],
    },
    status: 'published',
    createdAt: '2026-12-18T16:40:00Z',
    updatedAt: '2026-12-18T16:40:00Z',
  },
  {
    id: 'prod-it-fast-lifting-11395',
    slug: 'fast-lifting-crema-viso-acido-ialuronico-burro-karite-2x1-italia',
    title: 'Fast Lifting – Crema Viso Cosmetica con Acido Ialuronico e Burro di Karitè (2×1)',
    originalTitle: 'Fast Lifting',
    sourceLanguage: 'it',
    country: { name: 'Italy', slug: 'italy', isoCode: 'IT' },
    category: { name: 'Beauty & Personal Care', slug: 'beauty-personal-care' },
    subcategory: 'Facial Skincare',
    productType: 'Anti-Aging Facial Cream',
    shortDescription:
      'Smoothing daily facial cream formulated with hyaluronic acid and rich shea butter to hydrate and soften fine lines — 2-for-1 Italian promo at €49.99 (-50%).',
    description:
      'Quando la pelle del viso perde tono ed elasticità con il passare degli anni o a causa di esposizioni e stress quotidiano, scegliere una crema ricca ma equilibrata fa subito la differenza allo specchio. Fast Lifting è una crema viso cosmetica ad uso quotidiano formulata per idratare intensamente l’epidermide, attenuare la secchezza e donare al volto un aspetto più disteso, luminoso e uniforme.\n\nLa composizione unisce Acido Ialuronico ad azione umettante e rimpolpante cosmetica con Burro di Karitè nutriente ed emolliente, creando una texture vellutata ideale sia al mattino sia alla sera. L’offerta italiana 2×1 raddoppia la convenienza con due vasetti completi a €49,99 (-50%) e pagamento diretto alla consegna.',
    editorialSections: {
      shortSummary:
        'Crema viso levigante con Acido Ialuronico e Burro di Karitè per idratazione ed elasticità quotidiana: 2 vasetti a €49,99 (-50%).',
      howItCanBeUsed:
        'Dopo la detersione serale e mattutina, applicare una piccola quantità di crema su viso e collo con movimenti leggeri dal centro verso l’esterno fino ad assorbimento.',
      whoItIsSuitableFor:
        'Indicata per pelli normali, secche o mature che cercano un trattamento cosmetico idratante quotidiano per attenuare l’aspetto di segni sottili e perdita di tono.',
      whatMakesOfferInteresting:
        'La promozione 2×1 consente di ricevere due vasetti di Fast Lifting al prezzo di €49,99 (-50%) con pagamento alla consegna disponibile.',
      buyingConsiderations:
        'Cosmetico per uso topico esterno: eseguire una prova su una piccola zona del polso in caso di pelle molto reattiva e verificare l’INCI completo sulla confezione.',
      merchantDeliveryNotes:
        'Ordine diretto tramite modulo del rivenditore in Italia con pagamento alla consegna e assistenza dedicata.',
    },
    benefits: [
      'Con Acido Ialuronico idratante e Burro di Karitè nutriente',
      'Aiuta a rendere la pelle del viso più morbida, elastica e uniforme',
      'Texture cremosa adatta alla routine skincare mattina e sera',
      'Offerta 2×1 a €49,99 (-50%) con pagamento alla consegna',
    ],
    features: [
      'Tipologia: Crema viso cosmetica quotidiana in vasetto',
      'Attivi principali: Acido Ialuronico e Burro di Karitè',
      'Bundle promozionale: 2 confezioni (2×1) a €49,99',
      'Pagamento alla consegna disponibile sul sito del rivenditore',
    ],
    specifications: {
      Format: '2 × Facial Cream Jars (2×1 Offer)',
      'Key Actives': 'Hyaluronic Acid & Shea Butter (Burro di Karitè)',
      Routine: 'Morning and evening face & neck care',
      'Offer Price': '€49.99 (vs €99.98, −50%)',
      Payment: 'Cash on delivery option (per retailer)',
    },
    images: [
      {
        url: 'https://offerte2019.network/landing/htf/fastlifting_2x49/6/wp-content/uploads/2023/03/img-1.png',
        alt: 'Fast Lifting – Due vasetti crema viso anti-age con acido ialuronico e karitè',
        width: 720,
        height: 480,
        source: 'Retailer landing page',
      },
      {
        url: LIFTING_VANITY_IMG,
        alt: 'Vasetto crema viso e siero su marmo chiaro per la routine idratante quotidiana',
        width: 1200,
        height: 896,
        source: 'Shop the World Editorial Studio',
      },
      {
        url: PLATINUM_CREAM_IMG,
        alt: 'Burro di karitè naturale su pietra chiara a richiamo della formula emolliente',
        width: 1200,
        height: 896,
        source: 'Shop the World Editorial Studio',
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
      name: 'Fast Lifting Italia (Rivenditore Esterno)',
      url: 'https://offerte2019.network',
    },
    affiliateUrl:
      'https://offerte2019.network/affiliateproject/tracker/click/?pub_id=162d18156abe&land_id=11395',
    canonicalSourceUrl: 'https://offerte2019.network/landing/htf/fastlifting_2x49/6/',
    reviews: [],
    availability: 'In stock at retailer (2×1 promo in Italy)',
    shippingInformation:
      'Spedizione in Italia gestita dal rivenditore esterno con pagamento alla consegna.',
    returnInformation:
      'Consultare i termini di reso e assistenza post-vendita sul sito del rivenditore.',
    tags: ['fast-lifting', 'crema-viso', 'acido-ialuronico', 'burro-karite', 'italia'],
    isFeatured: false,
    isNew: true,
    isDemo: false,
    popularityScore: 86,
    priceUpdatedAt: '2026-12-18T16:40:00Z',
    dataSourceNote:
      'Offerta 2×1 €49,99 (-50%) e attivi (Acido Ialuronico, Burro di Karitè) verificati sulla landing il 18 dicembre 2026.',
    affiliateDisclosureConfirmed: true,
    seo: {
      metaTitle: 'Fast Lifting Crema Viso Acido Ialuronico 2×1 €49,99 | Shop the World',
      metaDescription:
        'Fast Lifting crema viso levigante con Acido Ialuronico e Burro di Karitè in promozione 2×1 a €49,99 (-50%) con pagamento alla consegna.',
      keywords: ['fast lifting', 'crema acido ialuronico karite', 'fast lifting 2x1'],
    },
    status: 'published',
    createdAt: '2026-12-18T16:40:00Z',
    updatedAt: '2026-12-18T16:40:00Z',
  },
  {
    id: 'prod-it-age-restart-11423',
    slug: 'age-restart-crema-viso-anti-age-acido-ialuronico-karite-2x1-italia',
    title: 'Age Restart – Crema Viso Anti-Age con Acido Ialuronico e Burro di Karitè (2×1)',
    originalTitle: 'Age Restart',
    sourceLanguage: 'it',
    country: { name: 'Italy', slug: 'italy', isoCode: 'IT' },
    category: { name: 'Beauty & Personal Care', slug: 'beauty-personal-care' },
    subcategory: 'Facial Skincare',
    productType: 'Nourishing Facial Cream',
    shortDescription:
      'Daily nourishing facial cream pairing hyaluronic acid hydration with soothing shea butter — Italian 2-for-1 promo at €49.99 (-50%) with cash on delivery.',
    description:
      'Prendersi cura del viso e del collo ogni giorno aiuta a contrastare la perdita di idratazione e a preservare più a lungo la naturale compattezza della pelle. Age Restart è una crema viso cosmetica nutriente pensata per accompagnare la routine giorno e notte di pelli mature, secche o segnate dal tempo che desiderano ritrovare comfort e setosità.\n\nLa formula associa Acido Ialuronico — fondamentale per trattenere l’acqua nei tessuti superficiali — e Burro di Karitè emolliente per lasciare la cute più morbida, elastica e visibilmente levigata. Grazie alla promozione italiana 2×1 puoi ordinare due vasetti a €49,99 anziché €99,98 (-50%), beneficiando della comodità del pagamento alla consegna.',
    editorialSections: {
      shortSummary:
        'Crema viso nutriente Age Restart con Acido Ialuronico e Burro di Karitè in promozione 2×1 a €49,99 (-50%).',
      howItCanBeUsed:
        'Applicare quotidianamente su viso e décolleté puliti mattina e sera con leggeri sfioramenti verso l’alto fino a completo assorbimento.',
      whoItIsSuitableFor:
        'Consigliata per pelli spente, disidratate o segnate dal tempo che necessitano di idratazione profonda cosmetica e comfort lipidico.',
      whatMakesOfferInteresting:
        'L’offerta 2×1 propone due vasetti di Age Restart a €49,99 anziché €99,98 (-50%) con pagamento alla consegna disponibile in Italia.',
      buyingConsiderations:
        'Cosmetico esclusivamente per uso esterno: verificare l’elenco completo degli ingredienti sull’etichetta e testare su una piccola zona prima dell’uso regolare.',
      merchantDeliveryNotes:
        'Ordine diretto tramite modulo online sul portale del rivenditore esterno per l’Italia.',
    },
    benefits: [
      'Sinergia cosmetica di Acido Ialuronico e Burro di Karitè emolliente',
      'Aiuta a mantenere la pelle idratata, elastica e levigata al tatto',
      'Ideale come base idratante giorno o crema nutriente notte',
      'Promozione 2×1 a €49,99 (-50%) con pagamento alla consegna',
    ],
    features: [
      'Tipologia: Crema viso idratante e nutriente in vasetto',
      'Ingredienti chiave: Acido Ialuronico e Burro di Karitè',
      'Offerta bundle: 2 vasetti (2×1) a €49,99',
      'Spedizione e assistenza clienti 7/7 gestite dal rivenditore',
    ],
    specifications: {
      Format: '2 × Facial Cream Jars (2×1 Offer)',
      'Key Actives': 'Hyaluronic Acid & Shea Butter',
      'Target Areas': 'Face, neck, and décolleté',
      'Offer Price': '€49.99 (vs €99.98, −50%)',
      Payment: 'Cash on delivery option (per retailer)',
    },
    images: [
      {
        url: 'https://offerte2019.info/landing/ntm/agerestart_2x49/6/wp-content/uploads/2023/03/img-1.png',
        alt: 'Age Restart – Due vasetti crema viso idratante con acido ialuronico e burro di karitè',
        width: 720,
        height: 480,
        source: 'Retailer landing page',
      },
      {
        url: HYALURONIC_RITUAL_IMG,
        alt: 'Routine skincare quotidiana con siero e crema viso idratante in luce naturale',
        width: 1200,
        height: 896,
        source: 'Shop the World Editorial Studio',
      },
      {
        url: LIFTING_VANITY_IMG,
        alt: 'Vasetto crema viso su marmo chiaro per trattamento giorno e notte',
        width: 1200,
        height: 896,
        source: 'Shop the World Editorial Studio',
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
      name: 'Age Restart Italia (Rivenditore Esterno)',
      url: 'https://offerte2019.info',
    },
    affiliateUrl:
      'https://offerte2019.info/affiliateproject/tracker/click/?pub_id=162d18156abe&land_id=11423',
    canonicalSourceUrl: 'https://offerte2019.info/landing/ntm/agerestart_2x49/6/',
    reviews: [],
    availability: 'In stock at retailer (2×1 promo in Italy)',
    shippingInformation:
      'Spedizione in Italia con pagamento alla consegna tramite rivenditore esterno.',
    returnInformation:
      'Verificare i termini di reso e recesso sul sito del rivenditore prima dell’ordine.',
    tags: ['age-restart', 'crema-viso', 'acido-ialuronico', 'karite', 'skincare', 'italia'],
    isFeatured: false,
    isNew: true,
    isDemo: false,
    popularityScore: 85,
    priceUpdatedAt: '2026-12-18T16:40:00Z',
    dataSourceNote:
      'Offerta 2×1 €49,99 (-50%) e attivi (Acido Ialuronico, Burro di Karitè) verificati sulla landing il 18 dicembre 2026.',
    affiliateDisclosureConfirmed: true,
    seo: {
      metaTitle: 'Age Restart Crema Viso Acido Ialuronico 2×1 €49,99 | Shop the World',
      metaDescription:
        'Age Restart crema viso anti-age con Acido Ialuronico e Burro di Karitè in offerta 2×1 a €49,99 (-50%) in Italia.',
      keywords: ['age restart', 'crema viso age restart', 'crema ialuronico karite'],
    },
    status: 'published',
    createdAt: '2026-12-18T16:40:00Z',
    updatedAt: '2026-12-18T16:40:00Z',
  },
  {
    id: 'prod-it-joven-mask-10277',
    slug: 'joven-mask-maschera-viso-peel-off-acido-ialuronico-alginati-2x1-italia',
    title: 'Joven MASK – Maschera Viso Peel-Off Liofilizzata con Acido Ialuronico e Alginati (2×1)',
    originalTitle: 'Joven MASK | MASCHERA ANTIRUGHE PELL OFF',
    sourceLanguage: 'it',
    country: { name: 'Italy', slug: 'italy', isoCode: 'IT' },
    category: { name: 'Beauty & Personal Care', slug: 'beauty-personal-care' },
    subcategory: 'Facial Masks',
    productType: 'Peel-Off Facial Mask',
    shortDescription:
      'Preservative-free freeze-dried peel-off facial mask formulated with hyaluronic acid and marine alginates for a 20-minute hydrating ritual — 2-for-1 at €49.99 (-49%).',
    description:
      'Ottenere una maschera viso fresca al momento, priva di conservanti aggiunti e ricca di attivi integri, trasforma la cura settimanale del viso in un trattamento da istituto di bellezza. Joven MASK nasce con una formula liofilizzata innovativa pensata proprio per mantenere intatte le proprietà idratanti fino all’istante della preparazione domestica, formando in soli 20 minuti una pellicola peel-off facile da rimuovere.\n\nLa composizione abbina Acido Ialuronico umettante ad Alginati estratti da alghe marine ricchi di vitamine e polisaccaridi, contribuendo a distendere i tratti e donare all’incarnato un aspetto più sodo, idratato e luminoso. L’offerta italiana Limited Edition 2×1 propone due confezioni a €49,99 anziché €98,00 (-49%).',
    editorialSections: {
      shortSummary:
        'Maschera viso peel-off liofilizzata senza conservanti con Acido Ialuronico e Alginati marini: due confezioni (2×1) a €49,99 anziché €98,00 (-49%).',
      howItCanBeUsed:
        'Preparare la maschera seguendo le dosi indicate sulla confezione, stendere uno strato uniforme sul viso deterso evitando il contorno occhi e lasciare in posa 20 minuti fino alla formazione della pellicola peel-off.',
      whoItIsSuitableFor:
        'Indicata per chi desidera un trattamento intensivo settimanale a effetto distensivo e idratante preparato fresco al momento senza conservanti aggiunti.',
      whatMakesOfferInteresting:
        'L’offerta Limited Edition 2×1 consente di ricevere due confezioni a €49,99 anziché €98,00 (-49%) con vendita diretta dal rivenditore.',
      buyingConsiderations:
        'Evitare l’applicazione su sopracciglia, attaccatura dei capelli e zona perioculare diretta; rimuovere delicatamente dai bordi dopo 20 minuti e risciacquare eventuali residui con acqua tiepida.',
      merchantDeliveryNotes:
        'Ordine diretto sul portale promozionale del rivenditore in Italia.',
    },
    benefits: [
      'Formula liofilizzata senza conservanti da preparare fresca al momento',
      'Con Acido Ialuronico umettante e Alginati da alghe marine',
      'Azione filmogena in 20 minuti che aiuta a rendere la pelle più soda e luminosa',
      'Promozione 2×1 a €49,99 invece di €98,00 (-49%)',
    ],
    features: [
      'Tipologia: Maschera viso peel-off liofilizzata',
      'Attivi caratterizzanti: Acido Ialuronico e Alginati marini',
      'Tempo di posa: 20 minuti',
      'Offerta 2×1 a €49,99 (-49%)',
    ],
    specifications: {
      Format: '2 × Freeze-Dried Peel-Off Mask Packs (2×1 Offer)',
      'Key Actives': 'Hyaluronic Acid & Marine Alginates',
      'Pose Time': '20 minutes until film peels off cleanly',
      'Offer Price': '€49.99 (vs €98.00, −49%)',
      Preservation: 'Preservative-free fresh-mix powder formula',
    },
    images: [
      {
        url: 'https://link.offerte2019.store/landing/ntm/jovenmask_2x49/6/images/1.png',
        alt: 'Joven MASK – Confezione e vasetto maschera viso peel-off in offerta 2×1 a €49,99',
        width: 720,
        height: 480,
        source: 'Retailer landing page',
      },
      {
        url: GOLD_MASK_IMG,
        alt: 'Rituale cosmetico maschera viso peel-off con spatola su pietra chiara',
        width: 1200,
        height: 896,
        source: 'Shop the World Editorial Studio',
      },
      {
        url: 'https://link.offerte2019.store/landing/ntm/jovenmask_2x49/6/images/5.png',
        alt: 'Joven MASK – Texture della maschera con cucchiaino cosmetico in legno',
        width: 600,
        height: 480,
        source: 'Retailer landing page',
      },
      {
        url: LIFTING_VANITY_IMG,
        alt: 'Trattamento skincare intensivo su marmo luminoso per la cura settimanale del viso',
        width: 1200,
        height: 896,
        source: 'Shop the World Editorial Studio',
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
      name: 'Joven MASK Italia (Rivenditore Esterno)',
      url: 'https://link.offerte2019.store',
    },
    affiliateUrl:
      'https://link.offerte2019.store/affiliateproject/tracker/click/?pub_id=162d18156abe&land_id=10277',
    canonicalSourceUrl: 'https://link.offerte2019.store/landing/ntm/jovenmask_2x49/6/',
    reviews: [],
    availability: 'In stock at retailer (2×1 promo in Italy)',
    shippingInformation:
      'Spedizione in Italia gestita dal rivenditore esterno secondo le modalità al checkout.',
    returnInformation:
      'Verificare le condizioni di reso e diritto di recesso sulla pagina del rivenditore.',
    tags: ['joven-mask', 'maschera-peel-off', 'acido-ialuronico', 'alginati', 'italia'],
    isFeatured: true,
    isNew: true,
    isDemo: false,
    popularityScore: 88,
    priceUpdatedAt: '2026-12-18T16:40:00Z',
    dataSourceNote:
      'Offerta 2×1 €49,99 (-49% su €98,00), posa 20 min e formula alginati/acido ialuronico verificati sulla landing il 18 dicembre 2026.',
    affiliateDisclosureConfirmed: true,
    seo: {
      metaTitle: 'Joven MASK Maschera Viso Peel-Off 2×1 €49,99 | Shop the World',
      metaDescription:
        'Joven MASK maschera viso peel-off liofilizzata senza conservanti con Acido Ialuronico e Alginati marini in offerta 2×1 a €49,99 (-49%).',
      keywords: ['joven mask', 'maschera peel off antirughe', 'maschera acido ialuronico alginati'],
    },
    status: 'published',
    createdAt: '2026-12-18T16:40:00Z',
    updatedAt: '2026-12-18T16:40:00Z',
  },
  {
    id: 'prod-it-sudostop-24-11430',
    slug: 'sudostop-24-spray-deodorante-antitraspirante-timo-vitamina-e-2x1-italia',
    title: 'SudoStop 24 – Spray Deodorante Antitraspirante con Timo, Vitamina E e Sali di Alluminio (2×1)',
    originalTitle: 'SudoStop',
    sourceLanguage: 'it',
    country: { name: 'Italy', slug: 'italy', isoCode: 'IT' },
    category: { name: 'Beauty & Personal Care', slug: 'beauty-personal-care' },
    subcategory: 'Deodorant & Personal Care',
    productType: 'Antiperspirant Spray',
    shortDescription:
      'Fast-absorbing daily antiperspirant deodorant spray combining thyme extract, moisturizing vitamin E, and aluminum salts to help prevent stains and odors — 2-for-1 at €49.99.',
    description:
      'Affrontare lunghe giornate di lavoro, spostamenti o appuntamenti con la certezza di rimanere sempre freschi e asciutti elimina un disagio quotidiano molto comune. SudoStop 24 è uno spray deodorante antitraspirante studiato per garantire un controllo efficace della sudorazione e dei cattivi odori, con una formula leggera a rapido assorbimento che non lascia antiestetici aloni sui vestiti.\n\nLa sua composizione unisce sali di alluminio ad azione antitraspirante, estratto di Timo purificante e Vitamina E idratante per proteggere la pelle lasciandola morbida e senza irritazioni. Grazie alla promozione italiana 2×1 ottieni due flaconi completi a €49,99 (-50%), pagando comodamente anche alla consegna.',
    editorialSections: {
      shortSummary:
        'Spray deodorante antitraspirante ad assorbimento rapido con timo, vitamina E e sali di alluminio: due flaconi (2×1) a €49,99.',
      howItCanBeUsed:
        'Vaporizzare una quantità moderata sulla pelle pulita e asciutta delle zone interessate e lasciare asciugare qualche istante prima di indossare gli abiti.',
      whoItIsSuitableFor:
        'Indicato per adulti che cercano una protezione antitraspirante quotidiana delicata sulla pelle ma efficace contro umidità e cattivi odori.',
      whatMakesOfferInteresting:
        'La promozione italiana 2×1 include due flaconi di SudoStop 24 a €49,99 (-50%) con pagamento alla consegna.',
      buyingConsiderations:
        'Contiene sali di alluminio: non applicare su pelle appena depilata, irritata o lesa. Verificare l’INCI completo sul flacone in caso di sensibilità ai deodoranti antitraspiranti.',
      merchantDeliveryNotes:
        'Ordine diretto tramite modulo online del rivenditore con spedizione e pagamento alla consegna in Italia.',
    },
    benefits: [
      'Con estratto di Timo purificante, Vitamina E lenitiva e sali di alluminio',
      'Formula a rapido assorbimento studiata per non macchiare i vestiti',
      'Aiuta a mantenere pelle morbida, asciutta e fresca per tutto il giorno',
      'Offerta 2×1: due flaconi a €49,99 (-50%)',
    ],
    features: [
      'Tipologia: Spray deodorante antitraspirante corpo',
      'Ingredienti chiave: Timo, Vitamina E, Sali di Alluminio',
      'Assorbimento rapido anti-aloni sui capi',
      'Promozione 2×1 a €49,99 con pagamento alla consegna',
    ],
    specifications: {
      Format: '2 × Antiperspirant Spray Bottles (2×1 Offer)',
      'Key Ingredients': 'Thyme Extract, Vitamin E, Aluminum Salts',
      Finish: 'Quick-dry, non-staining cosmetic formula',
      'Offer Price': '€49.99 (vs €99.98, −50%)',
      Payment: 'Cash on delivery option (per retailer)',
    },
    images: [
      {
        url: 'https://offerte2019.store/landing/ntm/sudostop24_2x49/5/wp-content/uploads/2023/03/img-1.png',
        alt: 'SudoStop 24 – Doppia confezione spray deodorante antitraspirante in offerta 2×1 €49,99',
        width: 720,
        height: 480,
        source: 'Retailer landing page',
      },
      {
        url: THYME_FRESH_IMG,
        alt: 'Flacone spray bianco e azzurro su marmo di Carrara con rametti di timo fresco e asciugamano in cotone',
        width: 1200,
        height: 896,
        source: 'Shop the World Editorial Studio',
      },
      {
        url: 'https://offerte2019.store/landing/ntm/sudostop24_2x49/5/wp-content/uploads/2023/03/img-2.png',
        alt: 'SudoStop 24 – Comfort quotidiano e protezione anti-odore a rapido assorbimento',
        width: 720,
        height: 480,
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
      name: 'SudoStop 24 Italia (Rivenditore Esterno)',
      url: 'https://offerte2019.store',
    },
    affiliateUrl:
      'https://offerte2019.store/affiliateproject/tracker/click/?pub_id=162d18156abe&land_id=11430',
    canonicalSourceUrl: 'https://offerte2019.store/landing/ntm/sudostop24_2x49/5/',
    reviews: [],
    availability: 'In stock at retailer (2×1 promo in Italy)',
    shippingInformation:
      'Spedizione in Italia gestita dal rivenditore esterno con pagamento alla consegna.',
    returnInformation:
      'Consultare i termini di reso e assistenza post-vendita sul sito del rivenditore.',
    tags: ['sudostop-24', 'deodorante', 'antitraspirante', 'timo', 'vitamina-e', 'italia'],
    isFeatured: false,
    isNew: true,
    isDemo: false,
    popularityScore: 86,
    priceUpdatedAt: '2026-12-18T16:40:00Z',
    dataSourceNote:
      'Offerta 2×1 €49,99 (-50%) e componenti (timo, vitamina E, sali di alluminio) verificati sulla landing il 18 dicembre 2026.',
    affiliateDisclosureConfirmed: true,
    seo: {
      metaTitle: 'SudoStop 24 Spray Deodorante Timo & Vitamina E 2×1 €49,99 | Shop the World',
      metaDescription:
        'SudoStop 24 spray deodorante antitraspirante a rapido assorbimento con timo, vitamina E e sali di alluminio in offerta 2×1 a €49,99.',
      keywords: ['sudostop 24', 'spray antitraspirante timo vitamina e', 'sudostop offerta'],
    },
    status: 'published',
    createdAt: '2026-12-18T16:40:00Z',
    updatedAt: '2026-12-18T16:40:00Z',
  },
  {
    id: 'prod-it-peptit-age-11238',
    slug: 'peptit-age-integratore-collagene-pesce-idrolizzato-2x1-italia',
    title: 'Peptit Age – Integratore Alimentare con Collagene di Pesce Idrolizzato (2×1)',
    originalTitle: 'Peptit Age',
    sourceLanguage: 'it',
    country: { name: 'Italy', slug: 'italy', isoCode: 'IT' },
    category: { name: 'Health & Wellness', slug: 'health-wellness' },
    subcategory: 'Beauty & Collagen Supplements',
    productType: 'Collagen Peptide Supplement',
    shortDescription:
      'Once-daily oral beauty supplement formulated with hydrolyzed marine fish collagen peptides to support skin hydration and elasticity — 2-for-1 Italian promo at €49.99.',
    description:
      'Quando creme e sieri agiscono dall’esterno, nutrire la pelle anche dall’interno aiuta a completare la routine di bellezza con un approccio quotidiano semplice e costante. Peptit Age è un integratore alimentare in compresse studiato per fornire peptidi di collagene con un gesto facilissimo: basta 1 sola compressa al giorno, preferibilmente prima di colazione con un sorso d’acqua.\n\nFormulato con collagene di pesce idrolizzato ad alta biodisponibilità e nutrienti di supporto, contribuisce ad accompagnare idratazione, tono ed elasticità cutanea nel tempo. La promozione italiana 2×1 raddoppia la scorta includendo due barattoli completi al prezzo di €49,99 (-50%) con pagamento direttamente alla consegna.',
    editorialSections: {
      shortSummary:
        'Integratore in compresse con collagene di pesce idrolizzato (1 compressa al giorno prima di colazione) in promozione 2×1 a €49,99.',
      howItCanBeUsed:
        'Assumere 1 compressa al giorno con un bicchiere d’acqua, preferibilmente prima di colazione, nell’ambito di una dieta varia ed equilibrata.',
      whoItIsSuitableFor:
        'Indicato per adulti che desiderano integrare peptidi di collagene marino per accompagnare tono, idratazione ed elasticità cutanea.',
      whatMakesOfferInteresting:
        'La promozione 2×1 consente di ricevere due barattoli di Peptit Age al prezzo di €49,99 (-50%) con pagamento alla consegna disponibile.',
      buyingConsiderations:
        'Contiene derivati di pesce (collagene di pesce idrolizzato): sconsigliato a chi presenta allergia al pesce o ai prodotti ittici. Non superare la dose giornaliera consigliata.',
      merchantDeliveryNotes:
        'Ordine diretto tramite modulo online del rivenditore in Italia con pagamento alla consegna.',
    },
    benefits: [
      'A base di collagene di pesce idrolizzato in compresse ad alta praticità',
      'Assunzione semplice: 1 compressa al giorno prima di colazione',
      'Aiuta a supportare elasticità e nutrizione cutanea dall’interno',
      'Promozione 2×1 a €49,99 (-50%) con pagamento alla consegna',
    ],
    features: [
      'Tipologia: Integratore alimentare in compresse',
      'Componente chiave: Collagene di pesce idrolizzato',
      'Posologia: 1 compressa al giorno',
      'Offerta bundle: 2 confezioni (2×1) a €49,99',
    ],
    specifications: {
      Format: '2 × Tablet Bottles (2×1 Offer)',
      'Key Ingredient': 'Hydrolyzed Fish Collagen Peptides',
      Dosage: '1 tablet daily before breakfast with water',
      'Offer Price': '€49.99 (vs €99.98, −50%)',
      Allergen: 'Contains fish-derived collagen',
    },
    images: [
      {
        url: 'https://offerte2019.club/landing/ntm/peptitage_2x49/5/wp-content/uploads/2023/03/img-1.png',
        alt: 'Peptit Age – Due barattoli integratore al collagene di pesce idrolizzato in offerta 2×1 €49,99',
        width: 720,
        height: 480,
        source: 'Retailer landing page',
      },
      {
        url: LIFTING_VANITY_IMG,
        alt: 'Capsule perlacee di bellezza in piattino di porcellana e flacone su marmo chiaro',
        width: 1200,
        height: 896,
        source: 'Shop the World Editorial Studio',
      },
      {
        url: HYALURONIC_RITUAL_IMG,
        alt: 'Routine quotidiana di benessere e cura della pelle in bagno luminoso',
        width: 1200,
        height: 896,
        source: 'Shop the World Editorial Studio',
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
      name: 'Peptit Age Italia (Rivenditore Esterno)',
      url: 'https://offerte2019.club',
    },
    affiliateUrl:
      'https://offerte2019.club/affiliateproject/tracker/click/?pub_id=162d18156abe&land_id=11238',
    canonicalSourceUrl: 'https://offerte2019.club/landing/ntm/peptitage_2x49/5/',
    reviews: [],
    availability: 'In stock at retailer (2×1 promo in Italy)',
    shippingInformation:
      'Spedizione in Italia gestita dal rivenditore esterno con pagamento alla consegna.',
    returnInformation:
      'Consultare le condizioni di reso e recesso sul modulo del rivenditore prima della conferma.',
    tags: ['peptit-age', 'collagene-idrolizzato', 'integratore-pelle', 'peptidi', 'italia'],
    isFeatured: false,
    isNew: true,
    isDemo: false,
    popularityScore: 86,
    priceUpdatedAt: '2026-12-18T16:40:00Z',
    dataSourceNote:
      'Offerta 2×1 €49,99 (-50%), posologia (1 compressa/dì) e collagene di pesce idrolizzato verificati sulla landing il 18 dicembre 2026.',
    affiliateDisclosureConfirmed: true,
    seo: {
      metaTitle: 'Peptit Age Collagene Idrolizzato 2×1 €49,99 | Shop the World',
      metaDescription:
        'Peptit Age integratore alimentare in compresse con collagene di pesce idrolizzato per il benessere cutaneo: 2 confezioni a €49,99 in Italia.',
      keywords: ['peptit age', 'integratore collagene idrolizzato', 'peptit age 2x1'],
    },
    status: 'published',
    createdAt: '2026-12-18T16:40:00Z',
    updatedAt: '2026-12-18T16:40:00Z',
  },
  {
    id: 'prod-it-six-slim-11060',
    slug: 'six-slim-integratore-alimentare-compresse-metabolismo-1-piu-1-gratis-italia',
    title: 'Six Slim – Integratore Alimentare in Compresse per Metabolismo e Vitalità (1+1 Gratis)',
    originalTitle: 'Six Slim',
    sourceLanguage: 'it',
    country: { name: 'Italy', slug: 'italy', isoCode: 'IT' },
    category: { name: 'Health & Wellness', slug: 'health-wellness' },
    subcategory: 'Metabolism & Botanicals',
    productType: 'Metabolic Support Tablets',
    shortDescription:
      'Daily dietary supplement in tablet form (30 tablets per pack) crafted with botanical extracts to complement balanced eating and energy routines — 1+1 Free Italian offer at €49.99.',
    description:
      'Seguire un percorso di rimessa in forma richiede equilibrio tra alimentazione varia, movimento e costanza giorno dopo giorno, soprattutto quando stanchezza o fame nervosa rischiano di rallentare i progressi. Six Slim è un integratore alimentare pratico in compresse (30 compresse per confezione) studiato per accompagnare il metabolismo energetico e la vitalità quotidiana all’interno di uno stile di vita sano.\n\nLa sua formula a base di estratti naturali selezionati si integra facilmente prima dei pasti senza preparazioni complesse, aiutandoti a restare costante nella tua routine. Uno dei vantaggi principali dell’offerta italiana è la formula 1+1 Gratis: due barattoli completi (60 compresse totali) a €49,99 (-50%) con pagamento alla consegna.',
    editorialSections: {
      shortSummary:
        'Integratore in compresse (30 per barattolo) per accompagnare metabolismo, energia e regime ipocalorico equilibrato: formula 1+1 Gratis a €49,99.',
      howItCanBeUsed:
        'Assumere con un abbondante bicchiere d’acqua seguendo le indicazioni riportate sull’etichetta della confezione, abbinando una dieta bilanciata e regolare attività fisica.',
      whoItIsSuitableFor:
        'Indicato per adulti che seguono un percorso di controllo del peso basato su alimentazione equilibrata e movimento quotidiano e cercano un supporto pratico in compresse.',
      whatMakesOfferInteresting:
        'La promozione 1+1 Gratis raddoppia la scorta includendo due barattoli da 30 compresse (60 compresse totali) a €49,99 invece di €99,98 (-50%).',
      buyingConsiderations:
        'Gli integratori alimentari non sostituiscono una dieta varia ed equilibrata né producono risultati automatici senza controllo calorico; consultare sempre la tabella nutrizionale completa sulla confezione e sentire il medico in caso di condizioni preesistenti.',
      merchantDeliveryNotes:
        'Ordine diretto tramite modulo online del rivenditore in Italia con pagamento alla consegna.',
    },
    benefits: [
      'Formato da 30 compresse per confezione facile da integrare nella routine quotidiana',
      'Formula naturale studiata come supporto a dieta bilanciata e movimento',
      'Promozione 1+1 Gratis: 2 confezioni (60 compresse) a €49,99',
      'Pagamento alla consegna disponibile sul modulo del rivenditore',
    ],
    features: [
      'Tipologia: Integratore alimentare in compresse',
      'Contenuto singolo barattolo: 30 compresse',
      'Offerta bundle 1+1 Gratis: 2 barattoli (60 compresse) a €49,99',
      'Gestione spedizione diretta in Italia',
    ],
    specifications: {
      Format: '2 × 30-Tablet Bottles (1+1 Free Offer, 60 Tablets Total)',
      Purpose: 'Daily metabolic & active lifestyle supplement support',
      'Pack Price': '€49.99 (vs €99.98, −50%)',
      Payment: 'Cash on delivery option (per retailer)',
      Guidance: 'Use alongside balanced nutrition and physical activity',
    },
    images: [
      {
        url: 'https://link.offerte2019.store/landing/ntm/sixslim_2x49/4/wp-content/uploads/2023/03/img-1.png',
        alt: 'Six Slim – Due barattoli integratore 30 compresse in offerta 2×1 €49,99',
        width: 720,
        height: 480,
        source: 'Retailer landing page',
      },
      {
        url: METABOLIC_TEA_IMG,
        alt: 'Composizione editoriale con estratti botanici, tè verde e bicchiere d’acqua per il benessere metabolico',
        width: 1200,
        height: 896,
        source: 'Shop the World Editorial Studio',
      },
      {
        url: 'https://link.offerte2019.store/landing/ntm/sixslim_2x49/4/wp-content/uploads/2023/03/img-2.png',
        alt: 'Six Slim – Confezione singola da 30 compresse',
        width: 720,
        height: 480,
        source: 'Retailer landing page',
      },
      {
        url: CITRUS_WELLNESS_IMG,
        alt: 'Ingredienti naturali e agrumi per la routine quotidiana di nutrizione attiva',
        width: 1200,
        height: 896,
        source: 'Shop the World Editorial Studio',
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
      name: 'Six Slim Italia (Rivenditore Esterno)',
      url: 'https://link.offerte2019.store',
    },
    affiliateUrl:
      'https://link.offerte2019.store/affiliateproject/tracker/click/?pub_id=162d18156abe&land_id=11060',
    canonicalSourceUrl: 'https://link.offerte2019.store/landing/ntm/sixslim_2x49/4/',
    reviews: [],
    availability: 'In stock at retailer (1+1 free promo in Italy)',
    shippingInformation:
      'Spedizione in Italia gestita dal rivenditore esterno con pagamento alla consegna.',
    returnInformation:
      'Verificare le condizioni di reso e diritto di recesso sul sito del rivenditore prima dell’ordine.',
    tags: ['six-slim', 'compresse-metabolismo', 'benessere', 'integratore', 'italia'],
    isFeatured: false,
    isNew: true,
    isDemo: false,
    popularityScore: 85,
    priceUpdatedAt: '2026-12-18T16:40:00Z',
    dataSourceNote:
      'Promozione 1+1 Gratis (€49,99 per due confezioni da 30 compresse) verificata sulla landing il 18 dicembre 2026.',
    affiliateDisclosureConfirmed: true,
    seo: {
      metaTitle: 'Six Slim 1+1 Gratis (60 Compresse) €49,99 | Shop the World',
      metaDescription:
        'Six Slim integratore alimentare in compresse (30 per barattolo) per accompagnare metabolismo e routine quotidiana in offerta 1+1 Gratis a €49,99.',
      keywords: ['six slim', 'six slim compresse', 'six slim 1+1 gratis'],
    },
    status: 'published',
    createdAt: '2026-12-18T16:40:00Z',
    updatedAt: '2026-12-18T16:40:00Z',
  },
];
