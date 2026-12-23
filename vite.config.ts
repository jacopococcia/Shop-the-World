import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {DEFAULT_CATEGORIES} from './src/data/categories.ts';
import {DEFAULT_COUNTRIES} from './src/data/countries.ts';
import {DEMO_PRODUCTS} from './src/data/demoProducts.ts';
import {
  buildProductsJsonFeed,
  buildRobotsTxt,
  buildRssXml,
  buildSitemapXml,
  buildStaticRouteEntries,
  injectRouteMeta,
} from './src/utils/seoFeeds.ts';

export default defineConfig(() => {
  return {
    base: process.env.VITE_BASE_PATH || '/',
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
          if (fs.existsSync(distDir)) {
            const cnamePath = path.resolve(__dirname, 'public/CNAME');
            const cnameDomain = fs.existsSync(cnamePath)
              ? fs.readFileSync(cnamePath, 'utf8').trim()
              : '';
            const cnameOrigin = cnameDomain ? `https://${cnameDomain.replace(/^https?:\/\//, '')}` : '';
            const siteOrigin = (
              process.env.SITE_URL ||
              cnameOrigin ||
              process.env.APP_URL ||
              'https://shoptheworld.eu'
            ).replace(/\/$/, '');
            fs.writeFileSync(path.join(distDir, 'robots.txt'), buildRobotsTxt(siteOrigin), 'utf8');
            fs.writeFileSync(
              path.join(distDir, 'sitemap.xml'),
              buildSitemapXml(DEFAULT_COUNTRIES, DEFAULT_CATEGORIES, DEMO_PRODUCTS, siteOrigin),
              'utf8'
            );
            const rssXml = buildRssXml(DEMO_PRODUCTS, siteOrigin);
            fs.writeFileSync(path.join(distDir, 'rss.xml'), rssXml, 'utf8');
            fs.writeFileSync(path.join(distDir, 'feed.xml'), rssXml, 'utf8');
            const feedDir = path.join(distDir, 'feed');
            fs.mkdirSync(feedDir, {recursive: true});
            fs.writeFileSync(
              path.join(feedDir, 'products.json'),
              JSON.stringify(buildProductsJsonFeed(DEMO_PRODUCTS, siteOrigin), null, 2),
              'utf8'
            );

            // Emit per-route static HTML files (e.g. dist/shop.html, dist/product/<slug>.html)
            // so GitHub Pages responds with direct HTTP 200 OK (no 404, no 301 trailing-slash redirect).
            const indexPath = path.join(distDir, 'index.html');
            if (fs.existsSync(indexPath)) {
              const baseHtml = fs.readFileSync(indexPath, 'utf8');
              const rootHtml = injectRouteMeta(
                baseHtml,
                {
                  routePath: '/',
                  title: 'Shop the World – Curated Retail Offers Across Europe',
                  description:
                    'Discover carefully selected retail products and transparent offers from external merchants across 19 European markets on Shop the World.',
                },
                siteOrigin
              );
              fs.writeFileSync(indexPath, rootHtml, 'utf8');
              const notFoundHtml = baseHtml.replace(
                /<\/head>/i,
                '    <meta name="robots" content="noindex, nofollow" />\n  </head>'
              );
              fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf8');

              const routes = buildStaticRouteEntries(
                DEFAULT_COUNTRIES,
                DEFAULT_CATEGORIES,
                DEMO_PRODUCTS,
                siteOrigin
              );
              for (const route of routes) {
                const rel = route.routePath.replace(/^\/+/, '');
                const outFile = path.join(distDir, `${rel}.html`);
                fs.mkdirSync(path.dirname(outFile), {recursive: true});
                fs.writeFileSync(outFile, injectRouteMeta(baseHtml, route, siteOrigin), 'utf8');
              }
            }
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
