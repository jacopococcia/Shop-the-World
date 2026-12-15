# Shop the World (`shoptheworld.eu`)

European editorial affiliate retail storefront and protected CMS built with React, TypeScript, Tailwind CSS, Express, Firebase (Firestore & Auth), and server-side Gemini AI drafting.

## 1. Setup & Installation

```bash
npm install
npm run dev       # Starts Express + Vite middleware on http://localhost:3000
npm run build     # Builds production client bundle into dist/
npm run start     # Serves production build via server.ts
```

Run unit & security rules tests:
```bash
npx --yes tsx --test firestore.rules.test.ts src/utils/catalogEngine.test.ts
npx eslint firestore.rules
```

## 2. Environment Variables (`.env.example`)
Configure secrets server-side only (never expose `GEMINI_API_KEY` to client bundles):
- `GEMINI_API_KEY` — Used exclusively on the Express backend (`/api/ai/generate-description`) for human-reviewed editorial drafting.
- `APP_URL` — Public site origin (e.g., `https://shoptheworld.eu`) used for `sitemap.xml`, `robots.txt`, and `/feed/products.json`.

## 3. Replacing Demo Data Before Launch
1. Sign in at `/admin` with an authorized Google administrator account.
2. Review all listings flagged as **Demo** (using `example.com` placeholder affiliate URLs).
3. Replace them via **Import from Link** or **New Product** with real, authorized affiliate merchant links, verified pricing timestamps, and approved editorial descriptions.
4. Archive or delete all demo listings before indexing `shoptheworld.eu`.

## 4. Production Backend Integration Points
- **Affiliate Network Feeds**: Connect authorized APIs (Awin, TradeTracker, CJ, Amazon PA-API, etc.) to refresh prices and availability on a scheduled server job.
- **Image Hosting / CDN**: Upload verified merchant-authorized assets to Cloud Storage / CDN with WebP/AVIF transforms.
- **Contact Form Delivery**: Route `/contact` inquiries to a transactional mail service (`editorial@shoptheworld.eu`).
- **Admin Role Expansion**: Add additional editorial team members under Firestore `/admins/{uid}` via Firebase Console or Admin provisioning.

## 5. Security & Compliance Checklist
- [x] Zero API keys or private credentials in frontend code.
- [x] SSRF-protected and `robots.txt`-respecting server-side metadata importer (`/api/import/extract`).
- [x] AI drafts default to `needs_review` and cannot auto-publish without human approval and affiliate disclosure confirmation.
- [x] All outbound affiliate links use `rel="sponsored noopener noreferrer"`, preserve UTM parameters, and display an explicit external-site notice.
- [x] Zero fabricated reviews; `AggregateRating` and `Review` JSON-LD are emitted only when verified source data is present.
- [x] GDPR/ePrivacy cookie banner blocks optional affiliate click analytics until explicit prior consent.
- [x] Hardened `firestore.rules` with default deny, verified email admin guard, schema validation, and non-PII analytics.
