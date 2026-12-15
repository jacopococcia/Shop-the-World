import 'dotenv/config';
import dns from 'node:dns/promises';
import net from 'node:net';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import { z } from 'zod';
import { DEFAULT_COUNTRIES } from './src/data/countries.ts';
import { DEFAULT_CATEGORIES } from './src/data/categories.ts';
import { DEMO_PRODUCTS } from './src/data/demoProducts.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const SITE_ORIGIN = (process.env.APP_URL || 'https://shoptheworld.eu').replace(/\/$/, '');

const ai = process.env.GEMINI_API_KEY
  ? new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    })
  : null;

function isPrivateOrBlockedIp(ip: string): boolean {
  if (net.isIPv4(ip)) {
    const parts = ip.split('.').map(Number);
    const [a, b] = parts;
    if (a === 10) return true;
    if (a === 127) return true;
    if (a === 0) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 100 && b >= 64 && b <= 127) return true;
    if (a >= 224) return true;
    return false;
  }
  if (net.isIPv6(ip)) {
    const normalized = ip.toLowerCase();
    if (
      normalized === '::1' ||
      normalized === '::' ||
      normalized.startsWith('fc') ||
      normalized.startsWith('fd') ||
      normalized.startsWith('fe80') ||
      normalized.startsWith('::ffff:127.') ||
      normalized.startsWith('::ffff:10.') ||
      normalized.startsWith('::ffff:169.254.') ||
      normalized.startsWith('::ffff:192.168.')
    ) {
      return true;
    }
    return false;
  }
  return true;
}

async function assertPublicHttpUrl(rawUrl: string): Promise<URL> {
  const parsed = new URL(rawUrl);
  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    throw new Error('Only http:// and https:// URLs are supported.');
  }
  const host = parsed.hostname.toLowerCase();
  if (
    host === 'localhost' ||
    host.endsWith('.local') ||
    host.endsWith('.internal') ||
    host === 'metadata.google.internal'
  ) {
    throw new Error('Local or internal hostnames are not permitted.');
  }
  if (net.isIP(host)) {
    if (isPrivateOrBlockedIp(host)) {
      throw new Error('Private or loopback IP addresses are not permitted.');
    }
    return parsed;
  }
  const records = await dns.lookup(host, { all: true });
  if (!records.length) {
    throw new Error('Could not resolve destination host.');
  }
  for (const record of records) {
    if (isPrivateOrBlockedIp(record.address)) {
      throw new Error('Destination resolves to a blocked private network address.');
    }
  }
  return parsed;
}

async function isAllowedByRobotsTxt(targetUrl: URL): Promise<{ allowed: boolean; note: string }> {
  try {
    const robotsUrl = new URL('/robots.txt', targetUrl.origin);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3000);
    const res = await fetch(robotsUrl.toString(), {
      method: 'GET',
      redirect: 'manual',
      signal: controller.signal,
      headers: { 'User-Agent': 'ShopTheWorldEditorialBot/1.0 (+https://shoptheworld.eu/editorial-policy)' },
    });
    clearTimeout(timer);
    if (!res.ok) {
      return { allowed: true, note: 'No restrictive robots.txt returned.' };
    }
    const text = (await res.text()).slice(0, 64000);
    const lines = text.split(/\r?\n/);
    let applies = false;
    for (const rawLine of lines) {
      const line = rawLine.split('#')[0].trim();
      if (!line) continue;
      if (/^user-agent:\s*/i.test(line)) {
        const agent = line.replace(/^user-agent:\s*/i, '').trim().toLowerCase();
        applies = agent === '*' || agent.includes('shoptheworld');
      } else if (applies && /^disallow:\s*/i.test(line)) {
        const rule = line.replace(/^disallow:\s*/i, '').trim();
        if (rule === '/' || (rule.length > 0 && targetUrl.pathname.startsWith(rule))) {
          return {
            allowed: false,
            note: `Blocked by merchant robots.txt rule: Disallow ${rule}. Please enter product metadata manually.`,
          };
        }
      }
    }
    return { allowed: true, note: 'robots.txt checked and path permitted.' };
  } catch {
    return { allowed: true, note: 'robots.txt unreachable; proceeding cautiously with metadata-only read.' };
  }
}

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function extractMetaContent(html: string, nameOrProp: string): string | undefined {
  const escaped = nameOrProp.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const patterns = [
    new RegExp(`<meta[^>]+(?:property|name)=["']${escaped}["'][^>]+content=["']([^"']+)["']`, 'i'),
    new RegExp(`<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["']${escaped}["']`, 'i'),
  ];
  for (const re of patterns) {
    const match = html.match(re);
    if (match?.[1]) return decodeHtmlEntities(match[1]);
  }
  return undefined;
}

