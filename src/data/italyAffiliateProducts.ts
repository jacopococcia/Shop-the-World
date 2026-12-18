import { Product } from '../types/catalog';

/**
 * Curated live affiliate listings for Italy (IT).
 * Every affiliateUrl is preserved verbatim with original tracking parameters.
 * Editorial descriptions are rewritten in natural, persuasive Italian strictly grounded
 * in retailer landing page facts without unsupported medical claims or fabricated reviews.
 */
export const ITALY_AFFILIATE_PRODUCTS: Product[] = [
  {
    id: 'prod-it-ketobrucia-01',
    slug: 'keto-brucia-integratore-alimentare-compresse-italia',
    title:
      'Keto Brucia – Integratore Alimentare in Compresse (Cannella, Tè Verde, Lino, Fagiolo e Carnitina)',
    originalTitle: 'Keto Brucia - Integratore Naturale per velocizzare lo stato di chetosi',
    sourceLanguage: 'it',
    country: { name: 'Italy', slug: 'italy', isoCode: 'IT' },
    category: { name: 'Health & Wellness', slug: 'health-wellness' },
    subcategory: 'Food Supplements',
    productType: 'Dietary Supplement',
    shortDescription:
      'Plant-based tablet supplement formulated with white kidney bean extract, green tea, cinnamon, flaxseed, and carnitine to accompany low-carb routines — available in Italy with cash on delivery.',
    description:
      'Seguire con costanza un’alimentazione low-carb o chetogenica richiede organizzazione e continuità, soprattutto nelle prime settimane di adattamento. Keto Brucia è un integratore alimentare in compresse formulato per accompagnare la routine quotidiana di chi segue un piano alimentare controllato, unendo cinque ingredienti di origine vegetale e amminoacidica in una soluzione pratica da assumere prima dei pasti principali.\n\nLa formula combina faseolamina estratta dal fagiolo bianco, tè verde, cannella, semi di lino ricchi di fibre e carnitina, offrendo un supporto quotidiano pratico nell’ambito di una dieta varia e di uno stile di vita attivo. Un ulteriore punto di forza dell’offerta italiana è la flessibilità d’acquisto: l’ordine viene completato tramite conferma telefonica del rivenditore con pagamento direttamente alla consegna (contrassegno), senza addebito anticipato con carta.',
    editorialSections: {
      shortSummary:
        'Integratore alimentare in compresse con faseolamina da fagiolo bianco, tè verde, cannella, semi di lino e carnitina, progettato per accompagnare regimi low-carb e chetogenici, con opzione di pagamento alla consegna in Italia.',
      howItCanBeUsed:
        'Secondo le indicazioni riportate sulla pagina del rivenditore, assumere 1 compressa prima di ogni pasto principale accompagnata da un bicchiere d’acqua, integrando l’assunzione all’interno di un regime alimentare equilibrato.',
      whoItIsSuitableFor:
        'Indicato per adulti che seguono un’alimentazione chetogenica o a ridotto apporto di carboidrati e cercano una formula in compresse pratica da gestire quotidianamente, preferendo la comodità della conferma telefonica e del pagamento alla consegna.',
      whatMakesOfferInteresting:
        'La confezione singola è proposta a €49,99 e la pagina del rivenditore permette di scegliere pacchetti multipack fino a 5 confezioni (2 a €69,99, 3 a €89,99, 4 a €109,99, 5 a €129,99), riducendo il prezzo per confezione senza richiedere pagamenti online anticipati.',
      buyingConsiderations:
        'Gli integratori alimentari non sostituiscono una dieta varia ed equilibrata né uno stile di vita sano. In caso di terapie farmacologiche, gravidanza, allattamento o condizioni specifiche, consultare il proprio medico prima dell’uso. Verificare sempre etichetta completa, tempi di consegna ed eventuali spese di spedizione durante la conferma telefonica con il rivenditore.',
      merchantDeliveryNotes:
        'La compilazione del modulo sulla pagina del rivenditore non comporta addebito immediato: un operatore ricontatta il cliente per confermare l’ordine e i dettagli di spedizione in Italia, con pagamento alla consegna.',
    },
    benefits: [
      'Sinergia di 5 ingredienti selezionati: faseolamina da fagiolo bianco, tè verde, cannella, semi di lino e carnitina',
      'Formato pratico in compresse: 1 compressa prima di ciascun pasto principale con un bicchiere d’acqua',
      'Formula dichiarata dal rivenditore come di origine naturale e non testata sugli animali',
      'Ordine con conferma telefonica e pagamento alla consegna (contrassegno), senza carta di credito anticipata',
      'Pacchetti convenienza da 1 fino a 5 confezioni selezionabili direttamente sulla pagina del rivenditore',
    ],
    features: [
      'A base di Cannella, Tè Verde, Semi di Lino, Fagiolo Bianco (Faseolamina) e Carnitina',
      'Assunzione semplice: 1 compressa prima dei pasti principali',
      'Non testato sugli animali (come indicato dal rivenditore)',
      'Opzioni d’acquisto: 1 (€49,99), 2 (€69,99), 3 (€89,99), 4 (€109,99) o 5 confezioni (€129,99)',
    ],
    specifications: {
      Format: 'Tablets (Compresse)',
      'Key Ingredients': 'White Kidney Bean (Phaseolamin), Green Tea, Cinnamon, Flaxseed, Carnitine',
      'Suggested Intake': '1 tablet before each main meal with water',
      'Offer Tiers': '1 pack €49.99 · 2 packs €69.99 · 3 packs €89.99 · 4 packs €109.99 · 5 packs €129.99',
      'Payment Method': 'Cash on delivery (Pagamento alla consegna) after phone confirmation',
      'Animal Testing': 'Not tested on animals (as stated by retailer)',
    },
    images: [
      {
        url: 'https://offerte2019.space/landing/ntm/ketobrucia_1x49_confermatelefonica/2/wp-content/uploads/2022/09/ketobrucia-1.png',
        alt: 'Keto Brucia – Integratore alimentare in compresse con cannella, tè verde, lino, fagiolo bianco e carnitina',
        width: 900,
        height: 900,
        source: 'Retailer landing page',
      },
      {
        url: '/src/assets/images/metabolic_botanical_tea_kit_1797527925098.jpg',
        alt: 'Routine benessere con tè verde, cannella, semi di lino e integratori botanici su tavolo naturale',
        width: 1200,
        height: 896,
        source: 'Shop the World Editorial Studio',
      },
      {
        url: 'https://offerte2019.space/landing/ntm/ketobrucia_1x49_confermatelefonica/2/wp-content/uploads/2022/09/PRODUCT.png',
        alt: 'Confezione Keto Brucia integratore alimentare',
        width: 421,
        height: 446,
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
      name: 'Keto Brucia Italia (Rivenditore Esterno)',
      url: 'https://offerte2019.space',
    },
    affiliateUrl:
      'https://offerte2019.space/affiliateproject/tracker/click/?pub_id=162d18156abe&land_id=10329',
    canonicalSourceUrl:
      'https://offerte2019.space/landing/ntm/ketobrucia_1x49_confermatelefonica/2/?ref=162d18156abe',
    reviews: [],
    availability: 'In stock at retailer (Cash on delivery in Italy)',
    shippingInformation:
      'Spedizione in Italia con conferma telefonica dell’ordine e pagamento alla consegna.',
    returnInformation:
      'Verificare i termini di recesso e le condizioni d’acquisto sulla pagina del rivenditore prima della conferma.',
    tags: [
      'keto-brucia',
      'integratore',
      'chetogenica',
      'low-carb',
      'te-verde',
      'carnitina',
      'pagamento-alla-consegna',
      'italia',
    ],
    isFeatured: true,
    isNew: true,
    isDemo: false,
    popularityScore: 98,
    priceUpdatedAt: '2026-12-15T17:40:00Z',
    dataSourceNote:
      'Informazioni verificate sulla pagina del rivenditore il 15 dicembre 2026. Prezzi, opzioni multipack e disponibilità possono variare.',
    affiliateDisclosureConfirmed: true,
    seo: {
      metaTitle: 'Keto Brucia Integratore in Compresse (Italia) – Offerta €49,99 | Shop the World',
      metaDescription:
        'Scopri Keto Brucia in compresse con cannella, tè verde, semi di lino, fagiolo bianco e carnitina. Offerta Italia da €49,99 con pagamento alla consegna.',
      keywords: [
        'keto brucia',
        'integratore dieta chetogenica italia',
        'faseolamina te verde carnitina',
        'pagamento alla consegna',
      ],
    },
    status: 'published',
    createdAt: '2026-12-15T17:40:00Z',
    updatedAt: '2026-12-15T17:40:00Z',
  },

  {
    id: 'prod-it-piperina-curcuma-7282',
    slug: 'piperina-curcuma-premium-zenzero-limone-2x1-italia',
    title: 'Piperina & Curcuma Premium con Zenzero e Limone – Offerta 2 Confezioni',
    originalTitle: 'Piperina&Curcuma Premium con Zenzero e Limone',
    sourceLanguage: 'it',
    country: { name: 'Italy', slug: 'italy', isoCode: 'IT' },
    category: { name: 'Health & Wellness', slug: 'health-wellness' },
    subcategory: 'Digestive & Metabolic Supplements',
    productType: 'Dietary Supplement',
    shortDescription:
      '2-pack Italian botanical supplement pairing piperine and turmeric with ginger and lemon flavor, offered with free shipping and cash on delivery.',
    description:
      'Chi cerca un alleato quotidiano da affiancare a un’alimentazione equilibrata apprezza spesso le formule botaniche essenziali e gradevoli da assumere. Piperina & Curcuma Premium con Zenzero e Limone unisce due spezie tradizionalmente impiegate per il benessere digestivo e metabolico — curcuma e piperina — arricchendole con note di zenzero e limone.\n\nProposta in Italia con una vantaggiosa formula doppia (2 confezioni a €59,99 rispetto al prezzo di listino indicato di €129,00), questa offerta include spedizione gratuita e pagamento diretto alla consegna, rendendo semplice iniziare un percorso continuativo senza addebiti anticipati con carta.',
    editorialSections: {
      shortSummary:
        'Formula botanica con piperina, curcuma, zenzero e limone in promozione 2 confezioni a €59,99, con spedizione gratuita e pagamento in contanti al corriere in Italia.',
      howItCanBeUsed:
        'Da integrare nella routine quotidiana seguendo esattamente le dosi riportate in etichetta sulla confezione ricevuta, accompagnando l’assunzione con acqua e una dieta varia.',
      whoItIsSuitableFor:
        'Pensato per adulti che seguono un regime alimentare controllato e desiderano un integratore di origine vegetale al gusto agrumato di limone e zenzero in formato scorta da 2 confezioni.',
      whatMakesOfferInteresting:
        'L’offerta abbina due confezioni a €59,99 invece di €129,00 con spedizione gratuita inclusa e pagamento alla consegna, riducendo il costo per singola confezione a circa €30.',
      buyingConsiderations:
        'Gli integratori a base di curcuma e piperina possono interagire con alcuni farmaci o non essere indicati in caso di alterazioni della funzione epatica, biliare o calcolosi delle vie biliari: consultare il medico prima dell’uso. Gli integratori non sostituiscono una dieta equilibrata.',
      merchantDeliveryNotes:
        'Il rivenditore indica spedizione gratuita in Italia e pagamento alla consegna dopo conferma dell’ordine.',
    },
    benefits: [
      'Combinazione botanica di piperina, curcuma, zenzero e limone dal profilo aromatico gradevole',
      'Promozione doppia 2 confezioni a €59,99 (prezzo di riferimento indicato dal rivenditore: €129,00)',
      'Spedizione gratuita in Italia inclusa nell’offerta promozionale',
      'Pagamento alla consegna (contrassegno) senza necessità di carta di credito online',
    ],
    features: [
      'Ingredienti principali: Piperina, Curcuma, Zenzero e Limone',
      'Formato promozionale: 2 confezioni in un unico ordine',
      'Spedizione gratuita inclusa sul territorio italiano',
      'Pagamento diretto al corriere alla consegna',
    ],
    specifications: {
      'Pack Offer': '2 confezioni (2 × 1 promo)',
      'Key Botanicals': 'Piperine, Turmeric (Curcuma), Ginger (Zenzero), Lemon (Limone)',
      Shipping: 'Free shipping in Italy (as stated by retailer)',
      'Payment Method': 'Cash on delivery (Pagamento alla consegna)',
    },
    images: [
      {
        url: 'https://offerte2019.store/landing/htf/piperinaecurcumazenzerolimonepremium/3/img/prodotto.png',
        alt: 'Piperina e Curcuma Premium con Zenzero e Limone – confezione prodotto',
        source: 'Retailer landing page',
      },
      {
        url: '/src/assets/images/metabolic_botanical_tea_kit_1797527925098.jpg',
        alt: 'Composizione editoriale con spezie naturali, curcuma, zenzero e routine metabolica quotidiana',
        width: 1200,
        height: 896,
        source: 'Shop the World Editorial Studio',
      },
      {
        url: 'https://offerte2019.store/landing/htf/piperinaecurcumazenzerolimonepremium/3/img/tutto-meglio-natura-prodotto.png',
        alt: 'Ingredienti naturali Piperina, Curcuma, Zenzero e Limone',
        source: 'Retailer landing page',
      },
    ],
    videos: [],
    pricing: {
      current: 59.99,
      previous: 129.0,
      currency: 'EUR',
      discountPercentage: 53,
    },
    retailer: {
      name: 'Piperina & Curcuma Premium (Rivenditore Esterno)',
      url: 'https://offerte2019.store',
    },
    affiliateUrl:
      'https://offerte2019.store/affiliateproject/tracker/click/?pub_id=162d18156abe&land_id=7282',
    canonicalSourceUrl:
      'https://offerte2019.store/landing/htf/piperinaecurcumazenzerolimonepremium/3/?ref=162d18156abe',
    reviews: [],
    availability: 'In stock at retailer (Free shipping & cash on delivery)',
    shippingInformation: 'Spedizione gratuita in Italia con pagamento alla consegna.',
    returnInformation:
      'Verificare condizioni di reso e diritto di recesso direttamente sulla pagina del rivenditore.',
    tags: ['piperina', 'curcuma', 'zenzero', 'limone', 'integratore', '2x1', 'italia'],
    isFeatured: true,
    isNew: true,
    isDemo: false,
    popularityScore: 95,
    priceUpdatedAt: '2026-12-15T17:55:00Z',
    dataSourceNote:
      'Offerta verificata sulla pagina del rivenditore il 15 dicembre 2026. Prezzi e condizioni di spedizione possono variare.',
    affiliateDisclosureConfirmed: true,
    seo: {
      metaTitle: 'Piperina & Curcuma Premium Zenzero e Limone 2×1 €59,99 | Shop the World',
      metaDescription:
        'Scopri l’offerta 2 confezioni di Piperina & Curcuma Premium con Zenzero e Limone a €59,99 con spedizione gratuita e pagamento alla consegna in Italia.',
      keywords: ['piperina e curcuma premium', 'zenzero e limone', 'integratore 2x1 italia'],
    },
    status: 'published',
    createdAt: '2026-12-15T17:55:00Z',
    updatedAt: '2026-12-15T17:55:00Z',
  },

  {
    id: 'prod-it-aloe-vera-pura-14211',
    slug: 'aloe-vera-pura-compresse-te-verde-2x1-italia',
    title: 'Aloe Vera Pura – Integratore in Compresse con Aloe Vera e Tè Verde (Offerta 2×1)',
    originalTitle: 'Aloe Vera Pura',
    sourceLanguage: 'it',
    country: { name: 'Italy', slug: 'italy', isoCode: 'IT' },
    category: { name: 'Health & Wellness', slug: 'health-wellness' },
    subcategory: 'Botanical & Drainage Supplements',
    productType: 'Dietary Supplement',
    shortDescription:
      '2-for-1 daily tablet supplement combining aloe vera and green tea extracts to support hydration balance and digestive comfort in Italy.',
    description:
      'Senso di pesantezza dopo i pasti e giornate frenetiche portano molte persone a cercare una routine quotidiana semplice dedicata al benessere digestivo e al drenaggio dei liquidi. Aloe Vera Pura riunisce in comode compresse due estratti vegetali molto apprezzati nella tradizione erboristica: aloe vera e tè verde.\n\nLa formulazione in compresse evita la preparazione di infusi o succhi da conservare in frigorifero, rendendo l’assunzione pratica anche fuori casa o in ufficio. Con la promozione italiana 2×1 a €59,99 (invece di €119,99 indicati dal rivenditore), si ricevono due confezioni complete per coprire un ciclo più esteso con pagamento alla consegna.',
    editorialSections: {
      shortSummary:
        'Integratore in compresse con aloe vera e tè verde in offerta 2×1 a €59,99, pensato per accompagnare il benessere digestivo e il drenaggio dei liquidi nella routine quotidiana.',
      howItCanBeUsed:
        'Assumere le compresse con un bicchiere d’acqua seguendo la posologia indicata sulla confezione, abbinando una buona idratazione giornaliera e un’alimentazione ricca di fibre.',
      whoItIsSuitableFor:
        'Adatto a uomini e donne adulti che desiderano integrare estratti di aloe vera e tè verde in modo rapido e pratico, senza dover preparare bevande o succhi ogni giorno.',
      whatMakesOfferInteresting:
        'L’offerta 2×1 consente di ottenere due confezioni a €59,99 rispetto al prezzo di riferimento di €119,99 (-50%), con attivazione rapida e supporto clienti indicato dal rivenditore.',
      buyingConsiderations:
        'I risultati variano da persona a persona; gli integratori alimentari non sostituiscono una dieta varia né il parere del medico. Verificare l’eventuale presenza di caffeina dal tè verde e consultare il medico in caso di sensibilità o terapie in corso.',
      merchantDeliveryNotes:
        'Ordine gestito dal rivenditore esterno con assistenza dedicata e pagamento alla consegna in Italia.',
    },
    benefits: [
      'Abbina estratti di aloe vera e tè verde in un pratico formato in compresse',
      'Facile da inserire nella routine quotidiana, anche fuori casa o in viaggio',
      'Promozione 2×1: due confezioni a €59,99 invece di €119,99',
      'Nessun pagamento anticipato richiesto al momento dell’invio della richiesta',
    ],
    features: [
      'Ingredienti chiave: Aloe Vera e Tè Verde',
      'Formato: compresse pronte all’uso',
      'Promozione 2×1 (2 confezioni incluse)',
      'Distribuzione in Italia con conferma d’ordine dedicata',
    ],
    specifications: {
      Format: 'Tablets (Compresse)',
      'Key Ingredients': 'Aloe Vera, Green Tea (Tè Verde)',
      'Pack Offer': '2 × 1 (€59.99 total)',
      'Market Availability': 'Italy (EUR)',
    },
    images: [
      {
        url: 'https://offerte2019.info/landing/ntm/aloeverapura_2x59/1/wp-content/uploads/2023/03/img-1.png',
        alt: 'Aloe Vera Pura – Integratore in compresse con Aloe Vera e Tè Verde',
        source: 'Retailer landing page',
      },
      {
        url: '/src/assets/images/metabolic_botanical_tea_kit_1797527925098.jpg',
        alt: 'Routine quotidiana con tè verde, erbe drenanti e acqua su legno naturale',
        width: 1200,
        height: 896,
        source: 'Shop the World Editorial Studio',
      },
      {
        url: 'https://offerte2019.info/landing/ntm/aloeverapura_2x59/1/wp-content/uploads/2023/03/howtouse.jpg',
        alt: 'Modalità d’uso quotidiana Aloe Vera Pura',
        source: 'Retailer landing page',
      },
    ],
    videos: [],
    pricing: {
      current: 59.99,
      previous: 119.99,
      currency: 'EUR',
      discountPercentage: 50,
    },
    retailer: {
      name: 'Aloe Vera Pura Italia (Rivenditore Esterno)',
      url: 'https://offerte2019.info',
    },
    affiliateUrl:
      'https://offerte2019.info/affiliateproject/tracker/click/?pub_id=162d18156abe&land_id=14211',
    canonicalSourceUrl: 'https://offerte2019.info/landing/ntm/aloeverapura_2x59/1/',
    reviews: [],
    availability: 'In stock at retailer (2×1 offer in Italy)',
    shippingInformation:
      'Spedizione sul territorio italiano tramite corriere; verificare tempi e modalità sulla pagina del rivenditore.',
    returnInformation:
      'Consultare i termini di recesso e le condizioni contrattuali sul sito del rivenditore prima della conferma.',
    tags: ['aloe-vera', 'te-verde', 'drenante', 'compresse', '2x1', 'benessere', 'italia'],
    isFeatured: true,
    isNew: true,
    isDemo: false,
    popularityScore: 93,
    priceUpdatedAt: '2026-12-15T17:55:00Z',
    dataSourceNote:
      'Dati verificati il 15 dicembre 2026 sulla landing page del rivenditore. Le informazioni hanno scopo informativo e non sostituiscono il parere medico.',
    affiliateDisclosureConfirmed: true,
    seo: {
      metaTitle: 'Aloe Vera Pura Compresse con Tè Verde – Offerta 2×1 €59,99 | Shop the World',
      metaDescription:
        'Scopri Aloe Vera Pura in compresse con tè verde: promozione 2×1 a €59,99 in Italia. Leggi ingredienti, uso quotidiano e condizioni del rivenditore.',
      keywords: ['aloe vera pura compresse', 'aloe vera te verde 2x1', 'integratore drenante italia'],
    },
    status: 'published',
    createdAt: '2026-12-15T17:55:00Z',
    updatedAt: '2026-12-15T17:55:00Z',
  },

  {
    id: 'prod-it-rikrestin-plus-16564',
    slug: 'rikrestin-plus-spray-cosmetico-capelli-75ml-2x1-italia',
    title:
      'RiKrestin Plus (Beautive) – Spray Cosmetico Unisex 75 ml per Capelli (Offerta 2×1)',
    originalTitle: 'RiKrestin Plus Spray 75 ml · Formula unisex · Beautive',
    sourceLanguage: 'it',
    country: { name: 'Italy', slug: 'italy', isoCode: 'IT' },
    category: { name: 'Beauty & Personal Care', slug: 'beauty-personal-care' },
    subcategory: 'Hair & Scalp Care',
    productType: 'Cosmetic Hair Spray',
    shortDescription:
      'Oil-free, minoxidil-free unisex 75 ml cosmetic scalp spray by Beautive with panthenol, fenugreek, serenoa, and arginine — 2-for-1 at €49.99 with transparent INCI.',
    description:
      'Prendersi cura dei capelli fini o stressati richiede soprattutto costanza e una formula cosmetica leggera che entri senza fatica nella routine di ogni giorno. RiKrestin Plus di Beautive è uno spray cosmetico unisex da 75 ml privo di oli, minoxidil e ormoni, pensato per chi desidera migliorare l’aspetto e la corposità della chioma senza appesantire o ungere.\n\nUno degli elementi più apprezzabili di questa scheda è la piena trasparenza dell’INCI pubblicato dal rivenditore: pantenolo (pro-vitamina B5), estratti vegetali di fieno greco e serenoa, arginina ed estratto di capsico in una texture rapida che si assorbe senza risciacquo. L’offerta italiana 2×1 propone 2 flaconi da 75 ml a €49,99 invece di €99,99, con pagamento alla consegna e garanzia soddisfatti o rimborsati indicata dal rivenditore.',
    editorialSections: {
      shortSummary:
        'Spray cosmetico unisex da 75 ml senza oli né minoxidil con pantenolo, fieno greco, serenoa e arginina, con INCI dichiarato e promozione 2×1 a €49,99.',
      howItCanBeUsed:
        'Vaporizzare sul cuoio capelluto seguendo le istruzioni sul flacone e massaggiare delicatamente fino ad assorbimento; la formula leggera non richiede risciacquo e non lascia residui oleosi.',
      whoItIsSuitableFor:
        'Ideale per uomini e donne che cercano una routine cosmetica quotidiana trasparente per rinforzare visivamente la fibra capillare e prendersi cura del cuoio capelluto senza oli pesanti.',
      whatMakesOfferInteresting:
        'La promozione 2×1 include due flaconi da 75 ml a €49,99 (anziché €99,99), accompagnata da INCI completo visibile prima dell’acquisto, pagamento alla consegna e politica soddisfatti o rimborsati.',
      buyingConsiderations:
        'Prodotto cosmetico per uso esterno: i risultati variano da persona a persona e richiedono applicazione regolare. Contiene estratto di Capsicum annuum e Methyl Nicotinate (che possono dare una lieve sensazione di calore locale). In caso di caduta improvvisa, a chiazze o persistente, consultare un dermatologo.',
      merchantDeliveryNotes:
        'Spedizione in Italia con pagamento alla consegna senza addebito anticipato e formula soddisfatti o rimborsati secondo i termini del rivenditore.',
    },
    benefits: [
      'INCI completo e trasparente con pantenolo (pro-vitamina B5), fieno greco, serenoa e arginina',
      'Formula cosmetica unisex senza oli, senza minoxidil e senza ormoni',
      'Texture leggera a rapido assorbimento, senza risciacquo e senza effetto unto',
      'Offerta 2×1: due flaconi da 75 ml a €49,99 invece di €99,99 (-50%)',
      'Pagamento alla consegna senza pagamento anticipato e formula soddisfatti o rimborsati',
    ],
    features: [
      'Brand: Beautive · Formato: 2 flaconi spray da 75 ml ciascuno',
      'Attivi cosmetici principali: Pantenolo, Trigonella foenum graecum, Serenoa Serrulata, Arginina',
      'Senza oli, senza minoxidil, senza ormoni',
      'Prodotto cosmetico per uso esterno (formula unisex)',
    ],
    specifications: {
      Brand: 'Beautive',
      Volume: '75 ml per bottle (2 × 75 ml in 2×1 offer)',
      Type: 'Leave-in unisex cosmetic scalp spray',
      'Free From': 'Oils, Minoxidil, Hormones (per merchant INCI)',
      INCI: 'Aqua, Isopropyl Alcohol, Propylene Glycol, Trigonella foenum graecum Seed Extract, Serenoa Serrulata Extract, Panthenol, Capsicum annuum Fruit Extract, Arginine, Potassium Sorbate, Sodium Dehydroacetate, Methyl Nicotinate, Citric Acid',
      'Payment Method': 'Cash on delivery (Pagamento alla consegna)',
    },
    images: [
      {
        url: 'https://link.offerte2019.info/landing/ntm/rikrestin_2x49/3/wp-content/uploads/2026/10/prodotto.png',
        alt: 'RiKrestin Plus Beautive – Spray cosmetico per capelli da 75 ml',
        source: 'Retailer landing page',
      },
      {
        url: '/src/assets/images/hair_scalp_botanical_care_1797528700833.jpg',
        alt: 'Rituale tricologico quotidiano con flacone spray ambrato, rosmarino fresco e spazzola in legno',
        width: 1200,
        height: 896,
        source: 'Shop the World Editorial Studio',
      },
      {
        url: 'https://link.offerte2019.info/landing/ntm/rikrestin_2x49/3/wp-content/uploads/2026/10/guida-capelli.jpg',
        alt: 'Guida alla routine cosmetica per il cuoio capelluto RiKrestin Plus',
        source: 'Retailer landing page',
      },
    ],
    videos: [],
    pricing: {
      current: 49.99,
      previous: 99.99,
      currency: 'EUR',
      discountPercentage: 50,
    },
    retailer: {
      name: 'Beautive / RiKrestin Plus (Rivenditore Esterno)',
      url: 'https://link.offerte2019.info',
    },
    affiliateUrl:
      'https://link.offerte2019.info/affiliateproject/tracker/click/?pub_id=162d18156abe&land_id=16564',
    canonicalSourceUrl: 'https://link.offerte2019.info/landing/ntm/rikrestin_2x49/3/',
    reviews: [],
    availability: 'In stock at retailer (2×1 offer, cash on delivery)',
    shippingInformation: 'Spedizione in Italia con pagamento alla consegna senza carta anticipata.',
    returnInformation:
      'Garanzia soddisfatti o rimborsati indicata dal rivenditore; verificare termini completi nella pagina dell’offerta.',
    tags: ['rikrestin', 'beautive', 'capelli', 'spray-cosmetico', 'pantenolo', 'arginina', '2x1', 'italia'],
    isFeatured: true,
    isNew: true,
    isDemo: false,
    popularityScore: 97,
    priceUpdatedAt: '2026-12-15T17:55:00Z',
    dataSourceNote:
      'INCI, formato da 75 ml e offerta 2×1 verificati sulla pagina del rivenditore il 15 dicembre 2026.',
    affiliateDisclosureConfirmed: true,
    seo: {
      metaTitle: 'RiKrestin Plus Spray Capelli 75 ml (Beautive) 2×1 €49,99 | Shop the World',
      metaDescription:
        'Scopri RiKrestin Plus di Beautive: spray cosmetico unisex 75 ml con pantenolo, fieno greco, serenoa e arginina senza oli. Offerta 2×1 a €49,99 con pagamento alla consegna.',
      keywords: ['rikrestin plus', 'beautive spray capelli', 'spray capelli pantenolo arginina 2x1'],
    },
    status: 'published',
    createdAt: '2026-12-15T17:55:00Z',
    updatedAt: '2026-12-15T17:55:00Z',
  },

  {
    id: 'prod-it-trico-rosmarinus-12029',
    slug: 'trico-rosmarinus-lozione-capelli-rosmarino-pantenolo-2x1-italia',
    title:
      'Trico Rosmarinus – Lozione Cosmetica Capelli al Rosmarino, Fieno Greco, Arginina e Pantenolo (2×1)',
    originalTitle: 'Trico Rosmarinus',
    sourceLanguage: 'it',
    country: { name: 'Italy', slug: 'italy', isoCode: 'IT' },
    category: { name: 'Beauty & Personal Care', slug: 'beauty-personal-care' },
    subcategory: 'Hair & Scalp Care',
    productType: 'Cosmetic Hair Lotion',
    shortDescription:
      'Botanical scalp lotion combining rosemary extract, fenugreek, arginine, and panthenol — 2-for-1 Italy offer at €49.99 with free 24/48h shipping and cash on delivery.',
    description:
      'L’estratto di rosmarino è da sempre uno degli ingredienti botanici più ricercati nella cura cosmetica del cuoio capelluto. Trico Rosmarinus lo abbina a fieno greco, arginina e pantenolo in una lozione leggera pensata per essere applicata quotidianamente senza ungere né sporcare i capelli.\n\nIdeata per adattarsi a tutti i tipi di capello, anche ai più sottili o delicati, la formula aiuta a mantenere il cuoio capelluto idratato, ordinato e rinvigorito nel tempo. L’offerta dedicata al mercato italiano include 2 confezioni a €49,99 (rispetto a €79,80 indicati dal rivenditore), spedizione gratuita 24/48 ore, pagamento alla consegna e assistenza 7 giorni su 7.',
    editorialSections: {
      shortSummary:
        'Lozione cosmetica per cuoio capelluto e capelli con rosmarino, fieno greco, arginina e pantenolo, in promozione 2×1 a €49,99 con spedizione gratuita 24/48h.',
      howItCanBeUsed:
        'Applicare regolarmente sul cuoio capelluto pulito massaggiando con i polpastrelli fino a completo assorbimento; la texture leggera non unge e non appesantisce la piega.',
      whoItIsSuitableFor:
        'Pensata per uomini e donne che desiderano integrare una lozione cosmetica a base di rosmarino e pantenolo nella propria routine quotidiana per capelli dall’aspetto più curato e vigoroso.',
      whatMakesOfferInteresting:
        'Oltre al pacchetto 2×1 a €49,99 (-37% rispetto a €79,80), il rivenditore include spedizione gratuita 24/48 ore in Italia, pagamento alla consegna e servizio di assistenza 7 giorni su 7.',
      buyingConsiderations:
        'Prodotto cosmetico a uso esterno: i risultati sono soggettivi e richiedono costanza nell’applicazione. In presenza di problematiche persistenti del cuoio capelluto o caduta intensa, rivolgersi a un dermatologo.',
      merchantDeliveryNotes:
        'Il rivenditore indica spedizione gratuita in 24/48 ore in Italia, pagamento alla consegna e assistenza post-vendita 7 giorni su 7.',
    },
    benefits: [
      'Arricchita con rosmarino, fieno greco, arginina e pantenolo per la cura quotidiana del cuoio capelluto',
      'Texture non untuosa adatta a tutti i tipi di capelli, anche sottili o delicati',
      'Offerta 2×1 a €49,99 invece di €79,80 (-37%)',
      'Spedizione gratuita 24/48 ore e pagamento alla consegna in Italia',
    ],
    features: [
      'Ingredienti chiave: Rosmarino, Fieno Greco, Arginina, Pantenolo',
      'Applicazione facile senza ungere o sporcare',
      'Promozione 2×1 con spedizione rapida gratuita 24/48h',
      'Assistenza clienti 7 giorni su 7 indicata dal rivenditore',
    ],
    specifications: {
      Format: 'Cosmetic Hair & Scalp Lotion (Lozione per capelli)',
      'Key Ingredients': 'Rosemary (Rosmarino), Fenugreek (Fieno Greco), Arginine, Panthenol',
      'Pack Offer': '2 × 1 (€49.99 total)',
      Shipping: 'Free 24/48h shipping in Italy (as stated by retailer)',
      'Payment Method': 'Cash on delivery (Paga alla consegna)',
    },
    images: [
      {
        url: 'https://link.offerte2019.store/landing/ntm/tricorosmarinus_2x49/1/wp-content/uploads/elementor/thumbs/pack.png',
        alt: 'Trico Rosmarinus – Lozione per capelli al rosmarino, fieno greco, arginina e pantenolo',
        source: 'Retailer landing page',
      },
      {
        url: '/src/assets/images/hair_scalp_botanical_care_1797528700833.jpg',
        alt: 'Cura naturale dei capelli con rametti di rosmarino fresco, spazzola e flacone in vetro ambrato',
        width: 1200,
        height: 896,
        source: 'Shop the World Editorial Studio',
      },
      {
        url: 'https://link.offerte2019.store/landing/ntm/tricorosmarinus_2x49/1/wp-content/uploads/2023/03/img-1.png',
        alt: 'Confezione Trico Rosmarinus lozione capelli',
        source: 'Retailer landing page',
      },
    ],
    videos: [],
    pricing: {
      current: 49.99,
      previous: 79.8,
      currency: 'EUR',
      discountPercentage: 37,
    },
    retailer: {
      name: 'Trico Rosmarinus Italia (Rivenditore Esterno)',
      url: 'https://link.offerte2019.store',
    },
    affiliateUrl:
      'https://link.offerte2019.store/affiliateproject/tracker/click/?pub_id=162d18156abe&land_id=12029',
    canonicalSourceUrl:
      'https://link.offerte2019.store/landing/ntm/tricorosmarinus_2x49/1/?ref=162d18156abe',
    reviews: [],
    availability: 'In stock at retailer (Free 24/48h shipping & cash on delivery)',
    shippingInformation: 'Spedizione gratuita 24/48 ore in Italia con pagamento alla consegna.',
    returnInformation:
      'Consultare i termini di assistenza e reso direttamente sul sito del rivenditore.',
    tags: ['trico-rosmarinus', 'rosmarino', 'capelli', 'pantenolo', 'lozione', '2x1', 'italia'],
    isFeatured: true,
    isNew: true,
    isDemo: false,
    popularityScore: 94,
    priceUpdatedAt: '2026-12-15T17:55:00Z',
    dataSourceNote:
      'Dettagli verificati il 15 dicembre 2026 sulla landing page del rivenditore. Prodotto cosmetico; i risultati possono variare.',
    affiliateDisclosureConfirmed: true,
    seo: {
      metaTitle: 'Trico Rosmarinus Lozione Capelli al Rosmarino 2×1 €49,99 | Shop the World',
      metaDescription:
        'Scopri Trico Rosmarinus con rosmarino, fieno greco, arginina e pantenolo: offerta 2×1 a €49,99 con spedizione gratuita 24/48h e pagamento alla consegna.',
      keywords: ['trico rosmarinus', 'lozione rosmarino capelli', 'lozione capelli 2x1 italia'],
    },
    status: 'published',
    createdAt: '2026-12-15T17:55:00Z',
    updatedAt: '2026-12-15T17:55:00Z',
  },

  {
    id: 'prod-it-foltina-plus-2142',
    slug: 'foltina-plus-lozione-spray-capelli-arginina-serenoa-2x1-italia',
    title:
      'Foltina Plus – Lozione Spray Cosmetica Capelli con Arginina, Serenoa e Fieno Greco (2×1)',
    originalTitle: 'Foltina Plus - Lozione per Capelli',
    sourceLanguage: 'it',
    country: { name: 'Italy', slug: 'italy', isoCode: 'IT' },
    category: { name: 'Beauty & Personal Care', slug: 'beauty-personal-care' },
    subcategory: 'Hair & Scalp Care',
    productType: 'Cosmetic Hair Spray',
    shortDescription:
      'Portable leave-in hair lotion spray formulated with arginine, serenoa, and fenugreek — 2 bottles for €49.00 in Italy with fast delivery and cash on delivery.',
    description:
      'Foltina Plus è una lozione spray cosmetica per capelli che racchiude tre attivi molto utilizzati nei trattamenti tricologici da banco — arginina, serenoa e fieno greco — in un flacone compatto pensato per accompagnare la cura quotidiana del cuoio capelluto sia a casa sia in viaggio.\n\nL’applicazione spray permette di distribuire il prodotto in modo mirato sulle zone che si desidera curare con maggiore attenzione, senza passaggi complessi. L’offerta promozionale italiana consente di ordinare 2 confezioni a €49,00 (rispetto a €156,00 indicati dal rivenditore), con spedizione veloce e pagamento in contanti direttamente al corriere, senza dover inserire dati di carta di credito.',
    editorialSections: {
      shortSummary:
        'Lozione spray per capelli con arginina, serenoa e fieno greco proposta in Italia in promozione 2 confezioni a €49,00 con pagamento al corriere.',
      howItCanBeUsed:
        'Spruzzare quotidianamente sulle aree interessate del cuoio capelluto seguendo le istruzioni in etichetta e massaggiare delicatamente fino ad assorbimento.',
      whoItIsSuitableFor:
        'Indicata per chi cerca una lozione spray tascabile e immediata da inserire nella routine quotidiana di cura dei capelli diradati o indeboliti, preferendo il pagamento alla consegna.',
      whatMakesOfferInteresting:
        'La promozione include 2 confezioni a €49,00 invece di €156,00 (-69%) con spedizione veloce in Italia e pagamento alla consegna senza carta di credito.',
      buyingConsiderations:
        'Trattamento cosmetico a uso esterno: la risposta varia da persona a persona e richiede uso continuativo. Per diradamenti importanti o improvvisi, consultare sempre uno specialista dermatologo.',
      merchantDeliveryNotes:
        'Ordine online senza carta di credito, consegna rapida tramite corriere in Italia e pagamento alla consegna.',
    },
    benefits: [
      'Combinazione cosmetica di arginina, serenoa ed estratto di fieno greco',
      'Pratico formato spray facile da dosare e portare con sé ogni giorno',
      'Promozione doppia: 2 confezioni a €49,00 invece di €156,00 (-69%)',
      'Nessuna carta di credito richiesta: paghi direttamente al corriere alla consegna',
    ],
    features: [
      'Ingredienti chiave: Arginina, Serenoa, Fieno Greco',
      'Formato: lozione spray ad applicazione diretta',
      'Offerta 2 confezioni a €49,00',
      'Spedizione veloce e pagamento alla consegna in Italia',
    ],
    specifications: {
      Format: 'Cosmetic Hair Lotion Spray',
      'Key Ingredients': 'Arginine, Serenoa, Fenugreek (Fieno Greco)',
      'Pack Offer': '2 bottles for €49.00',
      'Payment Method': 'Cash on delivery (Paga al corriere)',
    },
    images: [
      {
        url: 'https://offerte2019.store/landing/htf/foltina/3/htf_image_65e6faa8e531b46f04fe3892e56b2559/prodotto2.png',
        alt: 'Foltina Plus – Lozione spray cosmetica per capelli (offerta 2 confezioni)',
        source: 'Retailer landing page',
      },
      {
        url: '/src/assets/images/hair_scalp_botanical_care_1797528700833.jpg',
        alt: 'Ambiente bagno luminoso con lozione spray capelli, rosmarino e spazzola in legno di faggio',
        width: 1200,
        height: 896,
        source: 'Shop the World Editorial Studio',
      },
      {
        url: 'https://offerte2019.store/landing/htf/foltina/3/htf_image_65e6faa8e531b46f04fe3892e56b2559/prodotto20.png',
        alt: 'Confezione Foltina Plus spray per capelli',
        source: 'Retailer landing page',
      },
    ],
    videos: [],
    pricing: {
      current: 49.0,
      previous: 156.0,
      currency: 'EUR',
      discountPercentage: 69,
    },
    retailer: {
      name: 'Foltina Plus Italia (Rivenditore Esterno)',
      url: 'https://offerte2019.store',
    },
    affiliateUrl:
      'https://offerte2019.store/affiliateproject/tracker/click/?pub_id=162d18156abe&land_id=2142',
    canonicalSourceUrl: 'https://offerte2019.store/landing/htf/foltina/3/?ref=162d18156abe',
    reviews: [],
    availability: 'In stock at retailer (2-pack promo, cash on delivery)',
    shippingInformation: 'Spedizione veloce in Italia con pagamento al corriere.',
    returnInformation:
      'Verificare condizioni di reso e garanzia direttamente sulla pagina del rivenditore.',
    tags: ['foltina-plus', 'capelli', 'arginina', 'serenoa', 'fieno-greco', 'spray', '2x1', 'italia'],
    isFeatured: true,
    isNew: true,
    isDemo: false,
    popularityScore: 92,
    priceUpdatedAt: '2026-12-15T17:55:00Z',
    dataSourceNote:
      'Offerta 2×€49,00 verificata il 15 dicembre 2026 sulla landing page del rivenditore.',
    affiliateDisclosureConfirmed: true,
    seo: {
      metaTitle: 'Foltina Plus Lozione Spray Capelli 2×1 €49,00 | Shop the World',
      metaDescription:
        'Scopri Foltina Plus con arginina, serenoa e fieno greco: offerta 2 confezioni a €49,00 con spedizione veloce e pagamento alla consegna in Italia.',
      keywords: ['foltina plus', 'lozione spray capelli arginina', 'foltina plus 2x49'],
    },
    status: 'published',
    createdAt: '2026-12-15T17:55:00Z',
    updatedAt: '2026-12-15T17:55:00Z',
  },

  {
    id: 'prod-it-hair-maxine-8759',
    slug: 'hair-maxine-lozione-spray-capelli-arginina-2x1-italia',
    title: 'Hair Maxine – Lozione Spray Cosmetica Capelli con Arginina (Offerta 2×1)',
    originalTitle: 'Hair Maxine - Lozione per Capelli',
    sourceLanguage: 'it',
    country: { name: 'Italy', slug: 'italy', isoCode: 'IT' },
    category: { name: 'Beauty & Personal Care', slug: 'beauty-personal-care' },
    subcategory: 'Hair & Scalp Care',
    productType: 'Cosmetic Hair Spray',
    shortDescription:
      'Arginine-based leave-in hair care spray offered in an Italian 2-pack promotion at €49.99 with 24/48h express courier dispatch.',
    description:
      'Quando i capelli perdono tono e densità visiva, inserire una lozione spray semplice nella routine mattutina o serale rappresenta spesso il primo passo pratico. Hair Maxine è una lozione cosmetica spray formulata con arginina, aminoacido apprezzato nella cosmesi tricologica per il supporto alla fibra capillare e al benessere del cuoio capelluto.\n\nLa formulazione spray consente un’applicazione rapida e mirata senza dover ricorrere a fiale monouso complesse. Nell’offerta italiana attiva, il rivenditore propone 2 confezioni a €49,99 (rispetto a €156,00 di listino indicato), spedizione con corriere espresso 24/48 ore e formula soddisfatti o rimborsati secondo i termini della pagina ufficiale di vendita.',
    editorialSections: {
      shortSummary:
        'Lozione cosmetica spray con arginina per la cura quotidiana dei capelli, proposta in offerta doppia 2 confezioni a €49,99 con corriere espresso 24/48h.',
      howItCanBeUsed:
        'Applicare quotidianamente sul cuoio capelluto con l’apposito erogatore spray, massaggiando delicatamente fino ad assorbimento secondo le indicazioni sul flacone.',
      whoItIsSuitableFor:
        'Pensata per uomini e donne che preferiscono uno spray pratico a base di arginina rispetto alle tradizionali fiale, cercando una scorta doppia a prezzo promozionale.',
      whatMakesOfferInteresting:
        'Pacchetto promozionale da 2 confezioni a €49,99 (rispetto a €156,00 di riferimento, -68%) con consegna tramite corriere espresso in 24/48 ore in Italia.',
      buyingConsiderations:
        'Trattamento cosmetico esterno; verificare etichetta completa, modalità di pagamento e condizioni della garanzia soddisfatti o rimborsati direttamente sulla pagina del rivenditore. Per perdita di capelli marcata, rivolgersi a un dermatologo.',
      merchantDeliveryNotes:
        'Consegna tramite corriere espresso in 24/48 ore secondo le indicazioni riportate dal rivenditore.',
    },
    benefits: [
      'Lozione cosmetica spray arricchita con arginina per la routine tricologica quotidiana',
      'Erogatore spray pratico e rapido rispetto alle fiale tradizionali',
      'Offerta promozionale doppia: 2 confezioni a €49,99 invece di €156,00 (-68%)',
      'Spedizione con corriere espresso 24/48 ore in Italia',
    ],
    features: [
      'Attivo principale: Arginina',
      'Formato: lozione cosmetica spray',
      'Promozione 2 confezioni a €49,99',
      'Consegna rapida tramite corriere espresso 24/48 ore',
    ],
    specifications: {
      Format: 'Cosmetic Hair Spray',
      'Key Ingredient': 'Arginine (Arginina)',
      'Pack Offer': '2 packs for €49.99',
      Shipping: 'Express courier 24/48h in Italy (per retailer)',
    },
    images: [
      {
        url: 'https://offerte2019.store/landing/ntm/hairmaxine_2x49/4/htf_image_297999e1bc3ef12da5d55bae23a481b5/small-bottle.jpg',
        alt: 'Hair Maxine – Flacone spray lozione cosmetica per capelli con arginina',
        source: 'Retailer landing page',
      },
      {
        url: '/src/assets/images/hair_scalp_botanical_care_1797528700833.jpg',
        alt: 'Routine cosmetica capelli e cuoio capelluto con flacone spray ambrato su marmo travertino',
        width: 1200,
        height: 896,
        source: 'Shop the World Editorial Studio',
      },
      {
        url: 'https://offerte2019.store/landing/ntm/hairmaxine_2x49/4/htf_image_297999e1bc3ef12da5d55bae23a481b5/index-1.jpg',
        alt: 'Hair Maxine lozione cosmetica per capelli',
        source: 'Retailer landing page',
      },
    ],
    videos: [],
    pricing: {
      current: 49.99,
      previous: 156.0,
      currency: 'EUR',
      discountPercentage: 68,
    },
    retailer: {
      name: 'Hair Maxine Italia (Rivenditore Esterno)',
      url: 'https://offerte2019.store',
    },
    affiliateUrl:
      'https://offerte2019.store/affiliateproject/tracker/click/?pub_id=162d18156abe&land_id=8759',
    canonicalSourceUrl:
      'https://offerte2019.store/landing/ntm/hairmaxine_2x49/4/?ref=162d18156abe',
    reviews: [],
    availability: 'In stock at retailer (2-pack promo, 24/48h courier)',
    shippingInformation: 'Spedizione con corriere espresso in 24/48 ore in Italia.',
    returnInformation:
      'Garanzia soddisfatti o rimborsati indicata dal rivenditore; verificare condizioni dettagliate sulla pagina esterna.',
    tags: ['hair-maxine', 'capelli', 'lozione-spray', 'arginina', '2x1', 'italia'],
    isFeatured: false,
    isNew: true,
    isDemo: false,
    popularityScore: 86,
    priceUpdatedAt: '2026-12-15T17:55:00Z',
    dataSourceNote:
      'Prezzo promozionale 2×€49,99 verificato sulla pagina del rivenditore il 15 dicembre 2026.',
    affiliateDisclosureConfirmed: true,
    seo: {
      metaTitle: 'Hair Maxine Lozione Spray Capelli con Arginina 2×1 €49,99 | Shop the World',
      metaDescription:
        'Scopri Hair Maxine, lozione spray cosmetica con arginina per capelli: promozione 2 confezioni a €49,99 con spedizione espressa 24/48 ore in Italia.',
      keywords: ['hair maxine', 'lozione capelli arginina', 'hair maxine 2x49'],
    },
    status: 'published',
    createdAt: '2026-12-15T17:55:00Z',
    updatedAt: '2026-12-15T17:55:00Z',
  },

  {
    id: 'prod-it-hairtivator-9390',
    slug: 'hairtivator-lozione-spray-capelli-arginina-2x1-italia',
    title: 'Hairtivator – Lozione Spray Cosmetica per Capelli con Arginina (Offerta 2×1)',
    originalTitle: 'Hairtivator - Lozione per Capelli',
    sourceLanguage: 'it',
    country: { name: 'Italy', slug: 'italy', isoCode: 'IT' },
    category: { name: 'Beauty & Personal Care', slug: 'beauty-personal-care' },
    subcategory: 'Hair & Scalp Care',
    productType: 'Cosmetic Hair Spray',
    shortDescription:
      'Daily cosmetic hair lotion spray with arginine in a 2-bottle Italian bundle at €49.99, including free express courier delivery.',
    description:
      'Hairtivator è una lozione cosmetica spray a base di arginina studiata per chi desidera prendersi cura ogni giorno della vitalità e dell’aspetto dei propri capelli in modo veloce e senza sprechi. Il formato spray consente di coprire agevolmente le aree più sottili con pochi gesti quotidiani.\n\nL’offerta italiana mette a disposizione 2 confezioni di Hairtivator al prezzo promozionale di €49,99 (rispetto al prezzo di riferimento indicato di €156,00), con consegna tramite corriere espresso senza spese di spedizione aggiuntive per gli ordini effettuati nella settimana promozionale.',
    editorialSections: {
      shortSummary:
        'Lozione cosmetica spray con arginina in pacchetto doppio 2 confezioni a €49,99, con consegna tramite corriere espresso gratuito in Italia.',
      howItCanBeUsed:
        'Vaporizzare sul cuoio capelluto seguendo la frequenza consigliata sulla confezione e massaggiare per favorire la distribuzione uniforme del prodotto.',
      whoItIsSuitableFor:
        'Consigliato a chi cerca un trattamento cosmetico spray quotidiano con arginina e desidera risparmiare sul costo per flacone grazie al formato 2×1 con spedizione espressa inclusa.',
      whatMakesOfferInteresting:
        'Include 2 confezioni a €49,99 (-68% rispetto a €156,00) e spedizione tramite corriere espresso senza costi aggiuntivi di invio secondo la promozione indicata.',
      buyingConsiderations:
        'Prodotto cosmetico per uso esterno; i benefici estetici dipendono dalla costanza d’uso e variano individualmente. Verificare ingredienti completi e politica di reso sul sito del rivenditore prima della conferma.',
      merchantDeliveryNotes:
        'Il rivenditore segnala spedizione espressa senza costi di invio aggiuntivi tramite corriere in Italia.',
    },
    benefits: [
      'Formula cosmetica spray con arginina per la routine quotidiana del cuoio capelluto',
      'Applicazione pratica e veloce adatta sia a casa sia in viaggio',
      'Promozione 2 confezioni a €49,99 invece di €156,00 (-68%)',
      'Consegna con corriere espresso inclusa nella promozione del rivenditore',
    ],
    features: [
      'Ingrediente chiave: Arginina',
      'Formato: spray cosmetico per capelli',
      'Offerta bundle: 2 confezioni a €49,99',
      'Spedizione tramite corriere espresso senza costi aggiuntivi indicata dal rivenditore',
    ],
    specifications: {
      Format: 'Cosmetic Hair Spray',
      'Key Ingredient': 'Arginine (Arginina)',
      'Pack Offer': '2 packs for €49.99',
      Shipping: 'Free express courier delivery in Italy (per retailer)',
    },
    images: [
      {
        url: 'https://offerte2019.store/landing/ntm/hairtivator_2x49/4/htf_image_297999e1bc3ef12da5d55bae23a481b5/small-bottle.jpg',
        alt: 'Hairtivator – Lozione spray cosmetica per capelli con arginina',
        source: 'Retailer landing page',
      },
      {
        url: '/src/assets/images/hair_scalp_botanical_care_1797528700833.jpg',
        alt: 'Cura quotidiana della chioma con spray botanico, spazzola in legno e asciugamano in cotone',
        width: 1200,
        height: 896,
        source: 'Shop the World Editorial Studio',
      },
      {
        url: 'https://offerte2019.store/landing/ntm/hairtivator_2x49/4/htf_image_297999e1bc3ef12da5d55bae23a481b5/index-1.jpg',
        alt: 'Confezione Hairtivator spray capelli',
        source: 'Retailer landing page',
      },
    ],
    videos: [],
    pricing: {
      current: 49.99,
      previous: 156.0,
      currency: 'EUR',
      discountPercentage: 68,
    },
    retailer: {
      name: 'Hairtivator Italia (Rivenditore Esterno)',
      url: 'https://offerte2019.store',
    },
    affiliateUrl:
      'https://offerte2019.store/affiliateproject/tracker/click/?pub_id=162d18156abe&land_id=9390',
    canonicalSourceUrl:
      'https://offerte2019.store/landing/ntm/hairtivator_2x49/4/?ref=162d18156abe',
    reviews: [],
    availability: 'In stock at retailer (2-pack promo, free express courier)',
    shippingInformation: 'Spedizione con corriere espresso in Italia senza costi aggiuntivi indicata dal rivenditore.',
    returnInformation:
      'Verificare i termini di garanzia soddisfatti o rimborsati direttamente sulla pagina del rivenditore.',
    tags: ['hairtivator', 'capelli', 'spray-cosmetico', 'arginina', '2x1', 'italia'],
    isFeatured: false,
    isNew: true,
    isDemo: false,
    popularityScore: 85,
    priceUpdatedAt: '2026-12-15T17:55:00Z',
    dataSourceNote:
      'Prezzo 2×€49,99 e condizioni di spedizione verificati il 15 dicembre 2026 sulla landing page del rivenditore.',
    affiliateDisclosureConfirmed: true,
    seo: {
      metaTitle: 'Hairtivator Lozione Spray Capelli con Arginina 2×1 €49,99 | Shop the World',
      metaDescription:
        'Scopri Hairtivator, lozione spray cosmetica con arginina in offerta 2 confezioni a €49,99 con corriere espresso incluso in Italia.',
      keywords: ['hairtivator', 'lozione spray capelli', 'hairtivator offerta 2x49'],
    },
    status: 'published',
    createdAt: '2026-12-15T17:55:00Z',
    updatedAt: '2026-12-15T17:55:00Z',
  },

  {
    id: 'prod-it-tauro-plus-2494',
    slug: 'tauro-plus-integratore-uomo-taurina-ginseng-tribulus-italia',
    title: 'Tauro Plus – Integratore Alimentare Uomo con Taurina, Ginseng e Tribulus Terrestris',
    originalTitle: 'Tauro Plus',
    sourceLanguage: 'it',
    country: { name: 'Italy', slug: 'italy', isoCode: 'IT' },
    category: { name: 'Health & Wellness', slug: 'health-wellness' },
    subcategory: 'Men’s Vitality & Energy',
    productType: 'Dietary Supplement',
    shortDescription:
      'Men’s botanical vitality supplement formulated with taurine, ginseng, and tribulus terrestris — Italian promo at €49.00 (-40% off €82.00 reference price).',
    description:
      'Stress lavorativo, ritmi serrati e stanchezza fisica possono influire negativamente sull’energia e sul benessere maschile. Tauro Plus è un integratore alimentare studiato per gli uomini che desiderano sostenere tono, vigore e vitalità quotidiana attraverso una combinazione mirata di tre estratti e nutrienti noti: taurina, ginseng e tribulus terrestris.\n\nProposto per il mercato italiano con uno sconto del 40% (€49,00 anziché €82,00 indicati dal rivenditore), Tauro Plus rappresenta un’opzione da banco di origine vegetale e amminoacidica pensata per un utilizzo continuativo all’interno di uno stile di vita equilibrato.',
    editorialSections: {
      shortSummary:
        'Integratore alimentare maschile con taurina, ginseng e tribulus terrestris a supporto di energia, tono e vitalità, in offerta a €49,00 (-40%).',
      howItCanBeUsed:
        'Assumere seguendo scrupolosamente la dose giornaliera e le modalità indicate sull’etichetta della confezione, senza superare la quantità raccomandata.',
      whoItIsSuitableFor:
        'Indicato per uomini adulti che cercano un integratore tonico-adattogeno a base di ginseng, taurina e tribulus terrestris per supportare energia e vitalità nei periodi di maggiore affaticamento.',
      whatMakesOfferInteresting:
        'La promozione attuale riduce il prezzo da €82,00 a €49,00 (-40%) con spedizione in Italia direttamente tramite il modulo d’ordine del rivenditore.',
      buyingConsiderations:
        'Gli integratori non sostituiscono una dieta equilibrata né rappresentano una terapia medica per disturbi specifici. In caso di ipertensione, patologie cardiovascolari o assunzione di farmaci, consultare il medico prima di assumere prodotti contenenti ginseng o tribulus.',
      merchantDeliveryNotes:
        'L’ordine viene gestito dal rivenditore esterno; verificare spese di spedizione, discrezione del pacco e modalità di pagamento direttamente sulla pagina dell’offerta.',
    },
    benefits: [
      'Formula dedicata al benessere maschile con taurina, ginseng e tribulus terrestris',
      'Estratti tonico-adattogeni pensati per sostenere energia e vitalità quotidiana',
      'Prezzo promozionale di €49,00 invece di €82,00 (-40%)',
      'Acquisto semplice tramite il modulo del rivenditore con distribuzione in Italia',
    ],
    features: [
      'Ingredienti chiave: Taurina, Ginseng, Tribulus Terrestris',
      'Integratore alimentare pensato per uomini adulti',
      'Promozione del 40% (€49,00 anziché €82,00)',
      'Spedizione gestita dal rivenditore esterno in Italia',
    ],
    specifications: {
      Target: 'Adult Men (Benessere e vitalità maschile)',
      'Key Ingredients': 'Taurine (Taurina), Ginseng, Tribulus Terrestris',
      'Promo Price': '€49.00 (Reference: €82.00)',
      Origin: 'Marketed in Italy (EUR)',
    },
    images: [
      {
        url: 'https://link.offerte2019.site/landing/htf/tauroplus/1/img/PRODUCT.png',
        alt: 'Tauro Plus – Integratore alimentare uomo con taurina, ginseng e tribulus terrestris',
        source: 'Retailer landing page',
      },
      {
        url: '/src/assets/images/vitality_adaptogen_herbs_1797527926732.jpg',
        alt: 'Radici di ginseng, estratti botanici tonico-adattogeni ed energia naturale maschile',
        width: 1200,
        height: 896,
        source: 'Shop the World Editorial Studio',
      },
      {
        url: 'https://link.offerte2019.site/landing/htf/tauroplus/1/img/PRODUCT1.png',
        alt: 'Confezione Tauro Plus integratore alimentare',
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
      name: 'Tauro Plus Italia (Rivenditore Esterno)',
      url: 'https://link.offerte2019.site',
    },
    affiliateUrl:
      'https://link.offerte2019.site/affiliateproject/tracker/click/?pub_id=162d18156abe&land_id=2494',
    canonicalSourceUrl: 'https://link.offerte2019.site/landing/htf/tauroplus/1/?ref=162d18156abe',
    reviews: [],
    availability: 'In stock at retailer (40% promo in Italy)',
    shippingInformation:
      'Spedizione sul territorio italiano tramite corriere; verificare tempi e modalità sulla pagina del rivenditore.',
    returnInformation:
      'Verificare i termini di recesso e le condizioni d’acquisto sul sito del rivenditore.',
    tags: ['tauro-plus', 'taurina', 'ginseng', 'tribulus', 'vitalita-uomo', 'integratore', 'italia'],
    isFeatured: false,
    isNew: true,
    isDemo: false,
    popularityScore: 88,
    priceUpdatedAt: '2026-12-15T17:55:00Z',
    dataSourceNote:
      'Prezzo promozionale €49,00 (-40%) e lista ingredienti verificati il 15 dicembre 2026.',
    affiliateDisclosureConfirmed: true,
    seo: {
      metaTitle: 'Tauro Plus Integratore con Taurina, Ginseng e Tribulus €49,00 | Shop the World',
      metaDescription:
        'Scopri Tauro Plus, integratore alimentare maschile con taurina, ginseng e tribulus terrestris: offerta Italia a €49,00 (-40%).',
      keywords: ['tauro plus', 'integratore taurina ginseng tribulus', 'vitalita maschile italia'],
    },
    status: 'published',
    createdAt: '2026-12-15T17:55:00Z',
    updatedAt: '2026-12-15T17:55:00Z',
  },

  {
    id: 'prod-it-deto-patch-2578',
    slug: 'deto-patch-cerotti-piedi-sale-himalaya-3-confezioni-italia',
    title:
      'Deto Patch – Cerotti Piedi al Sale dell’Himalaya, Tormalina e Mirtillo Nero (3 Confezioni)',
    originalTitle: "Deto Patch - Cerotti Depurativi al Sale dell'Himalaya",
    sourceLanguage: 'it',
    country: { name: 'Italy', slug: 'italy', isoCode: 'IT' },
    category: { name: 'Health & Wellness', slug: 'health-wellness' },
    subcategory: 'Relaxation & Foot Care Patches',
    productType: 'Wellness Foot Patches',
    shortDescription:
      '3-pack overnight foot wellness patches (15 applications) with Himalayan salt, tourmaline, bilberry, and vitamin C — €59.00 with express shipping and cash on delivery.',
    description:
      'Ispirati alla tradizione orientale della cura serale dei piedi, i cerotti Deto Patch offrono un rituale di relax domestico semplice e pronto all’uso. Ogni cerotto combina sale dell’Himalaya, polvere di tormalina, estratto di mirtillo nero e vitamina C in un supporto adesivo pensato per essere applicato la sera e agire per circa 8 ore durante il riposo.\n\nLa promozione italiana include 3 confezioni (15 applicazioni complessive) a €59,00 anziché €99,00 (-40%), con possibilità di aggiungere ulteriori confezioni a scaglioni scontati fino a 7 pack (€99,00), spedizione espressa e pagamento diretto in contanti al corriere.',
    editorialSections: {
      shortSummary:
        'Set da 3 confezioni (15 applicazioni) di cerotti benessere per i piedi con sale dell’Himalaya, tormalina, mirtillo nero e vitamina C a €59,00 con pagamento alla consegna.',
      howItCanBeUsed:
        'Applicare il cerotto sulla pianta dei piedi pulita e asciutta prima di coricarsi, lasciandolo agire per circa 8 ore durante la notte e rimuovendolo al mattino prima di lavare i piedi.',
      whoItIsSuitableFor:
        'Adatto a chi trascorre molte ore in piedi o al lavoro e desidera un rituale serale rilassante per i piedi con cerotti pronti all’uso, senza dover preparare pediluvi.',
      whatMakesOfferInteresting:
        'L’offerta base comprende 3 confezioni (15 applicazioni) a €59,00 invece di €99,00, con opzioni multipack sul modulo del rivenditore fino a 7 confezioni (€99,00), spedizione espressa e pagamento al corriere.',
      buyingConsiderations:
        'Prodotto cosmetico/benessere ad applicazione esterna esclusivamente su cute integra: non applicare su ferite, irritazioni o pelle lesa. Non sostituisce cure o valutazioni mediche.',
      merchantDeliveryNotes:
        'Conferma telefonica da parte degli operatori del rivenditore, spedizione espressa in Italia e pagamento direttamente al corriere senza carta di credito.',
    },
    benefits: [
      'Formula ad applicazione esterna con sale dell’Himalaya, tormalina, mirtillo nero e vitamina C',
      'Rituale serale pratico da 8 ore durante il riposo notturno',
      'Offerta 3 confezioni (15 applicazioni) a €59,00 invece di €99,00 (-40%)',
      'Opzioni multipack fino a 7 confezioni (€99,00) con spedizione espressa e pagamento alla consegna',
    ],
    features: [
      'Ingredienti chiave: Sale dell’Himalaya, Tormalina, Mirtillo Nero, Vitamina C',
      'Confezione base in offerta: 3 confezioni (15 applicazioni)',
      'Opzioni multipack: 3 (€59), 4 (€69), 5 (€79), 6 (€89) o 7 confezioni (€99)',
      'Spedizione espressa e pagamento al corriere in Italia',
    ],
    specifications: {
      Format: 'Adhesive Foot Patches (Cerotti per i piedi)',
      'Base Offer': '3 packs (15 applications) — €59.00',
      'Multipack Tiers': '3× €59 · 4× €69 · 5× €79 · 6× €89 · 7× €99',
      'Key Components': 'Himalayan Salt, Tourmaline, Bilberry (Mirtillo Nero), Vitamin C',
      'Wear Duration': 'Approx. 8 hours overnight (external use)',
      'Payment Method': 'Cash on delivery (Paga al corriere)',
    },
    images: [
      {
        url: 'https://offerte2019.store/landing/htf/detopatch/2/htf_image_2c6775633497ef367e98bf5747f66ff2/piperina-prodotto2.png',
        alt: 'Deto Patch – Cerotti per i piedi al Sale dell’Himalaya (3 confezioni)',
        source: 'Retailer landing page',
      },
      {
        url: '/src/assets/images/himalayan_foot_spa_ritual_1797528702850.jpg',
        alt: 'Rituale serale di relax per i piedi con cristalli di sale rosa dell’Himalaya ed erbe officinali',
        width: 1200,
        height: 896,
        source: 'Shop the World Editorial Studio',
      },
      {
        url: 'https://offerte2019.store/landing/htf/detopatch/2/htf_image_2c6775633497ef367e98bf5747f66ff2/piperina-prodotto20.png',
        alt: 'Confezione Deto Patch cerotti piedi',
        source: 'Retailer landing page',
      },
    ],
    videos: [],
    pricing: {
      current: 59.0,
      previous: 99.0,
      currency: 'EUR',
      discountPercentage: 40,
    },
    retailer: {
      name: 'Deto Patch Italia (Rivenditore Esterno)',
      url: 'https://offerte2019.store',
    },
    affiliateUrl:
      'https://offerte2019.store/affiliateproject/tracker/click/?pub_id=162d18156abe&land_id=2578',
    canonicalSourceUrl: 'https://offerte2019.store/landing/htf/detopatch/2/?ref=162d18156abe',
    reviews: [],
    availability: 'In stock at retailer (3-pack promo, cash on delivery)',
    shippingInformation: 'Spedizione espressa in Italia con conferma telefonica e pagamento al corriere.',
    returnInformation:
      'Consultare i termini di reso e recesso direttamente sulla pagina del rivenditore.',
    tags: ['deto-patch', 'cerotti-piedi', 'sale-himalaya', 'tormalina', 'benessere', 'italia'],
    isFeatured: false,
    isNew: true,
    isDemo: false,
    popularityScore: 89,
    priceUpdatedAt: '2026-12-15T17:55:00Z',
    dataSourceNote:
      'Prezzi multipack (3×€59 fino a 7×€99) verificati sul modulo del rivenditore il 15 dicembre 2026.',
    affiliateDisclosureConfirmed: true,
    seo: {
      metaTitle: 'Deto Patch Cerotti Piedi al Sale dell’Himalaya 3×€59,00 | Shop the World',
      metaDescription:
        'Scopri Deto Patch: 3 confezioni (15 applicazioni) di cerotti piedi con sale dell’Himalaya, tormalina e mirtillo nero a €59,00 con pagamento alla consegna.',
      keywords: ['deto patch', 'cerotti piedi sale himalaya', 'deto patch 3 confezioni'],
    },
    status: 'published',
    createdAt: '2026-12-15T17:55:00Z',
    updatedAt: '2026-12-15T17:55:00Z',
  },

  {
    id: 'prod-it-nosmoke-2703',
    slug: 'nosmoke-spray-orale-senza-nicotina-griffonia-zenzero-menta-italia',
    title: 'NoSmoke – Spray Orale Senza Nicotina con Griffonia, Zenzero e Menta',
    originalTitle: 'NoSmoke - Spray per Smettere di Fumare',
    sourceLanguage: 'it',
    country: { name: 'Italy', slug: 'italy', isoCode: 'IT' },
    category: { name: 'Health & Wellness', slug: 'health-wellness' },
    subcategory: 'Habit Support & Oral Care',
    productType: 'Nicotine-Free Oral Spray',
    shortDescription:
      'Pocket-sized nicotine-free oral spray with griffonia, ginger, and mint to support smoke-free habits and fresh breath — €49.00 in Italy with cash on delivery.',
    description:
      'Ridurre o abbandonare l’abitudine del fumo è un percorso fatto di gesti quotidiani e piccoli supporti pratici nei momenti di maggiore tensione. NoSmoke è uno spray orale tascabile completamente privo di nicotina che combina estratti di griffonia, zenzero e menta per offrire un gesto alternativo immediato e una sensazione prolungata di alito fresco.\n\nCompatto e pronto all’uso in pochi secondi, si porta comodamente in tasca o in borsa durante tutta la giornata. L’offerta italiana propone il flacone singolo a €49,00 (anziché €82,00 di riferimento, -40%), con pacchetti convenienza fino a 5 confezioni (€129,00), spedizione espressa e pagamento alla consegna.',
    editorialSections: {
      shortSummary:
        'Spray orale tascabile senza nicotina con griffonia, zenzero e menta pensato come supporto pratico nel percorso di riduzione del fumo e per rinfrescare l’alito, a €49,00.',
      howItCanBeUsed:
        'Vaporizzare nel cavo orale secondo le istruzioni indicate sulla confezione nei momenti della giornata in cui si avverte il desiderio di un’alternativa fresca alla sigaretta.',
      whoItIsSuitableFor:
        'Indicato per fumatori adulti motivati a intraprendere un percorso verso una routine senza fumo che cercano un supporto tascabile privo di nicotina e dal gusto fresco di menta.',
      whatMakesOfferInteresting:
        'Sconto del 40% sul flacone singolo (€49,00 invece di €82,00) e opzioni multipack vantaggiose sul sito del rivenditore (2 a €69, 3 a €89, 4 a €109, 5 a €129) con spedizione espressa e pagamento al corriere.',
      buyingConsiderations:
        'Prodotto privo di nicotina destinato ad affiancare la determinazione personale; non è un medicinale e i risultati variano da persona a persona. Per un supporto clinico alla cessazione tabagica, rivolgersi al medico o a un centro antifumo.',
      merchantDeliveryNotes:
        'Conferma telefonica dell’ordine da parte del rivenditore, spedizione espressa in Italia e pagamento alla consegna senza carta di credito.',
    },
    benefits: [
      'Formula orale senza nicotina con estratti di griffonia, zenzero e menta',
      'Rinfresca istantaneamente il cavo orale e offre un gesto sostitutivo pratico in pochi secondi',
      'Promozione a €49,00 invece di €82,00 (-40%) con scaglioni multipack fino a 5 flaconi',
      'Spedizione espressa in Italia e pagamento in contanti direttamente al corriere',
    ],
    features: [
      'Ingredienti principali: Griffonia, Zenzero, Menta (0% nicotina)',
      'Formato tascabile spray pronto all’uso',
      'Opzioni d’acquisto: 1 (€49), 2 (€69), 3 (€89), 4 (€109) o 5 confezioni (€129)',
      'Nessuna carta di credito richiesta: pagamento alla consegna',
    ],
    specifications: {
      Format: 'Pocket Oral Spray (Spray orale tascabile)',
      Nicotine: 'Nicotine-free (Senza nicotina)',
      'Key Botanicals': 'Griffonia, Ginger (Zenzero), Mint (Menta)',
      'Multipack Tiers': '1× €49 · 2× €69 · 3× €89 · 4× €109 · 5× €129',
      'Payment Method': 'Cash on delivery (Paga al corriere)',
    },
    images: [
      {
        url: 'https://offerte2019.space/landing/htf/nosmoke/2/htf_image_2c6775633497ef367e98bf5747f66ff2/piperina-prodotto2.png',
        alt: 'NoSmoke – Spray orale senza nicotina con griffonia, zenzero e menta',
        source: 'Retailer landing page',
      },
      {
        url: '/src/assets/images/mint_ginger_fresh_ritual_1797528701210.jpg',
        alt: 'Flacone tascabile per igiene orale con foglie fresche di menta, zenzero e scorza di limone',
        width: 1200,
        height: 896,
        source: 'Shop the World Editorial Studio',
      },
      {
        url: 'https://offerte2019.space/landing/htf/nosmoke/2/htf_image_2c6775633497ef367e98bf5747f66ff2/piperina-prodotto20.png',
        alt: 'Flacone tascabile NoSmoke spray orale',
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
      name: 'NoSmoke Italia (Rivenditore Esterno)',
      url: 'https://offerte2019.space',
    },
    affiliateUrl:
      'https://offerte2019.space/affiliateproject/tracker/click/?pub_id=162d18156abe&land_id=2703',
    canonicalSourceUrl: 'https://offerte2019.space/landing/htf/nosmoke/2/?ref=162d18156abe',
    reviews: [],
    availability: 'In stock at retailer (Express shipping & cash on delivery)',
    shippingInformation: 'Spedizione espressa in Italia con conferma telefonica e pagamento al corriere.',
    returnInformation:
      'Consultare i termini di recesso e le condizioni sulla pagina del rivenditore prima della conferma.',
    tags: ['nosmoke', 'spray-orale', 'senza-nicotina', 'griffonia', 'menta', 'zenzero', 'italia'],
    isFeatured: true,
    isNew: true,
    isDemo: false,
    popularityScore: 91,
    priceUpdatedAt: '2026-12-15T17:55:00Z',
    dataSourceNote:
      'Prezzo €49,00 (-40%) e scaglioni multipack verificati sul sito del rivenditore il 15 dicembre 2026.',
    affiliateDisclosureConfirmed: true,
    seo: {
      metaTitle: 'NoSmoke Spray Orale Senza Nicotina (Griffonia e Menta) €49,00 | Shop the World',
      metaDescription:
        'Scopri NoSmoke: spray orale tascabile senza nicotina con griffonia, zenzero e menta. Offerta Italia da €49,00 con spedizione espressa e pagamento alla consegna.',
      keywords: ['nosmoke spray', 'spray orale senza nicotina', 'griffonia zenzero menta'],
    },
    status: 'published',
    createdAt: '2026-12-15T17:55:00Z',
    updatedAt: '2026-12-15T17:55:00Z',
  },

  {
    id: 'prod-it-adipe-patch-8534',
    slug: 'adipe-patch-cerotti-cosmetici-ananas-betulla-curcuma-2-confezioni-italia',
    title:
      'Adipe Patch – Cerotti Cosmetici con Ananas, Betulla, Psillio, Curcuma e Maca (2 Confezioni)',
    originalTitle: 'Adipe Patch',
    sourceLanguage: 'it',
    country: { name: 'Italy', slug: 'italy', isoCode: 'IT' },
    category: { name: 'Beauty & Personal Care', slug: 'beauty-personal-care' },
    subcategory: 'Body Care & Shaping Patches',
    productType: 'Cosmetic Body Patches',
    shortDescription:
      '2-pack hypoallergenic topical cosmetic body patches infused with pineapple, birch, psyllium, turmeric, maca, and beetroot — offered in Italy at €55.99.',
    description:
      'Chi preferisce un trattamento cosmetico locale discreto rispetto a creme da massaggiare o capsule da assumere trova nei cerotti corpo una soluzione comoda da indossare sotto i vestiti. Adipe Patch è realizzato in materiale ipoallergenico e racchiude un mix botanico a base di ananas, betulla, psillio, curcuma, maca e succo di barbabietola.\n\nProgettato per integrarsi facilmente nelle abitudini di cura del corpo insieme a un’alimentazione equilibrata e a regolare attività fisica, il prodotto viene proposto in Italia in formato promozionale doppio: 2 confezioni di Adipe Patch a €55,99.',
    editorialSections: {
      shortSummary:
        'Cerotti cosmetici ipoallergenici ad applicazione locale con estratti di ananas, betulla, psillio, curcuma, maca e barbabietola, in offerta 2 confezioni a €55,99.',
      howItCanBeUsed:
        'Applicare il cerotto su pelle pulita, asciutta e integra seguendo la durata e le istruzioni riportate sulla confezione; discreto e sottile sotto l’abbigliamento quotidiano.',
      whoItIsSuitableFor:
        'Pensato per uomini e donne che desiderano affiancare al proprio percorso di cura della silhouette un cerotto cosmetico pratico e discreto, facile da applicare.',
      whatMakesOfferInteresting:
        'La promozione italiana propone 2 confezioni a €55,99 complessivi (circa €28 a confezione), ideali per testare la continuità del trattamento cosmetico.',
      buyingConsiderations:
        'Prodotto cosmetico per uso esterno su cute integra: i risultati estetici sono soggettivi e vanno abbinati a una dieta bilanciata e a uno stile di vita attivo. In caso di pelle sensibile, effettuare una breve prova su una piccola area.',
      merchantDeliveryNotes:
        'Ordine gestito direttamente dal rivenditore esterno; verificare costi di spedizione, modalità di pagamento e diritto di recesso sulla pagina dell’offerta.',
    },
    benefits: [
      'Cerotti cosmetici in materiale ipoallergenico discreti sotto gli abiti',
      'Mix di sei estratti vegetali: ananas, betulla, psillio, curcuma, maca e succo di barbabietola',
      'Applicazione locale pulita e veloce, senza dover massaggiare creme o lozioni',
      'Promozione doppia Italia: 2 confezioni incluse a €55,99',
    ],
    features: [
      'Ingredienti botanici: Ananas, Betulla, Psillio, Curcuma, Maca, Succo di Barbabietola',
      'Supporto adesivo in materiale ipoallergenico',
      'Formato promozionale: 2 confezioni a €55,99',
      'Uso esterno cosmetico per la cura quotidiana del corpo',
    ],
    specifications: {
      Format: 'Hypoallergenic Cosmetic Body Patches',
      'Pack Offer': '2 packs for €55.99',
      'Key Extracts': 'Pineapple (Ananas), Birch (Betulla), Psyllium, Turmeric, Maca, Beetroot Juice',
      Application: 'External cosmetic use on clean, intact skin',
    },
    images: [
      {
        url: 'https://offerte2019.site/landing/ntm/adipepatch_2x55/2/images/beauty/banner.png',
        alt: 'Adipe Patch – Cerotti cosmetici corpo con ananas, betulla, curcuma e maca (2 confezioni)',
        source: 'Retailer landing page',
      },
      {
        url: '/src/assets/images/body_firming_spa_botanicals_1797527923519.jpg',
        alt: 'Trattamento cosmetico corpo con ingredienti vegetali drenanti e tonalità naturali da spa',
        width: 1200,
        height: 896,
        source: 'Shop the World Editorial Studio',
      },
      {
        url: 'https://offerte2019.site/landing/ntm/adipepatch_2x55/2/images/beauty/about_img.png',
        alt: 'Dettaglio cerotti cosmetici Adipe Patch',
        source: 'Retailer landing page',
      },
    ],
    videos: [],
    pricing: {
      current: 55.99,
      previous: null,
      currency: 'EUR',
    },
    retailer: {
      name: 'Adipe Patch Italia (Rivenditore Esterno)',
      url: 'https://offerte2019.site',
    },
    affiliateUrl:
      'https://offerte2019.site/affiliateproject/tracker/click/?pub_id=162d18156abe&land_id=8534',
    canonicalSourceUrl: 'https://offerte2019.site/landing/ntm/adipepatch_2x55/2/?ref=162d18156abe',
    reviews: [],
    availability: 'In stock at retailer (2-pack promo in Italy)',
    shippingInformation:
      'Spedizione in Italia gestita dal rivenditore esterno; consultare tempi e condizioni sulla pagina d’ordine.',
    returnInformation:
      'Verificare i termini di reso e recesso direttamente sulla pagina del rivenditore.',
    tags: ['adipe-patch', 'cerotti-cosmetici', 'ananas', 'betulla', 'curcuma', 'cura-corpo', 'italia'],
    isFeatured: false,
    isNew: true,
    isDemo: false,
    popularityScore: 87,
    priceUpdatedAt: '2026-12-15T17:55:00Z',
    dataSourceNote:
      'Promozione 2 confezioni a €55,99 ed estratti verificati sulla pagina del rivenditore il 15 dicembre 2026.',
    affiliateDisclosureConfirmed: true,
    seo: {
      metaTitle: 'Adipe Patch Cerotti Cosmetici (Ananas e Betulla) 2×€55,99 | Shop the World',
      metaDescription:
        'Scopri Adipe Patch: 2 confezioni di cerotti cosmetici ipoallergenici con ananas, betulla, psillio, curcuma, maca e barbabietola a €55,99 in Italia.',
      keywords: ['adipe patch', 'cerotti cosmetici ananas betulla', 'adipe patch 2 confezioni'],
    },
    status: 'published',
    createdAt: '2026-12-15T17:55:00Z',
    updatedAt: '2026-12-15T17:55:00Z',
  },
];

import { ITALY_AFFILIATE_PRODUCTS_BATCH_2 } from './italyAffiliateProductsBatch2';
import { ITALY_AFFILIATE_PRODUCTS_BATCH_3 } from './italyAffiliateProductsBatch3';
import { ITALY_AFFILIATE_PRODUCTS_BATCH_4 } from './italyAffiliateProductsBatch4';

ITALY_AFFILIATE_PRODUCTS.push(
  ...ITALY_AFFILIATE_PRODUCTS_BATCH_2,
  ...ITALY_AFFILIATE_PRODUCTS_BATCH_3,
  ...ITALY_AFFILIATE_PRODUCTS_BATCH_4
);


