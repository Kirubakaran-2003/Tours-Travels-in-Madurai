import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { ROUTE_ALIASES, ROUTE_SEO, SITE_URL, getRouteSeo } from './src/data/routeSeo.js';

const DEFAULT_SITE_URL = SITE_URL;

function escapeHtmlAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function applyRouteMetaToHtml(html, routePath, siteUrl) {
  const seo = getRouteSeo(routePath, siteUrl);
  const titleEsc = escapeHtmlAttr(seo.title);
  const descEsc = escapeHtmlAttr(seo.description);
  const urlEsc = escapeHtmlAttr(seo.canonicalUrl);

  return html
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${titleEsc}</title>`)
    .replace(
      /<link\s+rel=["']canonical["'][^>]*>/i,
      `<link rel="canonical" href="${urlEsc}" />`
    )
    .replace(
      /<meta\s+property=["']og:url["'][^>]*>/i,
      `<meta property="og:url" content="${urlEsc}" />`
    )
    .replace(
      /<meta\s+name=["']description["'][\s\S]*?\/>/i,
      `<meta name="description" content="${descEsc}" />`
    )
    .replace(
      /<meta\s+property=["']og:title["'][\s\S]*?\/>/i,
      `<meta property="og:title" content="${titleEsc}" />`
    )
    .replace(
      /<meta\s+property=["']og:description["'][\s\S]*?\/>/i,
      `<meta property="og:description" content="${descEsc}" />`
    )
    .replace(
      /<meta\s+name=["']twitter:title["'][\s\S]*?\/>/i,
      `<meta name="twitter:title" content="${titleEsc}" />`
    )
    .replace(
      /<meta\s+name=["']twitter:description["'][\s\S]*?\/>/i,
      `<meta name="twitter:description" content="${descEsc}" />`
    );
}

function siteUrlPlugin() {
  return {
    name: 'site-url-seo-plugin',
    closeBundle() {
      const rawUrl = (process.env.VITE_SITE_URL || '').trim().replace(/\/+$/, '');
      const activeSiteUrl = rawUrl || DEFAULT_SITE_URL;
      const distDir = path.resolve(process.cwd(), 'dist');

      if (activeSiteUrl !== DEFAULT_SITE_URL) {
        for (const file of ['index.html', 'robots.txt', 'sitemap.xml']) {
          const target = path.join(distDir, file);
          if (fs.existsSync(target)) {
            const updated = fs.readFileSync(target, 'utf8').split(DEFAULT_SITE_URL).join(activeSiteUrl);
            fs.writeFileSync(target, updated, 'utf8');
          }
        }
      }

      const indexFile = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexFile)) return;
      const baseHtml = fs.readFileSync(indexFile, 'utf8');

      const staticRoutes = [
        ...Object.keys(ROUTE_SEO).filter((routePath) => routePath !== '/'),
        ...Object.keys(ROUTE_ALIASES)
      ];

      for (const routePath of staticRoutes) {
        const slug = routePath.replace(/^\/+/, '');
        const routeHtml = applyRouteMetaToHtml(baseHtml, routePath, activeSiteUrl);
        fs.writeFileSync(path.join(distDir, `${slug}.html`), routeHtml, 'utf8');
      }
    }
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), siteUrlPlugin()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true
      }
    }
  }
});