const ImportExtractSchema = z.object({
  affiliateUrl: z.string().url().max(2000),
  country: z.string().min(2).max(80),
  sourceLanguage: z.string().min(2).max(12).default('en'),
});

const AiDraftSchema = z.object({
  title: z.string().min(2).max(240),
  countryName: z.string().min(2).max(80),
  categoryName: z.string().min(2).max(80),
  sourceLanguage: z.string().min(2).max(12).default('en'),
  retailerName: z.string().min(1).max(120),
  originalDescription: z.string().min(10).max(4000),
  priceSummary: z.string().max(120).optional(),
  features: z.array(z.string().max(200)).max(15).optional(),
});

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '256kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'shop-the-world' });
  });

  // Authorized server-side metadata extraction with SSRF + robots.txt enforcement
  app.post('/api/import/extract', async (req, res) => {
    const parsedBody = ImportExtractSchema.safeParse(req.body);
    if (!parsedBody.success) {
      return res.status(400).json({
        ok: false,
        error: 'Please provide a valid http(s) affiliate URL, country, and source language.',
      });
    }

    const { affiliateUrl, country, sourceLanguage } = parsedBody.data;

    try {
      const targetUrl = await assertPublicHttpUrl(affiliateUrl);

      // Explicit handling for example.com demo URLs so admins get clear guidance
      if (targetUrl.hostname === 'example.com' || targetUrl.hostname.endsWith('.example.com')) {
        return res.status(200).json({
          ok: true,
          mode: 'manual_fallback',
          complianceNote:
            'example.com is a placeholder demo domain. Replace with an authorized merchant landing page or fill in the manual fields below.',
          extracted: {
            title: '',
            originalDescription: '',
            retailerName: targetUrl.hostname,
            retailerUrl: targetUrl.origin,
            canonicalSourceUrl: affiliateUrl,
            images: [],
            videos: [],
            price: null,
            previousPrice: null,
            currency: 'EUR',
            availability: '',
            sourceLanguage,
            country,
          },
        });
      }

      const robots = await isAllowedByRobotsTxt(targetUrl);
      if (!robots.allowed) {
        return res.status(200).json({
          ok: false,
          mode: 'robots_blocked',
          error: robots.note,
        });
      }

      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 6000);
      const response = await fetch(targetUrl.toString(), {
        method: 'GET',
        redirect: 'manual',
        signal: controller.signal,
        headers: {
          'User-Agent': 'ShopTheWorldEditorialBot/1.0 (+https://shoptheworld.eu/editorial-policy)',
          Accept: 'text/html,application/xhtml+xml;q=0.9',
        },
      });
      clearTimeout(timeout);

      if (response.status >= 300 && response.status < 400) {
        return res.status(200).json({
          ok: false,
          mode: 'redirect_notice',
          error:
            'The affiliate link redirects across domains. For compliance with affiliate network rules, paste the merchant canonical product URL or enter product details manually.',
        });
      }

      if (!response.ok) {
        return res.status(200).json({
          ok: false,
          mode: 'unreachable',
          error: `Merchant page returned HTTP ${response.status}. Use the manual entry form below to complete this draft.`,
        });
      }

      const contentType = response.headers.get('content-type') || '';
      if (!contentType.includes('text/html')) {
        return res.status(200).json({
          ok: false,
          mode: 'unsupported_content',
          error: 'Destination did not return an HTML product page. Please enter details manually.',
        });
      }

      const html = (await response.text()).slice(0, 512000);
      const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
      const title =
        extractMetaContent(html, 'og:title') ||
        (titleMatch ? decodeHtmlEntities(titleMatch[1]) : '') ||
        '';
      const description =
        extractMetaContent(html, 'og:description') ||
        extractMetaContent(html, 'description') ||
        '';
      const ogImage = extractMetaContent(html, 'og:image');
      const siteName =
        extractMetaContent(html, 'og:site_name') || targetUrl.hostname.replace(/^www\./, '');
      const canonicalMatch = html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i);
      const priceAmount =
        extractMetaContent(html, 'product:price:amount') ||
        extractMetaContent(html, 'og:price:amount');
      const priceCurrency =
        extractMetaContent(html, 'product:price:currency') ||
        extractMetaContent(html, 'og:price:currency') ||
        'EUR';

      const numericPrice = priceAmount ? Number(priceAmount.replace(',', '.')) : null;

      return res.json({
        ok: true,
        mode: 'extracted',
        complianceNote: `${robots.note} Only public OpenGraph/meta fields were read without bypassing authentication or anti-bot controls.`,
        extracted: {
          title: title.slice(0, 220),
          originalDescription: description.slice(0, 2000),
          retailerName: siteName.slice(0, 100),
          retailerUrl: targetUrl.origin,
          canonicalSourceUrl: canonicalMatch?.[1] || targetUrl.toString(),
          images: ogImage && /^https?:\/\//i.test(ogImage) ? [{ url: ogImage, alt: title || 'Product image' }] : [],
          videos: [],
          price: numericPrice && Number.isFinite(numericPrice) ? numericPrice : null,
          previousPrice: null,
          currency: priceCurrency.slice(0, 3).toUpperCase(),
          availability: extractMetaContent(html, 'product:availability') || '',
          sourceLanguage,
          country,
        },
      });
    } catch (error) {
      return res.status(200).json({
        ok: false,
        mode: 'unreachable',
        error:
          error instanceof Error
            ? `${error.message} Use the manual product form below.`
            : 'Unable to fetch landing page. Please enter product data manually.',
      });
    }
  });

  // Server-side Gemini Interactions API editorial description drafter
  app.post('/api/ai/generate-description', async (req, res) => {
    const parsedBody = AiDraftSchema.safeParse(req.body);
    if (!parsedBody.success) {
      return res.status(400).json({
        error: 'Please fill in product title, merchant, and source description (at least 10 characters) before generating an editorial draft.',
      });
    }

    if (!ai) {
      return res.status(503).json({
        error: 'AI editorial drafting is unavailable because GEMINI_API_KEY is not configured in server secrets.',
      });
    }

    const {
      title,
      countryName,
      categoryName,
      sourceLanguage,
      retailerName,
      originalDescription,
      priceSummary,
      features,
    } = parsedBody.data;

    try {
      const prompt = [
        `Rewrite and structure an editorial retail product sheet strictly faithful to the provided source facts.`,
        `Write ALL output values in language code "${sourceLanguage}" (the original language of the landing page).`,
        `Never invent specifications, certifications, warranty terms, reviews, or unsupported medical/financial claims.`,
        `Maintain a calm, trustworthy European editorial tone — no aggressive discount hype, no all-caps, no exclamation marks.`,
        `Product title: ${title}`,
        `Country market: ${countryName}`,
        `Category: ${categoryName}`,
        `External retailer: ${retailerName}`,
        priceSummary ? `Pricing info: ${priceSummary}` : 'Pricing info: Price unavailable on source',
        features && features.length > 0 ? `Known features: ${features.join('; ')}` : '',
        `Source landing page text:\n${originalDescription}`,
      ]
        .filter(Boolean)
        .join('\n');

      const interaction = await ai.interactions.create({
        model: 'gemini-4-hydrogen',
        input: prompt,
        system_instruction:
          'You are a European retail editor for Shop the World. Produce truthful, well-structured, SEO-ready product copy strictly grounded in the provided retailer text. Never fabricate reviews, specs, or claims. Keep drafts in Needs Review status for human approval.',
        generation_config: { thinking_level: 'low' },
        store: false,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              shortDescription: { type: 'string' },
              description: { type: 'string' },
              benefits: { type: 'array', items: { type: 'string' } },
              features: { type: 'array', items: { type: 'string' } },
              shortSummary: { type: 'string' },
              howItCanBeUsed: { type: 'string' },
              whoItIsSuitableFor: { type: 'string' },
              whatMakesOfferInteresting: { type: 'string' },
              buyingConsiderations: { type: 'string' },
              seoMetaTitle: { type: 'string' },
              seoMetaDescription: { type: 'string' },
            },
            required: [
              'shortDescription',
              'description',
              'benefits',
              'features',
              'shortSummary',
              'howItCanBeUsed',
              'whoItIsSuitableFor',
              'whatMakesOfferInteresting',
              'buyingConsiderations',
              'seoMetaTitle',
              'seoMetaDescription',
            ],
          },
        },
      });

      const rawText = interaction.output_text?.trim();
      if (!rawText) {
        return res.status(502).json({ error: 'The AI service returned an empty draft. Please retry.' });
      }
      const draft = JSON.parse(rawText);
      return res.json({
        ok: true,
        recommendedStatus: 'needs_review',
        draft,
      });
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Upstream AI error';
      return res.status(502).json({
        error: `Could not generate editorial draft (${msg}). You can continue editing manually.`,
      });
    }
  });

  // Technical SEO: robots.txt
  app.get('/robots.txt', (_req, res) => {
    res.type('text/plain').send(
      [
        'User-agent: *',
        'Allow: /',
        'Disallow: /admin',
        'Disallow: /api/',
        `Sitemap: ${SITE_ORIGIN}/sitemap.xml`,
      ].join('\n')
    );
  });

  // Technical SEO: dynamic sitemap.xml
  app.get('/sitemap.xml', (_req, res) => {
    const staticRoutes = [
      '/',
      '/shop',
      '/about',
      '/contact',
      '/editorial-policy',
      '/affiliate-disclosure',
      '/privacy-policy',
      '/cookie-policy',
      '/terms-of-use',
    ];
    const countryRoutes = DEFAULT_COUNTRIES.filter((c) => c.isActive).map((c) => `/country/${c.slug}`);
    const categoryRoutes = DEFAULT_CATEGORIES.filter((c) => c.isVisible).map((c) => `/category/${c.slug}`);
    const productRoutes = DEMO_PRODUCTS.filter((p) => p.status === 'published').map((p) => `/product/${p.slug}`);
    const allUrls = [...staticRoutes, ...countryRoutes, ...categoryRoutes, ...productRoutes];

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls
  .map(
    (route) => `  <url>
    <loc>${SITE_ORIGIN}${route}</loc>
    <changefreq>${route.startsWith('/product/') ? 'daily' : 'weekly'}</changefreq>
  </url>`
  )
  .join('\n')}
</urlset>`;
    res.type('application/xml').send(xml);
  });

  // Optional structured product feed
  app.get('/feed/products.json', (_req, res) => {
    res.json({
      source: 'Shop the World',
      domain: SITE_ORIGIN,
      disclaimer:
        'Demo catalog feed. Prices and availability are provided by external retailers and may change.',
      items: DEMO_PRODUCTS.filter((p) => p.status === 'published').map((p) => ({
        id: p.id,
        slug: p.slug,
        url: `${SITE_ORIGIN}/product/${p.slug}`,
        title: p.title,
        country: p.country,
        category: p.category,
        pricing: p.pricing,
        retailer: p.retailer.name,
        updatedAt: p.updatedAt,
      })),
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Shop the World server running at http://0.0.0.0:${PORT}`);
  });
}

void startServer();
